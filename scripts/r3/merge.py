"""Merge the round-3 research (research/r3/clusters.json from dedupe.py) into site/data/geodata.json.

Base: research/r3/base-geodata-r2.json (snapshot of the round-2 map), so the script is idempotent.
Rules follow research/r3/critic.json and the verifier reports:
- Ctrip listings (lodging-ctrip, food-shop-ctrip) are the primary business layer.
- 360-only lodging/food is a secondary, unverified tier; 360-only pins within 5 m of a Ctrip pin with a
  different name are held back (probable renamed businesses / shared geocodes).
- BD-09-mislabelled open-data pins, closed/moved 360 records and known wrong positions never supply positions.
- Legacy estimates move only to published points of high/medium confidence; weak identities stay as they were.
Every placed record keeps its raw coordinate, CRS, confidence tier and source links.
"""
import csv, json, math, re, collections
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
R3 = ROOT / 'research/r3'
OUT = ROOT / 'site/data'
LON0, LAT0, KX, KY = 117.8115, 30.482, 95950., 110900.
HALF_W, HALF_D = 2734.6, 2772.5

base = json.loads((R3 / 'base-geodata-r2.json').read_text())
dd = json.loads((R3 / 'clusters.json').read_text())
REC, CLUSTERS = dd['records'], dd['clusters']
DS = {'lod': 'lodging-ctrip', 'fsc': 'food-shop-ctrip', 'op': 'other-platforms', 'ts': 'temples-sights',
      'sv': 'streets-villages', 'od': 'open-data'}
DATA = {k: json.loads((R3 / f'{v}.json').read_text()) for k, v in DS.items()}
ENTRY = {f'{k}|{e["id"]}': e for k, d in DATA.items() for e in d['entries']}
GEO = {'geo:' + p['n']: p for p in base['places']}
GEO_NAMES = {p['n'] for p in base['places']} | {p.get('shortName') for p in base['places'] if p.get('shortName')}
audit = collections.defaultdict(list)


def lonlat(x, z):
    return LON0 + x / KX, LAT0 - z / KY


# Weak identities called out by the critic: keep the r2 place, drop the research member.
KEEP_LEGACY = {'九华山医院': '九华镇卫生院 is a different facility 508 m away; hospital position unresolved',
               '观音峰': 'identity unresolved (4 candidates 0.57-2.45 km apart); the 360 point is the 天台 观音峰',
               '闵园尼庵群': 'Qunar point is an area label (low confidence)',
               '花台高空栈道': '1.7 km boardwalk; single low-confidence point'}
DROP_GEO = {'佛门戒石': 'no published position in any source (critic G4)'}
RENAME = {'闵公殿': '闵公禅寺'}
# Critic mergePlan: Ctrip rows to hide or re-link.
HIDE_IDS = {'fsc|ctrip-restaurant:' + s for s in ()}  # filled by name below
HIDE_FOOD_NAMES = {'钟楼美食城', '宁家饭店餐饮', '绿滋肴'}
HOTEL_DINING = {'集梦私房菜', '如山mini餐厅', '茂居餐厅'}
PREFIX = re.compile(r'^(九华山风景区天台-|九华山风景区-|九华街景区-|九华街-|花台景区-|天台景区-|百岁宫景区-|九华山景区-|九华山-)')

APP_CAT = {'lodging': 'hotel', 'food': 'food', 'cafe': 'food', 'shop': 'shop', 'temple': 'temple', 'sight': 'sight',
           'nature': 'nature', 'village': 'village', 'transport': 'transport', 'parking': 'service',
           'service': 'service', 'government': 'service', 'education': 'service', 'other': 'service'}
SOURCE_NAME = [('hotels.ctrip.com', '携程酒店页面'), ('gs.ctrip.com', '携程购物页面'), ('you.ctrip.com', '携程美食/购物页面'), ('m.ctrip.com/webapp/hotels', '携程酒店页面'),
               ('map.360.cn', '360地图'), ('travel.qunar.com', '去哪儿攻略'), ('openstreetmap.org', 'OpenStreetMap'),
               ('wikidata.org', 'Wikidata'), ('fliggy', '飞猪'), ('jiuhuashan.gov.cn', '九华山风景区官网')]


def src_name(url, fallback):
    for k, v in SOURCE_NAME:
        if k in url:
            return v
    return fallback


def human(url):
    return url.startswith('https://') and not any(s in url for s in ('restapi', '/api/', 'soa2', 'sparql', 'interpreter', 'hotelsearch/list'))


def sources_of(members, extra=()):
    out, seen = list(extra), {s['url'] for s in extra}
    for u in members:
        e = ENTRY.get(u)
        if not e:
            continue
        if u.startswith('lod|ctrip:'):
            url = f"https://hotels.ctrip.com/hotels/{e['id'].split(':')[1]}.html"
            if url not in seen:
                seen.add(url)
                out.append({'name': '携程酒店页面', 'url': url})
        for s in e.get('sources', []):
            url = s.get('url', '')
            if human(url) and url not in seen:
                seen.add(url)
                out.append({'name': src_name(url, s.get('name', '来源')), 'url': url})
        if u.startswith('op|') and 'map.360.cn/?pid=' not in ' '.join(seen):
            pid = e['id'].split(':')[-1]
            url = f'https://map.360.cn/?pid={pid}'
            seen.add(url)
            out.append({'name': '360地图', 'url': url})
    seen_names = collections.Counter()
    for s in out:
        seen_names[s['name']] += 1
        if seen_names[s['name']] > 1:
            s['name'] = f"{s['name']}（记录{seen_names[s['name']]}）"
    return out[:6]


FAM_ORDER = lambda f: (['ctrip', 'osm', 'qunar', '360', 'fliggy', 'overture', 'wikidata'].index(f) if f in ['ctrip', 'osm', 'qunar', '360', 'fliggy', 'overture', 'wikidata'] else 9, f)


def short(name):
    s = PREFIX.sub('', name)
    s = re.sub(r'^(池州市?|青阳县?)', '', s).strip()
    s = s.removeprefix('九华山').strip() or s
    s = re.split(r'[\(（]', s)[0].strip()
    return s or name


def zone_of(x, z, anchors):
    best, dist = '九华山', 700
    for a in anchors:
        d = math.hypot(a['x'] - x, a['z'] - z)
        if d < dist:
            best, dist = a['zone'], d
    return best


anchors = [p for p in base['places'] if p.get('quality') == 'mapped' and p.get('zone')]
places, halls, labels, unlocated, held = [], [], [], [], []
ctrip_pins = [(r['x'], r['z'], r['name']) for u, r in REC.items() if r['ds'] in ('lod', 'fsc') and r['role'] == 'poi']

for c in CLUSTERS:
    role, members = c['role'], c['members']
    geo_members = [u for u in members if u in GEO]
    rec_best = REC[c['posFrom']]
    if role == 'hull' and c['cat'] == 'village':
        e = ENTRY[c['posFrom']]
        lon, lat = lonlat(c['x'], c['z'])
        places.append({'n': c['name'], 'shortName': c['name'], 'category': 'village', 'k': 'neighbourhood', 'p': 2,
                       'zone': zone_of(c['x'], c['z'], anchors), 'x': c['x'], 'z': c['z'], 'lon': round(lon, 7), 'lat': round(lat, 7),
                       'quality': 'derived_area', 'src': '门牌地址聚合',
                       'hull': [[round((lo - LON0) * KX, 1), round((LAT0 - la) * KY, 1)] for lo, la in (e.get('hull') or [])],
                       'addressCount': e.get('addressCount'), 'sources': [],
                       'note': f"标注位置为 {e.get('addressCount') or '多'} 个含该地名的公开商家地址点的范围中心，不是行政边界。"})
        continue
    if role in ('rejected', 'road', 'line', 'hull'):
        for u in geo_members:
            if GEO[u]['n'] in DROP_GEO:
                audit['removed'].append({'name': GEO[u]['n'], 'reason': DROP_GEO[GEO[u]['n']]})
            elif role == 'line':  # 花台高空栈道 stays a (dashed) legacy point
                places.append(dict(GEO[u]))
        continue
    if role == 'unlocated':
        unlocated.append({'name': c['name'], 'members': members})
        for u in geo_members:  # 景区检票口: keep as legacy point until a coordinate exists
            places.append(dict(GEO[u]))
        continue
    if role == 'subfeature':
        halls.append({'n': short(c['name']), 'x': c['x'], 'z': c['z'], 'src': c['posFrom']})
        continue
    if role == 'arealabel':
        for u in geo_members:  # 天然睡佛 / 闵园尼庵群: keep r2 point (dashed) with its note
            places.append(dict(GEO[u]))
        if not geo_members:
            labels.append({'n': short(c['name']), 'x': c['x'], 'z': c['z'], 'kind': 'area', 'src': c['posFrom']})
        continue
    # role == 'poi'
    cat = c['cat']
    fams = set(c['families'])
    has_ctrip = any(REC[u]['ds'] in ('lod', 'fsc') for u in members)
    if geo_members:
        g = GEO[geo_members[0]]
        if g['n'] in KEEP_LEGACY:
            p = dict(g)
            p['note'] = (p.get('note') or '') + ('；' if p.get('note') else '') + '仍待核：' + KEEP_LEGACY[g['n']]
            places.append(p)
            others = [u for u in members if u not in geo_members]
            audit['keptLegacy'].append({'name': g['n'], 'reason': KEEP_LEGACY[g['n']], 'droppedMembers': others})
            if g['n'] == '九华山医院':  # the clinic itself is a real, separately located facility
                clinic = next(u for u in others if '卫生院' in REC[u]['name'])
                e, r = ENTRY[clinic], REC[clinic]
                lon, lat = lonlat(r['x'], r['z'])
                places.append({'n': '九华镇卫生院', 'shortName': '九华镇卫生院', 'category': 'service', 'k': 'clinic', 'p': 3,
                               'zone': zone_of(r['x'], r['z'], anchors), 'x': r['x'], 'z': r['z'], 'lon': round(lon, 7),
                               'lat': round(lat, 7), 'address': e.get('address'), 'quality': 'platform_listing', 'src': '360地图',
                               'sources': sources_of([clinic]), 'rawCoordinate': e['rawCoordinate'],
                               'note': '360地图公开点位；与旧版“九华山医院”估计点并非同一记录。'})
            continue
        p = dict(g)
        aliases = set(p.get('aliases') or [])
        if p['n'] in RENAME:
            aliases.add(p['n']); p['n'] = RENAME[p['n']]; p['shortName'] = p['n']
        for u in members:
            if REC[u]['name'] not in (p['n'], p.get('shortName')) and REC[u]['role'] == 'poi' and len(aliases) < 6:
                aliases.add(REC[u]['name'])
        if aliases:
            p['aliases'] = sorted(aliases)
        if (c['legacyMove'] or (g.get('quality') or '').startswith('legacy')) and not c['posFrom'].startswith('geo:'):
            moved = round(math.hypot(rec_best['x'] - g['x'], rec_best['z'] - g['z']))
            e = ENTRY[c['posFrom']]
            lon, lat = lonlat(rec_best['x'], rec_best['z'])
            p.update(x=round(rec_best['x'], 2), z=round(rec_best['z'], 2), lon=round(lon, 7), lat=round(lat, 7),
                     quality='multi_source' if len(fams) >= 2 else 'platform_listing', rawCoordinate=e['rawCoordinate'],
                     coordinateMethod='coordtransform 2.1.2 → approximate WGS84' if e['rawCoordinate']['crs'] != 'WGS84' else 'published WGS84',
                     positionNote=f'2026-09-27 按公开平台坐标更正，距旧版估计点约 {moved} 米。')
            p['src'] = '公开平台坐标'
            audit['legacyMoved'].append({'name': p['n'], 'movedM': moved, 'from': c['posFrom'], 'families': sorted(fams)})
        extra = [s for s in p.get('sources', [])]
        p['sources'] = sources_of(members, extra)
        p['sourceFamilies'] = sorted(fams, key=FAM_ORDER)
        places.append(p)
        continue
    # New place from research only.
    if cat in ('lodging', 'food', 'cafe') and not has_ctrip:
        near = [n for (x, z, n) in ctrip_pins if math.hypot(x - rec_best['x'], z - rec_best['z']) <= 5]
        if near:
            held.append({'name': c['name'], 'reason': f'360-only pin within 5 m of Ctrip listing(s) {near[:2]}', 'members': members})
            continue
    if any(REC[u]['ds'] == 'fsc' and REC[u]['name'] in HIDE_FOOD_NAMES for u in members) and not (fams - {'ctrip'}):
        held.append({'name': c['name'], 'reason': 'low-confidence Ctrip record (verifier)', 'members': members})
        continue
    if any(REC[u]['name'] in HOTEL_DINING for u in members):
        held.append({'name': c['name'], 'reason': 'dining outlet of a listed lodging at the same premises', 'members': members})
        continue
    if fams and fams <= {'overture', 'wikidata', 'enwiki', 'jawiki', 'geonames'}:
        held.append({'name': c['name'], 'reason': 'open-data copy only (Overture/Wikidata pins are unreliable here; verifier)', 'members': members})
        continue
    if cat == 'village' and (c['name'] in GEO_NAMES or short(c['name']) in GEO_NAMES):
        audit['villageNameAlreadyPlace'].append(c['name']); continue
    e = ENTRY[c['posFrom']]
    confs = {REC[u]['conf'] for u in members}
    if cat in ('lodging', 'food', 'cafe', 'shop') and has_ctrip:
        quality = 'converted_listing'
    elif len(fams) >= 2:
        quality = 'multi_source'
    elif confs <= {'low'}:
        quality = 'unverified_listing'
    elif cat in ('lodging', 'food', 'cafe') and fams <= {'360', 'fliggy'}:
        quality = 'unverified_listing'
    else:
        quality = 'platform_listing'
    ctrip_member = next((u for u in members if REC[u]['ds'] in ('lod', 'fsc')), None)
    name_src = ENTRY[ctrip_member] if ctrip_member else e
    name = PREFIX.sub('', name_src['name'])
    addr = next((ENTRY[u].get('address') for u in ([ctrip_member] if ctrip_member else []) + members
                 if u in ENTRY and ENTRY[u].get('address')), None)
    lon, lat = lonlat(rec_best['x'], rec_best['z'])
    if abs(rec_best['x']) > HALF_W or abs(rec_best['z']) > HALF_D:
        audit['outside'].append(name); continue
    app_cat = APP_CAT.get(cat, 'service')
    pr = {'temple': 2, 'sight': 3, 'nature': 3, 'village': 2, 'transport': 2}.get(app_cat, 3)
    if app_cat == 'service' and not re.search(r'卫生院|医院|派出所|游客|公厕|厕所|银行|邮政|售票|服务中心', name):
        pr = 4  # chargers, petrol, offices: keep in the list, label only when nothing more useful competes
    if quality == 'unverified_listing':
        pr = 4
    p = {'n': name, 'shortName': short(name), 'category': app_cat, 'k': (e.get('subcategory') or cat)[:24], 'p': pr,
         'zone': zone_of(rec_best['x'], rec_best['z'], anchors), 'x': round(rec_best['x'], 2), 'z': round(rec_best['z'], 2),
         'lon': round(lon, 7), 'lat': round(lat, 7), 'quality': quality, 'src': '、'.join(sorted({src_name(s['url'], '') for s in sources_of(members) if src_name(s['url'], '')})) or '公开平台',
         'sources': sources_of(members), 'sourceFamilies': sorted(fams, key=FAM_ORDER), 'rawCoordinate': e['rawCoordinate'],
         'coordinateMethod': 'coordtransform 2.1.2 → approximate WGS84' if e['rawCoordinate']['crs'] != 'WGS84' else 'published WGS84',
         'note': ''}
    if addr:
        p['address'] = addr
    if ctrip_member:
        p['sourceId'] = ENTRY[ctrip_member]['id']
    if app_cat in ('hotel', 'food', 'shop'):
        p['businessStatus'] = '公开平台收录，当前营业状态未核实'
        p['modelQuality'] = 'point_only_no_facade_survey'
    if cat == 'cafe':
        p['k'] = 'cafe'
    if app_cat == 'village':
        sv = next((ENTRY[u] for u in members if u.startswith('sv|') and ENTRY[u].get('hull')), None)
        if sv:
            p['hull'] = [[round((lo - LON0) * KX, 1), round((LAT0 - la) * KY, 1)] for lo, la in sv['hull']]
            p['addressCount'] = sv.get('addressCount')
    aliases = sorted({REC[u]['name'] for u in members if REC[u]['name'] != name and REC[u]['role'] == 'poi'})[:6]
    if aliases:
        p['aliases'] = aliases
    places.append(p)

# Keep r2 places that no cluster produced (should not happen, but never lose data silently).
seen = {p['n'] for p in places} | {a for p in places for a in p.get('aliases', [])}
for p in base['places']:
    if p['n'] not in seen and p['n'] not in DROP_GEO and RENAME.get(p['n']) not in seen:
        audit['r2NotInClusters'].append(p['n']); places.append(dict(p))

# Collapse leftover twins: same core name, same address (or no address) and within 80 m.
RANK = {'mapped': 0, 'multi_source': 1, 'converted_listing': 2, 'platform_listing': 3, 'derived_area': 4, 'unverified_listing': 5,
        'overture': 6, 'legacy_osm': 7, 'legacy_estimate': 8}
def core(n):
    return re.sub(r'[\s·（）()]', '', short(n))
ADDR_PREFIX = re.compile(r'^(安徽省?|池州市?|青阳县?|九华乡|九华镇|九华山(旅游)?风景区|山风景区|山上|九华街|九华山|风景区|\\s)+')
def norm_addr(q):
    return re.sub(r'[\\(（].*$', '', ADDR_PREFIX.sub('', q.get('address') or ''))
for q in places:
    if q['n'].startswith('停车场 (unnamed'):
        q['n'] = q['shortName'] = '停车场'
places.sort(key=lambda q: (RANK.get(q['quality'], 9), q['category'] != 'hotel'))
kept = []
for q in places:
    twin = next((k for k in kept if core(k['n']) == core(q['n'])
                 and (k['category'] == q['category'] or {k['category'], q['category']} == {'hotel', 'food'})
                 and norm_addr(k) == norm_addr(q) and math.hypot(k['x'] - q['x'], k['z'] - q['z']) < 80), None)
    if twin:
        urls = {s['url'] for s in twin.get('sources', [])}
        twin['sources'] = twin.get('sources', []) + [s for s in q.get('sources', []) if s['url'] not in urls][:3]
        audit['collapsedTwins'].append({'kept': twin['n'], 'dropped': q['n']})
        continue
    kept.append(q)
places = kept

# Unique display names (list keys, search and label ids rely on them).
ADDR_PREFIX = re.compile(r'^(安徽省?|池州市?|青阳县?|九华乡|九华镇|九华山(旅游)?风景区|山风景区|山上|九华街|九华山|风景区|\s)+')
count = collections.Counter(p['n'] for p in places)
for p in places:
    if count[p['n']] > 1 and p['quality'] not in ('mapped', 'legacy_estimate', 'legacy_osm'):
        a = ADDR_PREFIX.sub('', p.get('address') or '')[:12]
        p['n'] = f"{p['n']}（{a or p.get('zone') or p['category']}）"
count = collections.Counter(p['n'] for p in places)
dup_i = collections.Counter()
for p in places:
    if count[p['n']] > 1:
        dup_i[p['n']] += 1
        if dup_i[p['n']] > 1:
            p['n'] = f"{p['n']} {dup_i[p['n']]}"

# Halls become close-range labels attached to their nearest temple (<=150 m).
temples = [p for p in places if p['category'] == 'temple']
for h in halls:
    t = min(temples, key=lambda t: math.hypot(t['x'] - h['x'], t['z'] - h['z']))
    if math.hypot(t['x'] - h['x'], t['z'] - h['z']) <= 150:
        t.setdefault('halls', []).append({'n': h['n'], 'x': h['x'], 'z': h['z']})
    else:
        audit['hallWithoutParent'].append(h['n'])

# Road names from streets-villages (only where evidence ties a name to OSM ways).
road_names = {}
for e in DATA['sv']['entries']:
    if e['category'] == 'road' and e.get('osmWayIds') and e.get('confidence') in ('high', 'medium'):
        for wid in e['osmWayIds']:
            road_names.setdefault(int(wid), (e['name'], e['confidence']))

G = dict(base)
G['version'] = '2026-09-27-r3'
G['places'] = places
G['areaLabels'] = labels
roads = []
for r in base['roads']:
    r = dict(r)
    rid = int(str(r['id']).split('-')[-1]) if str(r['id']).split('-')[-1].isdigit() else None
    if rid in road_names and not r.get('name'):
        r['name'], r['nameConfidence'] = road_names[rid]
        r['nameSource'] = 'research/r3/streets-villages.json（地址与道路就近匹配）'
    roads.append(r)
G['roads'] = roads

# Businesses → buildings (for shopfront signage). Point in footprint, else nearest wall within 8 m.
def pip(px, pz, ring):
    inside = False
    for i in range(len(ring)):
        a, b = ring[i], ring[i - 1]
        if (a[1] > pz) != (b[1] > pz) and px < (b[0] - a[0]) * (pz - a[1]) / (b[1] - a[1]) + a[0]:
            inside = not inside
    return inside

def seg(px, pz, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    t = max(0, min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / (dx * dx + dz * dz or 1)))
    return math.hypot(px - a[0] - t * dx, pz - a[1] - t * dz)

grid = collections.defaultdict(list)
buildings = [dict(b) for b in base['buildings']]
for i, b in enumerate(buildings):
    b.pop('businesses', None)
    grid[(int(b['center'][0] // 50), int(b['center'][1] // 50))].append(i)
linked = 0
for p in places:
    if p['category'] not in ('hotel', 'food', 'shop') or p['quality'] == 'unverified_listing':
        continue
    gx, gz = int(p['x'] // 50), int(p['z'] // 50)
    cand = [i for dx in (-1, 0, 1) for dz in (-1, 0, 1) for i in grid[(gx + dx, gz + dz)]]
    hit = next((i for i in cand if pip(p['x'], p['z'], buildings[i]['ring'])), None)
    how = 'inside'
    if hit is None:
        best = min(((min(seg(p['x'], p['z'], r[k], r[k - 1]) for k in range(len(r))), i)
                    for i in cand for r in [buildings[i]['ring']]), default=(99, None))
        hit, how = (best[1], 'nearest') if best[0] <= 8 else (None, None)
    if hit is not None:
        buildings[hit].setdefault('businesses', []).append({'n': p['n'], 'short': p.get('shortName') or p['n'], 'category': p['category'], 'match': how})
        p['buildingId'] = buildings[hit]['id']
        linked += 1
G['buildings'] = buildings

cats = collections.Counter(p['category'] for p in places)
qual = collections.Counter(p['quality'] for p in places)
G['stats'] = dict(base['stats'], places=len(places), businesses=sum(cats[k] for k in ('hotel', 'food', 'shop')),
                  lodging=cats['hotel'], food=cats['food'], shops=cats['shop'], temples=cats['temple'],
                  sights=cats['sight'] + cats['nature'], villages=cats['village'], services=cats['service'],
                  transport=cats['transport'], halls=sum(len(p.get('halls', [])) for p in places),
                  mappedPlaces=qual['mapped'], convertedListings=qual['converted_listing'],
                  multiSource=qual['multi_source'], platformListings=qual['platform_listing'],
                  unverifiedListings=qual['unverified_listing'], legacyPlaces=qual['legacy_estimate'] + qual['legacy_osm'],
                  businessesLinkedToBuildings=linked, namedRoadSegments=sum(1 for r in roads if r.get('nameSource')))
(OUT / 'geodata.json').write_text(json.dumps(G, ensure_ascii=False, separators=(',', ':')))

with (OUT / 'places.csv').open('w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(['名称', '分类', '地址', '经度_WGS84', '纬度_WGS84', '定位质量', '来源平台', '原始坐标系', '原始经度', '原始纬度', '来源链接', '营业状态'])
    for q in sorted(places, key=lambda q: (q['category'], q['n'])):
        c = q.get('rawCoordinate') or {}
        w.writerow([q['n'], q['category'], q.get('address', ''), q['lon'], q['lat'], q['quality'], '、'.join(q.get('sourceFamilies', [])) or q.get('src', ''),
                    c.get('crs', 'WGS84'), c.get('longitude', ''), c.get('latitude', ''), ' | '.join(s['url'] for s in q.get('sources', [])), q.get('businessStatus', '')])

prov = json.loads((OUT / 'provenance.json').read_text())
prov['date'] = '2026-09-27'
prov['stats'] = G['stats']
prov['round3'] = {
    'inputs': {v: len(DATA[k]['entries']) for k, v in DS.items()},
    'method': 'research/r3/*.json (each independently verified: research/r3/verify-*.json) → scripts/r3/dedupe.py (union-find over ids, cross-checks, legacy resolutions and normalised names) → scripts/r3/merge.py',
    'tiers': {'mapped': 'OSM', 'converted_listing': 'Ctrip public listing coordinate (BD-09/GCJ-02 → WGS84)',
              'multi_source': 'two or more independent platforms agree', 'platform_listing': 'one platform (Qunar / 360 / OSM-derived)',
              'unverified_listing': 'single-platform lodging/food not on Ctrip, or low confidence; current operation not verified',
              'legacy_estimate': 'round-1 estimate without a published coordinate'},
    'heldBack': held, 'unlocated': unlocated, 'audit': audit,
    'blockedSources': sorted({str(b) for d in DATA.values() for b in d.get('blockedSources', [])})[:40],
    'notACensus': 'Counts are located public listings inside the model extent after de-duplication, not a census of operating businesses.',
}
(OUT / 'provenance.json').write_text(json.dumps(prov, ensure_ascii=False, indent=1))
print(json.dumps(G['stats'], ensure_ascii=False))
print('held', len(held), 'labels', len(labels), 'unlocated', len(unlocated), {k: len(v) for k, v in audit.items()})

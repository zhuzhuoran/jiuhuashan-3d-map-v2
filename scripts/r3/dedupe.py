"""Cross-dataset dedupe of the round-3 research (research/r3) against the round-2 map.

Adapted from the completeness critic's dedupe (2026-09-27). Reads research/r3/base-geodata-r2.json
(snapshot of the r2 geodata) so reruns after merge.py are stable. Writes research/r3/clusters.json.
Union-find over hard links (ids, matchesExisting, cross-checks, legacy resolutions, verifier pairs)
and soft links (normalised name + category + distance); rejected/closed/BD-mislabelled records never
provide a position.
"""
import json, re, math, collections, itertools, sys
from pathlib import Path

ROOT = str(Path(__file__).resolve().parents[2]) + '/'
R3 = ROOT + 'research/r3/'
OUT = sys.argv[1] if len(sys.argv) > 1 else R3 + 'clusters.json'

def dist(a, b):
    return math.hypot(a['x'] - b['x'], a['z'] - b['z'])

G = json.load(open(R3 + 'base-geodata-r2.json'))

recs = {}
def add(r):
    recs[r['uid']] = r

GEO_VILLAGE = {'九华镇', '闵园', '下闵园'}
for p in G['places']:
    cat = {'hotel': 'lodging'}.get(p['category'], p['category'])
    if p['n'] in GEO_VILLAGE:
        cat = 'village'
    add(dict(uid='geo:' + p['n'], ds='geodata', id=p.get('sourceId') or ('geo:' + p['n']), rawid='geo:' + p['n'],
             name=p['n'], cat=cat, sub=p.get('k'), x=p['x'], z=p['z'], conf=p.get('quality'), me=None, role='poi',
             flags=[], quality=p.get('quality'), addr=p.get('address')))

def load(fn):
    return json.load(open(R3 + fn))

DS = {'lod': 'lodging-ctrip.json', 'fsc': 'food-shop-ctrip.json', 'od': 'open-data.json',
      'op': 'other-platforms.json', 'sv': 'streets-villages.json', 'ts': 'temples-sights.json'}
data = {k: load(v) for k, v in DS.items()}

LINE_IDS = {'osm:way/541482371', 'osm:way/595805093', 'osm:way/595923475'}
OD_REJECT = {
    'overture:d23eb6ed': 'enwiki copy ~1.04 km off (verifier)',
    'enwiki:Zhiyuan Temple': '~1.04 km off (verifier)',
    'enwiki:Shrine of Living Buddha': '~1.03 km off, BD-like shift, 187 m residual (verifier)',
    'wikidata:Q11074148': '慧居寺 1.2-1.6 km from Qunar/legacy; unsupported',
    'overture:a407d457': 'copy of wikidata Q11074148',
    'overture:7d107c04': '古拜經台 ~950 m W of Qunar/360 pair',
    'overture:c564b515': '观音峰 page pinned in town',
    'overture:538b6a9f': '天台索道 page pin 300 m from station',
    'overture:1496cb5b': '百歲宮 226 m south of OSM temple',
    'osm:way/610262587': 'OSM building tagged 百岁宫 580 m east (OSM error)',
    'overture:343a97ce': '天台景區 page pinned in town',
    'wikidata:Q4467982': 'Тяньчи (храм): identity unresolved',
    'overture:12d6515d': 'mountain-level page pinned in town',
}
OD_AREALABEL_PREFIX = ('overture:cd9c334b', 'overture:caa218ed', 'wikidata:Q1154854', 'osm:way/587047183',
                       'osm:relation/12746783', 'osm:relation/12746784', 'geonames:')
OD_LINE = {'osm:way/560008306'}

def od_role(e):
    i = e['id']
    if e['category'] == 'road' or i in OD_LINE:
        return 'road'
    if i in LINE_IDS:
        return 'line'
    if e.get('suspectedCrs') == 'BD-09':
        return 'rejected'
    if any(i == k or i.startswith(k + '-') or i.startswith(k + ' ') or (k.startswith(('osm:', 'wikidata:')) and i == k) for k in OD_REJECT):
        return 'rejected'
    if any(i.startswith(k) for k in OD_AREALABEL_PREFIX):
        return 'arealabel'
    return 'poi'

TS_SUB = {'hall/building', 'statue', 'ritual object (incense burner)'}
TS_WRONGPOS = {'qunar:47504029': '大古峰 point at 花台索道 station, 2.7 km from peak',
               'map360:9e6c29b23ade7d05': '芙蓉峰 point in town, 629 m from OSM peak',
               'map360:4420d95ae71aa99c': '小花台 point 759 m from Qunar/OSM 小花台'}

def canon(i):
    m = re.match(r'^(360map|map360|360):([0-9a-f]{16})$', i)
    return '360:' + m.group(2) if m else i

for k, d in data.items():
    for e in d['entries']:
        role, flags = 'poi', []
        if k == 'od':
            role = od_role(e)
        elif k == 'sv':
            if e['category'] == 'road':
                role = 'road'
            elif e['id'] in LINE_IDS:
                role = 'line'
            elif e['id'].startswith('derived:'):
                role = 'hull'
        elif k == 'ts':
            sc = e.get('subcategory')
            if sc in TS_SUB:
                role = 'subfeature'
            elif sc == 'area-label':
                role = 'arealabel'
        elif k == 'op':
            n = e['name']
            if e['category'] == 'sight' and (n.endswith('景区') or n in ('九华山风景区', '九华山')):
                role = 'arealabel'
        if k == 'op' and e.get('subcategory') == '索道/缆车站' and '索道店' in e['name']:
            flags.append('360 name override misfiled a (天台索道店) branch as a cableway station')
            e = dict(e, category='cafe' if '蜜雪' in e['name'] else 'lodging')
        if k == 'fsc' and e['name'] == '九华街':
            role = 'arealabel'
        add(dict(uid=k + '|' + e['id'], ds=k, id=canon(e['id']), rawid=e['id'], name=e['name'], cat=e['category'],
                 sub=e.get('subcategory'), x=e['local']['x'], z=e['local']['z'], conf=e.get('confidence'),
                 me=e.get('matchesExisting'), role=role, flags=flags, addr=e.get('address'),
                 sfk=e.get('sameFeatureKey'), cc=e.get('crossChecks')))

WRONG = {canon(k): v for k, v in TS_WRONGPOS.items()}
CLOSED = {canon(x['id']) for x in data['op'].get('closedOrMoved', [])}
for u, r in recs.items():
    if r['id'] in WRONG:
        r['role'] = 'rejected'; r['flags'].append(WRONG[r['id']])
    if r['id'] in CLOSED:
        r['role'] = 'rejected'; r['flags'].append('360 flag 该点已搬迁或关闭 (other-platforms closedOrMoved)')

GEO_ROLE = {'佛门戒石': ('rejected', 'no published position; removal recommended'),
            '景区检票口': ('unlocated', 'no published coordinate'),
            '天然睡佛': ('arealabel', 'landform label'),
            '闵园尼庵群': ('arealabel', 'area label'),
            '花台高空栈道': ('line', '1.7 km boardwalk')}
for n, (role, why) in GEO_ROLE.items():
    recs['geo:' + n]['role'] = role
    recs['geo:' + n]['flags'].append(why)

parent = {u: u for u in recs}
def find(u):
    while parent[u] != u:
        parent[u] = parent[parent[u]]
        u = parent[u]
    return u
links, relations, conflicts = [], [], []
def union(a, b, why):
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[rb] = ra
        links.append((a, b, why))

by_id = collections.defaultdict(list)
for u, r in recs.items():
    by_id[r['id']].append(u)
for i, us in by_id.items():
    for u in us[1:]:
        union(us[0], u, 'same-id')

GROUP = {'lodging': 'lodging', 'food': 'food', 'cafe': 'food', 'shop': 'shop', 'temple': 'rel', 'sight': 'rel',
         'nature': 'rel', 'transport': 'transport', 'parking': 'parking', 'service': 'service', 'village': 'village',
         'government': 'gov', 'education': 'edu', 'other': 'other', 'road': 'road'}
TEMPLE_SUFFIX = re.compile(r'(寺|庵|禅林|殿|院|宫|堂|阁|茅蓬|精舍|禅院|讲寺|莲社|塔|香炉|大钟)$')

def uid_of(key):
    us = by_id.get(canon(key))
    return us[0] if us else None
def compatible(a, b):
    return GROUP.get(a['cat']) == GROUP.get(b['cat'])

LOOSE = {'360map:557154ba0f6b90b0'}
geo_names = {p['n'] for p in G['places']}
for u, r in list(recs.items()):
    me = r.get('me')
    if not me or r['role'] in ('road', 'line', 'hull'):
        continue
    m = re.search(r'(ctrip(?:-restaurant|-shop)?:\d+)', me)
    tgt = uid_of(m.group(1)) if m else ('geo:' + me if me in geo_names else None)
    if not tgt:
        continue
    t = recs[tgt]
    d = dist(r, t)
    legacy = (t.get('quality') or '').startswith('legacy')
    lim = 700 if legacy else (120 if GROUP.get(r['cat']) in ('lodging', 'food', 'shop') else 150)
    if r['rawid'] in LOOSE or not compatible(r, t) or d > lim:
        relations.append((u, tgt, 'matchesExisting kept as relation', round(d)))
        continue
    if r['role'] == 'rejected':
        continue
    union(tgt, u, 'matchesExisting')

for lr in data['ts']['legacyResolution']:
    b = lr.get('bestSourceId')
    if b and '#' not in b and uid_of(b):
        union('geo:' + lr['name'], uid_of(b), 'legacyResolution')

VP = [('ts|qunar:9599665', 'ts|map360:c8fbfe04e1d994a0'), ('ts|qunar:8670571', 'ts|map360:39ed5b7ab5cbfaaa'),
      ('ts|map360:f3e0ac69ac818a8f', 'ts|map360:9d250f22525545c0'), ('ts|qunar:57093100', 'ts|map360:caa52e6132f9f2b6'),
      ('ts|qunar:721683', 'geo:天台禅寺'), ('ts|map360:6487d06abd32b979', 'geo:凤凰松车站'),
      ('ts|qunar:47337482', 'geo:虎形山车站'),
      ('sv|360:28011ee09d787589', 'sv|360:2f1d35efb0d2127e'), ('sv|360:28011ee09d787589', 'sv|360:ad600b4b310f2ad7'),
      ('sv|360:351ffe142effbcd3', 'sv|360:e7a4ceca03c852b0')]
vop = load('verify-other-platforms.json')
for dup in vop['duplicates']:
    t = dup.get('type', '')
    if t.startswith('within-file') and 'ids' in dup:
        for a, b in zip(dup['ids'], dup['ids'][1:]):
            VP.append(('op|' + a, 'op|' + b))
    elif t.startswith('fliggy'):
        for a, b, _ in dup['pairs']:
            VP.append(('op|' + a, 'op|' + b))
    elif t == 'geodata-unmarked':
        VP.append(('op|' + dup['id'], 'geo:' + dup['geodata']))
for a, b in VP:
    if a in recs and b in recs:
        ga, gb = GROUP.get(recs[a]['cat']), GROUP.get(recs[b]['cat'])
        if ga == gb or (a.startswith('op|360map') and b.startswith('op|360map') and {ga, gb} <= {'lodging', 'food'}):
            union(a, b, 'verifier-listed')
        else:
            relations.append((a, b, 'verifier pair across function', round(dist(recs[a], recs[b]))))

sfk = collections.defaultdict(list)
for u, r in recs.items():
    if r['ds'] == 'od' and r['role'] == 'poi' and r.get('sfk'):
        sfk[r['sfk']].append(u)
for k, us in sfk.items():
    for a, b in itertools.combinations(us, 2):
        if dist(recs[a], recs[b]) <= 150:
            union(a, b, 'sameFeatureKey')

for u, r in recs.items():
    if r['ds'] != 'ts' or not r.get('cc') or r['role'] == 'rejected':
        continue
    for c in r['cc']:
        t = uid_of(c['id'])
        if t and recs[t]['role'] != 'rejected' and c['distanceMetres'] <= 80 and compatible(r, recs[t]):
            union(u, t, 'crossCheck<=80m')

VAR = [('祗', '祇'), ('只园', '祇园'), ('祈园', '祇园'), ('月身宝殿', '肉身宝殿'), ('月身殿', '肉身殿'), ('肉身殿', '肉身宝殿'),
       ('凤行', '凤形'), ('风行', '凤形'), ('虎型', '虎形'), ('只民', '祇民'), ('旃檀林', '旃檀禅林'), ('萬', '万'), ('寶', '宝'),
       ('歲', '岁'), ('園', '园'), ('禪', '禅'), ('華', '华'), ('龍', '龙'), ('臺', '台'), ('經', '经'), ('觀', '观'), ('襌', '禅'),
       ('無', '无'), ('見', '见'), ('雲', '云'), ('門', '门'), ('飯', '饭'), ('館', '馆'), ('樓', '楼'), ('閣', '阁'), ('峯', '峰'),
       ('衹', '祇'), ('喬', '乔')]
PREFIX = re.compile(r'^(安徽省?|池州市?|青阳县?|九华山风景区|九华山景区|九华山|九华街景区|九华街|风景区|景区|天台景区|天台|花台景区|闵园景区|九华镇|-|·|\s)+')
BIZSUF = re.compile(r'(精品民宿|民宿酒店|主题酒店|度假酒店|精品酒店|大酒店|酒店|民宿|客栈|宾馆|山庄|农家乐|农庄|山居|公寓|旅社|旅馆|招待所|饭店|餐厅|餐馆|酒楼|酒家|土菜馆|菜馆|食府|小吃|面馆|私房菜|客房|住宿|素食馆|素食|农家菜|家常菜)$')
BRANCH = re.compile(r'[一-鿿0-9]{1,8}(分店|店)$')
GENERIC = set(('大雄宝殿 地藏殿 地藏宝殿 观音殿 观音宝殿 客堂 斋堂 钟楼 鼓楼 山门 山门殿 天王殿 藏经楼 念佛堂 禅堂 放生池 香炉 大钟 方丈 '
               '寮房 僧寮 功德堂 弥勒殿 灵官殿 伽蓝殿 药师殿 三圣殿 法堂 祖师殿 玉佛殿 财神殿 停车场 售票处 厕所 公共厕所 游客中心 乘车处 大殿 '
               '圆通殿 韦驮殿 韦驮宝殿 文殊殿 普贤殿 接引殿 华严殿 毗卢殿 万佛楼 云水寮 海会寮 银杏树 莲花池 古塔 塔婆 滴水观音 一线天 摩崖石刻 '
               '石刻 观景台 凉亭 茶园 生态茶园 竹海 瀑布 小卖部 超市 便利店 中国移动 中国电信 中国联通 中国邮政 农业银行 建设银行 工商银行 '
               '邮政储蓄银行 充电站 加油站 楞严坛 华严坛 净土坛 诸经坛 大坛 弥勒佛 弥勒佛像 地藏王化身像 观音洞').split())

def norm(n):
    s = re.sub(r'[\(（【\[][^\)）】\]]*[\)）】\]]', '', n)
    for a, b in VAR:
        s = s.replace(a, b)
    s = s.replace('·', '').replace(' ', '').replace('　', '')
    prev = None
    while prev != s:
        prev = s
        s = PREFIX.sub('', s)
    return s.strip('-·')

def core(n, grp):
    s = norm(n)
    if grp in ('lodging', 'food', 'shop'):
        s = re.sub(r'^(花筑|池州|九华)', '', s)
        prev = None
        while prev != s:
            prev = s
            t = BIZSUF.sub('', s)
            if len(t) >= 2: s = t
            t = BRANCH.sub('', s)
            if len(t) >= 2 and t != s and not t.endswith('宝殿'): s = t
    return s

def names_match(a, b, grp):
    ca, cb = core(a['name'], grp), core(b['name'], grp)
    if not ca or not cb:
        return False, ca, cb
    if ca == cb:
        return True, ca, cb
    sh, lo = sorted((ca, cb), key=len)
    return (len(sh) >= 2 and sh in lo and len(sh) / len(lo) >= 0.6), ca, cb

TH = {'lodging': 80, 'food': 80, 'shop': 60, 'rel': 150, 'transport': 60, 'parking': 40, 'service': 40,
      'village': 150, 'gov': 60, 'edu': 60, 'other': 40}
POSS = {'lodging': 300, 'food': 300, 'shop': 300, 'rel': 1000, 'transport': 400, 'parking': 200, 'service': 200,
        'village': 800, 'gov': 300, 'edu': 300, 'other': 200}

cand = [u for u, r in recs.items() if r['role'] in ('poi', 'subfeature', 'arealabel', 'rejected', 'unlocated')]
cell = collections.defaultdict(list)
for u in cand:
    cell[(int(recs[u]['x'] // 500), int(recs[u]['z'] // 500))].append(u)
possible = []
for u in cand:
    a = recs[u]
    cx, cz = int(a['x'] // 500), int(a['z'] // 500)
    for dx in (-2, -1, 0, 1, 2):
        for dz in (-2, -1, 0, 1, 2):
            for v in cell.get((cx + dx, cz + dz), []):
                if v <= u:
                    continue
                b = recs[v]
                d = dist(a, b)
                if not compatible(a, b):
                    if {GROUP.get(a['cat']), GROUP.get(b['cat'])} == {'village', 'rel'} and norm(a['name']) == norm(b['name']) and d <= 30:
                        union(u, v, 'fuzzy exact name village/place<=30m')
                    continue
                grp = GROUP.get(a['cat'])
                if d > POSS.get(grp, 200):
                    continue
                ok, ca, cb = names_match(a, b, grp)
                if not ok:
                    continue
                generic = ca in GENERIC or cb in GENERIC or len(min(ca, cb, key=len)) < 2
                if grp == 'rel' and bool(TEMPLE_SUFFIX.search(ca)) != bool(TEMPLE_SUFFIX.search(cb)):
                    relations.append((u, v, 'temple/hall vs place (name contained)', round(d)))
                    continue
                if ('下院' in a['name']) != ('下院' in b['name']):
                    continue
                lim = 30 if generic else TH.get(grp, 40)
                if not generic and ca == cb:
                    if grp in ('lodging', 'food', 'shop'):
                        if a['ds'] == 'lod' and b['ds'] == 'lod':
                            lim = 30
                        elif a['ds'] == b['ds']:
                            lim = 100
                        else:
                            lim = 250
                    elif grp in ('parking', 'transport'):
                        lim = 100
                    elif grp == 'rel' and lim < d <= 1000 and not (a['rawid'].startswith('osm:') and b['rawid'].startswith('osm:')):
                        union(u, v, 'same-name identity, position conflict')
                        conflicts.append((u, v, round(d)))
                        continue
                if 'rejected' in (a['role'], b['role']) or 'unlocated' in (a['role'], b['role']):
                    if d <= max(lim, 150):
                        union(u, v, 'fuzzy identity (one side rejected/unlocated)')
                    continue
                if d <= lim:
                    union(u, v, 'fuzzy name')
                elif not generic:
                    possible.append((u, v, grp, round(d)))

clusters = collections.defaultdict(list)
for u in recs:
    clusters[find(u)].append(u)

def pos_rank(r):
    if r['ds'] == 'geodata':
        q = r.get('quality') or ''
        return 0 if q == 'mapped' else (4 if q in ('converted_listing', 'overture') else 20)
    if r['ds'] in ('od', 'sv') and r['rawid'].startswith('osm:'): return 1
    if r['ds'] == 'ts': return 2 if r['conf'] == 'high' else 3
    if r['ds'] in ('lod', 'fsc'): return 4
    if r['ds'] == 'op': return 5
    return 6
CAT_PRI = {'geodata': 0, 'sv': 1, 'ts': 2, 'lod': 3, 'fsc': 4, 'od': 5, 'op': 6}
LEGACY_BEST = {lr['name']: canon(lr['bestSourceId']) for lr in data['ts']['legacyResolution']
               if lr.get('bestSourceId') and '#' not in lr['bestSourceId']}

def family(r):
    if r['ds'] == 'geodata':
        return {'mapped': 'osm', 'converted_listing': 'ctrip', 'overture': 'overture'}.get(r.get('quality'), 'legacy')
    i = r['rawid']
    if r['ds'] in ('lod', 'fsc'): return 'ctrip'
    if i.startswith(('360map:', 'map360:', '360:')): return '360'
    for p in ('qunar', 'osm', 'fliggy', 'overture', 'wikidata', 'enwiki', 'geonames'):
        if i.startswith(p + ':'): return p
    return r['ds']

out = []
for root, us in clusters.items():
    ms = [recs[u] for u in us]
    roles = {m['role'] for m in ms}
    if roles <= {'rejected'}:
        role = 'rejected'
    elif 'road' in roles:
        role = 'road'
    elif 'line' in roles and not any(m['role'] == 'poi' and m['ds'] != 'op' for m in ms):
        role = 'line'
    elif 'line' in roles and any(m['ds'] == 'geodata' and m['role'] == 'line' for m in ms):
        role = 'line'
    elif 'hull' in roles and len(ms) == 1:
        role = 'hull'
    elif 'poi' in roles:
        nongeo_poi_specific = all(m['role'] in ('subfeature', 'rejected') or m['ds'] == 'op' for m in ms)
        if 'subfeature' in roles and not any(m['ds'] == 'geodata' for m in ms) and nongeo_poi_specific:
            role = 'subfeature'
        elif 'arealabel' in roles and not any(m['ds'] == 'geodata' and m['role'] == 'poi' for m in ms) and \
                all(m['role'] in ('arealabel', 'rejected') or m['ds'] == 'op' for m in ms):
            role = 'arealabel'
        else:
            role = 'poi'
    else:
        role = next(r for r in ('unlocated', 'subfeature', 'arealabel', 'line', 'hull') if r in roles)
    placeable = [m for m in ms if m['role'] not in ('rejected', 'unlocated')]
    lb = [LEGACY_BEST[m['name']] for m in ms if m['ds'] == 'geodata' and m['name'] in LEGACY_BEST]
    lbm = [m for m in placeable if lb and m['id'] == lb[0]]
    best = lbm[0] if lbm else (sorted(placeable, key=pos_rank)[0] if placeable else ms[0])
    cat = sorted(ms, key=lambda m: CAT_PRI.get(m['ds'], 9))[0]['cat']
    pts = [m for m in placeable if not (m['ds'] == 'geodata' and (m.get('quality') or '').startswith('legacy'))]
    spread = max((dist(a, b) for a, b in itertools.combinations(pts, 2)), default=0)
    geo = [m for m in ms if m['ds'] == 'geodata']
    fams = sorted({family(m) for m in ms if m['role'] != 'rejected'} - {'legacy'})
    out.append(dict(role=role, cat=cat, name=best['name'], x=round(best['x'], 1), z=round(best['z'], 1),
                    posFrom=best['uid'], members=sorted(us), ds=sorted({m['ds'] for m in ms}), families=fams,
                    spread=round(spread), existing=[g['name'] for g in geo],
                    legacyMove=[(g['name'], round(dist(g, best))) for g in geo
                                if (g.get('quality') or '').startswith('legacy') and best['ds'] != 'geodata' and dist(g, best) > 30]))

def nm(u):
    r = recs[u]
    return '%s [%s]' % (r['name'], r['rawid'])

poi = [c for c in out if c['role'] == 'poi']
lod_c = [c for c in poi if c['cat'] == 'lodging']
food_c = [c for c in poi if c['cat'] in ('food', 'cafe')]
fc = {}
for a, b, d in conflicts:
    ra, rb = recs[a], recs[b]
    if 'rejected' in (ra['role'], rb['role']):
        continue
    if any(r['ds'] == 'geodata' and (r.get('quality') or '').startswith('legacy') for r in (ra, rb)):
        continue
    key = tuple(sorted((ra['id'], rb['id'])))
    if key[0] != key[1] and key not in fc:
        fc[key] = (nm(a), nm(b), d)
pb = {}
for a, b, g, d in possible:
    key = tuple(sorted((recs[a]['id'], recs[b]['id'])))
    if key[0] != key[1] and key not in pb and find(a) != find(b):
        pb[key] = (nm(a), nm(b), g, d)

ADDR = re.compile(r'(灯塔新村|白马新村|凤形新村|凤行新村|化城路|芙蓉路|神光岭路?|百岁路|上闵园|中闵园|下闵园|白云新村|龙池路|天台路|祇民村|衹民村|祗民村)(\d+)')
def addr_key(r):
    m = ADDR.search((r.get('addr') or '').replace('凤行', '凤形').replace('衹', '祗'))
    return (m.group(1), m.group(2)) if m else None
ck = collections.defaultdict(list)
for c in lod_c:
    for u in c['members']:
        if recs[u]['ds'] == 'lod' and addr_key(recs[u]):
            ck[addr_key(recs[u])].append(recs[u])
only360 = [c for c in lod_c if 'op' in c['ds'] and 'lod' not in c['ds'] and 'geodata' not in c['ds']]
same_addr, ex = 0, []
for c in only360:
    hit = False
    for u in c['members']:
        r = recs[u]
        if r['ds'] != 'op':
            continue
        k = addr_key(r)
        near = [q['name'] for q in ck.get(k, []) if dist(r, q) <= 60] if k else []
        if near:
            hit = True
            if len(ex) < 8:
                ex.append((r['name'], r['addr'], near))
    same_addr += hit

res = dict(
    rawCounts={k: len(v['entries']) for k, v in data.items()} | {'geodata': len(G['places'])},
    roleCounts=dict(collections.Counter(c['role'] for c in out)),
    poiTotal=len(poi),
    poiByCategory=dict(collections.Counter(c['cat'] for c in poi).most_common()),
    newPoiByCategory=dict(collections.Counter(c['cat'] for c in poi if not c['existing']).most_common()),
    poiWithExistingGeodata=sum(1 for c in poi if c['existing']),
    poiByIndependentFamilies=dict(collections.Counter(len(c['families']) for c in poi)),
    poiByCategoryConfirmed2plus=dict(collections.Counter(c['cat'] for c in poi if len(c['families']) >= 2).most_common()),
    poiSingleFamily=dict(collections.Counter(c['cat'] + '|' + (c['families'][0] if c['families'] else '-') for c in poi if len(c['families']) < 2).most_common()),
    lodging=dict(total=len(lod_c), ctripAnd360=sum(1 for c in lod_c if 'lod' in c['ds'] and 'op' in c['ds']),
                 ctripOnly=sum(1 for c in lod_c if 'lod' in c['ds'] and 'op' not in c['ds']),
                 only360=len(only360), only360SameStreetNumberAsCtripWithin60m=same_addr, examples=ex),
    food=dict(total=len(food_c), ctripAnd360=sum(1 for c in food_c if 'fsc' in c['ds'] and 'op' in c['ds']),
              ctripOnly=sum(1 for c in food_c if 'fsc' in c['ds'] and 'op' not in c['ds']),
              only360=sum(1 for c in food_c if 'op' in c['ds'] and 'fsc' not in c['ds'])),
    positionConflicts=sorted(fc.values(), key=lambda t: -t[2]),
    possibleNotMerged=sorted(pb.values(), key=lambda t: t[3]),
    relations=sorted({(nm(a), nm(b), w, d) for a, b, w, d in relations}, key=lambda t: t[3]),
    legacyMoves=[(c['name'], c['legacyMove'], c['posFrom']) for c in poi if c['legacyMove']],
    rejected=[(c['name'], [nm(u) for u in c['members']]) for c in out if c['role'] == 'rejected'],
    arealabels=[c['name'] for c in out if c['role'] == 'arealabel'],
    lines=[c['name'] for c in out if c['role'] == 'line'],
    unlocated=[c['name'] for c in out if c['role'] == 'unlocated'],
    bigSpread=[(c['name'], c['cat'], c['spread']) for c in sorted(poi, key=lambda c: -c['spread'])
               if c['spread'] > (100 if c['cat'] in ('lodging', 'food', 'cafe', 'shop') else 200)],
    linkReasons=dict(collections.Counter(w for a, b, w in links)),
)
records = {u: {k: v for k, v in r.items() if k not in ('cc',)} for u, r in recs.items()}
json.dump(dict(summary=res, clusters=out, records=records), open(OUT, 'w'), ensure_ascii=False, indent=1)
print(json.dumps({k: res[k] for k in ('rawCounts', 'roleCounts', 'poiTotal', 'poiByCategory', 'newPoiByCategory',
                                       'poiWithExistingGeodata', 'poiByIndependentFamilies', 'poiByCategoryConfirmed2plus',
                                       'lodging', 'food', 'linkReasons')}, ensure_ascii=False))

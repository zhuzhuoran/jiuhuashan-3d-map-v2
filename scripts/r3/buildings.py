"""Give every building a documented look: storeys, wall/roof colour, horse-head gables, eaves, shopfronts.

Inputs: site/data/geodata.json (after merge.py), site/data/terrain.json (after terrain.py),
research/r3/architecture-town.json (area rules, verified in verify-architecture-town.json) and
research/r3/architecture-temples.json (per-temple colours). Nothing here is surveyed per building: each
building records the area rule and certainty that produced its look (styleRule / styleCertainty), and a
deterministic per-building random choice within the documented ranges (seeded by its id), so reruns are stable.
Verifier corrections applied: main-road typical storeys 3 (not 4); yellow walls only where observed per temple.
"""
import base64, hashlib, json, math, struct, collections
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
G = json.loads((ROOT / 'site/data/geodata.json').read_text())
M = json.loads((ROOT / 'site/data/terrain.json').read_text())
W, D, N = M['W'], M['D'], M['N']
H = struct.unpack('<' + 'H' * N * N, base64.b64decode(M['h']))


def height(x, z):
    u = min(N - 1.001, max(0, (x + W / 2) / W * (N - 1))); v = min(N - 1.001, max(0, (z + D / 2) / D * (N - 1)))
    i, j = int(u), int(v); a, b = u - i, v - j
    return ((H[j * N + i] * (1 - a) + H[j * N + i + 1] * a) * (1 - b) + (H[(j + 1) * N + i] * (1 - a) + H[(j + 1) * N + i + 1] * a) * b) / 4


def rng(key):
    h = int(hashlib.sha256(str(key).encode()).hexdigest()[:12], 16)
    state = [h]
    def r():
        state[0] = (state[0] * 6364136223846793005 + 1442695040888963407) % (1 << 64)
        return (state[0] >> 11) / float(1 << 53)
    return r


def pick(r, weights):
    t, acc = r(), 0
    for k, w in weights.items():
        acc += w
        if t <= acc:
            return k
    return list(weights)[-1]


COL = {'white': '#F0EEE8', 'weathered': '#D8D6CF', 'beige': '#E4D9C4', 'tile': '#EAEAE6', 'ochre': '#D8A035', 'red': '#9A3A2C',
       # 小青瓦 'grey': researched #4B4E52 reads black under the scene lighting, so it is lightened for the renderer.
       'grey': '#6A6F72', 'brown': '#8A4B35', 'terracotta': '#B4623F', 'goldGlaze': '#D9A93A', 'maroonGlaze': '#7A2E26',
       'orangeGlaze': '#C0582E', 'greenGlaze': '#4F7A6A', 'iron': '#3D4141', 'copper': '#8C6A3E', 'bronze': '#8E6B3A'}
# Area rules (research/r3/architecture-town.json; storeys after verifier fix). Values are probabilities.
RULES = {
    'oldStreet': dict(levels={1: .15, 2: .55, 3: .30}, roof={'grey': .6, 'brown': .4}, wall={'white': .6, 'weathered': .4},
                      horse=.75, eave=.65, pent=.6, shop=1.0, balcony=0, hip=.25, lattice=True,
                      rule='九华街 老街 / 化城广场: 1–3 层白墙，灰或褐红小青瓦，马头墙，木构店面与披檐', cert='observed'),
    'mainRoad': dict(levels={2: .15, 3: .5, 4: .28, 5: .07}, roof={'grey': .65, 'brown': .25, 'terracotta': .1},
                     wall={'white': .75, 'weathered': .15, 'beige': .1}, horse=.55, eave=.85, pent=.35, shop=.55, balcony=.25, hip=.4,
                     lattice=False, rule='化城路/芙蓉路 等干道两侧宾馆餐饮: 2–5 层（常见 3 层）白墙坡屋顶，深出檐，招牌与灯笼', cert='observed'),
    'xincun': dict(levels={2: .2, 3: .5, 4: .25, 5: .05}, roof={'grey': .5, 'brown': .3, 'terracotta': .2},
                   wall={'white': .65, 'tile': .2, 'weathered': .15}, horse=.4, eave=.45, pent=.4, shop=0, balcony=.45, hip=.45,
                   lattice=False, rule='山坡新村民宿: 2–5 层（常见 3 层）白墙，约半数红褐瓦，阳台、披檐与屋顶小阁', cert='observed'),
    'minyuan': dict(levels={1: .25, 2: .55, 3: .2}, roof={'grey': .55, 'brown': .45}, wall={'white': .8, 'weathered': .2},
                    horse=.5, eave=.4, pent=.2, shop=0, balcony=.05, hip=.2, lattice=True,
                    rule='闵园: 1–3 层白墙褐瓦、马头墙，天井院落（规划要求低于 3 层）', cert='documented'),
    'rural': dict(levels={1: .3, 2: .55, 3: .15}, roof={'grey': .6, 'brown': .4}, wall={'white': .7, 'weathered': .3},
                  horse=.3, eave=.4, pent=.15, shop=0, balcony=.1, hip=.2, lattice=False,
                  rule='山间散落民居: 1–3 层白墙坡屋顶（按规划居民点 1–2 层为主推断）', cert='inferred'),
    'tiantai': dict(levels={1: .7, 2: .3}, roof={'grey': 1}, wall={'white': 1}, horse=0, eave=.6, pent=0, shop=0, balcony=0, hip=.3,
                    lattice=True, rule='天台山顶服务建筑: 1–2 层白墙灰瓦，红木柱檐廊（推断）', cert='inferred'),
}
# Temples: documented/observed colours (research/r3/architecture-temples.json + verifier fixes).
TEMPLE = {
    '化城寺': ('white', 'grey', True, 'observed: 粉墙、青灰瓦、硬山马头墙'),
    '祇园寺': ('ochre', 'goldGlaze', False, 'observed: 黄墙；山门与大雄宝殿金黄琉璃瓦（documented）'),
    '肉身宝殿': ('red', 'iron', False, 'documented: 红墙、铁瓦重檐歇山；两侧配殿黄墙（observed）'),
    '百岁宫': ('white', 'grey', False, 'documented: 白墙灰瓦、依崖五层整体楼'),
    '旃檀禅林': ('ochre', 'maroonGlaze', False, 'observed: 新殿黄墙、紫红琉璃重檐歇山'),
    '上禅堂': ('ochre', 'grey', False, 'observed: 黄墙、灰瓦'),
    '天台禅寺': ('white', 'grey', False, 'observed: 红色木构、白墙、灰瓦'),
    '古拜经台': ('ochre', 'orangeGlaze', False, 'observed: 黄墙、橙红琉璃瓦（2010/2024 照片）'),
    '天池古庵': ('ochre', 'grey', False, 'observed: 黄墙、灰瓦'),
    '天池寺': ('ochre', 'grey', False, 'observed: 黄墙、灰瓦'),
    '五百罗汉堂': ('white', 'greenGlaze', False, 'secondary: 粉墙、碧瓦'),
    '大觉禅寺': ('white', 'copper', False, 'secondary: 铜瓦宫殿式'),
    '通慧禅林': ('white', 'grey', True, 'documented: 硬山、青灰筒瓦'),
    '百岁宫下院': ('white', 'brown', True, 'secondary: 白墙褐瓦、马头墙'),
    '慧居寺': ('ochre', 'goldGlaze', False, 'inferred: 1997 年重建宫殿式殿宇（颜色未见文献）'),
}
places = G['places']
placeByName = {p['n']: p for p in places}
hc = next(p for p in places if p['n'] == '化城寺')
temple_pts = [p for p in places if p['category'] == 'temple' and (p['n'] in TEMPLE or p.get('shortName') in TEMPLE)]
minyuan_pts = [p for p in places if p['n'] in ('上闵园', '中闵园', '下闵园', '闵园', '闵园社区')]
drive = [r for r in G['roads'] if r['kind'] in ('primary', 'secondary', 'tertiary', 'service', 'residential', 'unclassified')]
walk = [r for r in G['roads'] if r['kind'] in ('footway', 'path', 'steps', 'pedestrian')]


def seg(px, pz, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    t = max(0, min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / (dx * dx + dz * dz or 1)))
    return math.hypot(px - a[0] - t * dx, pz - a[1] - t * dz)


def road_dist(x, z, roads):
    best = 1e9
    for r in roads:
        pts = r['pts']
        for k in range(1, len(pts)):
            a, b = pts[k - 1], pts[k]
            if min(a[0], b[0]) - 40 > x or max(a[0], b[0]) + 40 < x or min(a[1], b[1]) - 40 > z or max(a[1], b[1]) + 40 < z:
                continue
            best = min(best, seg(x, z, a, b))
    return best


def area_of(b, cx, cz):
    d_hc = math.hypot(cx - hc['x'], cz - hc['z'])
    zone = min(places, key=lambda p: math.hypot(p['x'] - cx, p['z'] - cz) if p.get('quality') == 'mapped' else 1e9).get('zone', '')
    if '天台' in zone and height(cx, cz) > 1000:
        return 'tiantai'
    if any(math.hypot(p['x'] - cx, p['z'] - cz) < 380 for p in minyuan_pts) or zone == '闵园-凤凰松':
        return 'minyuan'
    if d_hc < 190:
        return 'oldStreet'
    if d_hc < 1300:
        return 'mainRoad' if road_dist(cx, cz, drive) < 16 else 'xincun'
    return 'rural'


# 3D-GloBFP (Che et al. 2024, CC BY 4.0) gives an ML height per footprint. Its absolute values sit near the
# regional mean (~7 m) and under-read the 3-4 storey guesthouses seen in photos, so it is used only to RANK
# buildings within an area; storey counts still follow the photo/document distribution of that area.
GLOBFP = ROOT / 'research/r4/globfp-clip.json'
gheight = {}
if GLOBFP.exists():
    from shapely.geometry import Polygon
    from shapely.strtree import STRtree
    gf = json.loads(GLOBFP.read_text())
    gpolys, ghs = [], []
    for f in gf['features']:
        pts = f['pts'][:f['parts'][1]] if len(f['parts']) > 1 else f['pts']
        poly = Polygon([((lo - 117.8115) * 95950, (30.482 - la) * 110900) for lo, la in pts])
        gpolys.append(poly if poly.is_valid else poly.buffer(0)); ghs.append(f['rec'][0])
    gtree = STRtree(gpolys)
    for b in G['buildings']:
        bp = Polygon(b['ring'])
        best = max(((bp.intersection(gpolys[i]).area / (bp.union(gpolys[i]).area or 1), i) for i in gtree.query(bp)), default=(0, None))
        if best[0] >= .3:
            gheight[b['id']] = round(ghs[best[1]], 2)
pre_area = {b['id']: area_of(b, *b['center']) for b in G['buildings'] if b['kind'] != 'temple'}
ranked = collections.defaultdict(list)
for bid, h in gheight.items():
    if bid in pre_area:
        ranked[pre_area[bid]].append((h, bid))
gq = {}
for area, lst in ranked.items():
    lst.sort()
    for k, (h, bid) in enumerate(lst):
        gq[bid] = (k + .5) / len(lst)


def quantile_level(weights, q):
    acc = 0
    for k, w in weights.items():
        acc += w
        if q <= acc:
            return k
    return list(weights)[-1]


GLAZED = {'goldGlaze', 'maroonGlaze', 'orangeGlaze', 'greenGlaze', 'copper'}
owner_max = collections.defaultdict(float)
for b in G['buildings']:
    o = b.get('precinct')
    if o:
        owner_max[o] = max(owner_max[o], b['area'])
stats = collections.Counter()
for b in G['buildings']:
    ring = b['ring']
    hs = [height(x, z) for x, z in ring]
    b['base'] = round(min(hs) if b['osmId'] == 541482372 else sorted(hs)[int((len(hs) - 1) * .7)], 2)
    cx, cz = b['center']
    r = rng(b['id'])
    # Temple ownership: mapped precinct, or a temple-kind building within 45 m of a styled temple point.
    owner = b.get('precinct') or None
    if not owner:
        near = min(temple_pts, key=lambda p: math.hypot(p['x'] - cx, p['z'] - cz), default=None)
        if near and math.hypot(near['x'] - cx, near['z'] - cz) < (60 if b['kind'] == 'temple' else 28):
            owner = near.get('shortName') if near.get('shortName') in TEMPLE else near['n']
            b['templeGuess'] = owner
    # Frontage: the ring edge closest to any road/footway; its distance decides street-facing details.
    best = (1e9, 0)
    for i in range(len(ring)):
        a, c = ring[i], ring[(i + 1) % len(ring)]
        if math.dist(a, c) < 2.5:
            continue
        mx, mz = (a[0] + c[0]) / 2, (a[1] + c[1]) / 2
        d = min(road_dist(mx, mz, drive), road_dist(mx, mz, walk) + 3)
        best = min(best, (d, i))
    b['front'], b['frontDist'] = best[1], round(best[0], 1) if best[0] < 1e8 else None
    if owner in TEMPLE:
        wall, roof, horse, why = TEMPLE[owner]
        b.update(wallColor=COL[wall], roofColor=COL[roof] if b.get('roofColor') != 'gold' or roof != 'grey' else COL['goldGlaze'],
                 horseHead=horse and b['width'] > 6, eave=.9, pentEave=False, shopfront=False, balcony=False, hip=not horse,
                 lattice=True, style='temple', styleRule=f'{owner}: {why}', styleCertainty=why.split(':')[0])
        if roof in GLAZED and owner_max.get(owner) and b['area'] < .55 * owner_max[owner]:
            # Only gates/main halls are documented as glazed; 客堂/斋堂/寮房 are 民居式 (grey tile, inferred).
            b['roofColor'] = COL['grey']
            b['styleRule'] += '；较小的附属建筑按民居式灰瓦处理（推断）'
            b['hip'] = False; b['horseHead'] = b['width'] > 6
        if owner == '肉身宝殿' and b['area'] < 250:  # side halls on the terrace
            b['wallColor'] = COL['ochre']
        stats['temple:' + owner] += 1
        continue
    if b['kind'] == 'temple':
        b.update(wallColor=COL['white'], roofColor=COL['goldGlaze'] if b.get('roofColor') == 'gold' else COL['grey'], horseHead=False,
                 eave=.9, pentEave=False, shopfront=False, balcony=False, hip=True, lattice=True, style='temple',
                 styleRule='寺院建筑（未见逐栋颜色资料，按寺院范围通用样式）', styleCertainty='inferred')
        stats['temple:generic'] += 1
        continue
    area = pre_area.get(b['id']) or area_of(b, cx, cz)
    R = RULES[area]
    levels = quantile_level(R['levels'], gq[b['id']]) if b['id'] in gq else pick(r, R['levels'])
    if b['area'] < 35: levels = 1
    elif b['area'] < 60: levels = min(levels, 2)
    elif b['area'] > 650 and area in ('mainRoad', 'xincun'): levels = max(levels, 3)
    biz = b.get('businesses') or []
    has_shop = any(x['category'] in ('food', 'shop') for x in biz)
    front_ok = b['frontDist'] is not None and b['frontDist'] < (7 if area == 'oldStreet' else 10)
    shop = (area == 'oldStreet' and front_ok) or (has_shop and front_ok) or (area == 'mainRoad' and front_ok and r() < R['shop'])
    b.update(levels=levels, wallHeight=round(levels * 3.1 + .35, 2),
             roofColor=COL[pick(r, R['roof'])], wallColor=COL[pick(r, R['wall'])],
             horseHead=b['width'] > 6 and r() < R['horse'], eave=R['eave'], pentEave=r() < R['pent'] and levels > 1,
             shopfront=bool(shop), balcony=levels > 1 and r() < R['balcony'], hip=r() < R['hip'], lattice=R['lattice'],
             lanterns=bool(shop or any(x['category'] == 'hotel' for x in biz)) and r() < .7,
             rooftopRoom=area == 'xincun' and levels >= 3 and r() < .2, style=area, styleRule=R['rule'], styleCertainty=R['cert'])
    b['roofRise'] = round(min(4.2, max(1.3, b['depth'] * (.2 if b['hip'] else .24))), 2)
    b['heightQuality'] = 'area_rule_ranked_by_3d_globfp' if b['id'] in gq else 'area_rule'
    if b['id'] in gheight:
        b['globfpHeight'] = gheight[b['id']]
        b['styleRule'] += '；楼层数按 3D-GloBFP 估算高度在本片区内的高低排序，对应到照片所见的层数分布'
    stats[area] += 1

G['version'] = G['version'].split('+')[0] + '+styled'
G['stats']['buildingStyles'] = dict(stats)
G['stats']['globfpMatched'] = len(gheight)
G['stats']['levelsRankedByGlobfp'] = sum(1 for b in G['buildings'] if b.get('heightQuality') == 'area_rule_ranked_by_3d_globfp')
G['styleSources'] = {'town': 'research/r3/architecture-town.json', 'temples': 'research/r3/architecture-temples.json',
                     'verification': ['research/r3/verify-architecture-town.json', 'research/r3/verify-architecture-temples.json'],
                     'note': '逐栋外观未经实测：按公开规划文件、照片观察得到的片区规律分配，并按建筑 ID 固定随机，结果可复现。'}
(ROOT / 'site/data/geodata.json').write_text(json.dumps(G, ensure_ascii=False, separators=(',', ':')))
# GIS export keeps the round-3 attributes (ODbL; supplementary roofprints marked by positionQuality).
KEEP = ('id', 'osmId', 'name', 'precinct', 'kind', 'center', 'width', 'depth', 'area', 'base', 'wallHeight', 'levels', 'roofRise',
        'roofColor', 'wallColor', 'horseHead', 'shopfront', 'style', 'styleRule', 'styleCertainty', 'heightQuality', 'positionQuality', 'source')
feats = []
for b in G['buildings']:
    ring = [[round(117.8115 + x / 95950., 8), round(30.482 - z / 110900., 8)] for x, z in b['ring']]
    props = {k: b.get(k) for k in KEEP}
    props['businesses'] = [x['n'] for x in b.get('businesses', [])]
    feats.append({'type': 'Feature', 'geometry': {'type': 'Polygon', 'coordinates': [ring + [ring[0]]]}, 'properties': props})
(ROOT / 'site/data/buildings.geojson').write_text(json.dumps({'type': 'FeatureCollection', 'name': 'Jiuhuashan building footprints (OSM ODbL + Overture) with round-3 area-rule styling', 'features': feats}, ensure_ascii=False, separators=(',', ':')))
print(json.dumps(dict(stats), ensure_ascii=False))
lv = collections.Counter(b['levels'] for b in G['buildings'] if b.get('style') != 'temple')
print('levels', sorted(lv.items()), 'shopfronts', sum(1 for b in G['buildings'] if b.get('shopfront')),
      'horse', sum(1 for b in G['buildings'] if b.get('horseHead')), 'signs', sum(1 for b in G['buildings'] if b.get('businesses')))

"""Imagery-checked corrections to the merged data (run after buildings.py, before fit_buildings.py). Idempotent.

It also lowers the ground under 神光岭广场 in site/data/terrain.json (the user's 12 m drop from 莲花大道), so
fit_buildings.py and routes.py, which run after it, see the corrected ground.

Each entry says what was wrong and how it was checked. Overture machine-learned roofprints can pick up buildings that
have since been demolished, or none at all; the ones below sit on open paved ground in current Esri World Imagery
(z18, which lines up with the OSM footprints here) and in the user's own satellite view.
"""
import base64
import csv
import json
import math
import struct
from pathlib import Path
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union
from place_scope import apply_scope
from place_details import merge_confirmed_places, TONGHUI_CONFIRMATION
from resident_half_court import apply_resident_half_court

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'site/data'
G = json.loads((DATA / 'geodata.json').read_text())

REMOVED_BUILDINGS = {
    'overture-4fc4d145-0171-4681-b042-e07d96c284ef':
        '香炉石东侧大广场上的 44 × 18 米识别轮廓：Esri 影像上是广场西北角的一块长方形草坪，用户卫星图上是铺装广场，无建筑（用户 2026-09-27 指出）',
    'overture-bcb25bf7-d08c-47df-bd94-258279c87f12':
        '同一广场东北边的 56 × 9 米识别长条：Esri 影像上是一排停放的车辆，看得到车顶，没有屋顶',
}
# Paved plaza traced on Esri World Imagery (z18) and clipped to stay off mapped buildings and the stream; the lawn is
# the grassed rectangle inside its north-west end where the removed roofprint was. Local east-south metres.
PLAZA_OUTLINE = [(-1962, -72), (-1938, -110), (-1915, -102), (-1895, -97), (-1880, -86), (-1878, -66), (-1862, -50),
                 (-1840, -42), (-1812, -33), (-1790, -22), (-1765, -6), (-1752, 5), (-1750, 35), (-1756, 55), (-1775, 52),
                 (-1800, 38), (-1822, 27), (-1845, 22), (-1862, 10), (-1872, -8), (-1876, -30), (-1890, -46),
                 (-1918, -56), (-1945, -58)]
LAWN = [(-1920.58, -96.67), (-1935.65, -106.53), (-1959.84, -69.97), (-1944.77, -60.0)]
SOURCE = 'Esri World Imagery z18 描绘，并按用户 2026-09-27 标注的卫星图核对（广场边界为近似）'

removed = [b for b in G['buildings'] if b['id'] in REMOVED_BUILDINGS]
G['buildings'] = [b for b in G['buildings'] if b['id'] not in REMOVED_BUILDINGS]
S = G['stats']
for b in removed:  # style counters are only decremented when a building actually goes, so reruns change nothing
    if b.get('style') != 'temple' and b.get('style') in S.get('buildingStyles', {}):
        S['buildingStyles'][b['style']] -= 1
    if b.get('heightQuality') == 'area_rule_ranked_by_3d_globfp':
        S['levelsRankedByGlobfp'] -= 1
    if 'globfpHeight' in b:
        S['globfpMatched'] -= 1
for p in G['places']:
    if p.get('buildingId') in REMOVED_BUILDINGS:
        p.pop('buildingId')
S['buildings'] = len(G['buildings'])
S['osmBuildings'] = sum(1 for b in G['buildings'] if b['positionQuality'] == 'mapped_footprint')
S['supplementaryBuildings'] = S['buildings'] - S['osmBuildings']

plaza = Polygon(PLAZA_OUTLINE)
cut = [Polygon(b['ring']).buffer(1.0) for b in G['buildings'] if Polygon(b['ring']).intersects(plaza.buffer(3))]
cut += [LineString(w['pts']).buffer(4) for w in G['water'] if LineString(w['pts']).intersects(plaza.buffer(5))]
cut += [Polygon(a['ring']).buffer(1) for a in G['areas'] if a['kind'] == 'water' and Polygon(a['ring']).intersects(plaza.buffer(3))]
plaza = plaza.difference(unary_union(cut))
if plaza.geom_type == 'MultiPolygon':
    plaza = max(plaza.geoms, key=lambda g: g.area)
plaza = plaza.simplify(.5)
lawn = Polygon(LAWN).buffer(-2.5, join_style=2)
new_areas = [
    {'id': 'r4-plaza-xianglushi', 'name': '', 'kind': 'plaza', 'ring': [[round(x, 2), round(z, 2)] for x, z in list(plaza.exterior.coords)[:-1]],
     'triangles': [], 'source': SOURCE},
    {'id': 'r4-plaza-lawn', 'name': '', 'kind': 'grass', 'ring': [[round(x, 2), round(z, 2)] for x, z in list(lawn.exterior.coords)[:-1]],
     'triangles': [], 'source': SOURCE},
]
ids = {a['id'] for a in new_areas}
G['areas'] = [a for a in G['areas'] if a.get('id') not in ids] + new_areas

# Places the user named or located (2026-09-27). The plaza label sits on its larger south-east part; the Qunar POI
# "行愿无尽" is the plaque on 肉身宝殿北门, whose OSM footprint (way 609909704) the user identified from photos.
def lonlat(x, z):
    return round(117.8115 + x / 95950, 7), round(30.482 - z / 110900, 7)


def place_xz(p, x, z):
    p['x'], p['z'] = round(x, 2), round(z, 2)
    p['lon'], p['lat'] = lonlat(x, z)
    p['x'], p['z'] = round((p['lon'] - 117.8115) * 95950, 2), round((30.482 - p['lat']) * 110900, 2)


places = G['places']
# The owner resolved this pair on 2026-09-28: both names refer to the clinic's existing point.
# Apply after merge.py's historical research split, keeping the confirmed coordinates on rebuilds.
HOSPITAL_SOURCE = '用户 2026-09-28 确认：九华山医院与九华镇卫生院为同一地点，正确位置为地图原“九华镇卫生院”标注处'
clinic = next(q for q in places if q['n'] == '九华镇卫生院')
hospital = next((q for q in places if q['n'] == '九华山医院'), None)
aliases = [*clinic.get('aliases', []), '九华山医院', *(hospital.get('aliases', []) if hospital else [])]
clinic.update(aliases=list(dict.fromkeys(a for a in aliases if a != clinic['n'])),
              x=-1800.5, z=-56.5, lon=117.792735, lat=30.4825095,
              quality='user_confirmed', qualityLabel='用户确认位置与同名关系',
              src='360地图点位；用户 2026-09-28 确认', note='又称九华山医院。',
              positionNote=HOSPITAL_SOURCE + '；保留该点坐标。')
places[:] = [q for q in places if q['n'] != '九华山医院']
# Keep 甘露寺 as the stable map key; the owner requested the combined name on screen.
GANLU_SOURCE = '用户 2026-09-28 确认：九华山佛学院就是甘露寺，标注为“甘露寺（九华山佛学院）”'
ganlu = next(q for q in places if q['n'] == '甘露寺')
academy = next((q for q in places if q['n'] == '九华山佛学院'), None)
ganlu.update(displayName='甘露寺（九华山佛学院）',
             aliases=list(dict.fromkeys([*ganlu.get('aliases', []), '九华山佛学院', '佛学院'])),
             quality='user_confirmed', qualityLabel='用户确认名称与对应关系',
             note='九华山佛学院所在地。', positionNote=GANLU_SOURCE + '；位置沿用甘露寺原有地图坐标。')
if academy:
    for source in academy.get('sources', []):
        if not any(s['url'] == source['url'] for s in ganlu['sources']):
            ganlu['sources'].append(dict(source, name=source['name'] + '（九华山佛学院）'))
places[:] = [q for q in places if q['n'] != '九华山佛学院']
MINYUAN_COMMITTEE_SOURCE = '用户 2026-09-28 核验原编号 4：九华镇闵园社区居民委员会的名称和现有位置正确'
committee = next(q for q in places if q['n'] == '九华镇闵园社区居民委员会')
committee.update(x=-531.3, z=1158.0, lon=117.8059627, lat=30.4715582,
                 quality='user_confirmed', qualityLabel='用户确认名称与位置',
                 src='360地图点位；用户 2026-09-28 确认', positionNote=MINYUAN_COMMITTEE_SOURCE + '；保留原有地图坐标。')
# The screenshot confirms a cluster of nunneries, not the entrance of one temple.
MINYUAN_NUNNERIES_SOURCE = '用户 2026-09-29 圈图核验原编号 14：确认闵园尼庵群的地图代表位置；简介另据公开文献整理'
nunneries = next(q for q in places if q['n'] == '闵园尼庵群')
nunneries.update(quality='user_confirmed', qualityLabel='区域代表位置经用户圈图确认',
                  src='央视《闵园深处》（2005年）；位置经用户圈图确认',
                  note='闵园尼庵群位于九华山闵园一带，庵堂与村落民居交错分布，构成具有地方特色的尼众修行聚落。代表性尼庵有胜鬘精舍（安乐堂）、香山茅蓬、华严洞等。',
                  architecture='一些庵堂沿用徽式民居院落的形制，与村居相融；香山茅蓬掩映在竹林中，华严洞则依山势而建。尼众的传统生活结合诵经礼佛与种茶、种菜等劳动，体现农禅并重的特点。',
                  positionNote=MINYUAN_NUNNERIES_SOURCE + '；保留现有标注作为区域代表点，不表示单座寺院或入口的精确位置。')
NUNNERIES_LITERATURE = {'name': '央视《闵园深处》（2005年）', 'url': 'https://news.cctv.cn/program/zbzg/topic/geography/C13395/20050124/101689.shtml'}
nunneries['sources'] = [s for s in nunneries.get('sources', []) if s['url'] != NUNNERIES_LITERATURE['url']] + [NUNNERIES_LITERATURE]
GUANYIN_PEAK_SOURCE = '用户 2026-09-29 核验原编号 15：观音峰的现有地图位置正确'
guanyin_peak = next(q for q in places if q['n'] == '观音峰')
guanyin_peak.update(quality='user_confirmed', qualityLabel='用户确认现有位置',
                    src='用户 2026-09-29 确认', note='',
                    positionNote=GUANYIN_PEAK_SOURCE + '；保留现有地图坐标。')
# Keep the distant landform's viewing information at 百岁宫 without assigning it a guessed point.
SLEEPING_BUDDHA_SOURCE = '用户 2026-09-28 核验：天然睡佛由花台花岗岩群峰自然构成，从百岁宫向花台远眺可见；群峰的具体位置尚未确定，不标注山体坐标。'
baisui = next(q for q in places if q['n'] == '百岁宫')
if baisui.get('note') and not baisui.get('viewing'):
    baisui.setdefault('positionNote', baisui['note'])
baisui.update(note='天然睡佛观景：百岁宫是远眺天然睡佛的最佳位置。向花台方向望去，花岗岩群峰的轮廓宛如一尊仰卧佛像的脸部。',
              viewing={'name': '天然睡佛', 'direction': '花台方向', 'source': SLEEPING_BUDDHA_SOURCE,
                       'photos': [{'src': f'media/sleeping-buddha/view-{i}.jpg', 'width': 671, 'height': 402,
                                   'alt': alt} for i, alt in enumerate([
                                       '天然睡佛群峰的脸部轮廓', '从百岁宫远眺天然睡佛全景', '天然睡佛山峰轮廓近景'], 1)]})
baisui['viewing']['photos'].append({'src': 'media/sleeping-buddha/outline.png', 'width': 1086, 'height': 1448,
                                  'alt': '天然睡佛轮廓示意：眼睛、鼻子、嘴巴、下巴和喉结'})
for q in places:
    if q['n'] in ('天然睡佛（九华街及周边）', '睡佛观景台'):
        q.update(viewing=baisui['viewing'], note=baisui['note'])
        if q['n'] == '天然睡佛（九华街及周边）':
            q.update(displayName='天然睡佛观景点', positionNote='公开平台点位位于百岁宫附近，用于表示远眺观景位置；不是花台天然睡佛的山体坐标。')
# This is a visitor guide: remove only these requested POIs / area labels, not buildings or address text.
REMOVED_PLACE_LABELS = {
    '凤形新村': '用户 2026-09-28 要求删除原编号 5：无需将村落地址范围作为独立地点标注',
    '白马新村': '用户 2026-09-28 要求删除原编号 6：无需将村落地址范围作为独立地点标注',
    '古塔': '用户 2026-09-28 要求删除原编号 7 的导览标注',
    '塔婆': '用户 2026-09-28 要求删除原编号 8 的导览标注',
    '莲花池': '用户 2026-09-28 要求删除原编号 9 的导览标注',
    '银杏树': '用户 2026-09-28 要求删除原编号 10 的导览标注',
    '佛陀': '用户 2026-09-28 要求删除原编号 11 的导览标注',
    '花台高空栈道': '用户 2026-09-28 要求删除原编号 12，无需显示',
    '天然睡佛': '原编号 13：用户确认花台群峰与百岁宫的观景关系，但具体山体位置未确定；移除旧估计点，将观景说明放在百岁宫',
}
places[:] = [q for q in places if q['n'] not in REMOVED_PLACE_LABELS]
G['areaLabels'] = [q for q in G['areaLabels'] if q['n'] not in REMOVED_PLACE_LABELS]
for q in places:
    if 'link' in q:
        q['link'] = [name for name in q['link'] if name not in ('花台高空栈道', '天然睡佛')]
PLAZA_NOTE = '香炉石东侧的铺装大广场，比西侧三角洲车站所在的莲花大道低约 12 米，从车站旁的台阶下来；南端过溪上三座石桥即肉身宝殿北门。'
DELTA_NOTE = ('景区景交车站。从居之林民宿去天台可在这里上车：途经肉身宝殿西门站、小天台站，终点凤凰松站，也可到天台索道停车场。'
              '从天台回来的车开往虎形山车站，途经这里，可以在这里下车。车站旁有台阶下到神光岭广场（低约 12 米），穿过广场就到肉身宝殿北门。')
gate = next((q for q in places if q['n'] in ('行愿无尽', '肉身宝殿北门')), None)
if gate and gate['n'] == '行愿无尽':
    if gate['quality'] == 'platform_listing':
        S['platformListings'] -= 1
    gate.update(n='肉身宝殿北门', shortName='肉身宝殿北门', aliases=['行愿无尽'] + [a for a in gate.get('aliases', []) if a != '行愿无尽'],
                quality='user_confirmed', category='sight',
                positionNote='用户 2026-09-27 按实景照片确认：此处是肉身宝殿北门的山门牌楼，门楼中匾“行願無盡”。去哪儿原点位在北侧约 50 米的广场上，已移到门楼（OSM 轮廓 way 609909704）。')
    gate_fp = next(b for b in G['buildings'] if b['osmId'] == 609909704)
    place_xz(gate, *gate_fp['rectCenter'])
if not any(q['n'] == '神光岭广场' for q in places):
    plaza_place = {'n': '神光岭广场', 'shortName': '神光岭广场', 'category': 'sight', 'k': 'plaza', 'p': 2, 'zone': '九华街（镇区）',
                   'quality': 'user_confirmed', 'src': '用户确认名称；范围按 Esri 卫星影像描绘',
                   'sources': [{'name': 'Esri World Imagery（描绘范围所用影像）', 'url': 'https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9'}],
                   'sourceFamilies': [], 'note': PLAZA_NOTE,
                   'positionNote': '名称由用户 2026-09-27 确认；广场范围按卫星影像描绘，为近似边界。', 'address': ''}
    place_xz(plaza_place, -1812, -8)
    places.append(plaza_place)
    S['places'] += 1
    S['sights'] += 1
# 2026-09-28 (user): 三角洲车站 is a 景交车 stop on 莲花大道 beside the car park west of 神光岭广场, marked on a screenshot.
# Guests of 居之林 board the 天台 bus here; it runs via 肉身宝殿西门 and 小天台 to 凤凰松 (terminus) and also reaches the
# 天台索道 car park. The screenshot looks south, so the stop is put where the road passes the middle of the car park
# (OSM way 609946480), 5 m off its edge, about ±15 m (user confirmed the spot). 虎形山车站 is the terminus the 景交车
# start from and the return buses from 天台 end at; they stop at 三角洲 on the way.
if not any(q['n'] == '三角洲车站' for q in places):
    lines = {r['name']: r for r in G['transit']['routes']}
    tiantai_bus, loop_bus = lines['天台景区专线'], lines['九华街区环线公交']
    delta_stop = {'n': '三角洲车站', 'shortName': '三角洲车站', 'category': 'transport', 'k': 'bus', 'p': 2, 'zone': '九华街（镇区）',
                  'quality': 'user_confirmed', 'src': '用户在截图上标出位置并说明线路', 'sourceFamilies': [], 'aliases': ['三角洲站', '三角洲'],
                  'note': DELTA_NOTE,
                  'positionNote': '用户 2026-09-28 在截图上标出：神光岭广场西侧停车场旁的莲花大道路边。按截图与停车场、道路的位置换算，误差约 10–20 米。',
                  'address': '',
                  'transit': [{'route': '天台景区专线', 'stop': '三角洲', 'hours': tiantai_bus['hours'],
                               'order': '去程：三角洲 → 肉身宝殿西门 → 小天台 → 凤凰松（终点），也可到天台索道停车场；返程：凤凰松 → 三角洲 → 虎形山（终点），在三角洲可下车（用户 2026-09-28 提供）'},
                              {'route': '九华街区环线公交', 'stop': '三角洲', 'hours': loop_bus['hours'], 'order': ' → '.join(loop_bus['stops'])}]}
    place_xz(delta_stop, -1962.0, -148.0)
    places.append(delta_stop)
    S['places'] += 1
    S['transport'] += 1
G['transit']['unlocatedStops'] = [s for s in G['transit']['unlocatedStops'] if s != '三角洲']
next(q for q in places if q['n'] == '虎形山车站')['note'] = '景区景交车始发站，也是天台返程车的终点站；有大巴，6 公里盘山公路起点。'
next(q for q in places if q['n'] == '神光岭广场')['note'] = PLAZA_NOTE
delta = next(q for q in places if q['n'] == '三角洲车站')
delta['note'] = DELTA_NOTE
# 2026-09-28: the owner circled the walking approach beside the narrow bus-stop loop,
# north of the existing entrance buildings, and supplied a frontal photo. This locates
# the entrance approximately, not to survey precision. Keep its model separate from OSM footprints.
checkpoint = next(q for q in places if q['n'] == '景区检票口')
CHECKPOINT_SOURCE = '用户 2026-09-28 在三维地图截图上圈出位置，并提供检票门廊实拍；按圈图与步行通道对应，位置和尺寸为近似'
checkpoint.setdefault('previousPosition', {k: checkpoint[k] for k in ('x', 'z', 'lon', 'lat')})
place_xz(checkpoint, -1160.0, -322.0)
checkpoint.update(quality='user_confirmed', qualityLabel='用户圈图定位 · 位置近似', src=CHECKPOINT_SOURCE,
                  note='景区步行检票入口，深色门廊上方有“九華山”字样，门下为验票通道。',
                  positionNote='用户圈图确认的大致位置：原标注旁的步行通道上，已移到圈示路段；坐标由截图与现有道路对应，为近似位置，未经测量。',
                  modelNote='按用户实拍制作简易模型，保留平顶门廊、金色字样、红色招牌、闸机、右侧值班亭和台阶；宽度、纵深与地面整平为示意。',
                  modelQuality='user_photo_simplified', model={'kind': 'entrance-checkpoint', 'front': [-.5025, -.8646], 'dimensionsApproximate': True})
fx, fz = checkpoint['model']['front']; norm = math.hypot(fx, fz); fx /= norm; fz /= norm
entrance_corner = lambda u, v: [round(checkpoint['x'] + u * fz + v * fx, 2), round(checkpoint['z'] - u * fx + v * fz, 2)]
entrance_area = {'id': 'r6-entrance-checkpoint-site', 'name': '景区检票口', 'kind': 'site', 'triangles': [],
                 'source': CHECKPOINT_SOURCE,
                 'ring': [entrance_corner(-10.3, -5), entrance_corner(10.3, -5), entrance_corner(10.3, 6.2), entrance_corner(-10.3, 6.2)]}
G['areas'] = [a for a in G['areas'] if a.get('id') != entrance_area['id']] + [entrance_area]
# 2026-09-28 (user): steps beside 三角洲车站 lead down from 莲花大道 to 神光岭广场, about 12 m lower, and the way to
# 肉身宝殿北门 crosses the square. The DEM (30 m cells) smears that drop over the square's north-west half (625 m at the
# tip, 614 m by the bridges), so grid points on or within 12 m of the square are lowered to 12 m below the road at the
# stop. Points are only ever lowered and none of the stop's own cell moves, so reruns change nothing. The steps run
# straight from the road edge by the stop (莲花大道 is 7 m wide) to the square's north tip, the way the user drew it;
# app.js lays 15 cm risers on the corrected slope. Their width and step size are not surveyed.
TERRAIN = json.loads((DATA / 'terrain.json').read_text())
TN, TW, TD = TERRAIN['N'], TERRAIN['W'], TERRAIN['D']
TH = list(struct.unpack('<' + 'H' * TN * TN, base64.b64decode(TERRAIN['h'])))


def ground(x, z):  # the page's bilinear lookup (hAt)
    u = min(TN - 1.001, max(0, (x + TW / 2) / TW * (TN - 1))); v = min(TN - 1.001, max(0, (z + TD / 2) / TD * (TN - 1)))
    i, j = int(u), int(v); a, b = u - i, v - j
    return ((TH[j * TN + i] * (1 - a) + TH[j * TN + i + 1] * a) * (1 - b) + (TH[(j + 1) * TN + i] * (1 - a) + TH[(j + 1) * TN + i + 1] * a) * b) / 4


road_level = ground(delta['x'], delta['z'])
plaza_level = road_level - 12
for j in range(TN):
    for i in range(TN):
        x, z = -TW / 2 + i * TW / (TN - 1), -TD / 2 + j * TD / (TN - 1)
        if TH[j * TN + i] > plaza_level * 4 and abs(x + 1850) < 150 and abs(z) < 150 and plaza.distance(Point(x, z)) < 12:
            TH[j * TN + i] = round(plaza_level * 4)
assert abs(ground(delta['x'], delta['z']) - road_level) < 1e-9, 'the stop must stay at road level'
TERRAIN['h'] = base64.b64encode(struct.pack('<' + 'H' * TN * TN, *TH)).decode()
TERRAIN['corrections'] = [{'area': '神光岭广场', 'level': round(plaza_level, 2),
                           'rule': 'grid points on or within 12 m of the square lowered to 12 m below 莲花大道 at 三角洲车站 (never raised)',
                           'source': '用户 2026-09-28：三角洲车站旁有台阶下到神光岭广场，主干道到广场约 12 米高差'}]
(DATA / 'terrain.json').write_text(json.dumps(TERRAIN, separators=(',', ':')))
STEPS_ID = 'r5-sanjiaozhou-steps'
tip = (-1934.0, -106.0)  # inside the square's north tip, where the recommended route enters it
run = math.hypot(tip[0] - delta['x'], tip[1] - delta['z'])
head = (delta['x'] + (tip[0] - delta['x']) / run * 5, delta['z'] + (tip[1] - delta['z']) / run * 5)
steps_way = {'id': STEPS_ID, 'name': '三角洲车站台阶', 'kind': 'steps', 'width': 5.4, 'bridge': False, 'model': 'stair',
             'source': '用户 2026-09-28：三角洲车站旁的台阶下到神光岭广场，主干道到广场约 12 米高差；走向按用户在截图上画的路线，宽度和踏步尺寸为估计',
             'pts': [[round(head[0], 2), round(head[1], 2)], list(tip)]}
G['roads'] = [r for r in G['roads'] if r['id'] != STEPS_ID] + [steps_way]
S['roads'] = len(G['roads'])
# 居之林民宿 (the client's guesthouse, 凤形新村19号). The lodge is modelled by hand in app.js from the owner's photos;
# its site is a rectangle along the service road: street numbers put it between 檀香缘 (#22, OSM 401) and 乡遇 (#18,
# OSM 404), around the Ctrip point. Imagery at hand predates the rebuild, so the outline is an estimate (frame below).
# 2026-09-27 (user): the lodge is bigger and has its own car park with an EV charger at the east end, so the site is
# 50 m long and starts 12 m further west; 乡遇 (OSM 404) begins 1 m past its east end. 檀香缘 (OSM 401) stood 1.6 m from
# the west end; the user asked to move it further west, so it is shifted 16 m along the road (clear of 檀香阁 by 3 m).
JZL = {'origin': [-1932.96, -413.73], 'u': [0.967, 0.2545], 'length': 58.0, 'depth': 25.0, 'front': -0.8,
       'replaces': ['osm-way-609956402'],
       'note': '按业主实拍照片建模；位置按门牌顺序（檀香缘22号、乡遇18号之间）与携程点位估计，卫星影像早于新建，轮廓待业主确认'}
# User corrections to neighbouring footprints (2026-09-27). Each entry: shift [dx, dz] in metres, optional scale about the
# footprint centre and storey count. The car park grew east (site 58 m), so 乡遇 is shrunk to 0.72 and shifted 7 m east
# along the road (clear of the site by 2.4 m, of its neighbours by 5.8 m, of the road edge by 0.7 m).
MOVED = {'osm-way-609956401': dict(shift=[-15.47, -4.07], note='檀香缘民宿楼：用户 2026-09-27 指出离居之林太近，沿路向西平移 16 米'),
         'osm-way-609956404': dict(shift=[6.77, 1.78], scale=.72, levels=3,
                                   note='乡遇民宿楼：用户 2026-09-27 要求做小一点并往东挪，轮廓缩到 0.72 倍、改 3 层，沿路向东平移 7 米'),
         'osm-way-609956414': dict(shift=[0, 0], levels=2,
                                   note='归野慢山礼佛美宿楼：用户 2026-09-27 指出太高、从正面看挡住居之林，改为 2 层')}
for b in G['buildings']:
    t = MOVED.get(b['id'])
    if t and 'userMoved' not in b:
        (dx, dz), k, (cx, cz) = t['shift'], t.get('scale', 1), b['center']
        mv = lambda p: [round(cx + (p[0] - cx) * k + dx, 2), round(cz + (p[1] - cz) * k + dz, 2)]
        b['ring'] = [mv(p) for p in b['ring']]
        b['holes'] = [[mv(p) for p in h] for h in b.get('holes', [])]
        b['roofTriangles'] = [[mv(p) for p in tr] for tr in b['roofTriangles']]
        b['center'], b['rectCenter'] = mv(b['center']), mv(b['rectCenter'])
        if k != 1:
            b['width'], b['depth'], b['area'] = round(b['width'] * k, 2), round(b['depth'] * k, 2), round(b['area'] * k * k, 2)
            b['roofRise'] = round(min(4.2, max(1.3, b['depth'] * (.2 if b.get('hip') else .24))), 2)
        if t.get('levels'):
            b['levels'] = t['levels']; b['wallHeight'] = round(t['levels'] * 3.1 + .35, 2)
            b['pentEave'] = b.get('pentEave') and t['levels'] > 1; b['balcony'] = b.get('balcony') and t['levels'] > 1
        b['userMoved'] = {'by': [dx, dz], 'scale': k, 'levels': t.get('levels'), 'note': t['note']}
ox, oz = JZL['origin']; ux, uz = JZL['u']; vx, vz = uz, -ux
corner = lambda u, v: [round(ox + ux * u + vx * v, 2), round(oz + uz * u + vz * v, 2)]
site = {'id': 'r4-juzhilin-site', 'name': '居之林民宿', 'kind': 'site', 'triangles': [], 'source': JZL['note'], 'frame': JZL,
        'ring': [corner(-1, JZL['front']), corner(JZL['length'] + 1, JZL['front']), corner(JZL['length'] + 1, JZL['depth'] + 1), corner(-1, JZL['depth'] + 1)]}
G['areas'] = [a for a in G['areas'] if a.get('id') != site['id']] + [site]
jzl = next(q for q in places if q['n'] == '九华山居之林民宿(肉身宝殿店)')
jzl.pop('buildingId', None)
jzl.update(featured=True, shortName='居之林民宿', p=1,
           positionNote='三维模型按业主提供的实拍照片建造；位置按门牌顺序（檀香缘 22 号与乡遇 18 号之间）和携程点位估计，现有卫星影像早于新建，轮廓待业主确认。')
place_xz(jzl, *corner(25, 9))
# 2026-09-30 (user): on a top-down screenshot the owner circled where 小天台 really is (two buildings east of 圆觉精舍;
# the OSM point sat about 450 m to the south-west) and 准提庵, which the map did not have (three buildings north of its
# car park). The screenshot was matched to the map through 大慈藏寺, 圆觉精舍 and 准提庵停车场 (fit within 3 m); each
# place goes to the middle of the circled buildings.
XIAOTIANTAI_SOURCE = '用户 2026-09-30 在俯视截图上圈出小天台的实际位置（圆觉精舍东侧两栋房屋）；原 OSM 点位约偏西南 450 米'
xiaotiantai = next(q for q in places if q['n'] == '小天台')
xiaotiantai.setdefault('previousPosition', {k: xiaotiantai[k] for k in ('x', 'z', 'lon', 'lat')})
place_xz(xiaotiantai, -1932.5, 965.5)
xiaotiantai.update(quality='user_confirmed', qualityLabel='用户圈图定位 · 位置近似', note='6公里盘山公路旁，就在圆觉精舍隔壁。',  # user 2026-09-30
                   positionNote=XIAOTIANTAI_SOURCE + '。截图按大慈藏寺、圆觉精舍、准提庵停车场三点与地图对齐（误差约 3 米），标注放在圈出房屋的中间，为近似位置，未经测量。')
ZHUNTI_SOURCE = '用户 2026-09-30 在俯视截图上圈出准提庵（准提庵停车场北侧三栋房屋），地图原来没有这个地点'
if not any(q['n'] == '准提庵' for q in places):
    zhunti = {'n': '准提庵', 'shortName': '准提庵', 'category': 'temple', 'k': 'temple', 'p': 2, 'zone': '闵园-凤凰松',
              'quality': 'user_confirmed', 'qualityLabel': '用户圈图定位 · 位置近似', 'src': '用户在截图上圈出位置',
              'sources': [], 'sourceFamilies': [], 'note': '', 'address': ''}
    places.append(zhunti)
zhunti = next(q for q in places if q['n'] == '准提庵')
place_xz(zhunti, -1996.0, 821.7)
zhunti['positionNote'] = ZHUNTI_SOURCE + '。截图按大慈藏寺、圆觉精舍、准提庵停车场三点与地图对齐（误差约 3 米），标注放在圈出房屋的中间，为近似位置，未经测量。'
merge_confirmed_places(G)
S['places'] = len(places)
S['services'] = sum(1 for q in places if q['category'] == 'service')
S['temples'] = sum(1 for q in places if q['category'] == 'temple')
S['sights'] = sum(1 for q in places if q['category'] in ('sight', 'nature'))
S['villages'] = sum(1 for q in places if q['category'] == 'village')
S['mappedPlaces'] = sum(1 for q in places if q['quality'] == 'mapped')
S['platformListings'] = sum(1 for q in places if q['quality'] == 'platform_listing')
S['unverifiedListings'] = sum(1 for q in places if q['quality'] == 'unverified_listing')
S['userConfirmed'] = sum(1 for q in places if q['quality'] == 'user_confirmed')
S['legacyPlaces'] = sum(1 for q in places if q['quality'].startswith('legacy'))
# Search scope (user, 2026-09-27): only temples, sights/nature/place names and public facilities are searchable; other
# Non-owner businesses are removed from the map and research inputs. Service/transport records are public only if they name a public
# facility and are not a company, shop, bank or a hotel's own gate or car park.
import re
PUBLIC = re.compile(r'公厕|公共厕所|洗手亭|停车场|游客服务|售票处|检票口|车站|客运站|索道站|缆车站|索道上站|缆车上站|索道凤凰松站|人民政府|派出所|公安局|交通警察|居民委员会|卫生院|医院|小学|幼儿园|佛教协会|佛学院|邮政|^九华街$')
PRIVATE = re.compile(r'公司|酒店|宾馆|银行|营业厅|中国移动|中国电信|中国联通|药|摄影|会所|养生|修理|速运|加油站|充电站|市场')
for q in places:
    if q['category'] in ('service', 'transport'):
        core = re.sub(r'[（(][^（）()]*(?:[（(][^（）()]*[）)])?[^（）()]*[）)]', '', q['n'])  # judge the name, not the nearby landmark in brackets
        q['searchable'] = bool(PUBLIC.search(core)) and not PRIVATE.search(core)
    else:
        q['searchable'] = q['category'] in ('temple', 'sight', 'nature', 'village') or bool(q.get('featured'))
S['searchablePlaces'] = sum(1 for q in places if q['searchable'])
G['corrections'] = {'removedBuildings': REMOVED_BUILDINGS, 'removedPlaces': REMOVED_PLACE_LABELS, 'addedAreas': {a['id']: a['source'] for a in new_areas},
                    'places': {'神光岭广场': '用户确认名称，新增', '肉身宝殿北门': '原去哪儿“行愿无尽”点位，按用户确认移到门楼并改名',
                               '景区检票口': CHECKPOINT_SOURCE, '九华镇卫生院': HOSPITAL_SOURCE, '甘露寺': GANLU_SOURCE,
                               '九华镇闵园社区居民委员会': MINYUAN_COMMITTEE_SOURCE,
                               '闵园尼庵群': MINYUAN_NUNNERIES_SOURCE,
                               '观音峰': GUANYIN_PEAK_SOURCE,
                               '小天台': XIAOTIANTAI_SOURCE, '准提庵': ZHUNTI_SOURCE,
                               '通慧禅林': TONGHUI_CONFIRMATION,
                               '百岁宫': SLEEPING_BUDDHA_SOURCE,
                               '九华山居之林民宿(肉身宝殿店)': '业主店铺：按实拍照片手工建模，点位移到模型中部',
                               '三角洲车站': '用户标出位置并说明线路（去天台的景交车在此上车），新增；车站旁台阶下到神光岭广场',
                               '虎形山车站': '用户确认为景交车始发站、天台返程终点站'},
                    'movedBuildings': {k: v['note'] for k, v in MOVED.items()},
                    'addedRoads': {STEPS_ID: steps_way['source']},
                    'terrain': TERRAIN['corrections']}
G['corrections']['addedAreas'][entrance_area['id']] = CHECKPOINT_SOURCE
apply_scope(G)
apply_resident_half_court(G)
places = G['places']
(DATA / 'geodata.json').write_text(json.dumps(G, ensure_ascii=False, separators=(',', ':')))

gj = json.loads((DATA / 'buildings.geojson').read_text())
gj['features'] = [f for f in gj['features'] if f['properties']['id'] not in REMOVED_BUILDINGS]
by_id = {b['id']: b for b in G['buildings']}
for f in gj['features']:
    b = by_id[f['properties']['id']]
    if b.get('userMoved'):
        ring = [[round(117.8115 + x / 95950., 8), round(30.482 - z / 110900., 8)] for x, z in b['ring']]
        f['geometry']['coordinates'] = [ring + [ring[0]]]
        f['properties']['center'] = b['center']
        f['properties']['positionQuality'] = 'user_moved'
        for key in ('width', 'depth', 'area', 'levels', 'wallHeight', 'roofRise'):
            f['properties'][key] = b[key]
(DATA / 'buildings.geojson').write_text(json.dumps(gj, ensure_ascii=False, separators=(',', ':')))
with (DATA / 'places.csv').open('w', encoding='utf-8-sig', newline='') as f:  # same layout as merge.py
    w = csv.writer(f)
    w.writerow(['名称', '分类', '地址', '经度_WGS84', '纬度_WGS84', '定位质量', '来源平台', '原始坐标系', '原始经度', '原始纬度', '来源链接', '营业状态'])
    for q in sorted(places, key=lambda q: (q['category'], q['n'])):
        c = q.get('rawCoordinate') or {}
        w.writerow([q.get('displayName') or q['n'], q['category'], q.get('address', ''), q['lon'], q['lat'], q['quality'], '、'.join(q.get('sourceFamilies', [])) or q.get('src', ''),
                    c.get('crs', 'WGS84'), c.get('longitude', ''), c.get('latitude', ''), ' | '.join(s['url'] for s in q.get('sources', [])), q.get('businessStatus', '')])
prov = json.loads((DATA / 'provenance.json').read_text())
for k in ('buildings', 'roads', 'osmBuildings', 'supplementaryBuildings', 'places', 'temples', 'sights', 'villages', 'services', 'mappedPlaces', 'multiSource', 'platformListings', 'unverifiedListings', 'userConfirmed', 'legacyPlaces', 'searchablePlaces'):
    prov['stats'][k] = S[k]
prov['corrections'] = G['corrections']
# Preserve the superseded research decision without listing this resolved pair as pending.
audit = prov['round3']['audit']
for item in audit.get('keptLegacy', []):
    if item['name'] == '九华山医院':
        resolved = dict(item)
        resolved['previousReason'] = resolved.pop('reason')
        resolved.update(reason=HOSPITAL_SOURCE, mergedInto=clinic['n'], resolvedAt='2026-09-28')
        audit['resolvedLegacy'] = [q for q in audit.get('resolvedLegacy', []) if q['name'] != item['name']] + [resolved]
audit['keptLegacy'] = [q for q in audit.get('keptLegacy', []) if q['name'] != '九华山医院']
for item in audit.get('keptLegacy', []):
    if item['name'] == '闵园尼庵群':
        resolved = dict(item)
        resolved['previousReason'] = resolved.pop('reason')
        resolved.update(reason=MINYUAN_NUNNERIES_SOURCE, resolvedAt='2026-09-29', locationKind='area_representative')
        audit['resolvedLegacy'] = [q for q in audit.get('resolvedLegacy', []) if q['name'] != item['name']] + [resolved]
audit['keptLegacy'] = [q for q in audit.get('keptLegacy', []) if q['name'] != '闵园尼庵群']
for item in audit.get('resolvedLegacy', []):
    if item['name'] == '闵园尼庵群':
        item['reason'] = MINYUAN_NUNNERIES_SOURCE
for item in audit.get('keptLegacy', []):
    if item['name'] == '观音峰':
        resolved = dict(item)
        resolved['previousReason'] = resolved.pop('reason')
        resolved.update(reason=GUANYIN_PEAK_SOURCE, resolvedAt='2026-09-29')
        audit['resolvedLegacy'] = [q for q in audit.get('resolvedLegacy', []) if q['name'] != item['name']] + [resolved]
audit['keptLegacy'] = [q for q in audit.get('keptLegacy', []) if q['name'] != '观音峰']
(DATA / 'provenance.json').write_text(json.dumps(prov, ensure_ascii=False, indent=1))
print(json.dumps({'removedNow': [b['id'] for b in removed], 'buildings': S['buildings'], 'plazaArea': round(plaza.area),
                  'lawnArea': round(lawn.area)}, ensure_ascii=False))

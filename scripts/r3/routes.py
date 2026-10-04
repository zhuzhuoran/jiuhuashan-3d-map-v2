"""Recommended visitor routes (run after fit_buildings.py; rewrites site/data/geodata.json['routes']). Idempotent.

Each route is a curated sequence of stops that name places already in the data. Legs are laid on the mapped network:
walking parts take the quickest path over OSM/Overture footways, paths, steps and streets (Tobler's hiking function on the
Copernicus terrain, steps take 30 % more time); cable-car parts follow the mapped cable lines; bus parts follow drivable roads.
Straight connections are retained as separate flagged segments, including forced internal hops, for dashed rendering.
Minutes are estimates unless the route's author gave them (`minutes` on the leg); every route lists where it comes from.
"""
import base64
import heapq
import json
import math
import struct
from collections import Counter, defaultdict
from pathlib import Path

from shapely.geometry import LineString

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'site/data'
G = json.loads((DATA / 'geodata.json').read_text())
M = json.loads((DATA / 'terrain.json').read_text())
W, D, N = M['W'], M['D'], M['N']
H = struct.unpack('<' + 'H' * N * N, base64.b64decode(M['h']))


def height(x, z):
    u = min(N - 1.001, max(0, (x + W / 2) / W * (N - 1))); v = min(N - 1.001, max(0, (z + D / 2) / D * (N - 1)))
    i, j = int(u), int(v); a, b = u - i, v - j
    return ((H[j * N + i] * (1 - a) + H[j * N + i + 1] * a) * (1 - b) + (H[(j + 1) * N + i] * (1 - a) + H[(j + 1) * N + i + 1] * a) * b) / 4


places = {p['n']: p for p in G['places']}
OFFICIAL = {'name': '九华山风景区官网 · 景区交通', 'url': 'https://www.jiuhuashan.gov.cn/Content/show/773634.html'}
BENDIBAO = {'name': '本地宝 · 九华山旅游攻略', 'url': 'https://m.wuhu.bendibao.com/tour/6759.shtm'}
BENDIBAO_CABLE = {'name': '本地宝 · 九华山索道与缆车', 'url': 'https://m.wuhu.bendibao.com/tour/6757.shtm'}
CHINAPP = {'name': '中国景点网 · 九华山风景区', 'url': 'https://www.chinapp.com/ct/zjfEzU.html'}
SOHU = {'name': '搜狐 · 九华山一日游攻略', 'url': 'https://www.sohu.com/a/890854747_122066675'}

# Stops are (label, place name in the data, note). A leg between two stops is a list of parts:
# ('walk', via-points), ('funicular'|'cable', line name, forward?), ('bus', service name). `minutes` overrides the estimate.
# A walk takes the quickest way over the mapped network through its via points, except that a via point given as S(x, z),
# and the stop itself with ('walk', via-points, 'direct'), is walked to in a straight line: steps, open squares and
# gateways the mapped footways miss.
class S(tuple):
    def __new__(cls, x, z):
        return super().__new__(cls, (x, z))


ROUTES = [
    {
        'id': 'juzhilin-halfday',
        'name': '居之林出发 · 九华街礼佛半日线',
        'short': '居之林礼佛半日线',
        'by': '居之林民宿推荐',
        'featured': True,
        'duration': '约半天',
        'tags': ['半日', '礼佛', '缆车上下百岁宫', '下山出景区'],
        'fit': '第一次来、只有半天、想看寺院和老街；上百岁宫坐缆车。',
        'summary': '从民宿步行到肉身宝殿，北门上、南门下，沿神光岭走过上禅堂、旃檀禅林到化城寺，再坐缆车往返百岁宫，最后从迎仙桥坐大巴下山。',
        'stops': [
            ('居之林民宿', '九华山居之林民宿(肉身宝殿店)', '出发。'),
            ('肉身宝殿北门', '肉身宝殿北门', '从北门进，沿台阶上到肉身宝殿。'),
            ('肉身宝殿', '肉身宝殿', '供奉金地藏肉身的主殿。参观后从南门台阶下。'),
            ('上禅堂', '上禅堂', '南门下来就到，在神光岭南侧半山腰。'),
            ('旃檀禅林', '旃檀禅林', ''),
            ('化城寺', '化城寺', '九华山开山祖寺。'),
            ('百岁宫缆车下站', '百岁宫缆车站', '在祇园寺附近。缆车 6:30–17:00 运行，咨询 0566-2831633。'),
            ('百岁宫', '百岁宫', '参观后原路步行回缆车上站，坐缆车下山。'),
            ('迎仙桥游客服务分中心', '迎仙桥游客服务分中心', '在这里坐下山大巴出景区：6:30–17:30，节假日延至 22:00。'),
        ],
        'legs': [
            # owner's way (2026-09-28): the steps beside 三角洲车站 down to 神光岭广场 (modelled by corrections.py, not on the
            # mapped network) and the walk across the square go straight from the stop: down to the square's north tip,
            # across it to the middle one of the three bridges in front of the gate, over the bridge to 北门
            {'parts': [('walk', [(-1962, -148), S(-1934, -106), S(-1779, 48), S(-1786, 61)], 'direct')], 'minutes': 9, 'minutesBy': '居之林业主',
             'note': '三角洲车站旁台阶下到神光岭广场，穿过广场到北门'},
            # straight through the gate's central arch to the footway behind it, passing west of the house at the gate's
            # east end (the mapped footways only reach it round by the stream; user 2026-09-28), then south along it. It
            # stops 58 m short of the hall: the last stretch is the stair climb, drawn straight
            {'parts': [('walk', [S(-1799.27, 96.71), (-1795, 331)], 'direct')], 'note': '北门进，上台阶'},
            {'parts': [('walk', [])], 'note': '南门下台阶'},
            {'parts': [('walk', [])]},
            {'parts': [('walk', [])]},
            {'parts': [('walk', [])]},
            # the mapped 百岁宫缆车 line runs from the upper station down, so going up uses it reversed
            {'parts': [('funicular', '百岁宫缆车', False), ('walk', [])], 'note': '坐缆车上山'},
            {'parts': [('walk', []), ('funicular', '百岁宫缆车', True), ('walk', [])], 'note': '坐缆车下山'},
        ],
        'tips': [
            '前山台阶多，穿防滑鞋；山上比山下凉，带一件薄外套。',
            '礼佛时不要踩门槛；殿内佛像前请先看现场是否允许拍照。',
            '百岁宫缆车 17:00 停运，下山大巴 17:30 收班（节假日延至 22:00），下午出发注意时间。',
        ],
        'sources': [{'name': '居之林民宿业主推荐线路（2026-09-28）', 'url': ''}, OFFICIAL, BENDIBAO_CABLE, SOHU],
    },
    {
        'id': 'tiantai-classic',
        'name': '天台一日线 · 索道上山、步行下山',
        'short': '天台一日线',
        'by': '热门线路 · 居之林出发',
        'duration': '约 5–6 小时',
        'tags': ['必游', '登顶', '索道上、步行下', '爬山'],
        'fit': '有一整天、体力较好、想看高山风景和天台；下山全程走台阶，膝盖不好可原路坐索道下山。',
        'summary': '从居之林走到三角洲车站，坐景交车到凤凰松，索道上天台，出上站先到古拜经台，上天台正顶天台禅寺再回到古拜经台，经慧居寺步行下山，回凤凰松坐车到三角洲，步行回民宿。',
        'stops': [
            ('居之林民宿', '九华山居之林民宿(肉身宝殿店)', '出发，步行到三角洲车站。'),
            ('三角洲车站', '三角洲车站', '在这里坐去天台的景交车：途经肉身宝殿西门站、小天台站，终点凤凰松站，也可坐到天台索道停车场。九华街发往天台 6:30–17:00。'),
            ('凤凰松车站', '凤凰松车站', '终点站。'),
            ('天台索道下站', '天台索道站', '天台索道 7:00–17:00，咨询 0566-3289022。'),
            ('天台索道上站', '天台索道上站', '出站先到古拜经台。'),
            # user 2026-09-30: upper station → 古拜经台 → 天台禅寺 and back to 古拜经台, then down; 十王峰 left out
            ('古拜经台', '古拜经台', ''),
            ('天台禅寺', '天台禅寺', '天台正顶，海拔约 1306 米，九华山位置最高的寺院。参观后原路回古拜经台。'),
            ('古拜经台', '古拜经台', '从这里开始步行下山。'),
            ('慧居寺', '慧居寺', '下山途中。'),
            ('凤凰松', '凤凰松', ''),
            ('凤凰松车站', '凤凰松车站', '坐景交车返回：天台发往九华街 7:00–17:30，开往终点虎形山车站，途经三角洲车站。'),
            ('三角洲车站', '三角洲车站', '在三角洲下车，步行回民宿。'),
            ('居之林民宿', '九华山居之林民宿(肉身宝殿店)', '回到民宿。'),
        ],
        'legs': [
            {'parts': [('walk', [])]},
            # the quickest road from 三角洲 already runs past 肉身宝殿's west side and within 80 m of 小天台, as the bus does
            {'parts': [('bus', '天台景区专线')], 'note': '途经肉身宝殿西门站、小天台站'},
            {'parts': [('walk', [])]},
            {'parts': [('cable', '天台索道', True)], 'note': '坐索道上山'},
            {'parts': [('walk', [])]},
            {'parts': [('walk', [])], 'note': '上天台正顶'},
            {'parts': [('walk', [])], 'note': '原路回古拜经台'},
            {'parts': [('walk', [])], 'note': '开始步行下山'},
            {'parts': [('walk', [])]},
            {'parts': [('walk', [])]},
            {'parts': [('bus', '天台景区专线')], 'note': '开往虎形山，在三角洲下车'},
            {'parts': [('walk', [])]},
        ],
        'tips': [
            '全程步行上下要爬近万级台阶；带老人小孩可以索道上下，山上游览约 3 小时。',
            '从天台返回九华街的末班车是 17:30，索道 17:00 停运，下午两点后再出发时间偏紧。',
            '峰顶风大、气温低，雾天能见度差，出发前看天气。',
        ],
        'sources': [{'name': '居之林民宿业主：三角洲车站上下车、途经站点与返程（2026-09-28）', 'url': ''}, CHINAPP, BENDIBAO, OFFICIAL],
    },
]


# ---- networks --------------------------------------------------------------------------------------------------
def key(p):
    return (round(p[0] / 3), round(p[1] / 3))


def build(kinds):
    adj, xy = defaultdict(list), {}
    for r in G['roads']:
        if r['kind'] not in kinds:
            continue
        p = r['pts']
        for a, b in zip(p, p[1:]):
            n = max(1, int(math.dist(a, b) // 8)); prev = a
            for s in range(1, n + 1):
                q = (a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n)
                ka, kb = key(prev), key(q); xy[ka] = tuple(prev); xy[kb] = q
                if ka != kb:
                    adj[ka].append((kb, r['kind'])); adj[kb].append((ka, r['kind']))
                prev = q
    comp, c = {}, 0
    for v in adj:  # keep the largest connected piece; islands would strand a route
        if v in comp:
            continue
        c += 1; stack = [v]; comp[v] = c
        while stack:
            u = stack.pop()
            for w, _ in adj[u]:
                if w not in comp:
                    comp[w] = c; stack.append(w)
    main = Counter(comp.values()).most_common(1)[0][0]
    return adj, xy, [k for k in xy if comp.get(k) == main]


WALK = build({'footway', 'path', 'steps', 'pedestrian', 'primary', 'secondary', 'tertiary', 'residential', 'service', 'unclassified', 'living_street'})
DRIVE = build({'primary', 'secondary', 'tertiary', 'residential', 'service', 'unclassified'})


def walk_minutes(d, dh, kind):
    s = dh / d if d else 0
    kmh = 6 * math.exp(-3.5 * abs(s + 0.05))  # Tobler's hiking function
    return d / 1000 / max(kmh, 0.4) * 60 * (1.3 if kind == 'steps' else 1)


def snap(net, x, z):
    _, xy, nodes = net
    k = min(nodes, key=lambda k: (xy[k][0] - x) ** 2 + (xy[k][1] - z) ** 2)
    return k, math.hypot(xy[k][0] - x, xy[k][1] - z)


def shortest(net, s, t, walking):
    adj, xy, _ = net
    best, prev, pq = {s: 0.0}, {}, [(0.0, s)]
    while pq:
        c, u = heapq.heappop(pq)
        if u == t:
            break
        if c > best[u]:
            continue
        for v, kind in adj[u]:
            d = math.dist(xy[u], xy[v])
            w = walk_minutes(d, height(*xy[v]) - height(*xy[u]), kind) if walking else d
            if c + w < best.get(v, 1e18):
                best[v] = c + w; prev[v] = (u, kind); heapq.heappush(pq, (c + w, v))
    if t not in best:
        raise SystemExit(f'no path between {xy[s]} and {xy[t]}')
    path = [t]
    while path[-1] != s:
        path.append(prev[path[-1]][0])
    path.reverse()
    return [xy[k] for k in path], [prev[k][1] for k in path[1:]]


def measure(pts, walking=True, kinds=None):
    m = up = down = minutes = 0.0
    if kinds is None:
        kinds = ['path'] * (len(pts) - 1)
    assert len(kinds) == len(pts) - 1
    for a, b, kind in zip(pts, pts[1:], kinds):
        d = math.dist(a, b); dh = height(*b) - height(*a)
        m += d; up += max(dh, 0); down += max(-dh, 0); minutes += walk_minutes(d, dh, kind) if walking else 0
    return m, up, down, minutes


def walk_part(a, b, via, direct=False):
    """Quickest walk from a to b through the via points; S(x, z) via points, and b with `direct`, are reached straight."""
    pts, kinds = [tuple(a)], []
    hops = list(via) + [S(*b) if direct else tuple(b)]
    for k, q in enumerate(hops):
        p = pts[-1]
        if isinstance(q, S):
            n = max(1, int(math.dist(p, q) // 8))
            pts += [(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n) for i in range(1, n + 1)]
            kinds += ['direct'] * n  # curated straight schematic, not a mapped edge
            continue
        (s, ds), (t, dt) = snap(WALK, *p), snap(WALK, *q)
        seg, edge_kinds = shortest(WALK, s, t, True)
        pts += seg
        kinds += ['connector'] + edge_kinds
        if k == len(hops) - 1 or isinstance(hops[k + 1], S):
            pts.append(tuple(q)); kinds.append('connector')
    return pts, kinds


# station stops at each end of a line, in the line's stored order; rides run station to station
STATIONS = {'百岁宫缆车': ('百岁宫缆车上站', '百岁宫缆车站'), '天台索道': ('天台索道站', '天台索道上站')}


def line_part(name, forward):
    line = next((c for c in G['cables'] + G.get('funicular', []) if c['name'] == name), None)
    pts = [tuple(p) for p in line['pts']]
    if name in STATIONS:
        a, b = (places[n] for n in STATIONS[name])
        pts = [(a['x'], a['z'])] + pts + [(b['x'], b['z'])]
    return pts if forward else pts[::-1]


def simplify(pts, tol=1.2):
    if len(pts) < 3:
        return [list(p) for p in pts]
    return [list(p) for p in LineString(pts).simplify(tol, preserve_topology=False).coords]



def route_segments(pts, kinds, walking=True, tol=1.2):
    """Keep every provenance/type boundary when simplifying, including internal forced connections."""
    assert len(kinds) == len(pts) - 1
    runs = []
    start = 0
    for end in range(1, len(kinds) + 1):
        if end < len(kinds) and kinds[end] == kinds[start]:
            continue
        points = pts[start:end + 1]
        m, up, down, minutes = measure(points, walking, kinds[start:end])
        if m > 1e-6:
            runs.append({'kind': kinds[start], 'estimated': kinds[start] in ('connector', 'direct'),
                         'pts': simplify(points, tol), 'm': m, 'minutes': minutes})
        start = end
    return runs


def generate():
    out = []
    for R in ROUTES:
        stops = []
        for label, name, note in R['stops']:
            p = places[name]
            stops.append({'n': label, 'place': name, 'x': round(p['x'], 1), 'z': round(p['z'], 1), 'h': round(height(p['x'], p['z'])), 'note': note})
        legs = []
        for i, L in enumerate(R['legs']):
            a, b = stops[i], stops[i + 1]
            parts, cursor = [], (a['x'], a['z'])
            for j, part in enumerate(L['parts']):
                mode = part[0]
                last = j == len(L['parts']) - 1
                if mode in ('funicular', 'cable'):
                    pts = line_part(part[1], part[2])
                    m = sum(math.dist(p, q) for p, q in zip(pts, pts[1:]))
                    dh = height(*pts[-1]) - height(*pts[0])
                    # ride time is not published; estimate 2.5 m/s plus 2 minutes to board, and say so on the page
                    parts.append({'mode': mode, 'line': part[1], 'pts': simplify(pts, .5), 'm': round(m), 'up': round(max(dh, 0)),
                                  'down': round(max(-dh, 0)), 'minutes': round(m / 2.5 / 60 + 2)})
                    cursor = pts[-1]
                elif mode == 'bus':
                    (s, ds), (t, dt) = snap(DRIVE, *cursor), snap(DRIVE, b['x'], b['z'])
                    network_pts, kinds = shortest(DRIVE, s, t, False)
                    pts = [cursor] + network_pts + [(b['x'], b['z'])]
                    kinds = ['connector'] + kinds + ['connector']
                    m = sum(math.dist(p, q) for p, q in zip(pts, pts[1:]))
                    parts.append({'mode': 'bus', 'line': part[1], 'pts': simplify(pts, 2), 'segments': route_segments(pts, kinds, False, 2), 'm': round(m), 'minutes': round(m / 1000 / 20 * 60)})
                    cursor = (b['x'], b['z'])
                else:
                    if last:
                        target = (b['x'], b['z'])
                    else:  # walk to where the next part (a cable line) starts
                        nxt = L['parts'][j + 1]
                        target = line_part(nxt[1], nxt[2])[0]
                    pts, kinds = walk_part(cursor, target, part[1], len(part) > 2 and part[2] == 'direct')
                    m, up, down, minutes = measure(pts, kinds=kinds)
                    # connectors (stop to network) are kept as their own flagged runs so the page can draw them lighter
                    parts.append({'mode': 'walk', 'pts': simplify(pts), 'm': round(m), 'up': round(up), 'down': round(down),
                                  'minutes': max(1, round(minutes)), 'segments': route_segments(pts, kinds),
                                  'joinStart': kinds[0] in ('connector', 'direct'), 'joinEnd': kinds[-1] in ('connector', 'direct')})
                    cursor = target
            leg = {'from': i, 'to': i + 1, 'parts': parts}
            if 'note' in L:
                leg['note'] = L['note']
            est = sum(p['minutes'] for p in parts)
            leg['minutes'] = L.get('minutes', est)
            leg['minutesBy'] = L.get('minutesBy', '估算')
            leg['m'] = sum(p['m'] for p in parts)
            leg['walkM'] = sum(p['m'] for p in parts if p['mode'] == 'walk')
            leg['up'] = sum(p.get('up', 0) for p in parts if p['mode'] == 'walk')
            leg['down'] = sum(p.get('down', 0) for p in parts if p['mode'] == 'walk')
            legs.append(leg)
        route = {k: R[k] for k in ('id', 'name', 'short', 'by', 'duration', 'tags', 'fit', 'summary', 'tips', 'sources')}
        route['featured'] = R.get('featured', False)
        route['stops'] = stops
        route['legs'] = legs
        route['walkM'] = sum(l['walkM'] for l in legs)
        route['walkMinutes'] = sum(sum(p['minutes'] for p in l['parts'] if p['mode'] == 'walk') if l['minutesBy'] == '估算' else l['minutes'] for l in legs)
        route['climb'] = sum(l['up'] for l in legs)
        route['descent'] = sum(l['down'] for l in legs)
        out.append(route)

    G['routes'] = out
    G.setdefault('stats', {})['routes'] = len(out)
    (DATA / 'geodata.json').write_text(json.dumps(G, ensure_ascii=False, separators=(',', ':')))
    for r in out:
        print(f"{r['short']}: 步行 {r['walkM'] / 1000:.1f} km / 约 {r['walkMinutes']} 分钟，爬升 {r['climb']} m，下降 {r['descent']} m")
        for l in r['legs']:
            a, b = r['stops'][l['from']]['n'], r['stops'][l['to']]['n']
            desc = ' + '.join(f"{p['mode']} {p['m']}m/{p['minutes']}min" for p in l['parts'])
            print(f"   {a} → {b}: {l['minutes']} 分钟（{l['minutesBy']}） {desc}  上{l['up']} 下{l['down']}")


if __name__ == "__main__":
    generate()

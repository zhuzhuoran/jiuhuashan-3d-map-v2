"""Fit styled buildings to the ground and to their neighbours so nothing interpenetrates (run after buildings.py).

Idempotent: every value is recomputed from the footprint rings and site/data/terrain.json, never from its own output.
- base: 70th-percentile ring height (as buildings.py), raised only where the DEM under the footprint would reach the
  eaves (the hillside used to come up through some roofs). Being dug into the uphill side by a storey or two is normal
  here; on the downhill side the renderer adds lower storeys. 百岁宫 (541482372) keeps its cliff base on purpose.
- partyEdges: ring edges that abut another footprint (row houses). The renderer leaves these blank: no windows,
  pent eaves, balconies, AC units or signs poking into the neighbour.
- partyGable / partyEave: whether those shared walls are gable ends or eave sides, so eaves stop at the neighbour.
- eaveRoom: clear distance to the nearest other footprint (caps the overhang of the hand-built temple roofs).
- front: if buildings.py picked a shared wall as the street front, the nearest-to-road free wall takes over, so the
  shopfront and business sign stay visible.
"""
import base64, json, math, struct
from pathlib import Path
from shapely.geometry import Point, Polygon
from shapely.strtree import STRtree

ROOT = Path(__file__).resolve().parents[2]
G = json.loads((ROOT / 'site/data/geodata.json').read_text())
M = json.loads((ROOT / 'site/data/terrain.json').read_text())
W, D, N = M['W'], M['D'], M['N']
H = struct.unpack('<' + 'H' * N * N, base64.b64decode(M['h']))
CLIFF = {541482372}


def height(x, z):
    u = min(N - 1.001, max(0, (x + W / 2) / W * (N - 1))); v = min(N - 1.001, max(0, (z + D / 2) / D * (N - 1)))
    i, j = int(u), int(v); a, b = u - i, v - j
    return ((H[j * N + i] * (1 - a) + H[j * N + i + 1] * a) * (1 - b) + (H[(j + 1) * N + i] * (1 - a) + H[(j + 1) * N + i + 1] * a) * b) / 4


DRIVE = [r for r in G['roads'] if r['kind'] in ('primary', 'secondary', 'tertiary', 'service', 'residential', 'unclassified')]
WALK = [r for r in G['roads'] if r['kind'] in ('footway', 'path', 'steps', 'pedestrian')]


def road_dist(x, z, roads):  # same measure as buildings.py
    best = 1e9
    for r in roads:
        pts = r['pts']
        for k in range(1, len(pts)):
            a, b = pts[k - 1], pts[k]
            if min(a[0], b[0]) - 40 > x or max(a[0], b[0]) + 40 < x or min(a[1], b[1]) - 40 > z or max(a[1], b[1]) + 40 < z:
                continue
            dx, dz = b[0] - a[0], b[1] - a[1]
            t = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz or 1)))
            best = min(best, math.hypot(x - a[0] - t * dx, z - a[1] - t * dz))
    return best


B = G['buildings']
P = [Polygon(b['ring']) for b in B]
tree = STRtree(P)
raised = party_total = fronts_moved = 0
for bi, (b, poly) in enumerate(zip(B, P)):
    ring = b['ring']
    hs = [height(x, z) for x, z in ring]
    if b['osmId'] not in CLIFF:
        base = sorted(hs)[int((len(hs) - 1) * .7)]
        x0, z0, x1, z1 = poly.bounds
        top_ground = max(hs)
        for i in range(int((x1 - x0) / 1.5) + 2):
            for j in range(int((z1 - z0) / 1.5) + 2):
                x, z = x0 + i * 1.5, z0 + j * 1.5
                if poly.contains(Point(x, z)):
                    top_ground = max(top_ground, height(x, z))
        allowed = b['wallHeight'] - .6
        new = max(base, top_ground - allowed)
        b['base'] = round(new, 2)
        if new - base > .05:
            b['baseRaise'] = round(new - base, 2); raised += 1
        else:
            b.pop('baseRaise', None)
    near = [j for j in tree.query(poly.buffer(6)) if j != bi]
    b['eaveRoom'] = round(min([poly.distance(P[j]) for j in near] + [5.0]), 2)
    signed = sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(ring, ring[1:] + ring[:1]))
    ux, uz = b['axis']
    edges, gable, eave = [], False, False
    for i in range(len(ring)):
        a, c = ring[i], ring[(i + 1) % len(ring)]
        L = math.dist(a, c)
        if L < 1.2:
            continue
        nx, nz = (1 if signed > 0 else -1) * (c[1] - a[1]) / L, (-1 if signed > 0 else 1) * (c[0] - a[0]) / L
        hits = 0
        for t in (.2, .5, .8):
            pt = Point(a[0] + (c[0] - a[0]) * t + nx * .35, a[1] + (c[1] - a[1]) * t + nz * .35)
            if any(P[j].distance(pt) < .6 for j in near):
                hits += 1
        if hits >= 2:
            edges.append(i)
            if abs((c[0] - a[0]) / L * ux + (c[1] - a[1]) / L * uz) < .5:
                gable = True
            else:
                eave = True
    if edges:
        b['partyEdges'] = edges; party_total += len(edges)
    else:
        b.pop('partyEdges', None)
    if b['front'] in edges:
        best = (1e9, -1)
        for i in range(len(ring)):
            a, c = ring[i], ring[(i + 1) % len(ring)]
            if i in edges or math.dist(a, c) < 2.5:
                continue
            mx, mz = (a[0] + c[0]) / 2, (a[1] + c[1]) / 2
            best = min(best, (min(road_dist(mx, mz, DRIVE), road_dist(mx, mz, WALK) + 3), i))
        if best[1] >= 0:
            b['front'], b['frontDist'] = best[1], round(best[0], 1) if best[0] < 1e8 else None
            fronts_moved += 1
    b['partyGable'], b['partyEave'] = gable, eave

G['stats']['basesRaisedOnSlopes'] = raised
G['stats']['partyWallEdges'] = party_total
(ROOT / 'site/data/geodata.json').write_text(json.dumps(G, ensure_ascii=False, separators=(',', ':')))
# Keep the GIS export's base in step with the scene.
gj_path = ROOT / 'site/data/buildings.geojson'
gj = json.loads(gj_path.read_text())
by_id = {b['id']: b for b in B}
for f in gj['features']:
    f['properties']['base'] = by_id[f['properties']['id']]['base']
gj_path.write_text(json.dumps(gj, ensure_ascii=False, separators=(',', ':')))
print(json.dumps({'basesRaised': raised, 'partyWallEdges': party_total, 'frontsMovedOffSharedWalls': fronts_moved,
                  'buildingsWithPartyWalls': sum(1 for b in B if b.get('partyEdges'))}, ensure_ascii=False))

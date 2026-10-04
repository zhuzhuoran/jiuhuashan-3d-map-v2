"""Apply the owner's 2026-10-04 circled public toilet; run after other data generation. Idempotent."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
PATH = ROOT / 'site/data/geodata.json'
G = json.loads(PATH.read_text())
def lonlat(x, z):
    return round(117.8115 + x / 95950, 7), round(30.482 - z / 110900, 7)

# The circled red roof is this footprint, beside (not including) the smaller grey-roofed house.
delta_building = next(b for b in G['buildings'] if b['osmId'] == 609946470)
DELTA_TOILET = {
    'n': '公厕（三角洲车站停车场旁）', 'shortName': '公厕', 'category': 'service', 'k': '公共厕所',
    'p': 3, 'zone': '九华街（镇区）', 'x': delta_building['center'][0], 'z': delta_building['center'][1],
    'quality': 'user_confirmed', 'src': '用户截图指认（2026-10-04）', 'sources': [], 'sourceFamilies': ['owner'],
    'aliases': ['三角洲公厕', '三角洲车站公厕', '三角洲停车场厕所', '三角洲卫生间'],
    'note': '三角洲车站停车场旁的公共厕所。', 'address': '三角洲车站停车场旁', 'searchable': True,
    'positionNote': '用户于 2026-10-04 在截图中圈出停车场旁红顶建筑并确认是公厕；位置沿用该建筑的地图轮廓。',
    'model': {'kind': 'public-toilet', 'building': delta_building['osmId']},
    'modelNote': '沿用地图统一公厕示意模型：白墙、灰色平顶、蓝色公共厕所标牌及男女入口。',
}
DELTA_TOILET['lon'], DELTA_TOILET['lat'] = lonlat(DELTA_TOILET['x'], DELTA_TOILET['z'])
delta_place = next((p for p in G['places'] if p['n'] == DELTA_TOILET['n']), None)
if delta_place is None:
    G['places'].append(DELTA_TOILET)
else:
    delta_place.update(DELTA_TOILET)

G.setdefault('corrections', {}).setdefault('places', {})[DELTA_TOILET['n']] = DELTA_TOILET['positionNote']
G['stats']['places'] = len(G['places'])
G['stats']['services'] = sum(p['category'] == 'service' for p in G['places'])
G['stats']['searchablePlaces'] = sum(bool(p.get('searchable')) for p in G['places'])
G['stats']['userConfirmed'] = sum(p['quality'] == 'user_confirmed' for p in G['places'])
PATH.write_text(json.dumps(G, ensure_ascii=False, separators=(',', ':')))
print(DELTA_TOILET['n'], DELTA_TOILET['model'])

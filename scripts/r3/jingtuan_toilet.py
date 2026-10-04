"""Apply the owner's 2026-10-04 circled public toilet near 净土庵; run after other data generation. Idempotent."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
PATH = ROOT / 'site/data/geodata.json'
G = json.loads(PATH.read_text())
def lonlat(x, z):
    return round(117.8115 + x / 95950, 7), round(30.482 - z / 110900, 7)

# 360地图's pin fell on the grey-roofed house 609909599; the owner circled the small dark-red hipped roof beside it.
NAME = '公共厕所(AH-CIZ-0666)'
building = next(b for b in G['buildings'] if b['osmId'] == 609909660)
toilet = next(p for p in G['places'] if p['n'] == NAME)
POSITION_NOTE = '用户于 2026-10-04 在截图中圈出净土庵东南、原标注点旁的深红四坡顶小楼并确认是公厕；位置沿用该建筑的地图轮廓，360地图原坐标保留在 rawCoordinate。'
toilet.update({
    'displayName': '公共厕所（集体市场后）',  # the owner's name for it (2026-10-04); n keeps the 360地图 listing name
    'aliases': ['集体市场公厕', '集体市场厕所', '集体市场卫生间', '净土庵公厕'],
    'x': building['center'][0], 'z': building['center'][1], 'quality': 'user_confirmed',
    'positionNote': POSITION_NOTE,
    'model': {'kind': 'public-toilet', 'building': building['osmId']},
    'modelNote': '沿用地图统一公厕示意模型：白墙、灰色平顶、蓝色公共厕所标牌及男女入口。',
})
toilet['lon'], toilet['lat'] = lonlat(toilet['x'], toilet['z'])

G.setdefault('corrections', {}).setdefault('places', {})[NAME] = POSITION_NOTE
G['stats']['userConfirmed'] = sum(p['quality'] == 'user_confirmed' for p in G['places'])
PATH.write_text(json.dumps(G, ensure_ascii=False, separators=(',', ':')))
print(NAME, toilet['x'], toilet['z'], toilet['model'])

"""Owner's 2026-10-14 screenshot correction; safe to rerun after data generation."""
import csv
import json
from pathlib import Path

from place_scope import apply_scope

ROOT = Path(__file__).resolve().parents[2]
MODEL_ID = 'resident-half-court'
OLD_PLACE_NAME = '居民篮球场'
REMOVED_NAME = '石斛博物馆'
REMOVAL_NOTE = '用户于 2026-10-14 确认截图圈出的石斛博物馆不存在，移除该平台点位。'
POSITION_NOTE = '用户于 2026-10-14 在三维地图截图中圈出最南侧小水塘以南、芙蓉路与步道之间的三角形空地，并确认是居民篮球半场；按圈图定位，位置和朝向为近似。'
MODEL_NOTE = '按用户确认的半场用途作简易示意：单侧篮架、半场标线；场地尺寸、配色及篮架样式未经实测。'


def apply_resident_half_court(data):
    # This is scenery only: no named POI, directory result, map pin or place card.
    data['places'] = [p for p in data['places'] if p['n'] != OLD_PLACE_NAME]
    models = data.setdefault('siteModels', [])
    model = next((m for m in models if m['id'] == MODEL_ID), None)
    if model is None:
        model = {'id': MODEL_ID}
        models.append(model)
    x, z = -1630, 127.5
    model.update({
        'kind': 'basketball-half-court', 'x': x, 'z': z,
        'width': 12.5, 'depth': 11, 'front': [.6, .8],
        'source': POSITION_NOTE, 'modelNote': MODEL_NOTE,
    })
    corrections = data.setdefault('corrections', {})
    corrections.setdefault('removedPlaces', {})[REMOVED_NAME] = REMOVAL_NOTE
    corrections.setdefault('places', {}).pop(OLD_PLACE_NAME, None)
    corrections.setdefault('addedModels', {})[MODEL_ID] = POSITION_NOTE
    apply_scope(data)
    data['stats']['userConfirmed'] = sum(p.get('quality') == 'user_confirmed' for p in data['places'])
    return model


def main():
    data_dir = ROOT / 'site/data'
    path = data_dir / 'geodata.json'
    data = json.loads(path.read_text())
    model = apply_resident_half_court(data)
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))

    # Remove the false listing and any POI from the superseded local court preview.
    path = data_dir / 'places.csv'
    with path.open(encoding='utf-8-sig', newline='') as f:
        rows = list(csv.reader(f))
    rows = [r for r in rows if r[0] not in (OLD_PLACE_NAME, REMOVED_NAME)]
    with path.open('w', encoding='utf-8-sig', newline='') as f:
        csv.writer(f, lineterminator='\n').writerows(rows)

    path = data_dir / 'provenance.json'
    provenance = json.loads(path.read_text())
    for key in ('places', 'sights', 'services', 'platformListings', 'userConfirmed', 'searchablePlaces'):
        provenance['stats'][key] = data['stats'][key]
    provenance.setdefault('corrections', {}).setdefault('removedPlaces', {})[REMOVED_NAME] = REMOVAL_NOTE
    provenance['corrections'].setdefault('places', {}).pop(OLD_PLACE_NAME, None)
    provenance['corrections'].setdefault('addedModels', {})[MODEL_ID] = POSITION_NOTE
    path.write_text(json.dumps(provenance, ensure_ascii=False, indent=1))
    print(f'{REMOVED_NAME} removed; scenery half court at ({model["x"]}, {model["z"]})')


if __name__ == '__main__':
    main()

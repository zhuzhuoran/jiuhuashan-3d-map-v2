"""Apply reviewed, source-backed card text. Run after guide.py.

The curated input lives in research/place-details/catalog.json. Unconfirmed
material stays outside that catalog and is never copied to the application.
Coordinates, classifications, existing photos, and unrelated places are preserved.
"""
import argparse
import csv
import io
import json
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
CATALOG = ROOT / 'research/place-details/catalog.json'
DATA = ROOT / 'site/data/geodata.json'
TONGHUI_CONFIRMATION = '用户2026-09-30确认：通慧庵与通慧禅林是同一寺院，以“通慧禅林”为名；保留原通慧禅林坐标。'


def merge_confirmed_places(data):
    """Preserve source records without interpreting identity as surveyed position."""
    places = data['places']
    canonical = next(p for p in places if p['n'] == '通慧禅林')
    duplicate = next((p for p in places if p['n'] == '通慧庵'), None)
    if duplicate:
        canonical['aliases'] = list(dict.fromkeys([
            *canonical.get('aliases', []), duplicate['n'], *duplicate.get('aliases', []),
        ]))
        known = {source['url'] for source in canonical.get('sources', [])}
        canonical.setdefault('sources', []).extend(source for source in duplicate.get('sources', []) if source['url'] not in known)
        canonical['sourceFamilies'] = list(dict.fromkeys([*canonical.get('sourceFamilies', []), *duplicate.get('sourceFamilies', [])]))
        canonical.setdefault('mergedPlaces', []).append(duplicate)
        places.remove(duplicate)
    if TONGHUI_CONFIRMATION not in canonical.get('positionNote', ''):
        canonical['positionNote'] = ' '.join(filter(None, [canonical.get('positionNote'), TONGHUI_CONFIRMATION]))
    data.setdefault('corrections', {}).setdefault('places', {})['通慧禅林'] = TONGHUI_CONFIRMATION
    stats = data['stats']
    stats['places'] = len(places)
    stats['temples'] = sum(p['category'] == 'temple' for p in places)
    stats['multiSource'] = sum(p['quality'] == 'multi_source' for p in places)
    stats['searchablePlaces'] = sum(bool(p.get('searchable')) for p in places)


def sync_exports(data):
    """Keep current CSV and provenance consistent with the confirmed merge."""
    stream = io.StringIO(newline='')
    writer = csv.writer(stream)
    writer.writerow(['名称', '分类', '地址', '经度_WGS84', '纬度_WGS84', '定位质量', '来源平台', '原始坐标系', '原始经度', '原始纬度', '来源链接', '营业状态'])
    for place in sorted(data['places'], key=lambda p: (p['category'], p['n'])):
        raw = place.get('rawCoordinate') or {}
        writer.writerow([place.get('displayName') or place['n'], place['category'], place.get('address', ''), place['lon'], place['lat'], place['quality'], '、'.join(place.get('sourceFamilies', [])) or place.get('src', ''), raw.get('crs', 'WGS84'), raw.get('longitude', ''), raw.get('latitude', ''), ' | '.join(s['url'] for s in place.get('sources', [])), place.get('businessStatus', '')])
    csv_path = ROOT / 'site/data/places.csv'
    content = stream.getvalue().encode('utf-8-sig')
    if csv_path.read_bytes() != content:
        csv_path.write_bytes(content)
    prov_path = ROOT / 'site/data/provenance.json'
    provenance = json.loads(prov_path.read_text())
    for key in ('places', 'temples', 'multiSource', 'searchablePlaces'):
        provenance['stats'][key] = data['stats'][key]
    provenance['corrections']['places']['通慧禅林'] = TONGHUI_CONFIRMATION
    content = json.dumps(provenance, ensure_ascii=False, indent=1)
    if prov_path.read_text() != content:
        prov_path.write_text(content)


def enrich(data, catalog):
    places = {place['n']: place for place in data['places']}
    assert len(places) == len(data['places']), 'Duplicate place names'
    sources = catalog['sources']
    names = set()
    for entry in catalog['places']:
        name = entry['name']
        assert name not in names, f'Duplicate catalog entry: {name}'
        names.add(name)
        assert name in places, f'Unknown place: {name}'
        assert entry['highlight'].strip() and entry['story'] and entry['locator'].strip(), name
        used = []
        for paragraph in entry['story']:
            assert paragraph['text'].strip() and paragraph['sources'], name
            # 传说 and 信仰 are labelled as such on the card (guide.js KIND), never presented as recorded history.
            assert paragraph['kind'] in ('史料', '建筑', '地貌', '提示', '传说', '信仰'), name
            for key in paragraph['sources']:
                source = sources[key]
                url = urlparse(source['url'])
                assert url.scheme == 'https' and url.hostname == 'www.jiuhuashan.gov.cn', key
                snapshot = (ROOT / source['snapshot']).resolve()
                assert snapshot.is_relative_to(ROOT / 'research') and snapshot.is_file(), key
                if key not in used:
                    used.append(key)
        place = places[name]
        story = [{key: paragraph[key] for key in ('kind', 'text')} for paragraph in entry['story']]
        # Fail before replacing another author's text. Reapplying our own output
        # is permitted, so normal data rebuilds and repeated runs are stable.
        assert not place.get('story') or place['story'] == story or place.get('storyCatalog') == 'place-details', f'Existing story needs editorial review: {name}'
        place.update(
            highlight=entry['highlight'], story=story,
            storySources=[{key: sources[source][key] for key in ('name', 'url')} for source in used],
            storyCatalog='place-details',
        )
    return len(names)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Check that published data matches the reviewed catalog without writing')
    args = parser.parse_args()
    data = json.loads(DATA.read_text())
    before = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    merge_confirmed_places(data)
    count = enrich(data, json.loads(CATALOG.read_text()))
    from source_enrichment import enrich as enrich_sources, CATALOG as SOURCE_CATALOG
    enriched_count = enrich_sources(data, json.loads(SOURCE_CATALOG.read_text()))
    after = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    if args.check:
        assert before == after, 'Run scripts/r3/place_details.py to apply the reviewed catalog'
    elif before != after:
        DATA.write_text(after)
    if not args.check:
        sync_exports(data)
    print(json.dumps({'reviewed_place_cards': count, 'additional_enriched_cards': enriched_count, 'status': 'passed', 'mode': 'check' if args.check else 'apply'}, ensure_ascii=False))


if __name__ == '__main__':
    main()

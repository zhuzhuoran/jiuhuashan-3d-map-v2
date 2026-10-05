"""Apply visually reviewed place photographs after place_details.py.

The catalog and JPEGs are checked in; rebuilding needs no external image hosts.
Unreviewed candidates are kept outside the catalog and never enter the app.
"""
import argparse
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'site/data/geodata.json'
CATALOG = ROOT / 'research/place-photos/catalog.json'
SOURCES = {
    'Wikimedia Commons': {'host': 'commons.wikimedia.org', 'prefix': 'commons', 'id': 'commonsPageId'},
    'Flickr': {'host': 'www.flickr.com', 'prefix': 'flickr', 'id': 'flickrPhotoId'},
    '佛教导航': {'host': 'www.fjdh.cn', 'prefix': 'domestic', 'id': 'assetId'},
    '去哪儿攻略': {'host': 'touch.travel.qunar.com', 'prefix': 'domestic', 'id': 'assetId'},
    '相约久久': {'host': 'www.meet99.com', 'prefix': 'domestic', 'id': 'assetId'},
    '九华旅游花台索道（搜狐号）': {'host': 'www.sohu.com', 'prefix': 'domestic', 'id': 'assetId'},
    '国家林业和草原局': {'host': 'www.forestry.gov.cn', 'prefix': 'domestic', 'id': 'assetId'},
    '携程游记': {'host': 'you.ctrip.com', 'prefix': 'domestic', 'id': 'assetId'},
    '九华山本地通': {'host': 'www.jiuhua0566.com', 'prefix': 'domestic', 'id': 'assetId'},
}
PHOTO_FIELDS = ('src', 'alt', 'width', 'height', 'author', 'takenAt',
                'sourceName', 'sourceUrl', 'license', 'licenseUrl', 'publishedAt')


def jpeg_size(content):
    """Read actual JPEG dimensions; host size hints can differ."""
    assert content[:2] == b'\xff\xd8', 'Not a JPEG'
    offset = 2
    while offset < len(content):
        assert content[offset] == 255, 'Invalid JPEG marker'
        while content[offset] == 255:
            offset += 1
        marker = content[offset]
        offset += 1
        if marker in (0xD9, 0xDA):
            break
        if marker == 0x01 or 0xD0 <= marker <= 0xD7:
            continue
        size = int.from_bytes(content[offset:offset + 2], 'big')
        assert size >= 2 and offset + size <= len(content), 'Invalid JPEG segment'
        if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
            height = int.from_bytes(content[offset + 3:offset + 5], 'big')
            width = int.from_bytes(content[offset + 5:offset + 7], 'big')
            return width, height
        offset += size
    raise ValueError('JPEG has no supported size marker')


def enrich(data, catalog):
    places = {p['n']: p for p in data['places']}
    assert len(places) == len(data['places']), 'Duplicate place names'
    reviewed = defaultdict(list)
    paths = set()
    for entry in catalog['photos']:
        name = entry['place']
        assert name in places and places[name].get('searchable'), name
        assert entry['status'] == 'verified' and entry['verification'].strip(), name
        source = SOURCES[entry['sourceName']]
        assert re.fullmatch(rf"media/places/{source['prefix']}-{entry[source['id']]}\.jpg", entry['src']), name
        assert entry['src'] not in paths, f"Duplicate asset: {entry['src']}"
        paths.add(entry['src'])
        for field in ('src', 'alt', 'width', 'height', 'sourceName', 'sourceUrl'):
            assert entry[field], (name, field)
        if entry.get('takenAt'):
            assert re.fullmatch(r'\d{4}-\d{2}-\d{2}', entry['takenAt']), name
        assert urlparse(entry['sourceUrl']).hostname == source['host'], name
        if source['prefix'] == 'domestic':
            # A publicly readable photo is not automatically openly licensed.
            assert entry.get('rightsStatus') == 'not-stated' and entry.get('rightsNote'), name
            assert not entry.get('license') and not entry.get('licenseUrl'), name
            if entry.get('publishedAt'):
                assert re.fullmatch(r'\d{4}(?:-\d{2}-\d{2})?', entry['publishedAt']), name
        else:
            assert entry.get('author') and entry.get('takenAt') and entry.get('license'), name
            assert urlparse(entry['licenseUrl']).hostname == 'creativecommons.org', name
            # Non-commercial licences retain the existing recorded usage conditions.
            assert '-nc' not in entry['licenseUrl'] or catalog.get('nonCommercialUse'), name
        for field in ('sourceUrl', 'downloadUrl', 'originalUrl'):
            assert urlparse(entry[field]).scheme == 'https', (name, field)
        content = (ROOT / 'site' / entry['src']).read_bytes()
        assert hashlib.sha256(content).hexdigest() == entry['sha256'], name
        assert jpeg_size(content) == (entry['width'], entry['height']), name
        assert max(entry['width'], entry['height']) >= (300 if source['prefix'] == 'domestic' else 1920), name
        reviewed[name].append({field: entry[field] for field in PHOTO_FIELDS if entry.get(field)})
    # Do not silently replace photographs added by another editor.
    for name, photos in reviewed.items():
        place = places[name]
        assert not place.get('photos') or place.get('photoCatalog') == 'place-photos' or place['photos'] == photos, name
        # Card thumbnails belong to photo_thumbs.py, which runs next; keep them for unchanged photos.
        thumbs = {p['src']: p['thumb'] for p in place.get('photos') or [] if p.get('thumb')}
        for photo in photos:
            if photo['src'] in thumbs:
                photo['thumb'] = thumbs[photo['src']]
        place.update(photos=photos, photoCatalog='place-photos')
    for place in data['places']:
        if place.get('photoCatalog') == 'place-photos' and place['n'] not in reviewed:
            place.pop('photos', None)
            place.pop('photoCatalog', None)
    return len(reviewed), len(paths)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Validate assets and compare app data without writing')
    args = parser.parse_args()
    data = json.loads(DATA.read_text())
    before = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    cards, photos = enrich(data, json.loads(CATALOG.read_text()))
    after = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    if args.check:
        assert before == after, 'Run scripts/r3/place_photos.py to apply the catalog'
    elif before != after:
        DATA.write_text(after)
    print(json.dumps({'photo_cards': cards, 'new_photos': photos, 'status': 'passed',
                      'mode': 'check' if args.check else 'apply'}))


if __name__ == '__main__':
    main()

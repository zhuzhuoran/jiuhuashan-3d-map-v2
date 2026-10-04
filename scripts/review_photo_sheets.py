"""Create contact sheets from public licensed Flickr candidates for identity review.

Contact sheets are review aids. Original assets are never altered or published.
"""
import concurrent.futures
import io
import json
from pathlib import Path
import requests
from PIL import Image, ImageDraw
from research_places import OUT, HEADERS, save


def main():
    photos, geo = {}, set()
    for file in sorted((OUT / 'flickr').glob('search-*.json')):
        for p in json.loads(file.read_text()).get('photos', []):
            if isinstance(p, dict) and p.get('id'):
                if p.get('sizes') and p.get('ownerNsid'):
                    photos[p['id']] = p
                if file.name.startswith('search-geo-'):
                    geo.add(p['id'])
    kept, excluded = [], []
    for p in photos.values():
        description = (p.get('title', '') + ' ' + p.get('description', '')).lower()
        if any(x in description for x in ('wtwc', 'world traditional wushu', 'putuo', 'jiuhua resort')):
            excluded.append({'id': p['id'], 'reason': '检索命中武术赛事、普陀山或北京九华山庄，与地图地点无关。'})
        else:
            p['geoSearchHit'] = p['id'] in geo
            kept.append(p)
    kept.sort(key=lambda p: (not p['geoSearchHit'], p['ownerNsid'], p.get('title', ''), p['id']))
    save(OUT / 'flickr/discovered.json', list(photos.values()))
    save(OUT / 'flickr/review-order.json', kept)
    save(OUT / 'flickr/excluded-by-subject.json', excluded)
    directory = OUT / 'review-previews'
    directory.mkdir(exist_ok=True)

    def preview(p):
        path = directory / (p['id'] + '.jpg')
        if path.exists():
            return
        sizes = p['sizes']
        selected = sizes.get('w') or sizes.get('n') or sizes.get('m')
        if not selected:
            return
        url = selected['url']
        if url.startswith('//'):
            url = 'https:' + url
        try:
            r = requests.get(url, headers=HEADERS, timeout=25)
            r.raise_for_status()
            Image.open(io.BytesIO(r.content)).verify()
            path.write_bytes(r.content)
        except (requests.RequestException, OSError) as error:
            print(json.dumps({'id': p['id'], 'error': str(error)}), flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(preview, kept))
    for start in range(0, len(kept), 30):
        canvas = Image.new('RGB', (1600, 6 * 230), 'white')
        draw = ImageDraw.Draw(canvas)
        for offset, p in enumerate(kept[start:start + 30]):
            x, y = (offset % 5) * 320, (offset // 5) * 230
            path = directory / (p['id'] + '.jpg')
            if path.exists():
                im = Image.open(path).convert('RGB')
                im.thumbnail((314, 198))
                canvas.paste(im, (x + (320 - im.width) // 2, y + (198 - im.height) // 2))
            draw.text((x + 4, y + 201), f"{start + offset:03d}  {p['id']}  CC:{p['license']}", fill='black')
            draw.text((x + 4, y + 215), p.get('title', '')[:40], fill='black')
        canvas.save(directory / f'sheet-{start // 30:02d}.jpg', quality=90)
    print(json.dumps({'all': len(photos), 'review': len(kept), 'subjectExcluded': len(excluded), 'sheets': (len(kept) + 29) // 30}), flush=True)


if __name__ == '__main__':
    main()

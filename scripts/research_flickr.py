"""Collect public Flickr search metadata for manual image and licence review."""
import argparse
import concurrent.futures
import json
from pathlib import Path
import requests
from research_places import OUT, HEADERS, save, now


def models(html):
    start = html.index('modelExport: ') + len('modelExport: ')
    export = json.JSONDecoder().raw_decode(html[start:])[0]
    main, legend = export['main'], export['legend']

    def resolve(value):
        if isinstance(value, str) and value.startswith('~') and value[1:].isdigit():
            target = main
            for key in legend[int(value[1:])]:
                target = target[int(key)] if isinstance(target, list) else target[key]
            return resolve(target)
        if isinstance(value, list):
            return [resolve(v) for v in value]
        if isinstance(value, dict):
            if 'exportMetaType' in value and 'data' in value:
                return resolve(value['data'])
            return {k: resolve(v) for k, v in value.items()}
        return value
    return {key: resolve(value) for key, value in main.items()}


def search(item):
    query, page = item
    path = OUT / 'flickr' / f'search-{query}-{page}.json'
    if path.exists():
        return json.loads(path.read_text())
    response = requests.get('https://www.flickr.com/search/', params={
        'text': query, 'license': '1,2,3,4,5,6,9,10,11,12,13,14,15,16', 'page': page}, headers=HEADERS, timeout=35)
    response.raise_for_status()
    model = models(response.text)['search-photos-lite-models'][0]
    photos = model['photos']['_data']
    record = {'query': query, 'page': page, 'url': response.url, 'retrievedAt': now(),
              'totalItems': model.get('totalItems', len(photos)), 'photos': photos,
              'status': 'unreviewed'}
    save(path, record)
    return record


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--queries', nargs='+', default=['九华山', '九華山', 'Jiuhua', 'Jiuhuashan', 'Mount Jiuhua'])
    parser.add_argument('--pages', type=int, default=3)
    args = parser.parse_args()
    items = [(query, page) for query in args.queries for page in range(1, args.pages + 1)]
    photos = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        for future in concurrent.futures.as_completed([pool.submit(search, item) for item in items]):
            try:
                r = future.result()
            except (requests.RequestException, ValueError, KeyError) as error:
                print(json.dumps({'status':'request-failed','error':str(error)},ensure_ascii=False),flush=True)
                continue
            for p in r['photos']:
                if isinstance(p, dict) and p.get('id'):
                    photos[p['id']] = p
            print(json.dumps({'query': r['query'], 'page': r['page'], 'total': r['totalItems'], 'returned': len(r['photos']), 'unique': len(photos)}, ensure_ascii=False), flush=True)
    save(OUT / 'flickr/discovered.json', list(photos.values()))


if __name__ == '__main__':
    main()

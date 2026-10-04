"""Resume public-web discovery for every map place; never publish search results.

Install requirements-research.txt, then run with the project's virtualenv.
Search excerpts are discovery evidence, not verified facts or photo licences.
"""
import argparse
import concurrent.futures
import csv
import hashlib
import json
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse
from urllib.parse import urljoin
from datetime import datetime, timezone

import requests
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'research/enrichment-20261004'
HEADERS = {'User-Agent': 'Mozilla/5.0 (compatible; JiuhuaMapSourceReview/1.0)'}


def now():
    return datetime.now(timezone.utc).isoformat()


def save(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')


def discover(place):
    key = hashlib.sha256(place['n'].encode()).hexdigest()[:16]
    path = OUT / 'search' / (key + '.json')
    if path.exists():
        return json.loads(path.read_text())
    query = ('' if '九华' in place['n'] else '九华山 ') + place['n']
    record = {'place': place['n'], 'category': place['category'], 'query': query,
              'retrievedAt': now(), 'engine': 'DuckDuckGo', 'results': [],
              'existingSources': place.get('sources', [])}
    try:
        response = requests.get('https://html.duckduckgo.com/html/', params={'q': query},
                                headers=HEADERS, timeout=35)
        response.raise_for_status()
        soup = BeautifulSoup(response.content, 'html.parser')
        for result in soup.select('.result'):
            link = result.select_one('.result__a')
            if not link:
                continue
            url = link.get('href', '')
            wrapped = parse_qs(urlparse(url).query).get('uddg')
            if wrapped:
                url = wrapped[0]
            elif url.startswith('//'):
                url = 'https:' + url
            if not url.startswith(('http://', 'https://')):
                continue
            excerpt = result.select_one('.result__snippet')
            record['results'].append({'title': link.get_text(' ', strip=True), 'url': url,
                                      'excerpt': excerpt.get_text(' ', strip=True) if excerpt else ''})
        record['status'] = 'results-found' if record['results'] else (
            'challenge' if soup.select('form#challenge-form') or 'anomaly' in response.text else 'no-results')
    except requests.RequestException as error:
        record['status'] = 'request-failed'
        record['error'] = str(error)
    save(path, record)
    return record


def inventory(places):
    OUT.mkdir(parents=True, exist_ok=True)
    with (OUT / 'inventory.csv').open('w', encoding='utf-8-sig', newline='') as stream:
        writer = csv.writer(stream,lineterminator="\n")
        writer.writerow(['名称', '类别', '现有照片数', '现有介绍段数', '现有介绍字数', '定位质量', '地址', '经度', '纬度', '原来源'])
        for p in places:
            writer.writerow([p['n'], p['category'], len(p.get('photos') or []) + len((p.get('viewing') or {}).get('photos') or []),
                             len(p.get('story') or []), sum(len(s['text']) for s in p.get('story') or []),
                             p['quality'], p.get('address', ''), p['lon'], p['lat'],
                             ' | '.join(s['url'] for s in p.get('sources') or [])])


def fetch_source(item):
    url, names = item
    key = hashlib.sha256(url.encode()).hexdigest()[:16]
    path = OUT / 'sources' / (key + '.json')
    if path.exists():
        return json.loads(path.read_text())
    record = {'url': url, 'places': names, 'retrievedAt': now(), 'images': []}
    host = urlparse(url).hostname
    if host in ('map.360.cn', 'm.map.360.cn', 'www.openstreetmap.org', 'www.wikidata.org', 'docs.overturemaps.org', 'www.geonames.org', 'www.arcgis.com'):
        record['status'] = 'map-or-coordinate-source'
    elif urlparse(url).path.endswith('.pdf'):
        record['status'] = 'document-requires-separate-review'
    else:
        try:
            response = requests.get(url, headers=HEADERS, timeout=35)
            response.raise_for_status()
            soup = BeautifulSoup(response.content, 'html.parser')
            record['title'] = soup.title.get_text(' ', strip=True) if soup.title else ''
            for image in soup.find_all('img'):
                src = image.get('data-src') or image.get('data-original') or image.get('src')
                if src and not src.startswith('data:'):
                    record['images'].append({'url': urljoin(response.url, src), 'alt': image.get('alt', ''),
                                              'context': image.parent.get_text(' ', strip=True)[:250],
                                              'rights': 'not-established', 'identity': 'requires-review'})
            # Embedded site data may contain the actual photo gallery URLs.
            record['embeddedImageUrls'] = sorted(set(__import__('re').findall(r'https?:[^\s"<>\\]+\.(?:jpg|jpeg|png|webp)', response.text)))[:150]
            for tag in soup(['script', 'style', 'nav', 'footer', 'header']):
                tag.decompose()
            record['text'] = soup.get_text('\n', strip=True)[:60000]
            challenge = any(t in record['title'] for t in ('安全验证', '访问验证', 'Just a moment', '验证码'))
            record['status'] = 'challenge' if challenge else 'retrieved-needs-review'
            record['responseUrl'] = response.url
        except requests.RequestException as error:
            record.update(status='request-failed', error=str(error))
    save(path, record)
    return record


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--limit', type=int)
    parser.add_argument('--workers', type=int, default=4)
    parser.add_argument('--category', nargs='+')
    parser.add_argument('--sources', action='store_true', help='Retrieve existing source pages instead of web-search queries')
    args = parser.parse_args()
    places = json.loads((ROOT / 'site/data/geodata.json').read_text())['places']
    inventory(places)
    # Public sights and services first; include every business after those.
    places = sorted(places, key=lambda p: (p['category'] in ('hotel', 'food', 'shop'), bool(p.get('photos')), p.get('p', 9), p['n']))
    if args.category:
        places = [p for p in places if p['category'] in args.category]
    if args.limit:
        places = places[:args.limit]
    if args.sources:
        by_url = {}
        for place in places:
            for source in place.get('sources') or []:
                by_url.setdefault(source['url'], []).append(place['n'])
        items = list(by_url.items())
        worker = fetch_source
    else:
        items = places
        worker = discover
    counts = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        for index, result in enumerate(pool.map(worker, items), 1):
            status = result['status']
            counts[status] = counts.get(status, 0) + 1
            if index % 25 == 0 or index == len(items):
                print(json.dumps({'completed': index, 'total': len(items), 'statuses': counts}), flush=True)
    save(OUT / ('source-summary.json' if args.sources else 'search-summary.json'), {'retrievedAt': now(), 'requestedPlaces': len(places), 'sourceCount': len(items), 'statuses': counts,
                                     'note': 'Search results require source and identity review; they are not published to the map.'})


if __name__ == '__main__':
    main()

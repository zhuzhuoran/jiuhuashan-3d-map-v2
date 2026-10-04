"""Append reviewed source evidence without replacing earlier editorial content.

Run after place_details.py. Uncertain drafts and image candidates are never read
by this module. The checked-in catalog and evidence snapshots permit offline rebuilds.
"""
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'site/data/geodata.json'
CATALOG = ROOT / 'research/enrichment-20261004/confirmed-details.json'
HOSTS = {'www.jiuhuashan.gov.cn', 'www.forestry.gov.cn', 'hotels.ctrip.com'}


def enrich(data, catalog):
    places = {p['n']: p for p in data['places']}
    names = set()
    for entry in catalog['places']:
        name = entry['place']
        assert name in places and name not in names, name
        names.add(name)
        assert entry['status'] == 'verified' and entry['verification'].strip(), name
        sources = entry['sources']
        for source in sources:
            u = urlparse(source['url'])
            assert u.scheme == 'https' and u.hostname in HOSTS, source['url']
            snapshot = (ROOT / source['snapshot']).resolve()
            assert snapshot.is_relative_to(ROOT / 'research') and snapshot.is_file(), source['snapshot']
        place = places[name]
        story = place.setdefault('story', [])
        for paragraph in entry['story']:
            assert paragraph['kind'] in ('史料', '建筑', '地貌', '提示', '传说', '信仰'), name
            assert paragraph['text'].strip(), name
            if paragraph not in story:
                story.append(dict(paragraph))
        citations = place.setdefault('storySources', [])
        for source in sources:
            citation = {k: source[k] for k in ('name', 'url')}
            if citation not in citations:
                citations.append(citation)
        if not place.get('highlight') and entry.get('highlight'):
            place['highlight'] = entry['highlight']
    return len(names)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    data = json.loads(DATA.read_text())
    before = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    count = enrich(data, json.loads(CATALOG.read_text()))
    after = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    if args.check:
        assert before == after, 'Run scripts/r3/source_enrichment.py to apply reviewed evidence'
    elif before != after:
        DATA.write_text(after)
    print(json.dumps({'enriched_cards': count, 'mode': 'check' if args.check else 'apply', 'status': 'passed'}))


if __name__ == '__main__':
    main()

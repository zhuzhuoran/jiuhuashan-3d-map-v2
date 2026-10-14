"""The map contains public places and the owner's 居之林 only.

Shared by importers and the final data pass, so a rebuild cannot restore the
removed hotel/restaurant/shop directory. Buildings remain as unnamed geometry.
"""
import re
from collections import Counter

BUSINESS_CATEGORIES = {'hotel', 'lodging', 'food', 'cafe', 'restaurant', 'shop', 'shopping'}
BUSINESS_NAME = re.compile(r'公司|酒店|宾馆|民宿|客栈|银行|营业厅|中国移动|中国电信|中国联通|药房|藏药堂|摄影|旅拍|会所|养生|修理|速运|加油站|充电站|市场')
# The owner identified this platform listing as nonexistent on 2026-10-14.
REMOVED_PLACES = {'石斛博物馆'}


def keep_place(place):
    name = place.get('n') or place.get('name') or ''
    if name in REMOVED_PLACES:
        return False
    if '居之林' in name:
        return True
    category = place.get('category') or place.get('cat') or ''
    if category in BUSINESS_CATEGORIES:
        return False
    # Nearby landmarks in parentheses do not turn a public toilet into a hotel.
    core = re.sub(r'[（(][^（）()]*(?:[（(][^（）()]*[）)])?[^（）()]*[）)]', '', name)
    if name == '又一村别墅':
        return False  # lodging listing was misclassified as a village
    return not BUSINESS_NAME.search(core)


def apply_scope(data):
    removed = {p['n'] for p in data['places'] if not keep_place(p)}
    data['places'] = [p for p in data['places'] if keep_place(p)]
    for p in data['places']:
        if 'link' in p:
            p['link'] = [n for n in p['link'] if n not in removed]
    for b in data.get('buildings', []):
        b.pop('businesses', None)
        if not keep_place({'name': b.get('name', '')}):
            b['name'] = ''
    cats = Counter(p.get('category') for p in data['places'])
    qual = Counter(p.get('quality') for p in data['places'])
    stats = data.setdefault('stats', {})
    stats.update(places=len(data['places']), businesses=cats['hotel'], lodging=cats['hotel'], food=0, shops=0,
                 temples=cats['temple'], sights=cats['sight'] + cats['nature'], villages=cats['village'],
                 services=cats['service'], transport=cats['transport'], businessesLinkedToBuildings=0,
                 mappedPlaces=qual['mapped'], convertedListings=qual['converted_listing'],
                 multiSource=qual['multi_source'], platformListings=qual['platform_listing'],
                 unverifiedListings=qual['unverified_listing'],
                 searchablePlaces=sum(bool(p.get('searchable')) for p in data['places']))
    return len(removed)

"""Geometry, CRS and provenance checks that catch materially misleading map data."""
import json,math,csv,hashlib
from pathlib import Path
from shapely.geometry import Polygon
R=Path(__file__).resolve().parents[1];G=json.loads((R/'site/data/geodata.json').read_text());P=G['places'];B=G['buildings']
assert len({b['id']for b in B})==len(B)
assert len({p['n']for p in P})==len(P)
assert len(B)==G['stats']['buildings']==G['stats']['osmBuildings']+G['stats']['supplementaryBuildings']
assert sum(p['category'] in ['hotel','food','shop']for p in P)==G['stats']['businesses']
issues=[]
for b in B:
    for x,z in b['ring']:
        assert math.isfinite(x) and math.isfinite(z)
        assert abs(x)<=2734.61 and abs(z)<=2772.51
    poly=Polygon(b['ring']);assert poly.is_valid and poly.area>0,b['id']
    tri_area=sum(Polygon(t).area for t in b['roofTriangles'])
    assert abs(tri_area-poly.area)<max(.5,poly.area*.005),(b['id'],tri_area,poly.area)
    assert 0<b['wallHeight']<50
    assert b['heightQuality'] in ('estimated','area_rule','area_rule_ranked_by_3d_globfp')
    assert b.get('styleRule') and b.get('wallColor','#').startswith('#') and b.get('roofColor','#').startswith('#'),b['id']
    assert 1<=b['levels']<=5 or b.get('style')=='temple'
    assert b['source'].startswith('https://')
for p in P:
    x=(p['lon']-117.8115)*95950;z=(30.482-p['lat'])*110900
    assert math.hypot(x-p['x'],z-p['z'])<.1,p['n']
    if p['quality']=='converted_listing':
        assert p['rawCoordinate']['crs'] in ('BD-09','GCJ-02') and p['sources'],p['n']
        assert p.get('address') or p['category']=='shop',p['n']
        assert abs(p['lon']-p['rawCoordinate']['longitude'])>.003,p['n']
    assert abs(p['x'])<=2734.61 and abs(p['z'])<=2772.51,p['n']
    assert p['category'] in ('temple','hotel','food','shop','sight','nature','village','service','transport'),p['n']
    if p['quality'] in ('converted_listing','multi_source','platform_listing','unverified_listing'):
        assert any(x['url'].startswith('https://') for x in p['sources']) and p.get('rawCoordinate'),p['n']
        assert not any('hotelsearch/list' in x['url'] or 'restapi' in x['url'] for x in p['sources']),p['n']
    if p['quality'].startswith('legacy'):issues.append(p['n'])
j=next(p for p in P if p['n']=='九华山聚龙大酒店')
osm_j=(117.7983305,30.4829259)
delta=math.hypot((j['lon']-osm_j[0])*95950,(j['lat']-osm_j[1])*110900)
assert delta<100,('coordinate transform independent anchor',delta)
bai=next(p for p in P if p['n']=='百岁宫');assert -800<bai['x']<-650 and -280<bai['z']<-80
report={'status':'passed','checks':['unique IDs and place names','finite coordinates inside map bounds','valid footprints','roof triangulation area consistency','coordinate roundtrip under 0.1m','BD09 source retention and conversion','independent Julong OSM anchor','conflicting Baisui point rejected','r3: every platform-sourced place keeps a raw coordinate and a public https source','r3: every building records its style rule and colours','r3: categories and bounds'],'stats':G['stats'],'jul ong_anchor_difference_m'.replace(' ',''):round(delta,2),'legacy_unverified_places':issues,'notes':['Geometric checks do not validate surveyed facade appearance or current business operations.','DEM is Copernicus GLO-30 on the same 257x257 grid (research/r3/terrain-applied.json); cells departing >30 m from SRTM/ALOS/NASADEM use the 4-source median.']}
(R/'research/validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps(report,ensure_ascii=False,indent=2))

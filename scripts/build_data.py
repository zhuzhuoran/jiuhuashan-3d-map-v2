"""Build a reproducible, attributed local map. Never fabricate business coordinates."""
import json, math, base64, struct, hashlib, csv
from pathlib import Path
from r3.place_scope import keep_place, apply_scope
from collections import Counter
from shapely.geometry import Polygon, Point, LineString, box, mapping
from shapely.ops import split
from shapely import constrained_delaunay_triangles

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'site/data'
LAT0, LON0, KX, KY = 30.482, 117.8115, 95950., 110900.
M = json.loads((OUT / 'terrain.json').read_text())
W, D, N = M['W'], M['D'], M['N']
H = struct.unpack('<' + 'H' * N*N, base64.b64decode(M['h']))
clip = box(-W/2, -D/2, W/2, D/2)
E = json.loads((ROOT/'research/osm-current.json').read_text())['elements']
# Non-overlapping supplementary roofprints; retain the ML lineage instead of calling them OSM.
extra_file=ROOT/'research/overture-building-candidates.json'
if extra_file.exists():
    for f in json.loads(extra_file.read_text()):
        if f['geometry']['type']!='Polygon':continue
        gid=f['id'];eid=-int(hashlib.sha256(gid.encode()).hexdigest()[:10],16)
        E.append({'id':eid,'type':'way','tags':{'building':'yes'},'geometry':[{'lon':c[0],'lat':c[1]}for c in f['geometry']['coordinates'][0]],'overtureId':gid,'lineage':f['properties'].get('sources',[])})
def xy(lon, lat): return [(lon-LON0)*KX, (LAT0-lat)*KY]
def ll(x, z): return [LON0+x/KX, LAT0-z/KY]
def rnd(v): return round(v, 2)
def coords(e): return [xy(g['lon'], g['lat']) for g in e.get('geometry', []) if g]
def ring(p): return [[rnd(x),rnd(z)] for x,z in list(p.exterior.coords)[:-1]]
def height(x,z):
    u=min(N-1.001,max(0,(x+W/2)/W*(N-1)));v=min(N-1.001,max(0,(z+D/2)/D*(N-1)))
    i,j=int(u),int(v);a,b=u-i,v-j
    return ((H[j*N+i]*(1-a)+H[j*N+i+1]*a)*(1-b)+(H[(j+1)*N+i]*(1-a)+H[(j+1)*N+i+1]*a)*b)/4
def poly(e):
    pts=coords(e)
    if len(pts)<4:return None
    p=Polygon(pts)
    if not p.is_valid:p=p.buffer(0)
    return p if p.geom_type=='Polygon' else None
def triangles(p):
    if p.is_empty:return []
    pieces=list(p.geoms) if p.geom_type=='MultiPolygon' else [p]
    return [[[rnd(x),rnd(z)] for x,z in list(t.exterior.coords)[:-1]] for pp in pieces for t in constrained_delaunay_triangles(pp).geoms]
alias={'祗园寺':'祇园寺','旃檀林':'旃檀禅林','肉身宝殿':'肉身宝殿','月身宝殿':'肉身宝殿','天台寺':'天台禅寺','虎型山公交站':'虎形山车站','凤凰松公交站':'凤凰松车站','迎仙桥公交站':'迎仙桥车站','花台索道下站':'花台索道站'}
religious=[]
for e in E:
    if e.get('tags',{}).get('landuse')=='religious':
        p=poly(e)
        if p and p.intersects(clip):religious.append((alias.get(e['tags']['name'],e['tags']['name']),p,e))

buildings=[]; features=[]; polygons=[]
gold_ids={538484526,538484527,538484528,609990014,609990009}
for e in E:
    tags=e.get('tags',{})
    if not tags.get('building'):continue
    p=poly(e)
    if p is None or not p.intersects(clip) or p.area<8:continue
    p=p.intersection(clip)
    if p.geom_type!='Polygon':continue
    p=p.simplify(.12,preserve_topology=True)
    x,z=p.centroid.coords[0]
    # Polygon membership establishes precinct, not an unverified individual hall name.
    precinct=next((name for name,pp,_ in religious if pp.covers(p.representative_point())),None)
    name=tags.get('name','')
    if e['id']==610262587:name='' # conflicting Baisui name, 600m east of mapped precinct
    name=alias.get(name,name)
    if name=='化城寺':precinct=name
    kind='temple' if precinct or tags.get('amenity')=='place_of_worship' else 'house'
    rect=list(p.minimum_rotated_rectangle.exterior.coords)[:4]
    edges=[(math.dist(rect[i],rect[(i+1)%4]),i) for i in range(4)]
    a,i=max(edges);b=math.dist(rect[(i+1)%4],rect[(i+2)%4]); dx,dz=rect[(i+1)%4][0]-rect[i][0],rect[(i+1)%4][1]-rect[i][1]
    ux,uz=dx/a,dz/a;vx,vz=-uz,ux
    rc=p.minimum_rotated_rectangle.centroid;cx,cz=rc.x,rc.y
    ridge=LineString([(cx-ux*(a+100),cz-uz*(a+100)),(cx+ux*(a+100),cz+uz*(a+100))])
    roof=[]
    for half in split(p,ridge).geoms:
        if half.area>.01:roof+=triangles(half)
    levels=2
    if p.area>450 and kind=='house':levels=3
    if e['id']==541482372:levels=5
    wallh=levels*3.15 if kind=='house' else (8.5 if p.area>300 else 5.6)
    if e['id']==541482372:wallh=15.0
    if e['id'] in gold_ids:wallh=9.5 if p.area<750 else 12.5
    heights=[height(xx,zz) for xx,zz in ring(p)]
    base=sorted(heights)[int((len(heights)-1)*.7)]
    if e['id']==541482372:base=min(heights)
    o={'id':f"osm-way-{e['id']}",'osmId':e['id'],'name':name,'precinct':precinct,'kind':kind,'ring':ring(p),
       'holes':[[[rnd(xx),rnd(zz)] for xx,zz in list(r.coords)[:-1]] for r in p.interiors],
       'roofTriangles':roof,'center':[rnd(x),rnd(z)],'rectCenter':[rnd(cx),rnd(cz)],
       'axis':[rnd(ux),rnd(uz)],'width':rnd(a),'depth':rnd(b),'area':rnd(p.area),
       'base':rnd(base),'wallHeight':wallh,'levels':levels,'roofRise':rnd(min(5.2,max(1.4,b*.22))),
       'roofColor':'gold' if e['id'] in gold_ids else 'grey','heightQuality':'estimated',
       'positionQuality':'mapped_footprint','source':f"https://www.openstreetmap.org/way/{e['id']}"}
    if e.get('overtureId'):
        o.update(id='overture-'+e['overtureId'],overtureId=e['overtureId'],positionQuality='ml_roofprint',lineage=e['lineage'],source='https://docs.overturemaps.org/guides/buildings/')
    buildings.append(o);polygons.append(p)
    features.append({'type':'Feature','geometry':mapping(Polygon([ll(xx,zz) for xx,zz in ring(p)])), 'properties':{k:v for k,v in o.items() if k not in ['ring','holes','roofTriangles','rectCenter','axis']}})

roads=[];water=[];areas=[];cables=[];funi=[]
for e in E:
    t=e.get('tags',{});pts=coords(e)
    if len(pts)<2:continue
    if e['type']!='way':continue
    source=f"https://www.openstreetmap.org/way/{e['id']}"
    if t.get('highway'):
        kind=t['highway'];width={'primary':7,'secondary':6,'tertiary':5,'residential':4.2,'service':3.5,'unclassified':4,'footway':1.6,'steps':2,'path':1.5,'track':2.5,'pedestrian':4}.get(kind,2.5)
        line=LineString(pts).intersection(clip)
        ls=[line] if line.geom_type=='LineString' else list(getattr(line,'geoms',[]))
        for l in ls:
            if l.geom_type=='LineString':roads.append({'id':e['id'],'name':t.get('name',''),'kind':kind,'width':width,'bridge':t.get('bridge')=='yes','pts':[[rnd(a),rnd(b)]for a,b in l.coords],'source':source})
    if t.get('waterway'):
        line=LineString(pts).intersection(clip)
        ls=[line] if line.geom_type=='LineString' else list(getattr(line,'geoms',[]))
        for l in ls:
            if l.geom_type=='LineString':water.append({'name':t.get('name',''),'kind':t['waterway'],'pts':[[rnd(a),rnd(b)]for a,b in l.coords]})
    if t.get('landuse') or t.get('natural') in ['water','wood'] or t.get('amenity')=='parking':
        if pts[0]!=pts[-1]:continue
        p=poly(e)
        if p is None:continue
        p=p.intersection(clip)
        if p.geom_type!='Polygon':continue
        areas.append({'id':e['id'],'name':alias.get(t.get('name'),t.get('name','')),'kind':t.get('landuse')or t.get('natural')or t.get('amenity'),'ring':ring(p),'triangles':triangles(p)})
    if t.get('aerialway')=='cable_car':cables.append({'name':t.get('name','索道'),'pts':[[rnd(a),rnd(b)]for a,b in pts],'source':source})
    if t.get('railway')=='funicular':funi.append({'name':t.get('name','缆车'),'pts':[[rnd(a),rnd(b)]for a,b in pts],'source':source})

places=[]
for old in M['places']:
    p={**old};p['n']=alias.get(p['n'],p['n']);p['category']='temple' if p['k'] in ['temple','yellow','pagoda'] else 'transport' if p['k'] in ['station','bus','gate'] else 'hotel' if p['n'].endswith(('酒店','宾馆')) else 'service' if p['k']=='service' else 'nature'
    p['quality']='legacy_estimate' if p['src']!='OSM' else 'legacy_osm';p['sources']=[];p['lon'],p['lat']=ll(p['x'],p['z']);p['modelQuality']='schematic'
    p['note']=p['note'].replace('全图最高处的建筑','天台景区山顶寺院').replace('（约 x31-44, y4-9）','')
    if keep_place(p):places.append(p)
byname={p['n']:p for p in places}
for e in E:
    t=e.get('tags',{});name=alias.get(t.get('name'),t.get('name'))
    if not name or e['type']=='relation' or t.get('highway') or t.get('waterway') or t.get('boundary') or t.get('aerialway')=='cable_car' or t.get('railway'):continue
    if e['id']==610262587:continue
    if e['type']=='node':x,z=xy(e['lon'],e['lat'])
    else:
        p=poly(e)
        if p is None:continue
        x,z=p.representative_point().coords[0]
    if not clip.covers(Point(x,z)):continue
    kind='temple' if t.get('amenity')=='place_of_worship' or t.get('landuse')=='religious' else 'hotel' if t.get('tourism') in ['hotel','guest_house'] else 'food' if t.get('amenity') in ['restaurant','cafe'] else 'transport' if t.get('amenity')=='bus_station' or t.get('aerialway')=='station' else 'nature'
    if not keep_place({'n':name,'category':kind}):continue
    # Existing alias holds semantic class when tags are sparse.
    if name in byname:q=byname[name]
    else:
        q={'n':name,'p':2 if kind in ['temple','transport'] else 3,'category':kind,'zone':'九华街及周边','note':'','k':{'temple':'temple','hotel':'service','food':'service','transport':'station'}.get(kind,'scenic'),'modelQuality':'schematic','link':[]};places.append(q);byname[name]=q
    q.update(x=rnd(x),z=rnd(z),lon=round(ll(x,z)[0],7),lat=round(ll(x,z)[1],7),quality='mapped',src='OSM',sources=[{'name':'OpenStreetMap','url':f"https://www.openstreetmap.org/{e['type']}/{e['id']}"}])
    if t.get('ele'):q['sourceElevation']=float(t['ele'])
    if name=='百岁宫':q['note']='采用百岁宫寺院边界；舍弃距寺院范围约 600 米的冲突同名建筑标记。'

geo={'origin':{'lat':LAT0,'lon':LON0},'kx':KX,'ky':KY,'crs':'WGS84 / local east-south metres','bounds':[LON0-W/2/KX,LAT0-D/2/KY,LON0+W/2/KX,LAT0+D/2/KY]}
result={'version':'2026-09-26-r2','fetchedAt':'2026-09-26','geo':geo,'buildings':buildings,'roads':roads,'water':water,'areas':areas,'cables':cables,'funicular':funi,'places':places,'stats':{'buildings':len(buildings),'roads':len(roads),'water':len(water),'places':len(places),'businesses':sum(p['category'] in ['hotel','food','shop'] for p in places)}}
result['stats']['osmBuildings']=sum(b['positionQuality']=='mapped_footprint' for b in buildings)
result['stats']['supplementaryBuildings']=sum(b['positionQuality']=='ml_roofprint' for b in buildings)
apply_scope(result)
(OUT/'geodata.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
(OUT/'buildings.geojson').write_text(json.dumps({'type':'FeatureCollection','name':'Jiuhuashan mapped footprints - OpenStreetMap ODbL','features':features},ensure_ascii=False,separators=(',',':')))
(ROOT/'research/build-audit.json').write_text(json.dumps({'stats':result['stats'],'building_height_source':'No surveyed height/levels in OSM extract. Heights and facades estimated.','conflicts':[{'id':'osm-way-610262587','field':'name','value':'百岁宫','action':'Not used as named landmark; correct precinct way1544544288 retained.'}],'dataHash':hashlib.sha256((ROOT/'research/osm-current.json').read_bytes()).hexdigest()},ensure_ascii=False,indent=2))
print(json.dumps(result['stats'],ensure_ascii=False))

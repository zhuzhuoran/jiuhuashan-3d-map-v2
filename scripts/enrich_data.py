import json,csv,math,re
from pathlib import Path
R=Path(__file__).resolve().parents[1];out=R/'site/data';p=out/'geodata.json';G=json.loads(p.read_text());places=G['places'];audit=[]
def xy(lon,lat):return [(lon-117.8115)*95950,(30.482-lat)*110900]
def near(a,b):return math.hypot(a['x']-b['x'],a['z']-b['z'])
for e in json.loads((R/'research/converted-pois.json').read_text()):
 lon=e['wgs84']['longitude'];lat=e['wgs84']['latitude'];x,z=xy(lon,lat)
 if abs(x)>2734.6 or abs(z)>2772.5:audit.append({'name':e['name'],'action':'outside_extent','source':e['source']});continue
 short=e['name'].removeprefix('九华山').split('(')[0].split('（')[0]
 category='hotel' if e['category']=='lodging' else 'food'
 q={'n':e['name'],'shortName':short,'p':2 if '居之林' in short else 3,'category':category,'zone':'九华街及周边','k':'service','address':e['address'],'quality':'converted_listing','src':'携程公开页面','x':round(x,2),'z':round(z,2),'lon':round(lon,8),'lat':round(lat,8),'note':'','sources':[{'name':'携程公开地址与地图','url':e['source']}],'rawCoordinate':e['rawCoordinate'],'coordinateMethod':e['wgs84']['method'],'businessStatus':'公开资料收录，当前营业状态未核实','sourceId':e['id'],'modelQuality':'point_only_no_facade_survey'}
 old=next((v for v in places if v['n'] in [short,e['name']] and v['category']=='hotel'),None)
 if old:
  q['aliases']=[old['n']];q['sources']+=old.get('sources',[]);audit.append({'name':q['n'],'action':'merged','oldQuality':old['quality'],'distanceM':round(near(q,old))});places.remove(old)
 places.append(q)

arch=json.loads((R/'research/architecture-references.json').read_text());desc={
'化城寺':'官方资料记为四进院落、硬山灰瓦与马头墙，院落顺台地递进。模型按地图占地复原组团；单体比例及立面细节为近似。',
'祇园寺':'官方资料区分弥勒殿、大雄宝殿的宫殿式建筑与其余民居式建筑。模型沿真实轮廓区分金色主殿屋顶、灰瓦配房与院落。',
'百岁宫':'依崖叠建的五层整体楼体，院内设天井，面向不同坡面的楼层观感不同。模型采用寺院范围内的建筑轮廓，复原多层立面。',
'肉身宝殿':'官方描述为北向入口、红墙、深色铁瓦重檐歇山顶及 20 根外围石柱。单体落位、台阶与细部仍属近似复原。',
'旃檀禅林':'三座主要殿宇按地图轮廓区分，结合公开全景与寺院参访资料复原金色重檐和院落。不同来源对殿名有差异，未擅自绑定单体名称。',
'万佛塔':'官方资料记为八面七层、铜质塔体，高约 33 米。模型据此复原层数、截面及材质。'}
for q in places:
 if q['n'] in desc:q['architecture']=desc[q['n']];q['sources']+=[{'name':'九华山官方建筑资料','url':arch['sources']['plan']['url']}]
# Overture's WGS84 schema does not guarantee every contributor actually provided WGS84.
# Compare corroborating points, quarantine conflicts instead of blindly injecting them.
ovp=R/'research/overture-places-fallback.geojson'
if ovp.exists():
 for f in json.loads(ovp.read_text())['features']:
  e=f['properties'];name=e['names']['primary'];lon,lat=f['geometry']['coordinates'];x,z=xy(lon,lat)
  clean=name.translate(str.maketrans('華萬歲宮園禪龍經臺觀寶護國','华万岁宫园禅龙经台观宝护国')).replace('。九华山','').removeprefix('九华山').strip()
  aliases={'祇园禅寺':'祇园寺','祈园禅寺':'祇园寺','聚龙宾馆':'聚龙大酒店','上襌堂':'上禅堂','地藏王菩萨道场':'祇园寺','肉身殿':'肉身宝殿','护国月身宝塔':'肉身宝殿'};clean=aliases.get(clean,clean)
  existing=next((p for p in places if clean==p['n'] or clean==p.get('shortName')),None)
  if existing:
   dist=math.hypot(x-existing['x'],z-existing['z']);audit.append({'dataset':'Overture 2026-09-23.1','name':name,'id':f['id'],'distanceM':round(dist),'action':'corroboration_only' if dist<100 else 'quarantined_coordinate_conflict','reason':'retained stronger OSM footprint or explicitly typed BD09 source'})
  elif name=='KFC 肯德基':
   places.append({'n':'肯德基（九华山公开点位）','shortName':'肯德基','category':'food','p':3,'zone':'九华街及周边','k':'service','x':round(x,2),'z':round(z,2),'lon':lon,'lat':lat,'quality':'overture','src':'Overture Maps','sources':[{'name':'Overture Maps 数据说明','url':'https://docs.overturemaps.org/guides/places/'}],'note':'Overture 公开地图点位，来源置信度 0.77；未经门店核实，请通过原地图确认。','overtureId':f['id'],'modelQuality':'point_only_no_facade_survey'})
  else:audit.append({'dataset':'Overture','name':name,'action':'candidate_not_promoted','reason':'ambiguous identity or uncorroborated coordinates'})
G['stats']['places']=len(places);G['stats']['businesses']=sum(q['category'] in ['hotel','food','shop'] for q in places);G['stats']['lodging']=sum(q['category']=='hotel' for q in places);G['stats']['food']=sum(q['category']=='food' for q in places);G['stats']['mappedPlaces']=sum(q['quality']=='mapped' for q in places);G['stats']['convertedListings']=sum(q['quality']=='converted_listing' for q in places);G['stats']['legacyPlaces']=sum(q['quality'].startswith('legacy') for q in places)
p.write_text(json.dumps(G,ensure_ascii=False,separators=(',',':')))
with (out/'places.csv').open('w',encoding='utf-8-sig',newline='')as f:
 w=csv.writer(f);w.writerow(['名称','分类','地址','经度_WGS84','纬度_WGS84','定位质量','原始坐标系','原始经度','原始纬度','来源','营业状态'])
 for q in places:
  c=q.get('rawCoordinate',{});w.writerow([q['n'],q['category'],q.get('address',''),q['lon'],q['lat'],q['quality'],c.get('crs','WGS84'),c.get('longitude',''),c.get('latitude',''),' | '.join(s['url'] for s in q.get('sources',[])),q.get('businessStatus','')])
prov={'date':'2026-09-26','stats':G['stats'],'extent':G['geo'],'architecture':arch,'qualityAudit':audit,'businessCountScope':'地点记录，不是独立经营主体数，不是全量普查。酒店与自营餐厅可能分列。','buildingHeightQuality':'All heights inferred; no surveyed building height attributes available.','facadeQuality':'Architectural interpretation, not photogrammetry; no facade photo textures distributed.','forestQuality':'Procedural vegetation excluding mapped streets and buildings, not tree inventory.','licenses':[{'data':'OpenStreetMap footprints and transport','license':'ODbL','url':'https://www.openstreetmap.org/copyright'},{'data':'Overture places','license':'CDLA-Permissive-2.0','url':'https://docs.overturemaps.org/attribution/'},{'code':'coordtransform 2.1.2','license':'MIT','url':'https://github.com/wandergis/coordtransform'}]}
prov['licenses'] += [{'data': 'Overture buildings release 2026-09-23.1', 'license': 'ODbL', 'url': 'https://docs.overturemaps.org/attribution/'}, {'data': 'East Asia building footprints by Qian Shi et al. (2023), supplied through Overture', 'license': 'CC BY 4.0', 'url': 'https://doi.org/10.5281/zenodo.8174931', 'modifications': 'clipped, deduplicated, simplified and extruded with inferred roofs'}]
(out/'provenance.json').write_text(json.dumps(prov,ensure_ascii=False,indent=2))
print(json.dumps(G['stats'],ensure_ascii=False));print('Julong',[(q['n'],q['x'],q['z'])for q in places if '聚龙' in q['n']])

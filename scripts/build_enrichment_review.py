"""Build a standalone, editable review desk for unresolved photos and facts.

Reviews export a JSON file; the page never writes to the map or promotes images.
Run after research retrieval and the reviewed data enrichment modules.
"""
import csv,hashlib,json,re,shutil,subprocess
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse
from research_places import ROOT,OUT,save

LICENSES={1:'CC BY-NC-SA 2.0',2:'CC BY-NC 2.0',3:'CC BY-NC-ND 2.0',4:'CC BY 2.0',5:'CC BY-SA 2.0',6:'CC BY-ND 2.0',9:'CC0',10:'Public Domain Mark'}

def normalize(s):return re.sub(r'[\s·（）()\-，,。.：:]','',s)

def main():
 data=json.loads((ROOT/'site/data/geodata.json').read_text()); places={p['n']:p for p in data['places']}
 original=json.loads(subprocess.check_output(['git','show','HEAD:site/data/geodata.json']));before={p['n']:p for p in original['places']}
 catalog=json.loads((ROOT/'research/place-photos/catalog.json').read_text());used={str(p.get('flickrPhotoId')) for p in catalog['photos']};items=[];excluded=[];source_index=[]
 for e in json.loads((OUT/'official-pending.json').read_text()):
  e['sources']=[{'name':s['name'],'url':s['url']} for s in e['sources']]; e.update(priority=0,images=[],rights='不涉及图片',identity='资料冲突');items.append(e)
 for e in json.loads((OUT/'merchant-pending.json').read_text()):
  items.append({'id':'text-merchant-'+hashlib.sha256(e['place'].encode()).hexdigest()[:12],'type':'文字','place':e['place'],'priority':1,'reason':e['verification'],'draft':'\n'.join(p['text'] for p in e['story']),'sources':[{k:s[k] for k in ('name','url')} for s in e['sources']],'images':[],'identity':'地址待核','rights':'不涉及图片'})
 # Explicitly reviewed but unresolved licensed photographs. Do not infer identity from generic titles.
 specific={
  '37995419172':('凤凰松','画面明确写“凤凰古松”，树姿与已收录实拍一致。原图仅511×384，作为历史照片是否收录请审查；不放大冒充高清。'),
  '38026221581':('凤凰松','凤凰松简介碑可辨，原图仅363×380；碑文中的测量年份与数字须按具体年代解释。'),
  '37317217384':('百岁宫缆车站 / 百岁宫缆车上站','画面为百岁宫缆车车厢及沿线山景；不能确认对应上站还是下站，也不是站房近照。请审查是否作为该线路的历史照片收录。'),
  '2777946077':('百岁宫缆车站 / 百岁宫缆车上站','索道或地面缆车场景，需确认线路和拍摄位置，不能仅因位于九华山就配到某个站。'),
  '2778008497':('景区检票口 / 九华山山门','可见景区牌楼或山门，但需区分山下山门与九华街内检票口，旧门及当前入口也可能不同。'),
  '44519386150':('飞来观音峰 / 观音峰','画面门侧写“飞来观音殿”，对象是殿宇，不能直接当作山峰照片。'),
  '46336329201':('立庵','坐标接近立庵，但黄色殿宇墙面只可见佛号，没有寺名；需你确认建筑。'),
  '2930753947':('未匹配寺院（觉华院？）','2008年白色山门题额似为“觉华院”；并非回香阁的可靠证据，原始坐标是整座山的概略点。'),
  '2930527705':('古拜经台 / 观音峰上院 / 未匹配寺院','只有“大雄宝殿”通用题额，不能据此决定哪座寺；需核对山崖、殿宇和旧建筑格局。'),
  '2930573725':('天台禅寺 / 古拜经台 / 未匹配寺院','峭壁上的建筑，作者未标寺名，不能仅凭同一旅行相册配图。'),
  '2931352998':('古拜经台 / 观音峰上院 / 未匹配寺院','崖下寺院全景，作者未标地点；须用建筑和岩壁特征核实。'),
  '2931359280':('古拜经台 / 未匹配寺院','大雄宝殿正面，仅有通用殿额，寺院身份仍需确认。'),
  '37995421432':('一线天','窄岩缝阶梯，画面文字写“一线天”；相册混有黄山、普陀山，需确认是九华山哪段石道，原图仅307×410。'),
  '37995421642':('一线天','同组狭窄阶梯；相册混有多座名山，不能只按名称使用。原图仅384×512。'),
  '4404441960':('未匹配寺院（正天门）','画面可见“正天门”，不等于摩空亭；请确认所属寺院。原图533×800。'),
  '4403677669':('未匹配寺院（正天门前庭）','与“正天门”同组前庭，寺院身份未确定；原图533×800。'),
  '4404443248':('小天台 / 未匹配寺院','黄色寺院、台阶和殿额仍需确认，不能凭建筑风格套用小天台。原图533×800。'),
 }
 all_photos=json.loads((OUT/'flickr/review-order.json').read_text())
 dispositions=json.loads((OUT/'flickr/reviewed-dispositions.json').read_text())
 for index,p in enumerate(all_photos):
  id=p['id'];url=f"https://www.flickr.com/photos/{p['ownerNsid']}/{id}/"
  if id in used:continue
  disposition=dispositions.get(id,{})
  if disposition.get('action')=='exclude':
   excluded.append({'id':'flickr-'+id,'sourceUrl':url,'title':p.get('title','未提供照片标题'),'reason':disposition['reason']});continue
  name,reason=specific.get(id,(disposition.get('place','未匹配地点'),disposition.get('reason','在九华山相关检索或旅行相册中发现；画面未提供足够地点证据，须核实具体对象。')))
  # Keep full-size originals for the priority review examples, otherwise the source-provided preview.
  preview=OUT/'review-previews'/f'full-{id}.jpg'
  if not preview.exists():preview=OUT/'review-previews'/f'{id}.jpg'
  local=None
  if preview.exists():
   dst=OUT/'review-images'/f'flickr-{id}.jpg';dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(preview,dst);local=f'review-images/{dst.name}'
  image={'id':'flickr-'+id,'url':url,'preview':local,'original':url,'author':p.get('realname') or p.get('username') or p['ownerNsid'],'license':LICENSES.get(p.get('license'),'需复核原页许可'),'alt':p.get('title','未提供照片标题')}
  items.append({'id':'flickr-'+id,'type':'照片','place':name,'priority':0 if id in specific else 3,'reason':reason,'sources':[{'name':'Flickr 原始照片页','url':url}],'images':[image],'identity':'地点待审','rights':image['license']+'；以原页当前许可为准'})
 # The galleries are candidates, never permissions. Restrict merchant galleries to matching page names.
 for f in sorted((OUT/'sources').glob('*.json')):
  s=json.loads(f.read_text()); names=s['places'];url=s['url'];host=urlparse(url).hostname
  source_index.append({'url':url,'places':names,'status':s['status'],'title':s.get('title',''),'retrievedAt':s['retrievedAt']})
  if s.get('status')!='retrieved-needs-review':continue
  if host not in ('hotels.ctrip.com','you.ctrip.com','touch.travel.qunar.com'):continue
  name=names[0];p=places.get(name)
  if not p or p['category'] in ('hotel','food','shop'):continue
  title=s.get('title',''); exact=host=='hotels.ctrip.com' and normalize(title.split('预订价格')[0])==normalize(name)
  if host=='hotels.ctrip.com' and not exact:continue
  images=[];seen=set()
  for raw in s.get('images',[]):
   u=raw['url']; imagehost=urlparse(u).hostname or ''
   if not (imagehost.endswith('c-ctrip.com') and imagehost.startswith('dimg') or imagehost.endswith('qunarzz.com') and imagehost.startswith('img')):continue
   if not re.search(r'\.(?:jpg|jpeg|png|webp)(?:[?_]|$)',u,re.I):continue
   if host=='hotels.ctrip.com' and not re.search(r'_W_1280_853',u):continue
   if re.search(r'logo|avatar|buddy|default|icon|qrcode',u,re.I) or u in seen:continue
   seen.add(u);images.append({'id':'web-image-'+hashlib.sha256((url+'\n'+u).encode()).hexdigest()[:16],'url':u,'original':u,'preview':u,'author':'原页面未明确提供摄影作者','license':'授权未确定','alt':raw.get('alt') or name+' 页面图片'})
  if not images:continue
  reason='页面名称与地图商家一致；这些为页面展示图，摄影作者、许可及是否为现经营者图片仍须确认。' if exact else '景点或旅行平台页面可能混有游客评论及周边图片，需要逐张确认地点，并查明作者和使用许可。'
  if name in ('甘露寺','肉身宝殿-地藏禅寺'):reason+=' 特别注意同名外地寺院资料混入。'
  items.append({'id':'gallery-'+f.stem,'type':'照片','place':name,'priority':1 if p['category'] in ('temple','nature','sight') and not p.get('photos') else 2,'reason':reason,'sources':[{'name':'携程酒店' if exact else '携程/去哪儿景点页面','url':url}],'images':images,'identity':'页面名称已匹配；单张照片待核' if exact else '地点待审','rights':'授权未确定'})
 # Additional public-service pages were checked in the browser after the user's scope clarification.
 public_path=OUT/'public-services.json'
 public_records=json.loads(public_path.read_text()) if public_path.exists() else []
 for rec in public_records:
  if not rec['images']:continue
  images=[{'id':'public-image-'+hashlib.sha256((rec['url']+'\n'+p['url']).encode()).hexdigest()[:16],'url':p['url'],'original':p['url'],'preview':p['url'],'author':'原页面未提供摄影作者','license':'授权未确定','alt':p.get('alt') or rec['place']} for p in rec['images']]
  items.append({'id':'public-gallery-'+hashlib.sha256(rec['place'].encode()).hexdigest()[:12],'type':'照片','place':rec['place'],'priority':0,'reason':'公开地图详情页展示的设施候选照片；需核对当前入口、站房或服务点，并核实图片作者及许可。','sources':[{'name':'360公开地图详情页','url':rec['url']}],'images':images,'identity':'具体设施待核','rights':'授权未确定'})
 # Preserve legacy ambiguities without silently overturning earlier exclusions.
 legacy=json.loads((ROOT/'research/place-photos/deferred.json').read_text())['photos']
 for index,e in enumerate(legacy):
  url=e.get('sourceUrl') or e.get('url')
  if not url:continue
  if e.get('status') in ('different-place','outside-visible-scope','alternative-selected'):
   excluded.append({'id':f'legacy-{index}','sourceUrl':url,'title':e.get('title',''),'reason':e['reason']});continue
  if any(any(x['url']==url for x in i['sources']) for i in items):continue
  items.append({'id':f'legacy-{index}','type':'照片','place':e.get('title') or '既有待审照片','priority':1,'reason':e['reason'],'sources':[{'name':'已有实拍审查记录','url':url}],'images':[],'identity':'地点待审','rights':'查阅原页面许可'})
 # Examples where platform text itself reveals unreliable identity or unsupported dates.
 for name,match,draft,reason in [
  ('净洁精舍','f9cc267af2c9210e','旧址被记为古百子堂；1985年比丘尼常洁募款在旧庙基重建，后名净洁精舍。','去哪儿简介给出了沿革，位置描述与地图附近地名相符，但未取得独立官方沿革，年份、人物仍待核。'),
  ('五百罗汉堂',None,'五百罗汉堂位于百岁宫附近，是百岁宫建筑群的一部分。','平台页面主要为游客评论；关于1995年开工、1999年竣工、建筑面积和殿内造像材料的说法未有独立原始来源，不直接作为事实发布。'),
  ('肉身宝殿-地藏禅寺','17807a8430b8ab26',None,'页面简介出现“与南通狼山广教寺遥相互应”，可能混入江苏南通九华地藏寺资料；“南宋始建”等沿革未采用。'),
  ('花台-观景台','572a0c70a0bb833c',None,'平台简介称栈道1.4公里，官方新介绍1699米；还把整个花台景区介绍套在单个观景台。须确认具体观景台与旧、新栈道统计范围。'),
  ('回香阁',None,'回香阁的大雄宝殿为重檐殿宇，山门前有千手千眼观音、飘海观音、紫竹林观音等石雕。','平台简介称建筑于20世纪90年代重建，并介绍观音石雕尺寸；未取得对应文保或寺院原始记录，待核后可追加建筑详情。'),
 ]:
  rec=None
  for f in (OUT/'sources').glob('*.json'):
   s=json.loads(f.read_text())
   if match and f.stem==match or not match and s['places'][0]==name and 'qunar' in s['url']:rec=s;break
  if rec:items.append({'id':'text-platform-'+hashlib.sha256(name.encode()).hexdigest()[:10],'type':'文字','place':name,'priority':0,'reason':reason,'draft':draft,'sources':[{'name':'去哪儿景点平台','url':rec['url']}],'images':[],'identity':'沿革或地点待核','rights':'不涉及图片'})
 # Specific new Commons homonyms identified by their own location/category metadata.
 commons=json.loads((OUT/'commons-summary.json').read_text())
 for id,why in [(53520719,'罗汉峰照片属于辽宁凤凰山，坐标40.413461,124.071597；同名不同峰。'),(187460595,'池州九华天池景区，坐标30.619845,117.613094，距九华街很远；不能配地图内天池。'),(187460594,'九华天池景区陀仙镇，地图范围之外。'),(179377363,'图片说明为信阳准提庵，不能配九华山准提庵。')]:
  p=next((p for p in commons['photos'] if p['pageid']==id),None)
  if p:excluded.append({'id':'commons-'+str(id),'sourceUrl':p['imageinfo'][0]['descriptionurl'],'title':p.get('title','未提供照片标题'),'reason':why})
 items.sort(key=lambda i:(i['priority'],i['type'],i['place'],i['id']))
 assert len({i['id'] for i in items})==len(items)
 save(OUT/'review-items.json',items);save(OUT/'excluded.json',excluded);save(OUT/'source-index.json',source_index)
 per_place={}
 for s in source_index:
  for n in s['places']:per_place.setdefault(n,[]).append(s)
 photo_pending={i['place'] for i in items if i['type']=='照片'}
 with (OUT/'coverage.csv').open('w',encoding='utf-8-sig',newline='') as stream:
  w=csv.writer(stream,lineterminator="\n");w.writerow(['名称','类别','原照片数','当前照片数','原详情段数','当前详情段数','本轮补充文字','可访问资料页','待审照片组','剩余工作','来源链接'])
  enriched={e['place'] for e in json.loads((OUT/'confirmed-details.json').read_text())['places']}
  for n,p in places.items():
   b=before[n];sources=per_place.get(n,[]);np=len(p.get('photos') or []);todo=[]
   if not np:todo.append('照片未补齐；未发现可确认且许可可用的图不能解释为不存在图片')
   if not p.get('story'):todo.append('缺独立地点详情资料')
   w.writerow([n,p['category'],len(b.get('photos') or []),np,len(b.get('story') or []),len(p.get('story') or []),'是' if n in enriched else '',sum(s['status']=='retrieved-needs-review' for s in sources),'是' if n in photo_pending else '', '；'.join(todo), ' | '.join(s['url'] for s in sources)])
 old_assets={p['src'] for p in json.loads(subprocess.check_output(['git','show','HEAD:research/place-photos/catalog.json']))['photos']}
 new=[p for p in catalog['photos'] if p['src'] not in old_assets]
 stats={'places':len(places),'retrievedPages':sum(s['status']=='retrieved-needs-review' for s in source_index),'checkedSourceUrls':len(source_index),'photoScope':'用户要求：不补充商家照片，排除住宿、餐饮和店铺图片','newPhotos':len(new),'newPhotoPlaces':sorted({p['place'] for p in new}),'enrichedCards':len(enriched),'reviewItems':len(items),'reviewTextItems':sum(i['type']=='文字' for i in items),'reviewPhotoGroups':sum(i['type']=='照片' for i in items),'reviewImages':sum(len(i['images']) for i in items),'excludedImages':len(excluded),'publicServiceChecks':len(public_records),'publicServicePhotoCandidates':sum(len(p['images']) for p in public_records),'commonsSearch':{k:v for k,v in commons.items() if k!='photos'}}
 save(OUT/'summary.json',stats)
 columns=['id','type','place','identity','rights','reason','draft','sources','images']
 with (OUT/'review-items.csv').open('w',encoding='utf-8-sig',newline='') as stream:
  w=csv.DictWriter(stream,columns,extrasaction='ignore',lineterminator='\n');w.writeheader()
  for i in items:
   row=dict(i);row['sources']=' | '.join(s['url'] for s in i['sources']);row['images']=' | '.join(p['original'] for p in i['images']);w.writerow(row)
 payload=json.dumps({'items':items,'stats':stats,'places':list(places)},ensure_ascii=False).replace('</','<\\/')
 template=(ROOT/'scripts/enrichment_review.html').read_text();(OUT/'审查清单.html').write_text(template.replace('/*REVIEW_DATA*/',payload))
 print(json.dumps(stats,ensure_ascii=False))

if __name__=='__main__':main()

"""Apply the visually reviewed Jiuhua town panoramas from Commons evidence."""
import json,hashlib
from pathlib import Path
from bs4 import BeautifulSoup
from PIL import Image
from research_places import ROOT,OUT,save

for name,id,alt in [('九华街',70706782,'从百岁宫俯瞰化城盆地内的九华街'),('九华街',70706781,'九华街的寺院、民居与周围山林'),('九华镇',70706785,'从百岁宫俯瞰九华镇中心街区')]:
 path=ROOT/'research/place-photos/catalog.json';catalog=json.loads(path.read_text())
 if any(e.get('commonsPageId')==id for e in catalog['photos']):continue
 r=json.loads((OUT/'evidence'/f'commons-{id}.json').read_text());a=r['imageinfo'];m=a['extmetadata'];content=(OUT/'review-previews'/f'full-commons-{id}.jpg').read_bytes();w,h=Image.open(OUT/'review-previews'/f'full-commons-{id}.jpg').size
 value=lambda k:BeautifulSoup(m[k]['value'],'html.parser').get_text(' ',strip=True)
 entry={'place':name,'commonsPageId':id,'status':'verified','verifiedOn':'2026-10-04','verification':'原始说明明确为从百岁宫俯瞰Jiuhua Town，Commons分类为Jiuhuashan和Baisui Palace，坐标在百岁宫。逐张核对盆地街区、化城寺与神光岭寺院的空间格局，画面与九华街、九华镇中心地理关系吻合。此图是街区远景，并非行政镇全域或街口近照。','src':f'media/places/commons-{id}.jpg','alt':alt,'width':w,'height':h,'author':value('Artist'),'takenAt':value('DateTimeOriginal')[:10],'sourceName':'Wikimedia Commons','sourceUrl':a['descriptionurl'],'license':value('LicenseShortName'),'licenseUrl':value('LicenseUrl'),'originalTitle':r['title'],'originalUrl':a['url'],'downloadUrl':r['downloadUrl'],'originalWidth':a['width'],'originalHeight':a['height'],'sha256':hashlib.sha256(content).hexdigest(),'bytes':len(content),'changes':'Wikimedia提供的1920像素版本；本项目未修改图像内容'}
 (ROOT/'site'/entry['src']).write_bytes(content);catalog['photos'].append(entry);path.write_text(json.dumps(catalog,ensure_ascii=False,indent=1)+'\n')
print({'catalogPhotos':len(catalog['photos']),'batchPhotos':3})

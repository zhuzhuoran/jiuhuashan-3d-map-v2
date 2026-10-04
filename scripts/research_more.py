"""Retrieve additional public sources and full Flickr metadata for editorial review."""
import sys,json,concurrent.futures,requests
from pathlib import Path
from bs4 import BeautifulSoup
from research_places import OUT,HEADERS,save,now
from research_flickr import models

def photo(index):
 p=json.loads((OUT/'flickr/review-order.json').read_text())[index]; path=OUT/'flickr'/f"photo-{p['id']}.json"
 if path.exists(): r=json.loads(path.read_text())
 else:
  url=f"https://www.flickr.com/photos/{p['ownerNsid']}/{p['id']}/"; s=requests.get(url,headers=HEADERS,timeout=40);s.raise_for_status(); r={'url':url,'retrievedAt':now(),'models':models(s.text)};save(path,r)
 m=r['models']['photo-models'][0]; sizes=m['sizes']; k='k' if 'k' in sizes else 'o' if 'o' in sizes else 'l';u=sizes[k]['url'];u='https:'+u if u.startswith('//') else u
 dst=OUT/'review-previews'/f'large-{index:03d}.jpg'
 if not dst.exists():s=requests.get(u,headers=HEADERS,timeout=45);s.raise_for_status();dst.write_bytes(s.content)
 return {'index':index,'id':p['id'],'title':m.get('title'),'description':m.get('description'),'dateTaken':m.get('dateTaken'),'license':m.get('license'),'size':sizes[k],'geo':r['models'].get('photo-geo-models')}

if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
  for p in pool.map(photo,map(int,sys.argv[1:])): print(json.dumps(p,ensure_ascii=False),flush=True)

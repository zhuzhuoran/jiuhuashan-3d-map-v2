"""Query Wikimedia Commons for each public place lacking a photograph."""
import json,requests,hashlib,concurrent.futures
from research_places import ROOT,OUT,HEADERS,save,now

def run(place):
 query='"'+place['n']+'" (九华 OR Jiuhua)';dst=OUT/'commons-search'/(hashlib.sha256(query.encode()).hexdigest()[:16]+'.json')
 if dst.exists():return json.loads(dst.read_text())
 record={'place':place['n'],'query':query,'retrievedAt':now(),'status':'unreviewed','photos':[]}
 try:
  r=requests.get('https://commons.wikimedia.org/w/api.php',params={'action':'query','format':'json','generator':'search','gsrsearch':query,'gsrnamespace':6,'gsrlimit':10,'prop':'imageinfo','iiprop':'url|size|extmetadata','iiurlwidth':400},headers=HEADERS,timeout=35);r.raise_for_status();raw=r.json();record['error']=raw.get('error');record['photos']=list(raw.get('query',{}).get('pages',{}).values());record['status']='results-found' if record['photos'] else 'no-results'
 except (requests.RequestException,ValueError) as e:record.update(status='request-failed',error=str(e))
 save(dst,record);return record

if __name__=='__main__':
 ps=[p for p in json.loads((ROOT/'site/data/geodata.json').read_text())['places'] if p.get('searchable') and not p.get('photos') and not p.get('viewing')]
 counts={};seen={}
 with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
  for i,r in enumerate(pool.map(run,ps),1):
   counts[r['status']]=counts.get(r['status'],0)+1
   for p in r['photos']:seen[p['pageid']]=p
   if i%25==0 or i==len(ps):print(json.dumps({'completed':i,'total':len(ps),'statuses':counts,'uniqueImages':len(seen)}),flush=True)
 save(OUT/'commons-summary.json',{'requestedPlaces':len(ps),'statuses':counts,'uniqueImages':len(seen),'photos':list(seen.values())})

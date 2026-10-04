"""Check the enrichment's geometry preservation, editorial safety and rebuild stability."""
import copy,importlib.util,json,subprocess,sys,unittest
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts/r3'))
import place_details,source_enrichment,place_photos

class SourceEnrichmentTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.current=json.loads((ROOT/'site/data/geodata.json').read_text())
  cls.before=json.loads(subprocess.check_output(['git','show','HEAD:site/data/geodata.json'],cwd=ROOT))

 def test_only_editorial_fields_change(self):
  before=copy.deepcopy(self.before);after=copy.deepcopy(self.current)
  fields={'story','storySources','highlight','photos','photoCatalog'}
  for d in [before,after]:
   for p in d['places']:
    for key in fields:p.pop(key,None)
  self.assertEqual(before,after,'Non-editorial map, route or positioning data changed')

 def test_full_pipeline_is_idempotent(self):
  data=copy.deepcopy(self.current)
  place_details.merge_confirmed_places(data)
  place_details.enrich(data,json.loads(place_details.CATALOG.read_text()))
  source_enrichment.enrich(data,json.loads(source_enrichment.CATALOG.read_text()))
  place_photos.enrich(data,json.loads(place_photos.CATALOG.read_text()))
  self.assertEqual(self.current,data,'A normal reviewed data rebuild should not erase the additions')

 def test_negative_amenities_and_source_labels(self):
  places={p['n']:p for p in self.current['places']}
  for name in ['九华山天天有民宿(肉身宝殿店)','九华山风景区山涧小聚民宿','青峰隐·Hidden Peak|云岭寻幽雅宿(九华山祈园寺店)']:
   text=''.join(p['text'] for p in places[name]['story'])
   self.assertIn('无电梯',text)
   self.assertNotIn('设施包括电梯',text)
  catalog=json.loads(source_enrichment.CATALOG.read_text())
  for e in catalog['places']:
   if any('hotels.ctrip.com' in s['url'] for s in e['sources']):
    self.assertIn('携程酒店页面资料（2026年10月4日采集）',e['story'][0]['text'])
  for i in json.loads((ROOT/'research/enrichment-20261004/review-items.json').read_text()):
   if i['id'].startswith('gallery-'):
    pending={p['original'] for p in i['images']}
    self.assertTrue(all(p['sourceUrl'] not in pending and p['src'] not in pending for e in self.current['places'] for p in e.get('photos') or []))

if __name__=='__main__':unittest.main()

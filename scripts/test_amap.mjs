import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {toGcj,lonLatOf,amapUrl} from '../site/amap.js';
import {mapPosition} from '../site/geolocation.js';
const {geo,places}=JSON.parse(readFileSync(new URL('../site/data/geodata.json',import.meta.url)));

test('GCJ-02 shift matches the published reference points',()=>{
 // [WGS84 lat, lon, GCJ-02 lat, lon], the reference cases used by the open-source converters
 for(const [la,lo,gla,glo] of [[31.1774276,121.5272106,31.17530398364597,121.531541859215],[22.543847,113.912316,22.540796131694766,113.9171764808363],[39.911954,116.377817,39.91334545536069,116.38404722455657]]){
  const [lon,lat]=toGcj(lo,la);
  assert.ok(Math.abs(lon-glo)<1e-6&&Math.abs(lat-gla)<1e-6,`${la},${lo} -> ${lat},${lon}`);
 }
});

test('a place goes back to the same WGS84 point the map was built from',()=>{
 const p=places.find(p=>p.n==='化城寺'),[lon,lat]=lonLatOf(p,geo);
 const back=mapPosition({longitude:lon,latitude:lat,accuracy:1},geo,{W:1e6,D:1e6});
 assert.ok(Math.abs(back.x-p.x)<1e-6&&Math.abs(back.z-p.z)<1e-6);
});

test('the link opens the place in 高德 in its own coordinates',()=>{
 const p=places.find(p=>p.n==='化城寺'),u=new URL(amapUrl(p,'化城寺',geo));
 assert.equal(u.origin+u.pathname,'https://uri.amap.com/marker');
 assert.equal(u.searchParams.get('coordinate'),'gaode');
 assert.equal(u.searchParams.get('name'),'化城寺');
 assert.equal(u.searchParams.get('callnative'),'1');
 const [lon,lat]=u.searchParams.get('position').split(',').map(Number),[wl,wa]=lonLatOf(p,geo);
 // in this part of Anhui the GCJ-02 shift is a few hundred metres, east-ish and south
 const east=(lon-wl)*geo.kx,north=(lat-wa)*geo.ky;
 assert.ok(Math.hypot(east,north)>200&&Math.hypot(east,north)<800,`${east},${north}`);
});

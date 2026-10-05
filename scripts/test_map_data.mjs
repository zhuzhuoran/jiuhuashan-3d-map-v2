import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
const code=readFileSync(new URL('../site/map-data.js',import.meta.url),'utf8');
const {heightExtrema,augmentPlaces,TOILET_MODELS,placeId,pickedPlace,buildingPlace,pickedBuilding,ownerQualityText}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
test('257 × 257 terrain extrema require no variadic call',()=>{
 const values=new Float32Array(257*257);values.fill(900);values[0]=123;values[values.length-1]=1456;
 const savedMin=Math.min,savedMax=Math.max;
 try{Math.min=(...a)=>{assert(a.length<=65536);return savedMin(...a);};Math.max=(...a)=>{assert(a.length<=65536);return savedMax(...a);};assert.deepEqual(heightExtrema(values),{min:123,max:1456});}finally{Math.min=savedMin;Math.max=savedMax;}
 const app=readFileSync(new URL('../site/app.js',import.meta.url),'utf8');assert(!/Math\.(min|max)\(\.\.\.H\)/.test(app));assert(app.includes('heightExtrema(H).min'));
});
test('runtime places retain correct coordinates and independent provenance',()=>{
 const data=JSON.parse(readFileSync(new URL('../site/data/geodata.json',import.meta.url)));
 const before=JSON.stringify(data.places.find(p=>p.n==='公共厕所(AH-CIZ-0666)'));
 augmentPlaces(data);const count=data.places.length;augmentPlaces(data);assert.equal(data.places.length,count);
 const p=data.places.find(p=>p.n==='公厕（虎形山车站旁）');
 assert.equal(p.quality,'owner_reported');assert.deepEqual(p.sourceFamilies,['owner']);assert(!p.rawCoordinate);assert(!JSON.stringify(p.sources).includes('360'));
 for(const q of data.places){assert(Math.hypot((q.lon-117.8115)*95950-q.x,(30.482-q.lat)*110900-q.z)<.1,q.n);}
 const old=data.places.find(p=>p.n==='公共厕所(AH-CIZ-0666)'),{placeId:id,...unchanged}=old;assert.equal(JSON.stringify(unchanged),before);
 assert.equal(new Set(data.places.map(p=>p.placeId)).size,count);
 assert(ownerQualityText.includes('未独立核实'));
});
test('both toilet meshes and station ticket office resolve stable place identities',()=>{
 const data=JSON.parse(readFileSync(new URL('../site/data/geodata.json',import.meta.url)));augmentPlaces(data);
 const byId=new Map(data.places.map(p=>[p.placeId,p])),byName=new Map(data.places.map(p=>[p.n,p]));
 for(const n of [...Object.keys(TOILET_MODELS),'虎形山车站']){
   const group={userData:{placeId:placeId(n)}},child={userData:{},parent:group};assert.equal(pickedPlace(child,byId,byName),byName.get(n));
 }
 assert.equal(pickedPlace({userData:{landmark:'化城寺'}},byId,byName),byName.get('化城寺'));
 assert.equal(pickedPlace({userData:{placeId:'missing'}},byId,byName),undefined);
 const app=readFileSync(new URL('../site/app.js',import.meta.url),'utf8');assert(!app.includes("landmark='公厕'"));assert(app.includes('pickedPlace(hit.object,byId,byName)'));
});
test('owner-circled toilets sit on their modelled footprint; houses open no card',()=>{
 const data=JSON.parse(readFileSync(new URL('../site/data/geodata.json',import.meta.url)));augmentPlaces(data);
 for(const [n,osm] of Object.entries(TOILET_MODELS)){const p=data.places.find(p=>p.n===n),b=data.buildings.find(b=>b.osmId===osm);assert(p&&b,n);if(!p.model)continue;
  assert.equal(p.model.building,osm,n);assert.deepEqual([p.x,p.z],b.center,n);}
 assert.equal(TOILET_MODELS['公共厕所(AH-CIZ-0666)'],609909660);
 const app=readFileSync(new URL('../site/app.js',import.meta.url),'utf8');
 assert(app.includes("if(b?.style==='temple')selectBuilding(b)"));assert(!app.includes("'民居建筑'"));
});
test('temple model selection reuses the complete place, including its photos',()=>{
 const data=JSON.parse(readFileSync(new URL('../site/data/geodata.json',import.meta.url)));
 const byName=new Map(data.places.map(p=>[p.n,p])),byId=new Map(data.buildings.map(b=>[b.id,b]));
 for(const [id,name] of [['osm-way-609761313','天池古庵'],['osm-way-541482171','五百罗汉堂'],['osm-way-609898138','通慧禅林'],['osm-way-609775846','慧居寺']]){
  const b=byId.get(id),index=data.buildings.indexOf(b);
  const batch={userData:{triangleIds:[index]}};
  const detailed={userData:{},parent:{userData:{buildingId:id}}};
  for(const object of [batch,detailed]){
   const place=buildingPlace(pickedBuilding(object,0,data.buildings,byId),byName);
   assert.equal(place,byName.get(name));assert(place.photos.length>0,name);
  }
 }
 assert.equal(buildingPlace({style:'house',name:'化城寺'},byName),undefined);
 assert.equal(buildingPlace({style:'temple',name:'未知寺院'},byName),undefined);
 assert.equal(pickedBuilding({userData:{}},0,data.buildings,byId),undefined);
});

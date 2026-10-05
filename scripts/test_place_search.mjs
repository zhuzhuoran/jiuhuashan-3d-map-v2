import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const moduleFrom=async name=>import('data:text/javascript;base64,'+Buffer.from(readFileSync(new URL('../site/'+name,import.meta.url),'utf8')).toString('base64'));
const {createPlaceSearch,normalizeSearch,bindPlaceSearch}=await moduleFrom('place-search.js');
const {augmentPlaces}=await moduleFrom('map-data.js');
const data=JSON.parse(readFileSync(new URL('../site/data/geodata.json',import.meta.url)));augmentPlaces(data);
const index=createPlaceSearch(data.places),names=q=>index.search(q).map(p=>p.n),ids=q=>index.search(q).map(p=>p.placeId).sort();
const toilets=['公厕（三角洲车站停车场旁）','公共厕所(AH-CIZ-0666)','公厕（东崖宾馆附近）','公厕（219省道）','公厕（虎形山车站旁）'].sort();
for(const query of ['公厕','厕所','公共厕所','卫生间','洗手间','WC','　ｗｃ　'])test(`toilet synonym: ${query}`,()=>assert.deepEqual(names(query).sort(),toilets));
for(const [a,b] of [['索道','缆车'],['游客中心','游客服务中心'],['公交站','车站'],['寺庙','寺院']])test(`equivalent type: ${a} / ${b}`,()=>assert.deepEqual(ids(a),ids(b)));
const examples=[
 ['祗园寺','祇园寺'],['只园寺','祇园寺'],['Zhiyuan si','祇园寺'],['ＺＨＩＹＵＡＮ　ＳＩ','祇园寺'],
 ['旃檀林','旃檀禅林'],['肉身殿','肉身宝殿'],['月身宝殿','肉身宝殿'],['三角洲','三角洲车站'],
 ['天台寺','天台禅寺'],['居之林民宿','九华山居之林民宿(肉身宝殿店)'],['九华山医院','九华镇卫生院'],
 ['三角洲厕所','公厕（三角洲车站停车场旁）'],['三角洲 WC','公厕（三角洲车站停车场旁）'],
 ['虎形山售票处','虎形山车站'],['虎形山 卫生间','公厕（虎形山车站旁）'],['虎形山厕所','公厕（虎形山车站旁）'],
 ['天台 缆车 上站','天台索道上站'],['迎仙桥 游客中心','迎仙桥游客服务分中心'],['百岁宫 索道','百岁宫缆车站'],
 ['公 厕','公厕（东崖宾馆附近）'],['集体市场 厕所','公共厕所(AH-CIZ-0666)'],['公共厕所（集体市场后）','公共厕所(AH-CIZ-0666)'],['公共厕所（ＡＨ－ＣＩＺ－０６６６）','公共厕所(AH-CIZ-0666)'],
];
for(const [q,want] of examples)test(`known name/alias/words: ${q}`,()=>assert(names(q).includes(want),`${q}: ${names(q).join(',')}`));
test('official names and exact aliases rank before fragments, and featured does not steal exact rank',()=>{
 assert.equal(names('化城寺')[0],'化城寺');assert.equal(names('天台')[0],'天台');assert.equal(names('肉身宝殿')[0],'肉身宝殿');
 assert.equal(names('三角洲')[0],'三角洲车站');assert.equal(names('只园寺')[0],'祇园寺');
 const fixture=createPlaceSearch([{n:'化城寺店',x:0,z:0,featured:true,p:1},{n:'化城寺',x:0,z:0,p:3}]);assert.equal(fixture.search('化城寺')[0].n,'化城寺');
});
test('every formal name finds its own point, across all categories and runtime additions',()=>{
 for(const p of data.places){assert(index.search(p.n).some(q=>q.placeId===p.placeId),p.n);assert.equal(index.score(p,p.n),1000,p.n);}
 for(const c of ['hotel','temple','nature','sight','village','transport','service'])assert(data.places.some(p=>p.category===c));
});
test('unrelated text and conflicting multiword queries return zero; short Chinese stays literal',()=>{
 for(const q of ['火星厕所','厕所 索道','机场','并不存在的地点123','故宫','()','.*','<img src=x onerror=alert(1)>'])assert.deepEqual(names(q),[],q);
 assert.deepEqual(names('公厕'.repeat(1000)),[]);
 assert(!names('化成寺').includes('化城寺'));
 assert(!names('公厕').includes('洗手亭（大慈藏寺附近）'));
 assert(names('寺').every(n=>{const p=data.places.find(p=>p.n===n);return [p.n,p.displayName,p.shortName,...(p.aliases||[]),p.address,p.zone,p.k].filter(Boolean).some(t=>normalizeSearch(t).includes('寺'));}));
});
test('deduplication keeps identity and clearing retains the curated directory',()=>{
 const extra=createPlaceSearch([...data.places,data.places[0],{...data.places[0],n:'重复别名'}]);assert.equal(extra.search('').length,data.places.length);
 const accept=p=>p.searchable||p.featured;assert.deepEqual(index.search('',{accept}),index.search('　 ',{accept}));
 assert.equal(index.search('',{accept})[0].featured,true);
 const station=index.search('虎形山售票处')[0];assert.equal(station.n,'虎形山车站');assert.equal(station.placeId,'transport:huxingshan-station');
});
test('continuous committed typing, clearing, repeated searches, IME and flush',async()=>{
 class Input extends EventTarget {value='';emit(type,extra={}){const e=new Event(type);Object.assign(e,extra);this.dispatchEvent(e);}}
 const input=new Input(),committed=[],binding=bindPlaceSearch(input,q=>committed.push(q),{delay:5}),wait=()=>new Promise(r=>setTimeout(r,15));
 for(const q of ['公','公厕','卫生间']){input.value=q;input.emit('input');}await wait();assert.deepEqual(committed,['卫生间']);
 input.emit('compositionstart');input.value='ce';input.emit('input',{isComposing:true});await wait();assert.deepEqual(committed,['卫生间']);
 input.value='厕所';input.emit('compositionend');input.emit('input');await wait();assert.deepEqual(committed,['卫生间','厕所']);
 input.value='';input.emit('input');await wait();assert.equal(committed.at(-1),'');
 input.value='厕所';input.emit('input');binding.flush();await wait();assert.deepEqual(committed,['卫生间','厕所','','厕所']);
 input.emit('input');await wait();assert.equal(committed.at(-1),'厕所');binding.destroy();input.value='公厕';input.emit('input');await wait();assert.equal(committed.at(-1),'厕所');
});

test('only the owner remains in business search, with public facilities preserved',()=>{
 assert.deepEqual(names('住宿'),['九华山居之林民宿(肉身宝殿店)']);
 for(const query of ['九华山聚龙大酒店','肯德基','中国工商银行','中国电信','又一村别墅'])assert.deepEqual(names(query),[],query);
 assert(!data.places.some(p=>['food','shop'].includes(p.category)));
 assert(!data.buildings.some(b=>b.businesses?.length));
 assert.equal(names('公厕').length,5);
});

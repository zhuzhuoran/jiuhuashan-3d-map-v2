const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const engine=process.env.TEST_ENGINE||'chromium',root=path.resolve(__dirname,'..'),out=`${root}/build/place-search-${engine}`,url=process.env.PREVIEW_URL||'http://127.0.0.1:8770/';fs.mkdirSync(out,{recursive:true});
const results=[],errors=[],external=[];const save=()=>fs.writeFileSync(`${out}/results.json`,JSON.stringify({engine,url,results,errors,external},null,2)+'\n');
const toilets=['公厕（三角洲车站停车场旁）','公共厕所(AH-CIZ-0666)','公厕（东崖宾馆附近）','公厕（219省道）','公厕（虎形山车站旁）'].sort();
(async()=>{
 const moduleAt=async name=>import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync(`${root}/site/${name}`,'utf8')).toString('base64'));
 const {createPlaceSearch}=await moduleAt('place-search.js'),{augmentPlaces}=await moduleAt('map-data.js'),data=JSON.parse(fs.readFileSync(`${root}/site/data/geodata.json`));augmentPlaces(data);const index=createPlaceSearch(data.places);
 const browser=await (engine==='webkit'?webkit:chromium).launch(engine==='webkit'?{headless:true}:{headless:true,executablePath:process.env.CHROMIUM_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
  const page=await browser.newPage({viewport,hasTouch:viewport.width<820,isMobile:viewport.width<820,reducedMotion:'no-preference',deviceScaleFactor:1});page.setDefaultTimeout(40000);page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(url))external.push(r.url());});
  await page.goto(url);await page.waitForFunction(()=>window.mapDiagnostics?.frames>=3&&document.querySelector('#loading').hidden);
  // On a phone the open search sheet covers the top bar and its search pill; the box is already there to type in.
  const open=async()=>{if(!await page.locator('#search').isVisible())await page.locator('#search-open').click();await page.locator('[data-category="all"]').click();};
  await open();const search=page.locator('#search');
  async function query(q,expected){await search.fill(q);const wanted=index.search(q,{accept:p=>q.trim()?true:p.searchable||p.featured}).slice(0,q?400:220).map(p=>p.n);await page.waitForFunction(names=>JSON.stringify([...document.querySelectorAll('#place-list .place-item')].map(e=>e.dataset.name))===JSON.stringify(names),wanted);if(expected!==undefined)await page.waitForFunction(n=>document.querySelector('#list-summary').textContent.startsWith(n+' 个结果'),expected);return page.locator('#place-list .place-item').evaluateAll(es=>es.map(e=>({n:e.dataset.name,id:e.dataset.placeId})));}
  const baseline=await query(''),baselineSummary=await page.locator('#list-summary').textContent();
  for(const q of ['公厕','厕所','公共厕所','卫生间','洗手间','ＷＣ','公 厕']){
   const rows=await query(q,toilets.length);assert.deepEqual(rows.map(r=>r.n).sort(),toilets);assert.equal(new Set(rows.map(r=>r.id)).size,toilets.length);results.push({viewport,query:q,places:rows.map(r=>r.n)});save();
  }
  const pairs=[['游客中心',2,['凤凰松游客服务分中心','迎仙桥游客服务分中心']],['祗园寺',3,['祇园寺','祗园寺塔院','仁德老和尚纪念堂']],['三角洲',2,['三角洲车站','公厕（三角洲车站停车场旁）']],['虎形山厕所',1,['公厕（虎形山车站旁）']],['虎形山售票处',1,['虎形山车站']],['天台 缆车 上站',1,['天台索道上站']],['ＺＨＩＹＵＡＮ　ＳＩ',1,['祇园寺']]];
  for(const [q,count,want] of pairs){const rows=await query(q,count);assert.deepEqual(rows.map(r=>r.n).sort(),want.sort());results.push({viewport,query:q,places:rows.map(r=>r.n)});save();}
  for(const q of ['化城寺','天台','肉身宝殿']){const rows=await query(q);assert.equal(rows[0].n,q);results.push({viewport,query:q,first:rows[0].n});}
  // businesses other than 居之林 were taken out of the data and the search
  for(const q of ['火星厕所','厕所 索道','瑞幸咖啡','聚豐缘居民宿','<img src=x onerror=window.__injected=1>']){assert.equal((await query(q,0)).length,0);assert((await page.locator('#place-list').innerText()).includes('没有匹配'));}
  assert.equal(await page.evaluate(()=>window.__injected),undefined);
  await search.fill('公');await search.fill('公厕');await search.fill('卫生间');await page.waitForFunction(()=>document.querySelector('#list-summary').textContent.startsWith('5 个结果'));assert.deepEqual((await query('卫生间',toilets.length)).map(r=>r.n).sort(),toilets);
  // IME preedit must not erase/reorder the committed results, even across the 90ms debounce window.
  await search.evaluate(e=>{e.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true,data:''}));e.value='cesuo';e.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true,data:'cesuo'}));});
  await page.waitForTimeout(200);assert.deepEqual(await page.locator('#place-list .place-item').evaluateAll(es=>es.map(e=>e.dataset.name).sort()),toilets);
  await search.evaluate(e=>{e.value='厕所';e.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'厕所'}));e.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:false,data:'厕所'}));});await page.waitForFunction(()=>document.querySelector('#search').value==='厕所'&&document.querySelector('#list-summary').textContent.startsWith('5 个结果'));
  assert.deepEqual(await page.locator('#place-list .place-item').evaluateAll(es=>es.map(e=>e.dataset.name).sort()),toilets);
  assert.deepEqual((await query('')).map(r=>r.n),baseline.map(r=>r.n));assert.equal(await page.locator('#list-summary').textContent(),baselineSummary);
  await query('卫生间',toilets.length);await page.screenshot({path:`${out}/${viewport.width}-toilet-results.png`});
  const source=JSON.parse(fs.readFileSync(`${root}/site/data/geodata.json`));
  for(const name of [...toilets,'虎形山车站']){
   await open();await query(name);
   // Use the stable exact-name row, rather than a text substring shared by nearby businesses.
   const rows=page.locator('#place-list .place-item');const names=await rows.evaluateAll(es=>es.map(e=>e.dataset.name));const i=names.indexOf(name);assert(i>=0,name);const id=await rows.nth(i).getAttribute('data-place-id');await rows.nth(i).click();
   const p=source.places.find(p=>p.n===name),title=p?.displayName||(p?.featured?p.shortName:name);await page.waitForFunction(t=>document.querySelector('#card.show h2')?.textContent===t,title);await page.waitForFunction(()=>document.querySelector('#card').getAnimations({subtree:true}).every(a=>a.playState!=='running'));
   await page.locator('#card details.more summary').click();const coords=await page.locator('#card .coords').innerText();
   const lon=name==='公厕（虎形山车站旁）'?117.8115-1424/95950:p.lon,lat=name==='公厕（虎形山车站旁）'?30.482+17/110900:p.lat;
   assert(coords.includes(lon.toFixed(6))&&coords.includes(lat.toFixed(6)),coords);
   await page.getByRole('button',{name:'关闭地点详情',exact:true}).click();await page.locator('#card').waitFor({state:'hidden'});results.push({viewport,click:name,id,coordinates:coords,close:'passed'});save();
  }
  await open();await query('卫生间',toilets.length);await page.locator('[data-category="temple"]').click();await page.waitForFunction(()=>document.querySelector('#list-summary').textContent.startsWith('0 个结果'));await page.locator('[data-category="all"]').click();await page.waitForFunction(()=>document.querySelector('#list-summary').textContent.startsWith('5 个结果'));
  results.push({viewport,input:'clear/repeat/continuous/IME/category',status:'passed'});save();await page.close();
 }
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log(JSON.stringify({engine,checks:results.length,errors,external}));
 }finally{save();await browser.close();}
})().catch(e=>{results.push({status:'failed',error:e.stack});save();console.error(e);process.exitCode=1;});

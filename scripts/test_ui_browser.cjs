const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {chromium} = require('playwright');
const root = path.resolve(__dirname,'..');
const out = `${root}/build/ui-browser-test`;
fs.mkdirSync(out,{recursive:true});
const data = JSON.parse(fs.readFileSync(`${root}/site/data/geodata.json`));
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png'};
const results = [], errors = [];
function save() { fs.writeFileSync(`${out}/browser.json`, JSON.stringify({checkedAt:new Date().toISOString(),results,errors},null,2)+'\n'); }
(async()=>{
 const server=http.createServer((req,res)=>{
  const p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const f=path.join(root,'site',p==='/'?'index.html':p);
  if(!f.startsWith(`${root}/site/`)||!fs.existsSync(f)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url=`http://127.0.0.1:${server.address().port}`;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce'});
  await context.addInitScript(()=>localStorage.setItem('jiuhua.autoTier','0'));
  const page=await context.newPage();page.setDefaultTimeout(30000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
  async function paint(){await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));}
  async function settle(sel){await page.waitForFunction(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();return Math.abs(r.x-e.offsetLeft)<1&&Math.abs(r.y-e.offsetTop)<1&&getComputedStyle(e).visibility==='visible'&&e.getAnimations({subtree:true}).every(a=>a.playState!=='running');},sel);await paint();}
  async function check(name,fn){if(process.env.UI_TEST_FILTER&&!name.includes(process.env.UI_TEST_FILTER))return;try{await ready();const detail=await fn();results.push({name,status:'passed',detail});}catch(e){results.push({name,status:'failed',error:e.stack,state:await page.evaluate(()=>({body:document.body.className,panel:document.querySelector('#panel').className,card:document.querySelector('#card').className,touch:window.__touchEvents,play:document.querySelector('#route-detail .route-play')?.textContent,routeDetailHidden:document.querySelector('#route-detail').hidden}))});await page.screenshot({path:`${out}/${name}-failed.png`});}save();console.log(JSON.stringify(results.at(-1)));}
  async function petal(sel){if(sel==='#featured-cta'){await page.locator(sel).click();return;}if(await page.locator('#seal').getAttribute('aria-expanded')!=='true')await page.locator('#seal').click();await page.locator(`${sel}`).click();}
  async function openPanel(tab='places'){
   if(await page.locator('#panel').evaluate(e=>e.classList.contains('closed'))){await petal(tab==='places'?'#panel-open':tab==='routes'?'#routes-open':'#guide-open');}
   else await page.locator(`[data-tab="${tab}"]`).click();
   await page.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed'));await settle('#panel');
  }
  async function open(name){
   await openPanel();await page.locator('[data-category="all"]').click();await page.locator('#search').fill(name);
   const searchCode=fs.readFileSync(`${root}/site/place-search.js`,'utf8'),{createPlaceSearch}=await import('data:text/javascript;base64,'+Buffer.from(searchCode).toString('base64'));
   const expected=createPlaceSearch(data.places).search(name).length;
   await page.waitForFunction(({n,expected})=>[...document.querySelectorAll('#place-list button')].some(b=>b.dataset.name===n)&&document.querySelector('#list-summary').textContent.startsWith(expected+' 个结果'),{n:name,expected});
   await page.locator(`#place-list button[data-name="${name}"]`).click();
   const p=data.places.find(p=>p.n===name),title=p.displayName||(p.featured?p.shortName:p.n);
   await page.waitForFunction(t=>document.querySelector('#card').classList.contains('show')&&document.querySelector('#card h2')?.textContent===t,title);await settle('#card');return p;
  }
  async function closeCard(){await page.getByRole('button',{name:'关闭地点详情',exact:true}).click();await page.locator('#card').waitFor({state:'hidden'});await paint();}
  const cdp=await context.newCDPSession(page);
  async function swipe(x,y,dx,dy,steps=12){
   await page.evaluate(()=>{window.__touchEvents=[];if(!window.__touchDebug){window.__touchDebug=true;for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])document.addEventListener(type,e=>window.__touchEvents.push({type,target:e.target.className,y:e.clientY,id:e.pointerId,primary:e.isPrimary,button:e.button}),true);}});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
   for(let i=1;i<=steps;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx*i/steps,y:y+dy*i/steps,id:1}]});await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));}
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForFunction(()=>['#panel','#card'].every(s=>document.querySelector(s).getAnimations({subtree:true}).every(a=>a.playState!=='running')));await paint();
  }
  async function ready(){await page.goto(url);await page.waitForFunction(()=>window.mapDiagnostics?.frames>=3&&document.querySelector('#loading').hidden);}
  await ready();
  await check('phone-search-card-photo',async()=>{
   for(const name of ['化城寺','百岁宫','迎仙桥游客服务分中心','通慧禅林']){
    const p=await open(name);assert.equal(await page.locator('#card .card-hero img').count(),(p.photos||[]).length+(p.viewing?.photos||[]).length);
    assert.equal(await page.getByRole('button',{name:'靠近查看',exact:true}).count(),0);
    for(const story of p.story||[])assert((await page.locator('#card').innerText()).includes(story.text));
    if(p.photos?.length){
     // The card strip shows the small thumbnail; the viewer opens the original photo.
     assert((await page.locator('#card .card-hero img').first().getAttribute('src')).endsWith(p.photos[0].thumb||p.photos[0].src));
     await page.locator('#card .card-hero a').first().click();await page.waitForFunction(()=>document.querySelector('#viewer').classList.contains('show'));
     assert((await page.locator('#viewer .slide img').first().getAttribute('src')).endsWith(p.photos[0].src));
     if(p.photos[0].author)assert((await page.locator('.viewer-caption').innerText()).includes(p.photos[0].author));
     if(p.photos[0].sourceUrl)assert.equal(await page.locator('.viewer-caption a').first().getAttribute('href'),p.photos[0].sourceUrl);
     await page.keyboard.press('Escape');await page.locator('#viewer').waitFor({state:'hidden'});
     assert(await page.locator('#card').evaluate(e=>e.classList.contains('show')));
    }
    await closeCard();assert(await page.locator('#seal').isVisible());
   }
   return {cards:4};
  });
  await check('phone-filter-empty-tabs',async()=>{
   await openPanel();await page.locator('#search').fill('并不存在的地点123');await page.waitForFunction(()=>!document.querySelector('#place-list button'));assert((await page.locator('#place-list').innerText()).includes('没有匹配'));
   await page.locator('#search').fill('');await page.locator('[data-category="temple"]').click();
   assert.equal(await page.locator('#place-list .place-item .pi-icon:not(.c-temple)').count(),0);
   await page.locator('#tab-btn-places').focus();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#tab-btn-guide').getAttribute('aria-selected'),'true');
   await page.locator('.guide-sec summary').first().click();assert(await page.locator('.guide-sec').first().evaluate(e=>e.open));
   await page.keyboard.press('Escape');await page.waitForFunction(()=>document.querySelector('#panel').classList.contains('closed'));
  });
  await check('panel-native-drag',async()=>{
   await openPanel('routes');let r=await page.locator('#panel').boundingBox();await swipe(195,r.y+10,0,-120);
   assert(await page.locator('#panel').evaluate(e=>e.classList.contains('expanded')),'upward grip drag did not expand directory');
   r=await page.locator('#panel').boundingBox();await swipe(195,r.y+10,0,130);
   assert(!(await page.locator('#panel').evaluate(e=>e.classList.contains('expanded'))),'downward drag did not collapse expanded directory');
   r=await page.locator('#panel').boundingBox();await swipe(195,r.y+10,0,180);
   assert(await page.locator('#panel').evaluate(e=>e.classList.contains('closed')),'downward drag did not close directory');
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('.seal-dock')).visibility==='visible');
  });
  await check('card-native-drag-and-horizontal-photo',async()=>{
   await open('化城寺');let r=await page.locator('#card').boundingBox();await swipe(195,r.y+10,0,-130);
   assert(await page.locator('#card').evaluate(e=>e.classList.contains('expanded')),'upward photo grip drag did not expand card');
   const photo=await page.locator('#card .card-hero').boundingBox();await swipe(280,photo.y+80,-200,0);
   await page.waitForFunction(()=>document.querySelector('#card .card-hero').scrollLeft>100);
   assert(!(await page.locator('#viewer').evaluate(e=>e.classList.contains('show'))),'horizontal photo swipe opened viewer');
   await closeCard();
  });
  await check('card-scrolled-grip-drag',async()=>{
   await open('化城寺');await page.locator('#card').evaluate(e=>e.scrollTop=e.scrollHeight);await paint();
   let r=await page.locator('#card').boundingBox();const hit=await page.evaluate(({x,y})=>{const e=document.elementFromPoint(x,y);return {tag:e.tagName,cls:e.className,touch:getComputedStyle(e).touchAction};},{x:195,y:r.y+10});
   await swipe(195,r.y+10,0,-110);
   assert(await page.locator('#card').evaluate(e=>e.classList.contains('expanded')),'sticky grip stops resizing the card once the content is scrolled: '+JSON.stringify(hit));
   await closeCard();return hit;
  });
  await check('card-reading-position-reopen',async()=>{
   await page.keyboard.press('Escape');await open('化城寺');await page.locator('#card').evaluate(e=>e.scrollTop=400);await closeCard();
   await open('百岁宫');const y=await page.locator('#card').evaluate(e=>e.scrollTop);assert.equal(y,0,'new place opens at previous card scroll position');await closeCard();return {scrollTop:y};
  });
  // Start a fresh page after drag checks: a failed assertion may deliberately leave a sheet open.
  await ready();
  await check('route-preview-pause-resume',async()=>{
   await openPanel('routes');await page.locator('#route-list .route-card').first().click();await page.locator('#route-detail .route-play').click();
   await page.waitForFunction(()=>document.querySelector('#route-hud').classList.contains('playing'));assert(await page.locator('#panel').evaluate(e=>e.classList.contains('closed')));
   await page.locator('#route-hud .rh-play').click();await page.waitForFunction(()=>!document.querySelector('#route-hud').classList.contains('playing'));
   await page.locator('#route-hud .rh-list').click();await page.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed'));await settle('#panel');assert.equal(await page.locator('#route-detail .route-play').innerText(),'继续预演');
   await page.locator('#route-detail .route-play').click();await page.waitForFunction(()=>document.querySelector('#route-hud').classList.contains('playing'));
   await page.locator('#route-hud .rh-close').click();assert(await page.locator('#route-hud').evaluate(e=>e.hidden));await page.locator('#seal').waitFor({state:'visible'});assert(await page.locator('#seal').isVisible());
  });
  await check('layers-and-data-dialog',async()=>{
   await page.locator('#settings-toggle').click();assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'true');
   await page.locator('label.switch').filter({has:page.locator('#layer-buildings')}).click();assert(!(await page.locator('#layer-buildings').isChecked()));await page.locator('label.switch').filter({has:page.locator('#layer-buildings')}).click();assert(await page.locator('#layer-buildings').isChecked());
   await page.locator('#height').focus();await page.keyboard.press('End');assert((await page.locator('#height-value').innerText()).includes('1.8'));
   await page.keyboard.press('Escape');assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'false');
   await openPanel('guide');await page.locator('#guide-data').click();assert(await page.locator('#data-dialog').evaluate(e=>e.open));await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('#data-dialog').open);
   await settle('#panel');assert(await page.locator('#tab-guide').isVisible());assert(await page.locator('#guide-data').isVisible());
   await page.waitForFunction(()=>document.activeElement?.id==='guide-data');
  });
  await check('unified-menu-guesthouse',async()=>{
   const layouts=[];
   for(const [width,height] of [[320,568],[390,844],[440,956],[667,375],[844,390],[1024,768],[1440,900]]){
    await page.setViewportSize({width,height});
    await page.waitForFunction(h=>getComputedStyle(document.documentElement).getPropertyValue('--visible-height').trim()===`${h}px`,height);await page.waitForFunction(()=>['#ruler','#lens-ring','.stamp-row'].every(s=>document.querySelector(s).getAnimations({subtree:true}).every(a=>a.playState!=='running')));await paint();
    const layout=await page.evaluate(()=>{
     const nav=document.querySelector('#ruler'),r=nav.getBoundingClientRect(),buttons=[...nav.querySelectorAll('.ruler-stop')],tools=document.querySelector('.stamp-row').getBoundingClientRect(),seal=document.querySelector('#seal').getBoundingClientRect();
     return {width:innerWidth,height:innerHeight,top:document.querySelector('#lens-ring').getBoundingClientRect().top,labels:buttons.map(b=>b.textContent),debug:buttons.map(b=>{const t=document.createRange();t.selectNodeContents(b);return {name:b.textContent,box:b.getBoundingClientRect().toJSON(),text:t.getBoundingClientRect().toJSON()};}),tools:tools.toJSON(),seal:seal.toJSON(),fits:buttons.every(b=>{const q=b.getBoundingClientRect();return q.left>=0&&q.right<=innerWidth+.5&&q.top>=r.top-16&&q.bottom<=r.bottom+16&&(()=>{const t=document.createRange();t.selectNodeContents(b);const tr=t.getBoundingClientRect();return tr.left>=q.left&&tr.right<=q.right+.5;})();})&&tools.right<=innerWidth+.5&&seal.bottom<=innerHeight&&seal.top>0,removed:!document.querySelector('.brand,.credit,.credit-mobile')};
    });
    assert.deepEqual(layout.labels,['九华街','居之林','百岁宫','天台']);assert(layout.fits,JSON.stringify(layout));assert(layout.removed);assert(layout.top<=20);
    await petal('#featured-cta');await page.locator('#card.show h2').waitFor();await settle('#card');
    assert((await page.locator('#card h2').innerText()).includes('居之林'));
    await closeCard();await page.locator('#seal').waitFor({state:'visible'});
    layouts.push(layout);
   }
   return layouts;
  });
  await check('responsive-card-and-close',async()=>{
   await open('迎仙桥游客服务分中心');const geometry=[];
   for(const [width,height] of [[320,568],[390,844],[430,932],[667,375],[844,390],[1024,768],[1440,900]]){
    await page.setViewportSize({width,height});await page.waitForFunction(h=>getComputedStyle(document.documentElement).getPropertyValue('--visible-height').trim()===`${h}px`,height);await page.waitForFunction(()=>document.querySelector('#card').getAnimations({subtree:true}).every(a=>a.playState!=='running'));await paint();
    const g=await page.evaluate(()=>{const c=document.querySelector('#card'),b=c.getBoundingClientRect(),x=c.querySelector(':scope > .close').getBoundingClientRect();return {w:innerWidth,h:innerHeight,card:{x:b.x,y:b.y,w:b.width,h:b.height,bottom:b.bottom},close:{x:x.x,y:x.y,right:x.right,bottom:x.bottom},overflow:document.documentElement.scrollWidth>innerWidth};});
    assert(!g.overflow);assert(g.card.y>=-1&&g.card.bottom<=height+1,'card leaves viewport: '+JSON.stringify(g));assert(g.close.x>=0&&g.close.right<=width&&g.close.y>=0&&g.close.bottom<=height,'close button leaves viewport: '+JSON.stringify(g));geometry.push(g);
    await page.screenshot({path:`${out}/card-${width}x${height}.png`});
   }
   await closeCard();return geometry;
  });
  // Desktop keyboard and modal focus, with mouse behavior.
  await context.close();
  const desktop=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await desktop.addInitScript(()=>localStorage.setItem('jiuhua.autoTier','0'));
  const pc=await desktop.newPage();pc.setDefaultTimeout(30000);pc.on('pageerror',e=>errors.push(e.message));
  await pc.goto(url);await pc.waitForFunction(()=>window.mapDiagnostics?.frames>=3&&document.querySelector('#loading').hidden);
  try{
   await pc.locator('#tab-btn-places').click();await pc.locator('#search').fill('化城寺');await pc.locator('#place-list button[data-name="化城寺"]').click();
   await pc.waitForFunction(()=>document.querySelector('#card').classList.contains('show'));
   assert(await pc.locator('#panel').evaluate(e=>e.inert));await pc.locator('#card .card-hero a').first().click();
   await pc.waitForFunction(()=>document.querySelector('#viewer').classList.contains('show'));
   assert(await pc.locator('#card').evaluate(e=>e.inert));await pc.keyboard.press('ArrowRight');await pc.waitForFunction(()=>document.querySelector('.viewer-count').textContent==='2 / 2');
   await pc.keyboard.press('Escape');await pc.locator('#viewer').waitFor({state:'hidden'});assert(!(await pc.locator('#card').evaluate(e=>e.inert)));
   await pc.keyboard.press('Escape');await pc.locator('#card').waitFor({state:'hidden'});assert(!(await pc.locator('#panel').evaluate(e=>e.inert)));
   assert.equal(await pc.evaluate(()=>document.activeElement.dataset.name),'化城寺');
   assert.equal(await pc.locator('#capture').count(),0,'screenshot feature was removed by the user');
   results.push({name:'desktop-focus-viewer-no-export',status:'passed'});
  }catch(e){results.push({name:'desktop-focus-viewer-no-export',status:'failed',error:e.message});await pc.screenshot({path:`${out}/desktop-failed.png`});}
  save();await desktop.close();
 }finally{await browser.close();await new Promise(r=>server.close(r));}
 const failed=results.filter(r=>r.status==='failed').length;
 console.log(JSON.stringify({passed:results.length-failed,failed,errors}));
 if(failed||errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);save();process.exitCode=1;});

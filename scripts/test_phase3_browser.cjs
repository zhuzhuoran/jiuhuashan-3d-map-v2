// Serve site/ locally, then run with PREVIEW_URL and Playwright on NODE_PATH.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium,webkit}=require('playwright');

const out=path.resolve(__dirname,'../build');
const url=process.env.PREVIEW_URL||'http://127.0.0.1:8769/';
const engine=process.env.TEST_BROWSER==='webkit'?'webkit':'chromium';
const screenshot=(page,name)=>page.screenshot({path:path.join(out,'phase3-after-'+name+(engine==='webkit'?'-webkit':'')+'.png')});
const errors=[];
const landmarks=['化城寺','肉身宝殿','祇园寺','百岁宫'];
const measurements={};

async function pageAt(browser,width,height,mobile){
 const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
 page.on('pageerror',error=>errors.push(error.message));
 await page.addInitScript(()=>{
  localStorage.setItem('jiuhua.hintSeen','1');
  localStorage.setItem('jiuhua.autoTier','0');
 });
 await page.goto(url);
 await page.waitForFunction(()=>window.mapDiagnostics?.frames>=3&&document.querySelector('#loading').hidden,null,{timeout:90000});
 return page;
}

async function checkOpening(page){
 return page.evaluate(()=>{
  const pill=document.querySelector('#search-open span'),row=document.querySelector('#topbar .chips');
  const tools=document.querySelector('.tool-trip').getBoundingClientRect();
  const hit=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
  const labels=[...document.querySelectorAll('.maplabel button')].filter(b=>b.offsetWidth&&getComputedStyle(b).visibility==='visible');
  const visible=labels.filter(b=>{
   const r=b.getBoundingClientRect();
   return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight;
  });
  const filing=document.querySelector('.site-filing a').getBoundingClientRect();
  return {
   search:{scroll:pill.scrollWidth,client:pill.clientWidth},
   chips:{scroll:row.scrollWidth,client:row.clientWidth,fade:row.classList.contains('more-r')},
   labels:visible.map(b=>b.textContent.trim()),
   areas:visible.filter(b=>b.closest('.area')).map(b=>[b.textContent.trim(),getComputedStyle(b).color]),
   tripOverlap:labels.filter(b=>hit(b.getBoundingClientRect(),tools)).map(b=>b.textContent),
   serviceLabels:labels.filter(b=>b.closest('.c-service')).length,
   filingGap:innerHeight-filing.bottom,
   panelOpen:!document.querySelector('#panel').classList.contains('closed')
  };
 });
}

async function openSearch(page){
 await page.locator('#search-open').click();
 await page.waitForFunction(()=>document.activeElement?.id==='search'&&document.querySelector('#panel').classList.contains('expanded'));
}

async function choosePlace(page,name){
 await openSearch(page);
 await page.locator('#search').fill(name);
 await page.locator('#place-list .place-item').filter({hasText:name}).first().click();
 await page.locator('#card.show h2').filter({hasText:name}).waitFor();
}

async function checkCard(page,required,photo=true){
 await page.waitForFunction(()=>{
  const card=document.querySelector('#card.show'),r=card?.getBoundingClientRect();
  return r&&Math.abs(r.bottom-innerHeight)<1;
 });
 const m=await page.locator('#card').evaluate((card,selectors)=>{
  const r=card.getBoundingClientRect();
  return {top:r.top,bottom:r.bottom,height:r.height,hero:card.querySelector('.card-hero')?.offsetHeight,scrollTop:card.scrollTop,
   actions:Object.fromEntries(selectors.map(sel=>{
    const button=card.querySelector(sel),b=button?.getBoundingClientRect();
    return [sel,b&&{top:b.top,bottom:b.bottom,left:b.left,right:b.right}];
   }))};
 },required);
 assert(m.height<=422.5&&(photo?m.hero>=132:!m.hero)&&m.scrollTop===0,JSON.stringify(m));
 for(const [sel,box] of Object.entries(m.actions)){
  assert(box&&box.top>=m.top-.5&&box.bottom<=m.bottom+.5&&box.left>=0&&box.right<=390,sel+' '+JSON.stringify(m));
 }
 return m;
}

async function checkLayers(page,name){
 const toggle=page.locator('#settings-toggle'),close=page.locator('#settings-close');
 await toggle.tap();
 await close.waitFor();
 await page.locator('#trip-open').waitFor({state:'hidden'});
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('.settings-wrap')).transform==='none');
 const m=await page.locator('.settings-wrap').evaluate(sheet=>{
  const box=button=>button.getBoundingClientRect();
  const hits=(button,y)=>button.contains(document.elementFromPoint(box(button).left+box(button).width/2,y));
  const close=sheet.querySelector('#settings-close'),cr=box(close),toggle=document.querySelector('#settings-toggle'),tr=box(toggle);
  const quality=[...sheet.querySelectorAll('[data-quality]')].map(button=>{
   const r=box(button);
   return {mode:button.dataset.quality,center:hits(button,r.top+r.height/2),bottom:hits(button,r.bottom-1),edgeY:r.bottom-1};
  });
  return {closeWidth:cr.width,closeHeight:cr.height,closeHit:hits(close,cr.top+cr.height/2),toggleHit:hits(toggle,tr.top+tr.height/2),quality,
   globalFiling:getComputedStyle(document.querySelector('.site-filing')).display,
   filingTop:box(sheet.querySelector('.sheet-filing')).top,qualityBottom:box(sheet.querySelector('.quality-control')).bottom};
 });
 assert(m.closeWidth>=44&&m.closeHeight>=44&&m.closeHit,JSON.stringify(m));
 assert.equal(m.globalFiling,'none');
 assert(m.filingTop>=m.qualityBottom-.5,JSON.stringify(m));
 if(name==='phone-layers')assert(m.toggleHit&&m.quality.every(b=>b.center&&b.bottom),JSON.stringify(m));
 await screenshot(page,name);
 await close.tap();
 await page.locator('.settings-wrap').waitFor({state:'hidden'});
 assert.equal(await toggle.getAttribute('aria-expanded'),'false');
 assert.equal(await toggle.evaluate(button=>button===document.activeElement),true);
 return m;
}

async function keyboardState(page,height,open,focus){
 await page.waitForFunction(({height,open,focus})=>{
  if(innerHeight!==height||Math.abs((visualViewport?.height??innerHeight)-height)>=1||
   document.body.classList.contains('keyboard-open')!==open||focus&&document.activeElement?.id!==focus)return false;
  if(open&&focus!=='basic-guide-search'){
   const panel=document.querySelector('#panel').getBoundingClientRect();
   return Math.abs(panel.bottom-height)<.5&&Math.abs(panel.height-(height-16))<.5;
  }
  return true;
 },{height,open,focus});
}

async function checkShortSearch(page){
 await page.waitForFunction(()=>{
  const panel=document.querySelector('#panel'),r=panel.getBoundingClientRect();
  const pane=panel.querySelector('#tab-places'),first=pane.querySelector('.place-item');
  return Math.abs(r.height-344)<.5&&Math.abs(r.bottom-360)<.5&&first&&
   [...pane.getAnimations(),...first.getAnimations()].every(animation=>animation.playState!=='running');
 });
 const m=await page.locator('#panel').evaluate(panel=>{
  const pane=panel.querySelector('.places-pane'),list=pane.querySelector('#place-list');
  const filing=panel.querySelector('.sheet-filing'),categories=pane.querySelector('.categories');
  const r=panel.getBoundingClientRect(),c=categories.getBoundingClientRect(),f=filing.getBoundingClientRect();
  const first=list.querySelector('.place-item'),b=first.getBoundingClientRect(),clip=pane.getBoundingClientRect();
  const picks=pane.querySelector('.hot-picks'),pick=picks.querySelector('button'),p=pick.getBoundingClientRect();
  return {left:r.left,width:r.width,top:r.top,bottom:r.bottom,height:r.height,innerHeight,visualHeight:visualViewport?.height,
   keyboardInset:getComputedStyle(document.documentElement).getPropertyValue('--keyboard-inset'),focus:document.activeElement.id,
   filingDisplay:getComputedStyle(filing).display,filingOverlap:c.top<f.bottom&&f.top<c.bottom&&c.left<f.right&&f.left<c.right,
   categoriesBottom:c.bottom,paneOverflow:getComputedStyle(pane).overflowY,listOverflow:getComputedStyle(list).overflowY,
   hotPicks:{height:picks.offsetHeight,scrollWidth:picks.scrollWidth,width:picks.clientWidth,
    hit:pick.contains(document.elementFromPoint(p.left+p.width/2,p.top+p.height/2))},
   firstResult:{name:first.dataset.name,top:b.top,bottom:b.bottom,visibleHeight:Math.min(clip.bottom,b.bottom)-b.top,
    hit:first.contains(document.elementFromPoint(b.left+b.width/2,b.top+Math.min(clip.bottom-b.top,b.height)/2))}};
 });
 assert(m.left<.5&&m.width>=389&&Math.abs(m.height-344)<.5&&Math.abs(m.bottom-360)<.5&&m.keyboardInset==='0px',JSON.stringify(m));
 assert(m.filingDisplay==='none'&&!m.filingOverlap&&m.paneOverflow==='auto'&&m.listOverflow==='visible',JSON.stringify(m));
 assert(m.hotPicks.height>=32&&m.hotPicks.width<m.hotPicks.scrollWidth&&m.hotPicks.hit,JSON.stringify(m));
 assert(m.firstResult.bottom<=360&&m.firstResult.hit,JSON.stringify(m));
 return m;
}

async function checkLandscapeFirstKeyboard(page){
 await page.locator('#panel-open').tap();
 await page.locator('#tab-btn-places').tap();
 await page.locator('#search').tap();
 await keyboardState(page,390,false,'search');
 await page.setViewportSize({width:844,height:220});
 await keyboardState(page,220,false,'search');
 await page.setViewportSize({width:390,height:360});
 await keyboardState(page,360,true,'search');
 const rotated=await checkShortSearch(page);
 await screenshot(page,'landscape-keyboard');

 await page.setViewportSize({width:390,height:844});
 await keyboardState(page,844,false,'search');
 // At 540px the short-screen fallback cannot activate keyboard mode. This checks the recovered baseline.
 await page.setViewportSize({width:390,height:540});
 await keyboardState(page,540,true,'search');
 await page.setViewportSize({width:390,height:360});
 await keyboardState(page,360,true,'search');
 const repeated=await checkShortSearch(page);

 // Switching tabs takes focus out of the search field and clears the keyboard state.
 await page.locator('#tab-btn-places').press('ArrowLeft');
 await keyboardState(page,360,false,'tab-btn-routes');
 await page.locator('#tab-btn-routes').press('ArrowRight');
 await keyboardState(page,360,false,'tab-btn-places');
 const unfocused=await checkShortSearch(page);
 await page.locator('#search').focus();
 await keyboardState(page,360,true,'search');
 const title=await page.locator('#place-list .place-item strong').first().textContent();
 await page.touchscreen.tap(195,(rotated.firstResult.top+rotated.firstResult.bottom)/2);
 await page.locator('#card.show h2').filter({hasText:title}).waitFor();

 await page.setViewportSize({width:440,height:956});
 await page.locator('#card .close').tap();
 await page.locator('#card').waitFor({state:'hidden'});
 await openSearch(page);
 await keyboardState(page,956,false,'search');
 await page.setViewportSize({width:440,height:540});
 await keyboardState(page,540,true,'search');
 const tallPhone=await page.locator('#panel').evaluate(panel=>{
  const r=panel.getBoundingClientRect();
  return {width:r.width,height:r.height,bottom:r.bottom};
 });
 assert(Math.abs(tallPhone.width-440)<.5&&Math.abs(tallPhone.height-524)<.5);
 await page.setViewportSize({width:440,height:956});
 await keyboardState(page,956,false,'search');
 return {rotated,repeated,unfocused,tallPhone};
}

async function checkKeyboard(page){
 await page.locator('#tab-btn-places').tap();
 await keyboardState(page,844,false,'search');
 await page.setViewportSize({width:390,height:360});
 await keyboardState(page,360,true,'search');
 const m=await checkShortSearch(page);
 await screenshot(page,'phone-keyboard');

 const category=page.locator('#categories [data-category="temple"]');
 await category.tap();
 assert.equal(await category.getAttribute('aria-pressed'),'true');
 await keyboardState(page,360,true);
 await page.locator('#hot-picks').getByRole('button',{name:'肉身宝殿',exact:true}).tap();
 await keyboardState(page,360,true,'search');
 const result=page.locator('#place-list [data-name="肉身宝殿"]').first();
 m.hotPick=await result.evaluate(button=>{
  const r=button.getBoundingClientRect(),panel=document.querySelector('#panel').getBoundingClientRect();
  return {top:r.top,bottom:r.bottom,panelHeight:panel.height,panelBottom:panel.bottom,
   hit:button.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))};
 });
 assert(m.hotPick.hit&&m.hotPick.bottom<=360&&Math.abs(m.hotPick.panelHeight-344)<.5,JSON.stringify(m.hotPick));
 await page.touchscreen.tap(195,(m.hotPick.top+m.hotPick.bottom)/2);
 await page.locator('#card.show h2').filter({hasText:'肉身宝殿'}).waitFor();
 await page.setViewportSize({width:390,height:844});
 await page.locator('#card .close').tap();
 await page.locator('#card').waitFor({state:'hidden'});

 await openSearch(page);
 for(const [height,open] of [[360,true],[844,false],[360,true]]){
  await page.setViewportSize({width:390,height});
  await keyboardState(page,height,open,'search');
 }
 // Exercise the real fallback entry point without inducing WebGL context loss.
 await page.locator('#basic-guide-open').evaluate(button=>button.click());
 await page.locator('#basic-guide[open]').waitFor();
 await page.locator('#basic-guide-search').focus();
 await keyboardState(page,360,true,'basic-guide-search');
 await page.setViewportSize({width:844,height:390});
 await keyboardState(page,390,false,'basic-guide-search');
 await page.setViewportSize({width:390,height:844});
 await keyboardState(page,844,false,'basic-guide-search');
 await page.setViewportSize({width:390,height:360});
 await keyboardState(page,360,true,'basic-guide-search');
 await page.setViewportSize({width:390,height:844});
 await keyboardState(page,844,false,'basic-guide-search');
 await page.locator('#basic-guide button[type="submit"]').click();
 return m;
}

async function checkViewer(page){
 await page.locator('#card .card-hero a').first().click();
 const image=page.locator('#viewer .slide img').first();
 await image.evaluate(img=>img.decode());
 const viewer=page.locator('#viewer');
 await page.mouse.move(195,300);
 await page.mouse.down();
 await page.mouse.move(195,370,{steps:4});
 await viewer.evaluate(v=>{
  if(!v.classList.contains('gesturing'))throw Error('photo pull did not start');
  window.dispatchEvent(new Event('blur'));
 });
 assert.equal(await viewer.evaluate(v=>v.classList.contains('gesturing')||v.style.backgroundColor!==''||v.querySelector('.viewer-strip').style.transform!==''),false);
 await page.mouse.up();
 await image.dblclick();
 await page.waitForFunction(()=>document.querySelector('.viewer.zoomed'));
 assert.match(await image.evaluate(img=>img.style.transform),/scale\(2\.2\)/);
 if(engine==='chromium'){
  const cdp=await page.context().newCDPSession(page);
  const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({x,y,id}))});
  await touch('touchStart',[[150,400],[240,400]]);
  await touch('touchMove',[[90,400],[300,400]]);
  await touch('touchEnd',[]);
  assert.match(await image.evaluate(img=>img.style.transform),/scale\(3\)/);
  await page.waitForTimeout(400);
  const before=await image.evaluate(img=>img.style.transform);
  await touch('touchStart',[[190,400]]);
  await touch('touchMove',[[140,410]]);
  await touch('touchEnd',[]);
  assert.notEqual(await image.evaluate(img=>img.style.transform),before,'one finger pans the zoomed photo');
  assert.equal(await page.locator('.viewer-strip').evaluate(s=>s.scrollLeft),0);
  await page.waitForTimeout(400);
 }
 await page.touchscreen.tap(195,400);
 await page.waitForFunction(()=>document.querySelector('.viewer.chrome-hidden'));
 assert(await viewer.locator('.viewer-close').isVisible());
 await screenshot(page,'viewer');
 await page.keyboard.press('ArrowRight');
 await page.waitForFunction(()=>!document.querySelector('.viewer.zoomed')&&document.querySelector('.viewer-count').textContent.startsWith('2 /'));
 await viewer.locator('.viewer-close').click();
 await viewer.waitFor({state:'hidden'});
}

async function checkShare(page){
 const button=page.locator('#card .share');
 await page.evaluate(()=>{
  Object.defineProperty(navigator,'share',{configurable:true,value:undefined});
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async url=>{
   if(!window.allowShareCopy)throw new Error('denied');
   window.copiedPlace=url;
  }}});
 });
 await button.click();
 await page.locator('#share-link-dialog[open]').waitFor();
 await page.locator('#share-copy').click();
 assert.match(await page.locator('#share-copy-status').textContent(),/复制失败/);
 await page.evaluate(()=>{window.allowShareCopy=true;});
 await page.locator('#share-copy').click();
 assert.equal(await page.locator('#share-copy-status').textContent(),'链接已复制');
 assert.equal(decodeURIComponent((await page.evaluate(()=>window.copiedPlace)).split('#')[1]),'化城寺');
 await page.locator('#share-link-dialog button[type=submit]').click();
 await page.evaluate(()=>Object.defineProperty(navigator,'userAgent',{configurable:true,value:'MicroMessenger'}));
 await button.click();
 assert.match(await page.locator('#toast').textContent(),/链接已复制.*转发此地点/);
 await page.evaluate(()=>{window.allowShareCopy=false;});
 await button.click();
 assert.equal(await page.locator('#toast').textContent(),'点右上角「···」转发给朋友，打开就是这里');
  await page.locator('#toast').waitFor({state:'hidden'});
}

async function main(){
 const browser=await (engine==='webkit'?webkit.launch():chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}));
 try{
  for(const [name,width,height] of [['desktop',1440,900],['tablet',1024,768]]){
   const page=await pageAt(browser,width,height,false);
   const m=measurements[name]=await checkOpening(page);
   await screenshot(page,name);
   console.log(name,JSON.stringify(m));
   assert(m.search.scroll<=m.search.client&&m.panelOpen&&Math.abs(m.filingGap)<=.5);
   assert(!await page.locator('#panel-close').isVisible()&&!await page.locator('#panel-open').isVisible());
   for(const landmark of landmarks)assert(m.labels.includes(landmark),name+' missing '+landmark);
   await page.close();
  }
  const phone=await pageAt(browser,390,844,true);
  const m=measurements.phone=await checkOpening(phone);
  await screenshot(phone,'phone');
  console.log('phone',JSON.stringify(m));
  assert(m.search.scroll<=m.search.client&&m.chips.scroll<=m.chips.client&&!m.chips.fade);
  assert.deepEqual(m.tripOverlap,[]);
  assert.equal(m.serviceLabels,0);
  for(const label of landmarks.slice(0,2))assert(m.labels.includes(label),'phone missing '+label);

  measurements.phoneLayers=await checkLayers(phone,'phone-layers');
  await phone.locator('#search-open').waitFor();

  await phone.evaluate(()=>{location.hash='#三角洲车站';});
  await phone.locator('#card.show h2').filter({hasText:'三角洲车站'}).waitFor();
  measurements.start=await checkCard(phone,['.card-bar .nav','.listen','.share'],false); // the stop has no photo
  await screenshot(phone,'phone-card-start');
  await phone.locator('#card .close').click();
  await phone.locator('#card').waitFor({state:'hidden'});

  await phone.locator('.maplabel.major button',{hasText:'化城寺'}).tap();
  measurements.temple=await checkCard(phone,['.card-bar .nav','.walk-from','.trip-add','.listen','.share']);
  await screenshot(phone,'phone-card-temple');
  await checkViewer(phone);
  await checkShare(phone);
  await phone.locator('#card .close').click();
  await phone.locator('#card').waitFor({state:'hidden'});

  await choosePlace(phone,'迎仙桥游客服务分中心');
  measurements.service=await checkCard(phone,['.card-bar .nav','.walk-from','.trip-add','.share']);
  await screenshot(phone,'phone-card-service');
  await phone.locator('#card .close').click();
  await phone.locator('#card').waitFor({state:'hidden'});

  await phone.close();
  const keyboardPage=await pageAt(browser,390,844,true);
  measurements.keyboard=await checkKeyboard(keyboardPage);
  await keyboardPage.close();
  const landscapePage=await pageAt(browser,844,390,true);
  measurements.landscapeFirstKeyboard=await checkLandscapeFirstKeyboard(landscapePage);
  await landscapePage.close();
  const narrow=await pageAt(browser,320,568,true);
  const narrowChips=measurements.narrowChips=(await checkOpening(narrow)).chips;
  assert(narrowChips.scroll>narrowChips.client?narrowChips.fade:!narrowChips.fade,'320px shows the whole shortcut row, or fades its edge and scrolls: '+JSON.stringify(narrowChips));
  measurements.narrowLayers=await checkLayers(narrow,'320-layers');
  await narrow.setViewportSize({width:1024,height:768});
  await narrow.waitForFunction(()=>{
   const panel=document.querySelector('#panel');
   return document.body.classList.contains('with-panel')&&!panel.classList.contains('closed')&&getComputedStyle(panel).visibility==='visible';
  });
  measurements.desktopResize=await narrow.locator('#panel').evaluate(panel=>{
   return {panelRight:panel.getBoundingClientRect().right,barLeft:document.querySelector('#topbar').getBoundingClientRect().left,
    expanded:panel.classList.contains('expanded'),panelClose:getComputedStyle(document.querySelector('#panel-close')).display};
  });
  assert(measurements.desktopResize.barLeft>=measurements.desktopResize.panelRight&&!measurements.desktopResize.expanded);
  assert.equal(measurements.desktopResize.panelClose,'none');
  await narrow.locator('#settings-toggle').click();
  await narrow.locator('.settings-wrap').waitFor();
  assert(!await narrow.locator('#settings-close').isVisible());
  await narrow.locator('#settings-toggle').click();
  await narrow.setViewportSize({width:844,height:390});
  await narrow.locator('#settings-toggle').tap();
  await narrow.locator('#settings-close').tap();
  await narrow.locator('.settings-wrap').waitFor({state:'hidden'});
  assert.equal(await narrow.locator('#settings-toggle').getAttribute('aria-expanded'),'false');
  await narrow.close();
  assert.deepEqual(errors,[]);
 }finally{
  await browser.close();
  fs.writeFileSync(path.join(out,'phase3-measurements-'+engine+'.json'),JSON.stringify({measurements,errors},null,2)+'\n');
 }
}
main().catch(error=>{console.error(error);process.exitCode=1;});

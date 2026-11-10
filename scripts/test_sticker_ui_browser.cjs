// The sticker interface's first layer: the top bar (search pill and quick-place chips), the tool column, the phone's
// strip of directory tabs, the first-visit hint and the demo button in 游览须知. It also replaces the old bottom-band
// check: at every size the filing hugs the bottom and none of the chrome overlaps.
// Run against a served site: PREVIEW_URL=http://127.0.0.1:8769/ node scripts/test_sticker_ui_browser.cjs
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const root=path.resolve(__dirname,'..'),wk=process.env.TEST_BROWSER==='webkit',out=path.join(root,'build/sticker-ui'+(wk?'-webkit':''));
const url=process.env.PREVIEW_URL||'http://127.0.0.1:8769/';
fs.mkdirSync(out,{recursive:true});
const results=[],errors=[];
async function check(name,fn){try{const detail=await fn();results.push({name,status:'passed',detail});}catch(e){results.push({name,status:'failed',error:e.message});}console.log(JSON.stringify(results.at(-1)));}
const launch=()=>wk?webkit.launch():chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});

async function open(browser,{width,height,mobile,hint=false,motion='reduce'}){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:2,reducedMotion:motion});
  await ctx.addInitScript(h=>{localStorage.setItem('jiuhua.autoTier','0');if(!h)localStorage.setItem('jiuhua.hintSeen','1');},hint);
  const p=await ctx.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(`${width}x${height}: ${e.message}`));
  await p.goto(url);
  await p.waitForFunction(()=>window.mapDiagnostics&&document.querySelector('#loading').hidden,null,{timeout:90000});
  await p.waitForFunction(()=>document.querySelector('#scene-status').textContent!=='加载模型中');
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  return {ctx,p};
}
const isClosed=p=>p.locator('#panel').evaluate(e=>e.classList.contains('closed'));

(async()=>{
  const browser=await launch();
  try{
    // Layout at the sizes people use: nothing overlaps, everything fits, the filing touches the bottom edge.
    for(const [name,width,height,mobile] of [['se',320,568,true],['phone',390,844,true],['max',440,956,true],['landscape',667,375,true],['tablet',1024,768,false],['desktop',1440,900,false]]){
      const {ctx,p}=await open(browser,{width,height,mobile});
      await p.screenshot({path:path.join(out,`${name}.png`)});
      await check(`${name}-chrome-fits-without-overlap`,async()=>{
        const m=await p.evaluate(()=>{
          const box=sel=>[...document.querySelectorAll(sel)].filter(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return r.width>0&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.01;}).map(e=>{const r=e.getBoundingClientRect();return{l:r.left,t:r.top,r:r.right,b:r.bottom};});
          const strip=document.querySelector('#panel');const sr=strip.getBoundingClientRect();
          return{vw:innerWidth,vh:innerHeight,search:box('#search-open')[0],chips:box('#topbar .chips')[0],tools:box('.stamp-row .tool-group'),status:box('.map-meta .status')[0],filing:box('.site-filing a')[0],
            strip:strip.classList.contains('closed')&&sr.top<innerHeight&&sr.width>innerWidth*.6?{l:sr.left,t:sr.top,r:sr.right,b:innerHeight}:null};
        });
        assert(Math.abs(m.vh-m.filing.b)<=.5,`filing must touch the bottom, gap ${m.vh-m.filing.b}`);
        const named=[['search',m.search],['chips',m.chips],['status',m.status],...m.tools.map((t,i)=>[`tool${i}`,t])];
        if(m.strip)named.push(['strip',m.strip]);
        for(const [n,b] of named)if(b)assert(b.l>=-.5&&b.r<=m.vw+.5&&b.t>=-.5&&b.b<=m.vh+.5,`${n} leaves the screen ${JSON.stringify(b)}`);
        const hit=(a,b)=>a&&b&&a.l<b.r-1&&b.l<a.r-1&&a.t<b.b-1&&b.t<a.b-1,hits=[];
        for(let i=0;i<named.length;i++)for(let j=i+1;j<named.length;j++)if(hit(named[i][1],named[j][1]))hits.push(`${named[i][0]}×${named[j][0]}`);
        assert.deepEqual(hits,[],JSON.stringify(m));
        assert.equal(await p.locator('#seal,#lens-ring,#ruler,.petal').count(),0,'retired controls must be gone, not hidden');
        return m;
      });
      await ctx.close();
    }

    // A portrait phone: chips, the strip, the hint and the demo button.
    {
      const {ctx,p}=await open(browser,{width:390,height:844,mobile:true,hint:true});
      await check('first-visit-hint-shows-once-and-leaves-at-a-touch',async()=>{
        await p.locator('#map-hint.show').waitFor();
        assert.equal(await p.evaluate(()=>localStorage.getItem('jiuhua.hintSeen')),'1');
        // a short drag, so the touch cannot land on a label and open its card
        const s=await p.context().newCDPSession(p);
        await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:195,y:420}]});
        await s.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:215,y:420}]});
        await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await p.locator('#map-hint').waitFor({state:'hidden'});
        assert(await p.locator('#gesture-tour').evaluate(e=>e.hidden),'the full demo must not open by itself');
      });
      await check('chips-fly-and-light-the-chosen-place',async()=>{
        await p.locator('#topbar .chip[data-view="all"]').tap();
        await p.waitForFunction(()=>document.querySelector('.chip[data-view="all"]').classList.contains('active')&&document.querySelector('.chip-track').classList.contains('has-active'));
        const blob=await p.evaluate(()=>{const b=document.querySelector('.chip-blob').getBoundingClientRect(),c=document.querySelector('.chip[data-view="all"]').getBoundingClientRect();return{dx:Math.abs(b.left-c.left),dw:Math.abs(b.width-c.width)};});
        assert(blob.dx<1.5&&blob.dw<1.5,'the sun sticker sits under the active chip '+JSON.stringify(blob));
        await p.locator('#featured-cta').tap();
        await p.locator('#card.show h2').waitFor({timeout:60000});
        assert.match(await p.locator('#card h2').innerText(),/居之林/);
        assert(await p.locator('#featured-cta').evaluate(e=>e.classList.contains('active')));
        await p.locator('#card .close').tap();await p.locator('#card').waitFor({state:'hidden'});
      });
      await check('dragging-the-map-unlights-the-chips',async()=>{
        await p.locator('#topbar .chip[data-view="town"]').tap();
        await p.waitForFunction(()=>document.querySelector('.chip[data-view="town"]').classList.contains('active'));
        const s=await p.context().newCDPSession(p);
        await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:200,y:450}]});
        for(let i=1;i<=6;i++)await s.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:200+i*20,y:450}]});
        await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await p.waitForFunction(()=>!document.querySelector('.chip-track').classList.contains('has-active'));
      });
      await check('strip-opens-on-the-tab-touched-and-returns',async()=>{
        assert(await isClosed(p),'the directory rests as a strip');
        assert.equal(await p.locator('#tab-routes').evaluate(e=>getComputedStyle(e).visibility),'hidden','strip content stays out of reach');
        await p.locator('.panel-tabs [data-tab="places"]').tap();
        await p.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed'));
        assert.equal(await p.locator('.panel-tabs .active').innerText(),'找地点');
        assert.equal(await p.locator('#topbar').evaluate(e=>e.classList.contains('is-hidden')),true,'the open sheet takes the screen');
        await p.keyboard.press('Escape');
        await p.waitForFunction(()=>document.querySelector('#panel').classList.contains('closed'));
        assert.equal(await p.locator('#topbar').evaluate(e=>e.classList.contains('is-hidden')),false);
        // the strip is still sliding down after Esc: measure it once it rests, or the swipe may start above it
        await p.waitForFunction(()=>document.querySelector('#panel').getAnimations().every(a=>a.playState!=='running'));
        const r=await p.locator('#panel').boundingBox();
        const s=await p.context().newCDPSession(p);
        await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:195,y:r.y+10}]});
        for(let i=1;i<=5;i++)await s.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:195,y:r.y+10-i*12}]});
        await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await p.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed'));
        await p.keyboard.press('Escape');await p.waitForFunction(()=>document.querySelector('#panel').classList.contains('closed'));
      });
      await check('search-pill-opens-places-with-the-box-focused',async()=>{
        await p.locator('#search-open').tap();
        await p.waitForFunction(()=>document.activeElement?.id==='search');
        assert.equal(await p.locator('.panel-tabs .active').innerText(),'找地点');
        await p.keyboard.press('Escape');await p.waitForFunction(()=>document.querySelector('#panel').classList.contains('closed'));
      });
      await check('guide-has-the-demo-button',async()=>{
        await p.locator('.panel-tabs [data-tab="guide"]').tap();
        await p.locator('#tour-open').tap();
        await p.waitForFunction(()=>!document.querySelector('#gesture-tour').hidden);
        await p.locator('#tour-skip').tap();
        await p.locator('#gesture-tour').waitFor({state:'hidden'});
      });
      await p.screenshot({path:path.join(out,'phone-after.png')});
      await ctx.close();
    }

    // Map labels: stickers by kind, distance tiers, the kind filter, and LABEL_SIZE kept in step with the CSS.
    {
      const {ctx,p}=await open(browser,{width:390,height:844,mobile:true});
      const visible=()=>p.evaluate(()=>[...document.querySelectorAll('.maplabel:not(.route-stop)')].filter(e=>e.getBoundingClientRect().width>0).map(e=>({cls:e.className,text:e.textContent})));
      await check('labels-are-stickers-coloured-by-kind',async()=>{
        const s=await p.evaluate(()=>{const st=sel=>{const b=document.querySelector(sel+' button');if(!b)return null;const c=getComputedStyle(b);return{bg:c.backgroundColor,border:c.borderTopWidth+' '+c.borderTopColor,shadow:c.boxShadow};};
          return{major:st('.maplabel.major.c-temple'),plain:st('.maplabel.c-temple:not(.major)')};});
        assert.equal(s.major.bg,'rgb(201, 65, 44)','big temples are solid temple red (#c9412c, deepened 2026-11 for white text)');
        assert.equal(s.major.border,'2px rgb(37, 51, 31)');
        assert.equal(s.plain.bg,'rgb(255, 252, 242)','the rest are cream');
        assert.match(s.plain.shadow,/rgb\(104, 116, 96\) 0px 1px 0px/,'a lighter outline and drop than the big temples (#687460, since 5a977eb): secondary places sit back');
      });
      await check('label-sizes-match-LABEL_SIZE',async()=>{
        const src=fs.readFileSync(path.join(root,'site/app.js'),'utf8'),LS=JSON.parse(src.match(/const LABEL_SIZE=(\{[^;]+\});/)[1].replace(/(\w+):/g,'"$1":'));
        const rows=await p.evaluate(()=>[...document.querySelectorAll('.maplabel:not(.area):not(.road):not(.route-stop)')].filter(e=>e.getBoundingClientRect().width>0).map(e=>({cls:e.className,text:e.querySelector('button').textContent,w:e.querySelector('button').getBoundingClientRect().width})));
        assert(rows.length>5,'labels on show');
        for(const r of rows){const k=['featured','major','small'].find(c=>r.cls.split(' ').includes(c))||'plain',[cjk,other,fixed]=LS[k];let w=fixed;for(const ch of r.text)w+=ch.codePointAt(0)>=0x2e80?cjk:other;
          assert(Math.abs(Math.ceil(w)-r.w)<=2.5,`${r.text} (${k}) renders ${r.w}px, LABEL_SIZE says ${Math.ceil(w)}px`);}
        return rows.length;
      });
      await check('labels-fill-in-by-distance',async()=>{
        const town=await visible();
        assert(!town.some(l=>/c-service/.test(l.cls)),'facilities wait until the camera is close: '+JSON.stringify(town.filter(l=>/c-service/.test(l.cls))));
        await p.locator('#topbar .chip[data-view="all"]').tap();
        await p.waitForFunction(()=>document.querySelector('.chip[data-view="all"]').classList.contains('active'));
        await p.waitForTimeout(1600);
        const all=await visible();
        assert(all.length>0&&all.every(l=>/\b(major|featured|area|road)\b/.test(l.cls)),'from afar only the big sights: '+JSON.stringify(all.filter(l=>!/\b(major|featured|area|road)\b/.test(l.cls))));
        await p.locator('#topbar .chip[data-view="town"]').tap();await p.waitForTimeout(1600);
        return {town:town.length,all:all.length};
      });
      await check('kind-filter-hides-and-remembers',async()=>{
        const featuredBefore=await p.locator('.maplabel.featured').count();
        await p.locator('#settings-toggle').tap();
        await p.locator('.kind[data-kind="temple"]').tap();
        await p.waitForFunction(()=>![...document.querySelectorAll('.maplabel.c-temple')].some(e=>e.getBoundingClientRect().width>0));
        assert.equal(await p.locator('.kind[data-kind="temple"]').getAttribute('aria-pressed'),'false');
        assert.equal(await p.locator('.maplabel.featured').count(),featuredBefore,'居之林 stays whatever is switched off');
        await p.reload();
        await p.waitForFunction(()=>window.mapDiagnostics&&document.querySelector('#loading').hidden,null,{timeout:90000});await p.waitForTimeout(800);
        assert.equal(await p.locator('.kind[data-kind="temple"]').getAttribute('aria-pressed'),'false','the choice survives a reload');
        assert.equal(await p.locator('.maplabel.c-temple').count(),0);
        await p.locator('#settings-toggle').tap();await p.locator('.kind[data-kind="temple"]').tap();
        await p.waitForFunction(()=>[...document.querySelectorAll('.maplabel.c-temple')].some(e=>e.getBoundingClientRect().width>0));
      });
      await ctx.close();
    }

    // The place card: grown from its label, half height, nearby places, hours, read aloud, my trip, photos.
    {
      const {ctx,p}=await open(browser,{width:390,height:844,mobile:true,motion:'no-preference'});
      await p.evaluate(()=>{window.__spoken=[];const fake={speak(u){window.__spoken.push(u.text);this._u=u;},cancel(){},getVoices(){return [];}};Object.defineProperty(window,'speechSynthesis',{value:fake,configurable:true});});
      const title=()=>p.locator('#card .card-head h2').innerText();
      const settled=()=>p.waitForFunction(()=>{const c=document.querySelector('#card');return c.classList.contains('show')&&!c.classList.contains('morphing')&&!document.querySelector('.card-ghost')&&!c.className.match(/leave-|enter-/)||c.classList.contains('show')&&!document.querySelector('.card-ghost');});
      await check('label-grows-into-a-half-height-card-with-the-place-above',async()=>{
        const label=p.locator('.maplabel.major button',{hasText:'化城寺'});
        await label.tap();
        await p.locator('.card-ghost').waitFor({state:'attached',timeout:2000});
        await p.waitForFunction(()=>!document.querySelector('.card-ghost')&&!document.querySelector('#card').classList.contains('morphing'));
        assert.equal(await title(),'化城寺');
        await p.waitForTimeout(900);
        const g=await p.evaluate(()=>{const c=document.querySelector('#card').getBoundingClientRect(),l=[...document.querySelectorAll('.maplabel button')].find(b=>b.textContent.includes('化城寺'))?.getBoundingClientRect();return{cardTop:c.top,cardH:c.height,vh:innerHeight,label:l&&{x:l.left+l.width/2,y:l.bottom}};});
        assert(g.cardH<=g.vh*.52+1,'the card opens at about half the screen '+JSON.stringify(g));
        assert(g.label&&g.label.y<g.cardTop&&Math.abs(g.label.x-195)<90,'the camera brings the place into the clear space above the card '+JSON.stringify(g));
        return g;
      });
      await check('a-label-low-on-screen-opens-only-its-card',async()=>{
        // the browser's follow-up click lands where the card now stands; it must not open a photo or press a button
        await p.locator('#card .close').tap();await p.locator('#card').waitFor({state:'hidden'});
        await p.locator('#topbar .chip[data-view="town"]').tap();await p.waitForTimeout(1500);
        await p.locator('.maplabel.major button',{hasText:'肉身宝殿'}).tap();
        await p.waitForFunction(()=>!document.querySelector('.card-ghost'));await p.waitForTimeout(400);
        assert.equal(await p.locator('#viewer').evaluate(v=>v.classList.contains('show')),false,'no photo opened by the same tap');
        assert.equal(await p.locator('#card h2').innerText(),'肉身宝殿');
        await p.locator('#card .close').tap();await p.locator('#card').waitFor({state:'hidden'});
        await p.locator('#topbar .chip[data-view="town"]').tap();await p.waitForTimeout(1500);
        await p.locator('.maplabel.major button',{hasText:'化城寺'}).tap();
        await p.waitForFunction(()=>!document.querySelector('.card-ghost')&&document.querySelector('#card h2')?.textContent==='化城寺');
      });
      await check('temple-card-says-when-it-closes',async()=>{
        const rows=await p.locator('#card .open-status').allInnerTexts();
        // before 17:00 the row names the time; after it, the day's receiving is over (Beijing time, so either can be right)
        assert(rows.some(t=>t.includes('17:00')||t.includes('今天已停止接待')),JSON.stringify(rows));
      });
      await check('nearby-places-by-arrow-trackpad-and-swipe',async()=>{
        const first=await title();
        await p.locator('#card .card-near button[aria-label="下一个附近地点"]').tap();
        await p.waitForFunction(t=>document.querySelector('#card .card-head h2')?.textContent!==t,first);
        const second=await title();
        await p.locator('#card').evaluate(c=>{for(let i=0;i<5;i++)c.dispatchEvent(new WheelEvent('wheel',{deltaX:-20,deltaY:1,bubbles:true,cancelable:true}));});
        await p.waitForFunction(t=>document.querySelector('#card .card-head h2')?.textContent!==t,second);
        assert.equal(await title(),first,'a swipe back returns to the first place');
        const box=await p.locator('#card .card-summary').boundingBox(),s=await ctx.newCDPSession(p),y=box.y+12;
        await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:320,y}]});
        for(let i=1;i<=8;i++)await s.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:320-i*25,y:y+2}]});
        await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await p.waitForFunction(t=>document.querySelector('#card .card-head h2')?.textContent!==t,first);
        await p.locator('#card .card-near button[aria-label="上一个附近地点"]').tap();
        await p.waitForFunction(t=>document.querySelector('#card .card-head h2')?.textContent===t,first);
      });
      await check('read-aloud-toggles',async()=>{
        await p.locator('#card .btn.listen').tap();
        assert.equal(await p.locator('#card .btn.listen').getAttribute('aria-label'),'停止讲解');
        const spoken=await p.evaluate(()=>window.__spoken.at(-1));
        assert(spoken.startsWith('化城寺')&&spoken.length>40,spoken);
        await p.locator('#card .btn.listen').tap();
        assert.equal(await p.locator('#card .btn.listen').getAttribute('aria-label'),'听讲解');
      });
      await check('add-to-trip-counts-numbers-lists-and-remembers',async()=>{
        await p.locator('#card .btn.trip-add').tap();
        await p.waitForFunction(()=>document.querySelector('#trip-count').textContent==='1'&&!document.querySelector('#trip-count').hidden);
        assert.equal(await p.locator('#card .btn.trip-add').innerText(),'已在行程');
        assert.equal(await p.locator('.maplabel button[data-trip="1"]').count(),1,'the place is numbered on the map');
        assert(await p.locator('#trip-open').isVisible(),'the trip tool stays in view beside the card');
        await p.locator('#card .close').tap();await p.locator('#card').waitFor({state:'hidden'});
        await p.locator('#trip-open').tap();
        await p.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed'));
        assert.equal(await p.locator('.panel-tabs .active').innerText(),'我的行程');
        await p.waitForFunction(()=>document.querySelector('#trip .trip-go')?.innerText.includes('化城寺'));
        const rows=await p.locator('#trip .trip-go').allInnerTexts();
        assert(rows.length===1&&rows[0].includes('化城寺'),JSON.stringify(rows));
        await p.locator('#trip .trip-show').tap();
        await p.waitForFunction(()=>document.querySelector('#panel').classList.contains('closed'),null,{timeout:5000});
        await p.reload();await p.waitForFunction(()=>window.mapDiagnostics&&document.querySelector('#loading').hidden,null,{timeout:90000});
        assert.equal(await p.locator('#trip-count').innerText(),'1','the trip survives a reload');
        await p.locator('#trip-open').tap();await p.locator('#trip .trip-clear').tap();
        await p.waitForFunction(()=>document.querySelector('#trip-count').hidden);
        await p.keyboard.press('Escape');
      });
      await check('photo-grows-from-thumbnail-and-drags-down-to-close',async()=>{
        await p.locator('#topbar .chip[data-view="town"]').tap();await p.waitForTimeout(1500);
        await p.locator('.maplabel.major button',{hasText:'化城寺'}).tap();
        await p.waitForFunction(()=>!document.querySelector('.card-ghost')&&document.querySelector('#card .card-hero a'));
        await p.locator('#card .card-hero a').first().tap();
        await p.locator('#viewer.show').waitFor();
        const grew=await p.evaluate(()=>document.querySelector('.viewer-strip').getAnimations().length);
        assert(grew>=1,'the photo zooms out of its thumbnail');
        const s=await ctx.newCDPSession(p);
        await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:195,y:300}]});
        for(let i=1;i<=8;i++)await s.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:196,y:300+i*24}]});
        await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await p.locator('#viewer').waitFor({state:'hidden'});
        assert(await p.locator('#card').evaluate(c=>c.classList.contains('show')),'closing the photo leaves the card');
      });
      await check('search-opens-full-height-with-hot-picks-and-enter',async()=>{
        await p.locator('#card .close').tap();await p.locator('#card').waitFor({state:'hidden'});
        await p.locator('#search-open').tap();
        await p.waitForFunction(()=>{const pn=document.querySelector('#panel');return !pn.classList.contains('closed')&&pn.classList.contains('expanded')&&document.activeElement?.id==='search';});
        assert(await p.locator('#hot-picks').isVisible(),'大家常搜 shows on an empty box');
        await p.locator('#hot-picks button',{hasText:'公厕'}).tap();
        assert.equal(await p.locator('#search').inputValue(),'公厕');
        await p.waitForFunction(()=>document.querySelector('#hot-picks').hidden&&[...document.querySelectorAll('#place-list .place-item')].every(e=>/厕/.test(e.textContent)));
        const first=await p.locator('#place-list .place-item').first().getAttribute('data-name');
        await p.locator('#search').press('Enter');
        await p.locator('#card.show h2').waitFor({timeout:60000});
        assert.equal(await p.locator('#card h2').innerText(),first);
        await p.locator('#card .close').tap();await p.locator('#card').waitFor({state:'hidden'});
        await p.locator('#search-open').tap();await p.locator('#search').fill('');await p.locator('#search').dispatchEvent('input');
        await p.keyboard.press('Escape');await p.waitForFunction(()=>document.querySelector('#panel').classList.contains('closed'));
      });
      await check('route-preview-tips-each-stop-and-stamps-the-end',async()=>{
        await p.locator('.panel-tabs [data-tab="routes"]').tap();
        await p.locator('#route-list .route-card').first().tap();
        await p.locator('#route-detail .route-play').tap();
        await p.waitForFunction(()=>document.querySelector('#route-hud').classList.contains('playing'));
        await p.locator('#route-hud .rh-tip.show').waitFor({timeout:45000});
        const tip=await p.locator('#route-hud .rh-tip').innerText();
        assert(tip.length>4,tip);
        await p.locator('#route-done.show').waitFor({timeout:120000});
        assert.match(await p.locator('#route-done').innerText(),/走完啦/);
        // the end reopens the route's page (as before); the route bar steps aside for it on a phone
        await p.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed'));
      });
      await ctx.close();
    }

    // Landscape phones reach the directory from its tool; the desktop column stays put without a close button.
    {
      const {ctx,p}=await open(browser,{width:844,height:390,mobile:true});
      await check('landscape-directory-tool',async()=>{
        assert(await p.locator('#panel-open').isVisible());
        await p.locator('#panel-open').tap();
        await p.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed'));
      });
      await ctx.close();
      const d=await open(browser,{width:1440,height:900,mobile:false});
      await check('desktop-column-stays-and-top-bar-sits-beside-it',async()=>{
        assert.equal(await isClosed(d.p),false);
        assert.equal(await d.p.locator('#panel-close').isVisible(),false);
        assert.equal(await d.p.locator('#panel-open').isVisible(),false);
        const g=await d.p.evaluate(()=>({col:document.querySelector('#panel').getBoundingClientRect().right,bar:document.querySelector('#topbar').getBoundingClientRect().left}));
        assert(g.bar>=g.col,JSON.stringify(g));
      });
      await check('minimap-only-close-in-and-covers-the-ground-near-by',async()=>{
        const shown=()=>d.p.locator('#minimap').evaluate(e=>e.classList.contains('show'));
        const metres=()=>d.p.locator('#scale-line').evaluate(e=>{const t=e.textContent;return parseFloat(t)*(t.includes('km')?1000:1);});
        assert.equal(await shown(),false,'the usual street view has no little map');
        await d.p.mouse.move(900,450);
        for(let i=0;i<40&&!await shown();i++){await d.p.mouse.wheel(0,-300);await d.p.waitForTimeout(150);}
        assert.equal(await shown(),true,'close in, the little map comes');
        const close=await metres();assert(close<=50,`it came only close in, at a ${close} m scale`);
        await d.p.waitForTimeout(600);
        const painted=await d.p.locator('#minimap canvas').evaluate(c=>{const x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<x.length;i+=4)if(x[i])n++;return n/(x.length/4);});
        assert(painted>.9,`painted ${painted}`);
        for(let i=0;i<80&&await shown();i++){await d.p.mouse.wheel(0,300);await d.p.waitForTimeout(150);}
        assert.equal(await shown(),false,'back out, it goes');
        return {close,back:await metres()};
      });
      await d.ctx.close();
    }
  }finally{
    fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({checkedAt:new Date().toISOString(),results,errors},null,2));
    await browser.close();
  }
  if(errors.length||results.some(r=>r.status!=='passed')){console.error(JSON.stringify(errors));process.exitCode=1;}
})().catch(e=>{console.error(e);process.exitCode=1;});

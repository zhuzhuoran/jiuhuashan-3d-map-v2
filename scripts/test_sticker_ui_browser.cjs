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

async function open(browser,{width,height,mobile,hint=false}){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:2,reducedMotion:'reduce'});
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
        assert.equal(s.major.bg,'rgb(232, 86, 63)','big temples are solid temple red');
        assert.equal(s.major.border,'2px rgb(37, 51, 31)');
        assert.equal(s.plain.bg,'rgb(255, 252, 242)','the rest are cream');
        assert.match(s.plain.shadow,/rgb\(37, 51, 31\) 0px 2px 0px/,'hard ink drop');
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
      await d.ctx.close();
    }
  }finally{
    fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({checkedAt:new Date().toISOString(),results,errors},null,2));
    await browser.close();
  }
  if(errors.length||results.some(r=>r.status!=='passed')){console.error(JSON.stringify(errors));process.exitCode=1;}
})().catch(e=>{console.error(e);process.exitCode=1;});

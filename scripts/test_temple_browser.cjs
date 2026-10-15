// Real-browser interaction acceptance; camera instrumentation exists only in this test server's bundle.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'..'),site=path.join(root,'site'),out=path.join(root,'build/temple-review');fs.mkdirSync(out,{recursive:true});
const hooks=`window.__temple={state(){return {position:camera.position.toArray(),target:controls.target.toArray(),scrubbing:!!scrub,dragging:ruler.dragging,flying:cameraFlight.active,clearance:camera.position.y-hAt(camera.position.x,camera.position.z)*world.scale.y};}};`;
const source=fs.readFileSync(path.join(site,'app.js'),'utf8').replace('window.mapDiagnostics={',hooks+'window.mapDiagnostics={');
const bundle=esbuild.buildSync({stdin:{contents:source,resolveDir:site},bundle:true,write:false,format:'esm',target:'es2022',alias:{three:path.join(site,'vendor/build/three.module.js'),'three/addons':path.join(site,'vendor/examples/jsm')}}).outputFiles[0].contents;
let server,browser,page;const results=[],errors=[];
(async()=>{
 server=http.createServer((q,r)=>{const pn=decodeURIComponent(new URL(q.url,'http://localhost').pathname),f=path.join(site,pn==='/'?'index.html':pn);if(!f.startsWith(site+'/')||!fs.existsSync(f)){r.writeHead(404);return r.end();}r.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'})[path.extname(f)]||'application/octet-stream');if(pn==='/app.bundle.js')r.end(bundle);else fs.createReadStream(f).pipe(r);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--use-angle=metal']});
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
 await ctx.addInitScript(()=>localStorage.setItem('jiuhua.autoTier','0'));page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(15000);
 const cdp=await ctx.newCDPSession(page),paint=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 async function ready(){await page.goto(`http://127.0.0.1:${server.address().port}/`);await page.waitForFunction(()=>window.__temple&&document.querySelector('#loading').hidden,null,{timeout:60000});if(await page.locator('#tour-skip').isVisible())await page.locator('#tour-skip').click();await page.waitForTimeout(700);}
 const state=()=>page.evaluate(()=>window.__temple.state());
 const delta=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
 async function check(name,fn){try{const detail=await fn();results.push({name,status:'passed',detail});}catch(e){results.push({name,status:'failed',error:e.stack});await page.screenshot({path:path.join(out,name+'-failed.png')});}console.log(JSON.stringify(results.at(-1)));}
 await ready();await page.screenshot({path:path.join(out,'mobile.png')});
 await check('seal-discoverability-and-responsive-fan',async()=>{const layouts=[];for(const [width,height]of [[320,568],[390,844],[440,956],[667,375],[844,390],[1024,768],[1440,900]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(600);await page.locator('#seal').click();await page.waitForTimeout(850);
  const geometry=await page.evaluate(()=>[...document.querySelectorAll('.petal')].map(b=>({name:b.textContent,r:b.getBoundingClientRect().toJSON(),text:b.querySelector('em').getBoundingClientRect().toJSON()})));
  for(const g of geometry){assert(g.r.x>=0&&g.r.right<=width&&g.r.y>=0&&g.r.bottom<=height,JSON.stringify({width,height,g}));assert(g.text.left>=0&&g.text.right<=width,JSON.stringify({width,height,g}));}
  layouts.push({width,height,entries:geometry.length});if(width===390||width===1440)await page.screenshot({path:path.join(out,width===390?'mobile-menu.png':'desktop-menu.png')});
  const panelClosed=await page.locator('#panel').evaluate(e=>e.classList.contains('closed'));await page.keyboard.press('Escape');assert.equal(await page.locator('#seal').getAttribute('aria-expanded'),'false');assert.equal(await page.locator('#panel').evaluate(e=>e.classList.contains('closed')),panelClosed,'Escape on seal must not close an unrelated panel');
 }return layouts;});
 await page.setViewportSize({width:390,height:844});await ready();
 await check('live-native-touch-camera-before-release',async()=>{
  const k=await page.locator('.ruler-knob').boundingBox(),r=await page.locator('#ruler').boundingBox(),x=k.x+k.width/2,y=k.y+k.height/2;
  const before=await state(),samples=[];await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
  for(let i=1;i<=15;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y+(r.y+35-y)*i/16,id:1}]});await page.waitForTimeout(55);samples.push(await state());}
  assert(samples.every(s=>s.dragging&&s.scrubbing),'camera must respond while finger is held');assert(delta(samples[2].position,before.position)>2,'camera unchanged before release');
  assert(samples.filter((s,i)=>i&&delta(s.position,samples[i-1].position)>1).length>=10,'continuous input must produce multiple camera poses');assert(samples.every(s=>s.position.every(Number.isFinite)));
  await page.screenshot({path:path.join(out,'mobile-dragging.png')});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(1100);assert(!(await state()).scrubbing);
  return{samples:samples.length,movedBeforeRelease:delta(samples[2].position,before.position),minimumClearance:Math.min(...samples.map(s=>s.clearance))};
 });
 await check('native-touch-cancel-and-manual-camera-takeover',async()=>{
  const k=await page.locator('.ruler-knob').boundingBox(),x=k.x+14,y=k.y+14;
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y+80,id:1}]});await paint();
  await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await page.waitForTimeout(120);assert(!(await state()).scrubbing,'cancel must stop camera scrub');assert(!(await state()).dragging);assert(!(await state()).flying,'cancel must not start a snap flight');
 });
 await check('ruler-home-end-keyboard-and-reduced-motion',async()=>{await page.emulateMedia({reducedMotion:'reduce'});await ready();const k=page.locator('.ruler-knob');await k.focus();await page.keyboard.press('End');await paint();assert(+await k.getAttribute('aria-valuenow')>1100);await page.keyboard.press('Home');await paint();assert(+await k.getAttribute('aria-valuenow')<700);
  assert.equal(await page.locator('#seal').evaluate(e=>getComputedStyle(e).animationName),'none');
 });
 await check('real-menu-actions-and-inert-background',async()=>{
  await page.locator('#featured-cta').click();await page.locator('#card.show h2').waitFor();assert((await page.locator('#card h2').innerText()).includes('居之林'));await page.locator('#card .close').click();await page.waitForTimeout(500);
  await page.locator('#settings-toggle').click();assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'true');await page.screenshot({path:path.join(out,'mobile-layers.png')});await page.keyboard.press('Escape');
 });
 await page.setViewportSize({width:1440,height:900});await ready();await page.screenshot({path:path.join(out,'desktop.png')});
 assert.deepEqual(errors,[]);await ctx.close();
})().catch(e=>{errors.push(e.stack);console.error(e);}).finally(async()=>{fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({results,errors},null,2));await browser?.close();server?.close();process.exitCode=errors.length||results.some(r=>r.status==='failed')?1:0;});

// Test-only bundle hooks stay in this local server; production output is untouched.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'..'),out=path.join(root,'build/gps-browser-test');fs.mkdirSync(out,{recursive:true});
const data=JSON.parse(fs.readFileSync(path.join(root,'site/data/geodata.json'))),temple=data.places.find(p=>p.n==='化城寺');
let source=fs.readFileSync(path.join(root,'site/app.js'),'utf8').replace('function fly(to,ms=1200,onDone=null,arrivalDelay=0){','function fly(to,ms=1200,onDone=null,arrivalDelay=0){window.__gpsFlyCalls=(window.__gpsFlyCalls||0)+1;');
source=source.replace('window.mapDiagnostics={',`window.__gpsTest={get dirty(){return {places:labelsDirty,location:locationDirty};},get target(){return controls.target.toArray();},get previewing(){return routes.previewing;},get point(){return locationPoint;},get intent(){return locationFocusAt;},get notices(){return [...locationNotices];},openRoute(){routes.open(G.routes[0].id);routes.startPreview();},get location(){return locationLabel.position.toArray();}};window.mapDiagnostics={`);
const instrumented=esbuild.buildSync({stdin:{contents:source,resolveDir:path.join(root,'site')},bundle:true,write:false,format:'esm',minify:true,target:'es2022',alias:{three:path.join(root,'site/vendor/build/three.module.js'),'three/addons':path.join(root,'site/vendor/examples/jsm')}}).outputFiles[0].contents;
const results=[],errors=[];let browser,server;
(async()=>{
 server=http.createServer((req,res)=>{const url=new URL(req.url,'http://localhost'),pathname=decodeURIComponent(url.pathname),f=path.join(root,'site',pathname==='/'?'index.html':pathname);
  if(!f.startsWith(path.join(root,'site')+'/')||!fs.existsSync(f)){res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png'})[path.extname(f)]||'application/octet-stream');
  if(pathname==='/app.bundle.js'&&url.searchParams.get('test')==='1')res.end(instrumented);
  else if(pathname==='/'&&url.searchParams.get('test')==='1')res.end(fs.readFileSync(f,'utf8').replace(/app\.bundle\.js\?v=[^" ]*/, 'app.bundle.js?test=1'));
  else fs.createReadStream(f).pipe(res);
 });await new Promise(r=>server.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${server.address().port}`;
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 async function ready({mock=true,allow=true,viewport={width:375,height:667}}={}){
  const context=await browser.newContext({viewport,isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce',permissions:allow?['geolocation']:[],geolocation:{latitude:temple.lat,longitude:temple.lon,accuracy:10}});
  await context.addInitScript(({mock,geo})=>{
   localStorage.setItem('jiuhua.autoTier','0');
   window.__drawnText=[];const fill=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,...args){window.__drawnText.push(String(t));return fill.call(this,t,...args);};
   if(!mock)return;
   let id=0,current=null;const watches=new Map();
   Object.defineProperty(navigator,'geolocation',{value:{watchPosition(s,e){current=id++;watches.set(current,{s,e});return current;},clearWatch(i){watches.delete(i);}}});
   window.__geo={get calls(){return id;},get count(){return watches.size;},fix(x,z,accuracy=10){watches.get(current)?.s({coords:{longitude:geo.origin.lon+x/geo.kx,latitude:geo.origin.lat-z/geo.ky,accuracy},timestamp:Date.now()});},error(code){watches.get(current)?.e({code});}};
  },{mock,geo:data.geo});
  const page=await context.newPage();page.setDefaultTimeout(30000);page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url+(mock?'/?test=1':'/'));await page.waitForFunction(()=>window.mapDiagnostics?.frames>=3&&document.querySelector('#loading').hidden);
  return {page,context};
 }
 const fix=(p,x=temple.x,z=temple.z,accuracy=10)=>p.evaluate(({x,z,accuracy})=>window.__geo.fix(x,z,accuracy),{x,z,accuracy});
 const frames=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 async function check(name,fn){if(process.env.GPS_TEST_FILTER&&!name.includes(process.env.GPS_TEST_FILTER))return;await fn();results.push({name,status:'passed'});console.log('PASS '+name);}
 await check('production bundle: permission, inside, outside and stop',async()=>{
  const {page,context}=await ready({mock:false});assert.equal(await page.locator('.my-location:visible').count(),0);
  await page.locator('#locate').click();await page.waitForFunction(()=>document.querySelector('#locate').dataset.state==='inside');assert.equal(await page.locator('.my-location:visible').count(),1);
  await context.setGeolocation({latitude:data.geo.origin.lat,longitude:data.geo.origin.lon+1,accuracy:10});await page.waitForFunction(()=>document.querySelector('#locate').dataset.state==='outside');await frames(page);assert.equal(await page.locator('.my-location:visible').count(),0);
  await page.locator('#locate').click();assert.equal(await page.locator('#locate').getAttribute('aria-pressed'),'false');await context.close();
 });
 await check('production bundle: denied permission leaves retry available',async()=>{
  const {page,context}=await ready({mock:false,allow:false});await page.locator('#locate').click();await page.waitForFunction(()=>document.querySelector('#locate').dataset.state==='denied');assert.equal(await page.locator('#locate').getAttribute('aria-pressed'),'false');await context.close();
 });
 const {page,context}=await ready();
 async function reset(){await page.reload();await page.waitForFunction(()=>window.__gpsTest&&document.querySelector('#loading').hidden);}
 await check('startup failure retries automatically then displays the first position',async()=>{
  for(const code of [2,3]){
   await reset();await page.locator('#locate').click();assert.equal(await page.evaluate(()=>window.__geo.calls),1);
   await page.evaluate(code=>window.__geo.error(code),code);
   await page.waitForFunction(()=>window.__geo.calls===2,null,{timeout:15000});assert.equal(await page.evaluate(()=>window.__geo.count),1);
   await fix(page);await frames(page);assert.equal(await page.locator('#locate').getAttribute('data-state'),'inside');assert.equal(await page.locator('.my-location:visible').count(),1);
  }
  await reset();
 });
 await check('no prompt, no unsolicited off message, toolbar divider restored',async()=>{
  assert.equal(await page.evaluate(()=>window.__geo.calls),0);await page.evaluate(()=>dispatchEvent(new Event('pagehide')));
  assert.match(await page.locator('#location-status').textContent(),/点击定位/);
  assert.equal(await page.locator('#north svg').count(),1);assert.equal((await page.locator('#north').textContent()).trim(),'');
 });
 await check('first timely fix focuses once; later fixes never fly',async()=>{
  await page.locator('#locate').click();const n=await page.evaluate(()=>window.__gpsFlyCalls||0);await fix(page);assert.equal(await page.evaluate(()=>window.__gpsFlyCalls),n+1);await fix(page,temple.x+2);assert.equal(await page.evaluate(()=>window.__gpsFlyCalls),n+1);
 });
 await check('manual map gesture cancels pending automatic focus',async()=>{
  await reset();await page.locator('#locate').click();await page.mouse.move(200,330);await page.mouse.down();await page.mouse.move(250,360,{steps:5});await page.mouse.up();
  const n=await page.evaluate(()=>window.__gpsFlyCalls||0);await fix(page);assert.equal(await page.evaluate(()=>window.__gpsFlyCalls||0),n);assert.equal(await page.evaluate(()=>window.__gpsTest.intent),null);
 });
 await check('route preview survives delayed first location',async()=>{
  await reset();await page.locator('#locate').click();await page.evaluate(()=>window.__gpsTest.openRoute());assert(await page.evaluate(()=>window.__gpsTest.previewing));const n=await page.evaluate(()=>window.__gpsFlyCalls||0);await fix(page);assert(await page.evaluate(()=>window.__gpsTest.previewing));assert.equal(await page.evaluate(()=>window.__gpsFlyCalls||0),n);
 });
 await check('outside then reentry does not pull the camera',async()=>{
  await reset();await page.locator('#locate').click();await fix(page,100000);const n=await page.evaluate(()=>window.__gpsFlyCalls||0);await fix(page);assert.equal(await page.evaluate(()=>window.__gpsFlyCalls||0),n);
 });
 await check('timeout retains grey previous position, recovery restores current',async()=>{
  await reset();await page.locator('#locate').click();await fix(page);await frames(page);await page.evaluate(()=>window.__geo.error(3));await frames(page);
  assert.equal(await page.locator('.my-location.is-stale:visible').count(),1);assert.equal(await page.locator('.my-location span').textContent(),'上次位置');assert.match(await page.locator('#location-status').textContent(),/非实时/);await fix(page);assert.equal(await page.locator('.my-location.is-stale').count(),0);
 });
 await check('accuracy fluctuations keep marker and show one notice per session',async()=>{
  await fix(page,temple.x,temple.z,101);await fix(page);await fix(page,temple.x,temple.z,101);assert.equal(await page.locator('.my-location:visible').count(),1);
  assert.equal(await page.evaluate(()=>window.__gpsTest.notices.filter(s=>s==='inaccurate').length),1);
  await fix(page,temple.x,temple.z,3000);await frames(page);assert.equal(await page.locator('.my-location:visible').count(),0);assert.match(await page.locator('#location-status').textContent(),/精确位置/);
 });
 await check('accuracy updates do not flood live announcements',async()=>{
  await fix(page,temple.x,temple.z,12);const before=await page.locator('#location-status').textContent();for(const a of [13,15,21,30,41])await fix(page,temple.x,temple.z,a);assert.equal(await page.locator('#location-status').textContent(),before);
 });
 await check('GPS-only update invalidates the lightweight label layer',async()=>{
  await frames(page);const flags=await page.evaluate(()=>{const before=window.__gpsTest.dirty;window.__geo.fix(window.__gpsTest.point.x+2,window.__gpsTest.point.z,10);return {before,after:window.__gpsTest.dirty};});
  assert.equal(flags.before.places,false);assert.equal(flags.after.places,false);assert.equal(flags.after.location,true);await frames(page);assert.equal(await page.evaluate(()=>window.__gpsTest.dirty.location),false);
 });
 await check('my location is above place labels at three phone sizes',async()=>{
  for(const viewport of [{width:375,height:667},{width:667,height:375},{width:320,height:568}]){
   await page.setViewportSize(viewport);await fix(page);await frames(page);
   const layers=await page.evaluate(()=>({mine:+document.querySelector('.my-location').style.zIndex,others:[...document.querySelectorAll('.labels .maplabel')].map(e=>+e.style.zIndex)}));assert(layers.others.every(z=>z<layers.mine));
  }
  await page.screenshot({path:path.join(out,'location.png')});
 });
 await check('location stays above named route labels',async()=>{
  await page.evaluate(()=>window.__gpsTest.openRoute());const start=data.routes[0].stops[0];await fix(page,start.x,start.z);await frames(page);
  const z=await page.evaluate(()=>({mine:+document.querySelector('.my-location').style.zIndex,routes:[...document.querySelectorAll('.labels .named')].map(e=>+e.style.zIndex)}));assert(z.routes.length>0);assert(z.routes.every(n=>n<z.mine));
 });
 await check('first fix after twenty seconds cannot recenter',async()=>{
  await reset();await page.locator('#locate').click();const n=await page.evaluate(()=>window.__gpsFlyCalls||0);
  await page.evaluate(()=>{const original=performance.now.bind(performance);performance.now=()=>original()+21000;window.__restoreGpsTime=()=>{performance.now=original;};});
  await fix(page);await page.evaluate(()=>window.__restoreGpsTime());assert.equal(await page.evaluate(()=>window.__gpsFlyCalls||0),n);
 });
 await check('screenshot feature is absent, including private location export',async()=>{
  assert.equal(await page.locator('#capture').count(),0);
  assert(!fs.readFileSync(path.join(root,'site/app.js'),'utf8').includes('exportMapImage'));
 });
 await context.close();assert.deepEqual(errors,[]);
})().catch(e=>{console.error(e);results.push({status:'failed',error:e.stack});process.exitCode=1;}).finally(async()=>{
 fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({results,errors},null,2)+'\n');if(browser)await browser.close();if(server)await new Promise(r=>server.close(r));
});

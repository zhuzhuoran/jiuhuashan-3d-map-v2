// Test-only observability; production bundle and map data are not instrumented.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'..'),site=path.join(process.env.CAMERA_BASELINE_DIR||root,'site'),out=path.join(root,'build/camera-browser-test');fs.mkdirSync(out,{recursive:true});
const hooks=`window.__cameraTest={state(){const t=controls.target,p=camera.position;
 const y=(x,z)=>typeof groundY==='function'?groundY(hAt(x,z)):hAt(x,z)*world.scale.y;
 return {target:t.toArray(),position:p.toArray(),distance:p.distanceTo(t),polar:controls.getPolarAngle(),heading:heading(),groundTarget:y(t.x,t.z),groundCamera:y(p.x,p.z),cut:inTerrainCut(p.x,p.z),moving:cameraFlight.active,playing:routes.previewing};},seed(x=-1390,z=50,d=1800,az=38,pol=53,raise=0){routes.stopPreview();cameraFlight.cancel();controls.stopMotion();const p=pose(x,z,d,az,pol);p.target.y+=raise;p.pos.y+=raise;camera.position.copy(p.pos);controls.target.copy(p.target);camera.lookAt(controls.target);camera.updateMatrixWorld();},route(){routes.open(G.routes[0].id);routes.startPreview();},settle(){for(let i=0;i<160;i++)controls.update();}};`;
const source=fs.readFileSync(path.join(site,'app.js'),'utf8').replace('window.mapDiagnostics={',hooks+'window.mapDiagnostics={');
const bundle=esbuild.buildSync({stdin:{contents:source,resolveDir:site},bundle:true,write:false,format:'esm',minify:true,target:'es2022',alias:{three:path.join(site,'vendor/build/three.module.js'),'three/addons':path.join(site,'vendor/examples/jsm')}}).outputFiles[0].contents;
let server,browser,page;const results=[],errors=[];
(async()=>{
 server=http.createServer((req,res)=>{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname),file=path.join(site,pathname==='/'?'index.html':pathname);if(!file.startsWith(site+'/')||!fs.existsSync(file)){res.writeHead(404);res.end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png'})[path.extname(file)]||'application/octet-stream');if(pathname==='/app.bundle.js')res.end(bundle);else fs.createReadStream(file).pipe(res);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce'});
 await context.addInitScript(()=>localStorage.setItem('jiuhua.autoTier','0'));page=await context.newPage();page.setDefaultTimeout(30000);page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:${server.address().port}/`);await page.waitForFunction(()=>window.__cameraTest&&window.mapDiagnostics.frames>=3&&document.querySelector('#loading').hidden);
 const state=()=>page.evaluate(()=>window.__cameraTest.state());
 const paint=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const seed=(...args)=>page.evaluate(args=>window.__cameraTest.seed(...args),args);
 const settle=()=>page.evaluate(()=>window.__cameraTest.settle());
 const click=selector=>page.evaluate(s=>document.querySelector(s).click(),selector);
 const wheel=(delta=-500,x=195,y=422)=>page.evaluate(({delta,x,y})=>document.querySelector('#stage').dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,clientX:x,clientY:y,deltaY:delta})),{delta,x,y});
 const cdp=await context.newCDPSession(page);
 async function touch(points,endpoints){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points});for(let i=1;i<=8;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:points.map((p,j)=>({...p,x:p.x+(endpoints[j].x-p.x)*i/8,y:p.y+(endpoints[j].y-p.y)*i/8}))});await paint();}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await settle();}
 async function check(name,fn){if(process.env.CAMERA_TEST_FILTER&&!name.includes(process.env.CAMERA_TEST_FILTER))return;await fn();results.push({name,status:'passed'});console.log('PASS '+name);}
 await check('floating-pivot regression: compass must not drop the camera 700 metres',async()=>{
  const report=await page.evaluate(()=>{window.__cameraTest.seed(-1390,50,10,0,1,700);const before=window.__cameraTest.state();document.querySelector('#north').click();const after=window.__cameraTest.state();return {before,after};});
  assert(Math.abs(report.after.position[1]-report.before.position[1])<1,JSON.stringify(report));assert(report.after.distance>600);await paint();
 });
 await check('phone: pull back, tilt, pan across terrain, pinch and zoom back to close range',async()=>{
  await seed(-1390,50,3400,38,53);await paint();
  await touch([{x:140,y:410,id:1}],[{x:210,y:480}]);
  await touch([{x:100,y:410,id:1},{x:200,y:410,id:2}],[{x:160,y:480},{x:260,y:480}]);
  let s=await state();assert(Math.abs(s.target[1]-s.groundTarget)<.05,JSON.stringify(s));
  const before=s.distance;
  await touch([{x:140,y:450,id:1},{x:220,y:450,id:2}],[{x:80,y:450},{x:280,y:450}]);
  s=await state();assert(s.distance<before*.8,JSON.stringify({before,after:s}));
  await page.evaluate(()=>{for(let i=0;i<30;i++)document.querySelector('#zoom-in').click();window.__cameraTest.settle();});
  s=await state();assert(s.distance<40,JSON.stringify(s));assert(Math.abs(s.target[1]-s.groundTarget)<.05);if(!s.cut)assert(s.position[1]>=s.groundCamera+8-.01);
  await click('#zoom-out');assert((await state()).distance>s.distance*1.1);
 });
 await check('north and top preserve close scale at 390, 844 and 1440 pixel widths',async()=>{
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:1440,height:900}]){
   await page.setViewportSize(viewport);await seed(-1390,50,450,-165,35);await paint();const before=await state();await click('#north');await paint();const after=await state();assert(Math.abs(after.distance-before.distance)<1,JSON.stringify({viewport,before,after}));assert(Math.abs(after.heading)<.1);
   await click('[data-view="top"]');await paint();const top=await state();assert(Math.abs(top.distance-after.distance)<1);assert(top.polar<.025);
  }
  await page.setViewportSize({width:390,height:844});
 });
 await check('map edge and near-ground limits remain stable and zoomable',async()=>{
  await seed(-2700,2700,800,30,75);await paint();for(let i=0;i<25;i++)await wheel(-600,195,450);await settle();
  const a=await state();await settle();const b=await state();assert(Math.abs(a.distance-b.distance)<.01);assert(a.position.every(Number.isFinite));assert(a.target.every(Number.isFinite));assert(Math.abs(a.target[0])<=2734.61&&Math.abs(a.target[2])<=2772.51);if(!a.cut)assert(a.position[1]>=a.groundCamera+8-.01);
  await wheel(1000);assert((await state()).distance>a.distance*1.1);
 });
 await check('route preview yields immediately to wheel and buttons',async()=>{
  await page.evaluate(()=>window.__cameraTest.route());await paint();assert((await state()).playing);await wheel();assert(!(await state()).playing);assert(!(await state()).moving);
  await page.evaluate(()=>window.__cameraTest.route());await paint();await click('#north');assert(!(await state()).playing);assert(Math.abs((await state()).heading)<.1);
 });
 await check('animated zoom clicks accumulate and compass never dives during a half turn',async()=>{
  await page.emulateMedia({reducedMotion:'no-preference'});await page.reload();await page.waitForFunction(()=>window.__cameraTest&&window.mapDiagnostics.frames>=3&&document.querySelector('#loading').hidden);
  await seed(-1390,50,1800,0,30);await paint();const before=await state();
  await page.evaluate(()=>{for(let i=0;i<4;i++)document.querySelector('#zoom-in').click();});await page.waitForFunction(()=>!window.__cameraTest.state().moving);const after=await state();assert(Math.abs(after.distance-before.distance*.65**4)<1,JSON.stringify({before,after}));
  await seed(-1390,50,1800,179,30);await paint();const d=(await state()).distance;
  const samples=await page.evaluate(()=>new Promise(resolve=>{const distances=[];document.querySelector('#north').click();function frame(){const s=window.__cameraTest.state();distances.push(s.distance);if(s.moving)requestAnimationFrame(frame);else resolve(distances);}requestAnimationFrame(frame);}));
  assert(samples.length>=1);assert(Math.min(...samples)>d*.98,JSON.stringify(samples));assert(Math.max(...samples)<d*1.02);
 });
 await check('terrain height change interrupts travel and leaves a valid manual view',async()=>{
  await click('[data-view="tiantai"]');assert((await state()).moving);
  await page.evaluate(()=>{const e=document.querySelector('#height');e.value='1.2';e.dispatchEvent(new Event('input',{bubbles:true}));});await paint();const s=await state();assert(!s.moving);assert(!s.playing);assert(Math.abs(s.target[1]-s.groundTarget)<.05);assert(s.position.every(Number.isFinite));
 });
 assert.deepEqual(errors,[]);await page.screenshot({path:path.join(out,'camera.png')});
 fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({results,errors},null,2));console.log(JSON.stringify({passed:results.length,errors}));
})().catch(async e=>{console.error(e.stack);if(page){console.error(JSON.stringify(await page.evaluate(()=>window.__cameraTest?.state()).catch(()=>null)));await page.screenshot({path:path.join(out,'failed.png')}).catch(()=>{});}process.exitCode=1;}).finally(async()=>{await browser?.close();server?.close();});

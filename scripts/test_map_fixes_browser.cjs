// Actual canvas picking and connector rendering under default animation, Chromium or WebKit.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit}=require('playwright');
const root=path.resolve(__dirname,'..'),engine=process.env.TEST_ENGINE||'chromium',out=`${root}/build/map-fixes-${engine}`;
fs.mkdirSync(out,{recursive:true});
const hook=`
window.__mapFixTest={
 data:G, get moving(){return cameraFlight.active;},
 focus(name){const p=byName.get(name); fly(placePose(p),500);},
 targets(name){
  const id=placeId(name),points=[];camera.updateMatrixWorld();world.updateMatrixWorld(true);
  for(const group of detailedGroups){if(group.userData.placeId!==id)continue;
   group.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;
    const pos=o.geometry.attributes.position,index=o.geometry.index;
    for(let i=0;i<(index?index.count:pos.count);i+=3){
     const p=new THREE.Vector3();for(let j=0;j<3;j++)p.add(new THREE.Vector3().fromBufferAttribute(pos,index?index.getX(i+j):i+j));p.multiplyScalar(1/3).applyMatrix4(o.matrixWorld).project(camera);
     const x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2;if(p.z<-1||p.z>1||x<0||y<0||x>=innerWidth||y>=innerHeight)continue;
     const probe=new THREE.Raycaster();probe.layers.mask=ray.layers.mask;probe.setFromCamera(new THREE.Vector2(p.x,p.y),camera);
     const hit=probe.intersectObjects(pickables,true).find(({object})=>typeof isShown!=='function'||isShown(object));
     if(!hit||pickedPlace(hit.object,byId,byName)?.placeId!==id)continue;
     // Click a visible face. Buried edges can still intersect an isolated mesh ray.
     const ground=probe.intersectObjects(groundPickables,false).find(isSolidGround);
     const groundDistance=ground?.distance??Infinity;
     if(hit.distance>groundDistance+.03)continue;
     const note=showcase.group.visible&&showcase.pick(probe);
     if(note&&note.distance<=Math.min(hit.distance,groundDistance)+.03)continue;
     points.push({x,y});
     if(points.length>=16)return;
    }
   });
  }
  return points;
 },
 routeLines(){const lines=[];world.traverse(o=>{if(o.isLine2)lines.push({dashed:o.material.dashed,opacity:o.material.opacity,color:o.material.color.getHexString()});});return lines;}
};
`;
const results=[],errors=[];
function save(){fs.writeFileSync(`${out}/results.json`,JSON.stringify({engine,checkedAt:new Date().toISOString(),animation:'default',results,errors},null,2)+'\n');}
(async()=>{
 const server=http.createServer((req,res)=>{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname),f=path.join(root,'site',pathname==='/'?'index.html':pathname);
 if(!f.startsWith(`${root}/site/`)||!fs.existsSync(f)){res.writeHead(404);res.end();return;}
 const ext=path.extname(f);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'})[ext]||'application/octet-stream');
 // The hook is injected into the app.js source, so this server serves the page unbundled.
 if(pathname==='/'||pathname==='/index.html')res.end(fs.readFileSync(f,'utf8').replace(/src="app\.bundle\.js\?v=[^"]*"/,'src="app.js"'));
 else if(pathname==='/app.js')res.end(fs.readFileSync(f,'utf8').replace('const ray=new THREE.Raycaster(),ndc=',hook+'\nconst ray=new THREE.Raycaster(),ndc='));else fs.createReadStream(f).pipe(res);
 });await new Promise(r=>server.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${server.address().port}`;
 const browser=await (engine==='webkit'?webkit:chromium).launch(engine==='webkit'?{headless:true}:{executablePath:process.env.CHROMIUM_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const mobile=viewport.width<820,context=await browser.newContext({viewport,hasTouch:mobile,isMobile:mobile,reducedMotion:'no-preference',deviceScaleFactor:1});
  const page=await context.newPage();page.setDefaultTimeout(45000);page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await page.goto(url);await page.waitForFunction(()=>window.mapDiagnostics?.frames>=3&&document.querySelector('#loading').hidden);
  assert.equal(await page.evaluate(()=>matchMedia('(prefers-reduced-motion:reduce)').matches),false);
  // Wait through the normal intro; no forced reduced motion or low-tier override.
  await page.locator('#stage').click({position:{x:viewport.width-100,y:200}});
  const runtime=await page.evaluate(()=>window.__mapFixTest.data.places.find(p=>p.n==='公厕（虎形山车站旁）'));
  assert(Math.hypot((runtime.lon-117.8115)*95950-runtime.x,(30.482-runtime.lat)*110900-runtime.z)<.1);
  assert.equal(runtime.quality,'owner_reported');assert.equal(runtime.sources.length,1);
  for(const name of ['公厕（东崖宾馆附近）','公厕（虎形山车站旁）','虎形山车站']){
   await page.evaluate(n=>window.__mapFixTest.focus(n),name);await page.waitForFunction(()=>!window.__mapFixTest.moving);
   // Hide only DOM labels while hitting the actual visible model. Geometry and production tap handling are unchanged.
   const style=await page.addStyleTag({content:'.maplabel{pointer-events:none!important;visibility:hidden!important}'});
   for(let i=0;i<2;i++){
    const points=await page.evaluate(n=>window.__mapFixTest.targets(n),name);assert(points.length>0,`no visible mesh target: ${name}`);
    const point=points.find(p=>p.y>120&&p.x>(mobile?0:390))||points[0];
    await page.mouse.click(point.x,point.y);await page.waitForFunction(n=>document.querySelector('#card.show h2')?.textContent===n,name);
    if(name.includes('虎形山车站旁')){await page.locator('#card details.more summary').click();assert((await page.locator('#card').innerText()).includes('业主指认 · 位置按模型估计，未独立核实'));}
    await page.waitForFunction(()=>document.querySelector('#card').getAnimations({subtree:true}).every(a=>a.playState!=='running'));
    await page.screenshot({path:`${out}/${viewport.width}-${name}-${i}.png`});
    if(i===0){await page.getByRole('button',{name:'关闭地点详情',exact:true}).click();await page.locator('#card').waitFor({state:'hidden'});await page.waitForFunction(()=>!window.__mapFixTest.moving);}
   }
   await style.evaluate(e=>e.remove());
   const id=await page.evaluate(n=>window.__mapFixTest.data.places.find(p=>p.n===n).placeId,name);
   const label=page.locator('.maplabel[data-place-id='+JSON.stringify(id)+'] button');
   await label.click();await page.waitForFunction(n=>document.querySelector('#card.show h2')?.textContent===n&&!window.__mapFixTest.moving,name);
   await page.getByRole('button',{name:'关闭地点详情',exact:true}).click();await page.locator('#card').waitFor({state:'hidden'});await page.waitForFunction(()=>!window.__mapFixTest.moving);
   results.push({viewport,name,meshClicks:2,labelClicks:1,closeAndReturn:'passed'});save();
  }
  await page.locator('.panel-tabs [data-tab="routes"]').click();
  await page.locator('#route-list .route-card').first().click();await page.waitForFunction(()=>!window.__mapFixTest.moving);
  assert((await page.locator('#route-detail .route-legend').innerText()).includes('未核实可通行'));
  const text=await page.locator('#route-detail').innerText();assert(text.includes('150 米直线示意接驳（未核实通行，末段约 110 米）'));
  const lines=await page.evaluate(()=>window.__mapFixTest.routeLines());assert(lines.some(l=>l.dashed&&l.color==='e2862b'&&l.opacity===.75));assert(lines.some(l=>!l.dashed&&l.color==='e2862b'));
  await page.waitForFunction(()=>document.querySelector('#panel').getAnimations({subtree:true}).every(a=>a.playState!=='running'));
  await page.screenshot({path:`${out}/${viewport.width}-route.png`});
  await page.locator('#route-detail .route-back').click();assert.equal(await page.locator('#route-detail').isHidden(),true);
  results.push({viewport,routeSegments:'dashed connectors and solid network',routeText:'150 m schematic total, including 110 m final connector; warning and legend',return:'passed'});save();await context.close();
 }
 assert.deepEqual(errors,[]);save();console.log(JSON.stringify({engine,passed:results.length,errors}));
 }finally{save();await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{results.push({status:'failed',error:e.stack});save();console.error(e);process.exitCode=1;});

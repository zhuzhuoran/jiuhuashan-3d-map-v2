import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {PerspectiveCamera, Vector3} from 'three';
import {createMapControls} from '../site/map-input.js';
import {createTerrainNavigation} from '../site/map-navigation.js';
import {createCameraFlight} from '../site/camera-flight.js';

function fixture(t, {heightAt = () => 100, navigation = true, width = 10000, depth = 10000, grid, gridHeightAt, cellSize = 20} = {}) {
  const dom = new JSDOM('<div id="stage"></div>'), surface = dom.window.document.querySelector('#stage');
  const previousWindow=globalThis.window;globalThis.window=dom.window;
  dom.window.visualViewport=new dom.window.EventTarget();
  Object.defineProperties(surface, {clientWidth:{value:390},clientHeight:{value:844}});
  let rectReads=0;
  surface.getBoundingClientRect=()=>{rectReads++;return {left:0,top:0,width:390,height:844};};
  surface.setPointerCapture=surface.releasePointerCapture=()=>{};
  const camera=new PerspectiveCamera(43,390/844,.7,32000);camera.position.set(0,800,1000);
  const controls=createMapControls(camera,surface,()=>{});controls.target.set(0,100,0);controls.update();
  let automated=false;
  const nav=navigation?createTerrainNavigation(camera,controls,{width,depth,heightAt,grid,gridHeightAt,cellSize,automatic:()=>automated}):null;
  let clock=100;
  const pointer=(type,{x=195,y=422,id=1,pointerType='touch',button=0}={})=>{
    const e=new dom.window.MouseEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,button});
    Object.defineProperties(e,{pointerId:{value:id},pointerType:{value:pointerType},timeStamp:{value:clock+=16}});
    surface.dispatchEvent(e);camera.updateMatrixWorld();
  };
  const wheel=(delta=-200,x=195,y=422)=>surface.dispatchEvent(new dom.window.WheelEvent('wheel',{bubbles:true,cancelable:true,clientX:x,clientY:y,deltaY:delta}));
  const settle=()=>{for(let i=0;i<120;i++)controls.update();};
  t.after(()=>{controls.dispose();dom.window.close();globalThis.window=previousWindow;});
  return {camera,controls,nav,pointer,wheel,settle,rectReads:()=>rectReads,set automated(v){automated=v;}};
}
const close=(a,b,tolerance=1e-5)=>assert.ok(Math.abs(a-b)<tolerance,`${a} != ${b}`);

test('the exact DEM triangles catch the reported grazing first crossing', t=>{
  const {W,D,N,h}=JSON.parse(fs.readFileSync('site/data/terrain.json','utf8'));
  const bytes=Buffer.from(h,'base64'), heights=Float32Array.from({length:N*N},(_,i)=>bytes.readUInt16LE(i*2)/4);
  let min=Infinity;for(const y of heights)min=Math.min(min,y);
  const gridHeightAt=(i,j)=>Math.fround(min+(heights[j*N+i]-min)*1.6);
  const {nav}=fixture(t,{width:W,depth:D,grid:{cols:N-1,rows:N-1},gridHeightAt});
  const origin=new Vector3(624.033708,1955.830212,1678.345780);
  const ray=new Vector3(.947153892,-.162121001,.276796470).normalize();
  close(nav.groundPoint(origin,ray).distanceTo(origin),152.26,.01);
});

test('a ray crossing a single cell peak at grazing height catches the upslope', t=>{
  const {nav}=fixture(t,{width:20,depth:12,grid:{cols:2,rows:2},
    heightAt:(x,z)=>x===0&&z===0?10:0});
  const origin=new Vector3(-7,9.96,0), ray=new Vector3(1,0,0);
  const hit=nav.groundPoint(origin,ray);
  close(hit.x,-.04);close(hit.y,9.96);
  close(nav.groundPoint(new Vector3(7,9.96,0),ray.clone().negate()).x,.04);
  close(nav.groundPoint(new Vector3(0,18,0),new Vector3(0,-1,0)).y,10);
});

test('the first intersection is the narrow ridge at the reported Jiuhuashan coordinates', t=>{
  const {W,D,N,h}=JSON.parse(fs.readFileSync('site/data/terrain.json','utf8'));
  const bytes=Buffer.from(h,'base64'), raw=Float32Array.from({length:N*N},(_,i)=>bytes.readUInt16LE(i*2)/4);
  let min=Infinity;for(const y of raw)min=Math.min(min,y);
  const heightAt=(x,z)=>{
    const u=Math.min(N-1.001,Math.max(0,(x/W+.5)*(N-1))),v=Math.min(N-1.001,Math.max(0,(z/D+.5)*(N-1)));
    const i=u|0,j=v|0,a=u-i,b=v-j,k=j*N+i;
    const y=(raw[k]*(1-a)+raw[k+1]*a)*(1-b)+(raw[k+N]*(1-a)+raw[k+N+1]*a)*b;
    return min+(y-min)*1.6;
  };
  const f=fixture(t,{width:W,depth:D,cellSize:Math.min(W,D)/(N-1),heightAt});
  const origin=new Vector3(-967.98,1229.80,827.76), ray=new Vector3(-.971739,-.232377,.041523).normalize();
  close(f.nav.groundPoint(origin,ray).distanceTo(origin),175,1);
});

test('camera clearance samples the clamped edge for a camera off the map',t=>{
  const f=fixture(t,{width:100,depth:100,heightAt:(x,z)=>{
    assert(Math.abs(x)<=50.000001&&Math.abs(z)<=50.000001);
    return 100+x;
  }});
  f.controls.target.set(0,100,0);
  f.camera.position.set(54,120,60);
  f.nav.constrain(false);
  assert.equal(f.camera.position.y,158);
});

test('wheel and pinch share the cached viewport until resize',t=>{
  const f=fixture(t);
  const start=f.rectReads();
  f.wheel();f.wheel();
  f.pointer('pointerdown',{x:100,id:1});f.pointer('pointerdown',{x:200,id:2});
  f.pointer('pointermove',{x:250,id:2});f.pointer('pointerup',{x:250,id:2});f.pointer('pointerup',{x:100,id:1});
  assert.equal(f.rectReads(),start);
  window.dispatchEvent(new window.Event('resize'));
  assert.equal(f.rectReads(),start+1);
  f.wheel();
  assert.equal(f.rectReads(),start+1);
  for(const [target,type] of [[window,'scroll'],[window.visualViewport,'resize'],[window.visualViewport,'scroll']]){
    const before=f.rectReads();target.dispatchEvent(new window.Event(type));
    assert.equal(f.rectReads(),before);f.wheel();f.wheel();assert.equal(f.rectReads(),before+1);
  }
});

test('floating pivot is rebased along the view ray without teleporting the camera',t=>{
  const f=fixture(t);f.controls.target.set(0,800,0);f.camera.position.set(0,805,8);
  const before=f.camera.position.clone(),direction=f.controls.target.clone().sub(before).normalize();
  f.nav.constrain();close(f.controls.target.y,100);assert(f.camera.position.distanceTo(before)<1e-5);
  assert(f.controls.target.clone().sub(before).normalize().distanceTo(direction)<1e-4);
  assert(f.camera.position.distanceTo(f.controls.target)>1000);
  for(let i=0;i<45;i++)f.wheel(-250);f.settle();
  assert(f.camera.position.y<120,'zoom must reach the ground rather than stop 700 m in the air');
  assert(f.camera.position.y>=108);assert(f.camera.position.distanceTo(f.controls.target)<20);
});

test('a view ray missing the map never drops the camera to the old floating pivot',t=>{
  const f=fixture(t,{width:1000,depth:1000});f.controls.target.set(0,800,0);f.camera.position.set(0,805,8);
  const before=f.camera.position.clone();f.nav.constrain();assert(f.camera.position.distanceTo(before)<1e-5);close(f.controls.target.y,100);
});

test('panning across rising and falling terrain keeps the pivot on the ground',t=>{
  const heightAt=(x,z)=>400+150*Math.sin(x/800)+80*Math.sin(z/500),f=fixture(t,{heightAt});
  f.controls.target.set(0,400,0);f.camera.position.set(0,1400,1000);f.controls.update();
  for(const x of [100,250,-200,-500,300]){
    f.controls.target.x+=x;f.camera.position.x+=x;f.controls.update();
    close(f.controls.target.y,heightAt(f.controls.target.x,f.controls.target.z),.05);
    assert(f.camera.position.y>=heightAt(f.camera.position.x,f.camera.position.z)+8-1e-5);
  }
});

test('clamping a map edge translates camera and pivot together',t=>{
  const f=fixture(t,{width:1000,depth:1000});f.controls.target.set(700,100,0);f.camera.position.set(700,700,600);
  const offset=f.camera.position.clone().sub(f.controls.target);f.nav.constrain();close(f.controls.target.x,500);
  assert(f.camera.position.clone().sub(f.controls.target).distanceTo(offset)<1e-6);
});

test('zoom aimed at the sky uses the ground centre and still moves closer',t=>{
  const f=fixture(t);f.controls.target.set(0,100,0);f.camera.position.set(0,220,1000);f.controls.update();
  const before=f.camera.position.distanceTo(f.controls.target);f.wheel(-200,195,2);
  assert.equal(f.controls.zoomToCursor,false);assert(f.camera.position.distanceTo(f.controls.target)<before);close(f.controls.target.y,100);
});

test('zoom aimed at visible terrain retains cursor zoom',t=>{
  const f=fixture(t);f.wheel(-100,160,470);assert.equal(f.controls.zoomToCursor,true);close(f.controls.target.y,100);
});

test('repeated close zooms remain above terrain and settle without oscillation',t=>{
  const f=fixture(t);f.controls.enableDamping=true;f.camera.position.set(0,220,1000);f.controls.update();
  for(let i=0;i<100;i++)f.wheel(-250);f.settle();
  const position=f.camera.position.clone();f.settle();assert(position.distanceTo(f.camera.position)<1e-4);
  assert(f.camera.position.y>=108-1e-5);assert(f.camera.position.distanceTo(f.controls.target)>=10-1e-5);
  const before=f.camera.position.distanceTo(f.controls.target);f.wheel(500);assert(f.camera.position.distanceTo(f.controls.target)>before*1.2,'zoom out must recover from the safety limit');
});

test('automatic camera travel keeps its interpolated target until manual takeover',t=>{
  const f=fixture(t);f.automated=true;f.controls.target.y=700;f.controls.update();close(f.controls.target.y,700);
  const before=f.camera.position.clone();f.automated=false;f.nav.constrain();close(f.controls.target.y,100);assert(f.camera.position.distanceTo(before)<1e-5);
});

test('button poses share gesture limits and inverse zoom steps',t=>{
  const f=fixture(t);const original=f.camera.position.clone();const near=f.nav.pose({scale:.65});
  const back=f.nav.pose({base:near,scale:1/.65});assert(back.pos.distanceTo(original)<1e-5);
  close(f.nav.pose({scale:1e-9}).pos.distanceTo(f.controls.target),10);
  close(f.nav.pose({scale:1e9}).pos.distanceTo(f.controls.target),12500);
});

test('north pose preserves the terrain pivot, distance and pitch',t=>{
  const f=fixture(t);f.camera.position.set(-700,900,-600);f.controls.update();
  const before=f.camera.position.clone().sub(f.controls.target),p=f.nav.pose({heading:0}),after=p.pos.clone().sub(p.target);
  assert(p.target.distanceTo(f.controls.target)<1e-5);close(before.length(),after.length());close(before.y,after.y);close(after.x,0);assert(after.z>0);
});

test('top-down pose does not force a close view back out to 900 metres',t=>{
  const f=fixture(t);f.camera.position.set(0,200,100);f.controls.update();const d=f.camera.position.distanceTo(f.controls.target);
  close(f.nav.pose({polar:Math.PI/180}).pos.distanceTo(f.controls.target),d);
});

for(const start of [90,179,-179])test(`north animation maintains distance through ${start} degrees`,t=>{
  const f=fixture(t),r=1000,az=start*Math.PI/180;
  f.controls.target.set(0,100,0);f.camera.position.set(-Math.sin(az)*r*.8,700,Math.cos(az)*r*.8);f.controls.update();
  const d=f.camera.position.distanceTo(f.controls.target),p=f.nav.pose({heading:0});let clock=0;
  const flight=createCameraFlight(f.camera,f.controls,{now:()=>clock});flight.move(p,1000);
  for(clock=0;clock<=1000;clock+=20){flight.update(clock);close(f.camera.position.distanceTo(f.controls.target),d);close(f.camera.position.y,700);}
  assert(f.camera.position.distanceTo(p.pos)<1e-5);
});

test('crossing/coincident fingers cannot create NaN or an infinite zoom',t=>{
  const f=fixture(t,{navigation:false});
  f.pointer('pointerdown',{x:100,id:1});f.pointer('pointerdown',{x:100,id:2});
  for(const x of [100,101,140,100,99,60])f.pointer('pointermove',{x,id:2});
  f.pointer('pointerup',{id:2});f.pointer('pointerup',{id:1});
  for(const n of [...f.camera.position.toArray(),...f.controls.target.toArray()])assert(Number.isFinite(n));
  const before=f.camera.position.distanceTo(f.controls.target);f.wheel(-100);assert(f.camera.position.distanceTo(f.controls.target)<before);
});

test('middle-button zoom uses the actual cursor y, matching wheel zoom',t=>{
  const a=fixture(t,{navigation:false}),b=fixture(t,{navigation:false});
  for(const f of [a,b]){f.controls.zoomToCursor=true;f.controls.screenSpacePanning=false;}
  a.wheel(100,90,680);
  b.pointer('pointerdown',{x:90,y:680,pointerType:'mouse',button:1});b.pointer('pointermove',{x:90,y:780,pointerType:'mouse',button:1});b.pointer('pointerup',{x:90,y:780,pointerType:'mouse',button:1});
  assert(a.camera.position.distanceTo(b.camera.position)<1e-5);
});

test('wheel takeover cancels a flight before the first zoom update',t=>{
  const f=fixture(t);let taken=false,checked=false;const update=f.controls.update;
  f.controls.addEventListener('gesturestart',()=>taken=true);
  f.controls.update=(...args)=>{checked=true;assert(taken);return update(...args);};f.wheel();assert(checked);
});

test('lifting one finger continues rotation with the remaining finger without a jump',t=>{
  const f=fixture(t,{navigation:false});f.pointer('pointerdown',{x:100,id:1});f.pointer('pointerdown',{x:200,id:2});
  f.pointer('pointermove',{x:240,id:2});const before=f.camera.position.clone();f.pointer('pointerup',{x:240,id:2});assert(f.camera.position.distanceTo(before)<1e-5);
  f.pointer('pointermove',{x:150,id:1});assert(f.camera.position.distanceTo(before)>1);f.pointer('pointerup',{x:150,id:1});
});

test('lost capture cannot leave an invisible extra finger in the next gesture',t=>{
  const f=fixture(t,{navigation:false});f.pointer('pointerdown',{x:100,id:1});f.pointer('lostpointercapture',{x:100,id:1});
  const target=f.controls.target.clone(),before=f.camera.position.clone();f.pointer('pointerdown',{x:100,id:2});f.pointer('pointermove',{x:150,id:2});f.pointer('pointerup',{x:150,id:2});
  assert(f.camera.position.distanceTo(before)>1);assert(f.controls.target.distanceTo(target)<1e-5,'new single finger must rotate, not pan with a ghost pointer');
});

test('fractional browser pixel ratios cannot turn one wheel notch into an extreme zoom',t=>{
  const f=fixture(t,{navigation:false});globalThis.window.devicePixelRatio=.8;const before=f.camera.position.distanceTo(f.controls.target);f.wheel(-100);
  const after=f.camera.position.distanceTo(f.controls.target);assert(after>before*.8&&after<before);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import {JSDOM} from 'jsdom';
import * as THREE from 'three';
import {createCameraFlight} from '../site/camera-flight.js';
import {setupRoutes} from '../site/routes.js';

function flightFixture(reducedMotion = false) {
  const camera = new THREE.PerspectiveCamera();
  camera.position.set(0, 100, 300);
  const controls = {target: new THREE.Vector3(), stopMotion() {}};
  let time = 0;
  const flight = createCameraFlight(camera, controls, {now: () => time, reducedMotion});
  return {camera, controls, flight, step(t) { time = t; flight.update(t); }};
}
const destination = (x = 1000) => ({pos: new THREE.Vector3(x, 150, 200), target: new THREE.Vector3(x, 0, 0)});

test('latest flight reaches its exact destination and never opens the replaced card', () => {
  const f = flightFixture(); let stale = 0, current = 0;
  f.flight.move(destination(), 1000, () => stale++, 150); f.step(500);
  f.flight.move(destination(-500), 1000, () => current++, 150); f.step(1500);
  assert.ok(f.camera.position.distanceTo(destination(-500).pos) < 1e-8);
  assert.equal(current, 0); f.step(1700); f.step(2000);
  assert.equal(stale, 0); assert.equal(current, 1); assert.equal(f.flight.active, false);
});

test('route takeover cancels a card even during its arrival delay', () => {
  const f = flightFixture(); let opened = 0;
  f.flight.move(destination(), 1000, () => opened++, 150); f.step(1050);
  f.flight.cancel(); f.camera.position.set(1, 2, 3); f.step(1400);
  assert.equal(opened, 0); assert.deepEqual(f.camera.position.toArray(), [1, 2, 3]);
});

test('drag cancellation never treats a half-finished flight as an arrival', () => {
  const f = flightFixture(); let arrived = 0;
  f.flight.move(destination(), 1000, () => arrived++); f.step(400);
  const stopped = f.camera.position.clone(); f.flight.cancel(); f.step(2000);
  assert.equal(arrived, 0); assert.deepEqual(f.camera.position, stopped);
});

test('reduced motion arrives immediately and a delayed frame still finishes once', () => {
  for (const reduce of [false, true]) {
    const f = flightFixture(reduce); let arrived = 0;
    f.flight.move(destination(), 1000, () => arrived++, 150);
    assert.equal(arrived, reduce ? 1 : 0); f.step(90000); f.step(90100);
    assert.equal(arrived, 1); assert.ok(f.camera.position.distanceTo(destination().pos) < 1e-8);
  }
});

function routeFixture(t, over = {}) {
  const dom = new JSDOM('<div id="route-list"></div><div id="route-detail"></div><div id="route-hud"><b></b><small></small><button class="rh-play"></button><button class="rh-list"></button><button class="rh-close"></button><div class="rh-bar"><i></i></div><ol class="rh-stops"></ol></div>');
  const globals = {document: dom.window.document, Element: dom.window.Element, innerWidth: 390, innerHeight: 844, devicePixelRatio: 3, addEventListener: dom.window.addEventListener.bind(dom.window)};
  const saved = Object.keys(globals).map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]);
  for (const [k,v] of Object.entries(globals)) Object.defineProperty(globalThis,k,{value:v,writable:true,configurable:true});
  const camera = new THREE.PerspectiveCamera(43,390/844,.7,32000), world = new THREE.Group(), controls = new THREE.EventDispatcher();
  controls.target = new THREE.Vector3(); camera.position.set(0,200,300);
  const route = {id:'test',name:'测试路线',short:'测试',by:'测试',duration:'半天',walkM:1000,walkMinutes:20,climb:0,summary:'测试',tips:[],sources:[],
    stops:[{place:'a',n:'起点',x:0,z:0},{place:'b',n:'终点',x:1000,z:0}],
    legs:[{minutes:20,parts:[{mode:'walk',pts:[[0,0],[1000,0]],m:1000,minutes:20,up:0,down:0}]}],...over};
  const frames = [], calls = []; let cardOpen = false, controller;
  const pose = (x,z,dist=300) => ({target:new THREE.Vector3(x,0,z),pos:new THREE.Vector3(x,dist,z+dist)});
  controller = setupRoutes({routes:[route,{...route,id:'second'}],camera,world,controls,hAt:()=>0,pose,
    fly:to=>{calls.push('fly');controller?.stopPreview();camera.position.copy(to.pos);controls.target.copy(to.target);},
    cancelFlight:()=>calls.push('cancel'),closeSheetsForRoute:()=>{cardOpen=false;calls.push('close-card');},openPanel:()=>calls.push('panel'),
    onFrame:f=>frames.push(f),isMobile:()=>true,visibleRect:()=>({top:80,bottom:500,left:0,right:390,shiftX:0,shiftY:0})});
  controller.open('test');
  t.after(()=>{controller.close();dom.window.close();for(const [k,prior] of saved)prior?Object.defineProperty(globalThis,k,prior):delete globalThis[k];});
  let now = 0;
  return {controller,camera,controls,calls,world, get cardOpen(){return cardOpen;},set cardOpen(v){cardOpen=v;},
    status:()=>dom.window.document.querySelector('#route-hud small').textContent,
    tick(n=1){for(let i=0;i<n;i++){now+=16;for(const f of frames)f(now,16);}},document:dom.window.document};
}

test('visiting a place pauses the route; one resume keeps progress and closes its card', t => {
  const f = routeFixture(t); f.controller.startPreview(); f.tick(600);
  const progress = f.controls.target.x; assert.ok(progress > 200);
  f.controller.stopPreview(); f.cardOpen = true;
  f.camera.position.set(-800,200,300); f.controls.target.set(-800,0,0); f.tick(100);
  assert.equal(f.controls.target.x,-800); assert.equal(f.controller.canResume,true);
  f.document.querySelector('.rh-play').click(); f.tick(100);
  assert.equal(f.cardOpen,false); assert.equal(f.controller.previewing,true);
  assert.ok(f.controls.target.x>progress,'resuming must not start over at the first stop');
});

test('ordinary touch-down does not pause a route; an intentional gesture does', t => {
  const f=routeFixture(t); f.controller.startPreview();
  f.controls.dispatchEvent({type:'start'}); assert.equal(f.controller.previewing,true);
  f.controls.dispatchEvent({type:'gesturestart'}); assert.equal(f.controller.previewing,false); assert.equal(f.controller.canResume,true);
});

test('closing or choosing another route discards the old paused progress', t => {
  const f=routeFixture(t); f.controller.startPreview(); f.tick(400); f.controller.stopPreview();
  f.controller.open('second'); assert.equal(f.controller.canResume,false);
  f.controller.startPreview(); f.tick(100); assert.ok(f.controls.target.x<100);
  f.controller.close(); assert.equal(f.controller.canResume,false); assert.equal(f.controller.active,null);
});

for(const action of ['visit-place','replay','close'])test(`route completion cannot steal the camera after ${action}`, t => {
  t.mock.timers.enable({apis:['setTimeout']});
  const f=routeFixture(t);f.controller.startPreview();f.tick(1800);assert.equal(f.controller.previewing,false);
  const count=f.calls.filter(x=>x==='fly').length;
  if(action==='visit-place')f.controller.stopPreview();else if(action==='replay')f.controller.startPreview();else f.controller.close();
  t.mock.timers.tick(500); assert.equal(f.calls.filter(x=>x==='fly').length,count);
});

// one leg: 1 km on foot, then 1 km by bus
const busRoute={stops:[{place:'a',n:'起点',x:0,z:0},{place:'b',n:'终点',x:2000,z:0}],
  legs:[{minutes:25,parts:[{mode:'walk',pts:[[0,0],[1000,0]],m:1000,minutes:20,up:0,down:0},{mode:'bus',line:'景交车',pts:[[1000,0],[2000,0]],m:1000,minutes:5}]}]};

test('rides are fast-forwarded: the bus covers the same distance in 1/2.5 of the walking time', t => {
  const f=routeFixture(t,busRoute); f.controller.startPreview(); let walk=0,bus=0;
  for(let i=0;i<4000&&!f.status().includes('预演完毕');i++){f.tick();const s=f.status();if(s.startsWith('步行前往'))walk++;else if(s.startsWith('乘景交车前往'))bus++;}
  assert.ok(bus>0&&Math.abs(walk/bus-2.5)<.2,`walking took ${walk} frames, the bus ${bus}`);
});

test('the traveller walks, boards the bus where the leg changes, and is gone once the preview ends or the route closes', t => {
  const f=routeFixture(t,busRoute),root=f.world.children.find(o=>o.renderOrder===1e6);
  const shown=()=>root.visible?['walk','bus','funicular','cable'][root.children.findIndex(c=>c.visible)]:null;
  assert.equal(shown(),null);
  f.controller.startPreview(); f.tick(); assert.equal(shown(),'walk');
  let boarding=false;
  for(let i=0;i<4000&&!f.status().startsWith('乘景交车前往');i++){f.tick();boarding||=f.status()==='乘景交车\u00a0· 前往 终点';}
  assert.ok(boarding,'the change to the bus is announced while the traveller waits'); assert.equal(shown(),'bus');
  f.controller.stopPreview(); f.tick(10); assert.equal(shown(),'bus','a paused preview keeps its traveller');
  f.controller.startPreview();
  for(let i=0;i<4000&&!f.status().includes('预演完毕');i++)f.tick();
  f.tick(); assert.equal(shown(),null);
  f.controller.startPreview(); f.tick(); assert.equal(shown(),'walk');
  f.controller.close(); f.tick(); assert.equal(shown(),null);
});

test('the camera draws back for a bus ride and comes back in after it; the route page reopens at the end', t => {
  t.mock.timers.enable({apis:['setTimeout']});
  const f=routeFixture(t,{stops:[{place:'a',n:'起点',x:0,z:0},{place:'b',n:'终点',x:2500,z:0}],
    legs:[{minutes:30,parts:[...busRoute.legs[0].parts,{mode:'walk',pts:[[2000,0],[2500,0]],m:500,minutes:8,up:0,down:0}]}]});
  const dist=()=>f.camera.position.distanceTo(f.controls.target);
  f.controller.startPreview(); f.tick(200); const walking=dist(); let riding=0;
  for(let i=0;i<4000&&!f.status().includes('预演完毕');i++){f.tick();if(f.status().startsWith('乘景交车前往'))riding=Math.max(riding,dist());}
  assert.ok(riding>walking*1.8,`on the bus ${riding.toFixed(0)} m away, walking ${walking.toFixed(0)} m`);
  assert.ok(dist()<walking*1.2,`back in to ${dist().toFixed(0)} m by the end`);
  const panels=f.calls.filter(x=>x==='panel').length; t.mock.timers.tick(500);
  assert.equal(f.calls.filter(x=>x==='panel').length,panels+1,'the route page opens again'); assert.equal(f.calls.at(-1),'fly');
});

test('inspecting a different stop keeps the paused playback position and highlights the inspected stop', t => {
  const f = routeFixture(t);
  f.controller.startPreview(); f.tick(20); f.controller.stopPreview();
  f.document.querySelector('.rh-stop[data-i="1"] button').click();
  assert.equal(f.controls.target.x, 1000);
  assert.equal(f.document.querySelector('.rh-stop.current').dataset.i, '1');
  assert.equal(f.document.querySelector('.rs-stop.active').dataset.i, '1');
  assert.match(f.status(), /正在查看 终点.*预演停在 起点/);
  assert.equal(f.controller.canResume, true);
  f.controller.startPreview(); f.tick(5);
  assert.equal(f.document.querySelector('.rh-stop.current').dataset.i, '0');
});

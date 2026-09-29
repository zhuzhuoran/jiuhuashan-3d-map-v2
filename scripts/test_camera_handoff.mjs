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

function routeFixture(t) {
  const dom = new JSDOM('<div id="route-list"></div><div id="route-detail"></div><div id="route-hud"><b></b><small></small><button class="rh-play"></button><button class="rh-list"></button><button class="rh-close"></button><div class="rh-bar"><i></i></div><ol class="rh-stops"></ol></div>');
  const globals = {document: dom.window.document, Element: dom.window.Element, innerWidth: 390, innerHeight: 844, devicePixelRatio: 3, addEventListener: dom.window.addEventListener.bind(dom.window)};
  const saved = Object.keys(globals).map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]);
  for (const [k,v] of Object.entries(globals)) Object.defineProperty(globalThis,k,{value:v,writable:true,configurable:true});
  const camera = new THREE.PerspectiveCamera(43,390/844,.7,32000), world = new THREE.Group(), controls = new THREE.EventDispatcher();
  controls.target = new THREE.Vector3(); camera.position.set(0,200,300);
  const route = {id:'test',name:'测试路线',short:'测试',by:'测试',duration:'半天',walkM:1000,walkMinutes:20,climb:0,summary:'测试',tips:[],sources:[],
    stops:[{place:'a',n:'起点',x:0,z:0},{place:'b',n:'终点',x:1000,z:0}],
    legs:[{minutes:20,parts:[{mode:'walk',pts:[[0,0],[1000,0]],m:1000,minutes:20,up:0,down:0}]}]};
  const frames = [], calls = []; let cardOpen = false, controller;
  const pose = (x,z,dist=300) => ({target:new THREE.Vector3(x,0,z),pos:new THREE.Vector3(x,dist,z+dist)});
  controller = setupRoutes({routes:[route,{...route,id:'second'}],camera,world,controls,hAt:()=>0,pose,
    fly:to=>{calls.push('fly');controller?.stopPreview();camera.position.copy(to.pos);controls.target.copy(to.target);},
    cancelFlight:()=>calls.push('cancel'),closeSheetsForRoute:()=>{cardOpen=false;calls.push('close-card');},openPanel:()=>{},
    onFrame:f=>frames.push(f),isMobile:()=>true,visibleRect:()=>({top:80,bottom:500,left:0,right:390,shiftX:0,shiftY:0})});
  controller.open('test');
  t.after(()=>{controller.close();dom.window.close();for(const [k,prior] of saved)prior?Object.defineProperty(globalThis,k,prior):delete globalThis[k];});
  let now = 0;
  return {controller,camera,controls,calls, get cardOpen(){return cardOpen;},set cardOpen(v){cardOpen=v;},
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

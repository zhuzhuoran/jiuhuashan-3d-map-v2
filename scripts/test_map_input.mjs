import assert from 'node:assert/strict';
import test from 'node:test';
import {JSDOM} from 'jsdom';
import {PerspectiveCamera} from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {createMapControls} from '../site/map-input.js';

// DOM bubbling and the real bundled OrbitControls run here. Pointer capture and
// touch metadata are supplied because jsdom does not implement touch hardware.
function fixture(t, legacy = false) {
  const dom = new JSDOM('<div id="stage"><canvas></canvas><div class="labels"><div class="maplabel"><button id="a"><span>化城寺</span></button></div><div class="maplabel"><button id="b">祇园寺</button></div></div></div>');
  const document = dom.window.document;
  const stage = document.querySelector('#stage'), canvas = document.querySelector('canvas');
  const a = document.querySelector('#a'), b = document.querySelector('#b');
  const capture = new Map();
  for (const el of [stage, canvas]) {
    Object.defineProperties(el, {clientWidth: {value: 390}, clientHeight: {value: 844}});
    el.getBoundingClientRect = () => ({left: 0, top: 0, width: 390, height: 844});
    el.setPointerCapture = id => capture.set(id, el);
    el.releasePointerCapture = id => capture.delete(id);
  }
  const camera = new PerspectiveCamera(43, 390 / 844, .7, 32000);
  camera.position.set(0, 200, 400);
  let labelTaps = 0, mapTaps = 0, clock = 100;
  a.onclick = b.onclick = () => { labelTaps++; };
  const controls = legacy ? new OrbitControls(camera, canvas) :
    createMapControls(camera, stage, () => { mapTaps++; });
  controls.zoomToCursor = true;
  controls.screenSpacePanning = false;
  camera.updateMatrixWorld();
  t.after(() => { controls.dispose(); dom.window.close(); });
  function emit(type, target, {id = 1, x = 100, y = 200, pointerType = 'touch', button = 0, detail = 0, elapsed = 16} = {}) {
    clock += elapsed;
    const event = new dom.window.MouseEvent(type, {bubbles: true, cancelable: true,
      clientX: x, clientY: y, button, buttons: type === 'pointerup' ? 0 : 1, detail});
    Object.defineProperties(event, {pointerId: {value: id}, pointerType: {value: pointerType}, timeStamp: {value: clock}});
    if (type === 'pointerdown' && pointerType === 'touch') capture.set(id, target);
    const recipient = type === 'pointerdown' || type === 'click' ? target : (capture.get(id) || target);
    recipient.dispatchEvent(event);
    camera.updateMatrixWorld(); // The renderer refreshes this between real input frames.
    if (type === 'pointerup' || type === 'pointercancel') capture.delete(id);
    return recipient;
  }
  return {stage, canvas, a, b, camera, controls, emit,
    taps: () => ({label: labelTaps, map: mapTaps})};
}

test('legacy canvas-only controls reproduce the label drag failure', t => {
  const f = fixture(t, true), before = f.camera.position.clone();
  f.emit('pointerdown', f.a);
  f.emit('pointermove', f.a, {x: 160, y: 240});
  f.emit('pointerup', f.a, {x: 160, y: 240});
  assert.equal(f.camera.position.distanceTo(before), 0);
});

test('system interruption cancels touch state and the next label tap succeeds', t => {
  const f = fixture(t), doc = f.stage.ownerDocument, win = doc.defaultView;
  f.emit('pointerdown', f.a, {id: 1});
  f.emit('pointerdown', f.b, {id: 2});
  win.dispatchEvent(new win.Event('blur'));
  f.emit('pointerup', f.a, {id: 1});
  f.emit('pointerdown', f.b, {id: 3});
  f.emit('pointerup', f.b, {id: 3});
  assert.deepEqual(f.taps(), {label: 1, map: 0});

  f.stage.setPointerCapture = () => { throw new win.DOMException('Interrupted', 'NotFoundError'); };
  f.emit('pointerdown', f.a, {id: 4});
  Object.defineProperty(doc, 'hidden', {value: true});
  doc.dispatchEvent(new win.Event('visibilitychange'));
  f.emit('pointerup', f.a, {id: 4});
  f.emit('pointerdown', f.stage, {id: 5});
  f.emit('pointerup', f.stage, {id: 5});
  assert.deepEqual(f.taps(), {label: 1, map: 1});
});

test('a single finger starting on label text rotates the camera without opening a card', t => {
  const f = fixture(t), before = f.camera.position.clone();
  f.emit('pointerdown', f.a.firstElementChild);
  f.emit('pointermove', f.a, {x: 160, y: 240});
  f.emit('pointerup', f.a, {x: 160, y: 240});
  assert.ok(f.camera.position.distanceTo(before) > 1);
  assert.deepEqual(f.taps(), {label: 0, map: 0});
});

for (const [first, second] of [['a', 'a'], ['a', 'b'], ['a', 'canvas'], ['canvas', 'a'], ['canvas', 'canvas']]) {
  test(`two-finger pan starting on ${first} + ${second} moves the target and opens no card`, t => {
    const f = fixture(t), before = f.controls.target.clone();
    f.emit('pointerdown', f[first], {id: 1, x: 100});
    f.emit('pointerdown', f[second], {id: 2, x: 180});
    f.emit('pointermove', f[first], {id: 1, x: 140, y: 230});
    assert.equal(f.emit('pointermove', f[second], {id: 2, x: 220, y: 230}), f.stage);
    f.emit('pointerup', f[first], {id: 1, x: 140, y: 230});
    f.emit('pointerup', f[second], {id: 2, x: 220, y: 230});
    assert.ok(f.controls.target.distanceTo(before) > 1);
    assert.deepEqual(f.taps(), {label: 0, map: 0});
  });
}

test('moving a label out of the scene does not interrupt the second finger', t => {
  const f = fixture(t), before = f.controls.target.clone();
  f.emit('pointerdown', f.a, {id: 1, x: 100});
  f.emit('pointerdown', f.b, {id: 2, x: 180});
  f.a.parentElement.remove();
  f.b.parentElement.remove();
  assert.equal(f.emit('pointermove', f.a, {id: 1, x: 140, y: 230}), f.stage);
  assert.equal(f.emit('pointermove', f.b, {id: 2, x: 220, y: 230}), f.stage);
  f.emit('pointerup', f.a, {id: 1, x: 140, y: 230});
  f.emit('pointerup', f.b, {id: 2, x: 220, y: 230});
  assert.ok(f.controls.target.distanceTo(before) > 1);
  assert.deepEqual(f.taps(), {label: 0, map: 0});
});

test('spreading two fingers on labels zooms in', t => {
  const f = fixture(t), before = f.camera.position.distanceTo(f.controls.target);
  f.emit('pointerdown', f.a, {id: 1, x: 100});
  f.emit('pointerdown', f.b, {id: 2, x: 180});
  f.emit('pointermove', f.a, {id: 1, x: 70});
  f.emit('pointermove', f.b, {id: 2, x: 210});
  f.emit('pointerup', f.a, {id: 1, x: 70});
  f.emit('pointerup', f.b, {id: 2, x: 210});
  assert.ok(f.camera.position.distanceTo(f.controls.target) < before * .85);
  assert.deepEqual(f.taps(), {label: 0, map: 0});
});

test('a label tap opens once after captured pointerup; compatibility clicks do not open twice', t => {
  const f = fixture(t);
  f.emit('pointerdown', f.a.firstElementChild);
  assert.equal(f.emit('pointerup', f.a), f.stage);
  f.emit('click', f.a, {detail: 1});
  f.emit('click', f.a, {detail: 0, pointerType: 'touch'});
  assert.deepEqual(f.taps(), {label: 1, map: 0});
  f.a.click(); // Keyboard / accessibility activation, with no pointer sequence.
  assert.deepEqual(f.taps(), {label: 2, map: 0});
});

test('a background tap still selects the map', t => {
  const f = fixture(t);
  f.emit('pointerdown', f.canvas);
  f.emit('pointerup', f.canvas);
  assert.deepEqual(f.taps(), {label: 0, map: 1});
});
test('a short tap keeps its place when label culling detaches the pressed pill', t => {
  const f = fixture(t);
  f.emit('pointerdown', f.a.firstElementChild);
  f.a.parentElement.remove();
  f.emit('pointerup', f.stage);
  assert.deepEqual(f.taps(), {label: 1, map: 0});
});

test('dragging away and returning to the starting point is not a tap', t => {
  const f = fixture(t);
  f.emit('pointerdown', f.a);
  f.emit('pointermove', f.a, {x: 140});
  f.emit('pointermove', f.a, {x: 100});
  f.emit('pointerup', f.a);
  f.emit('click', f.a, {detail: 1});
  assert.deepEqual(f.taps(), {label: 0, map: 0});
});

test('a second finger cancels selection even if neither finger moves', t => {
  const f = fixture(t);
  f.emit('pointerdown', f.a, {id: 1});
  f.emit('pointerdown', f.canvas, {id: 2, x: 180});
  f.emit('pointerup', f.canvas, {id: 2, x: 180});
  f.emit('pointerup', f.a, {id: 1});
  f.emit('click', f.a, {detail: 1});
  assert.deepEqual(f.taps(), {label: 0, map: 0});
});

test('cancelled touches do not select, and the next tap still works', t => {
  const f = fixture(t);
  f.emit('pointerdown', f.a);
  f.emit('pointercancel', f.a);
  f.emit('pointerup', f.a);
  assert.deepEqual(f.taps(), {label: 0, map: 0});
  f.emit('pointerdown', f.b, {id: 2});
  f.emit('pointerup', f.b, {id: 2});
  assert.deepEqual(f.taps(), {label: 1, map: 0});
});

test('long presses and secondary mouse clicks do not open a label card', t => {
  const f = fixture(t);
  f.emit('pointerdown', f.a);
  f.emit('pointerup', f.a, {elapsed: 700});
  f.emit('click', f.a, {detail: 1});
  f.emit('pointerdown', f.a, {pointerType: 'mouse', button: 2});
  f.emit('pointerup', f.a, {pointerType: 'mouse', button: 2});
  assert.deepEqual(f.taps(), {label: 0, map: 0});
});

test('only a deliberate drag or second finger takes camera ownership', t => {
  const f=fixture(t);let gestures=0;f.controls.addEventListener('gesturestart',()=>gestures++);
  f.emit('pointerdown',f.canvas);f.emit('pointermove',f.canvas,{x:103});f.emit('pointerup',f.canvas,{x:103});assert.equal(gestures,0);
  f.emit('pointerdown',f.canvas);f.emit('pointermove',f.canvas,{x:120});f.emit('pointermove',f.canvas,{x:145});f.emit('pointerup',f.canvas,{x:145});assert.equal(gestures,1);
  f.emit('pointerdown',f.canvas);f.emit('pointerdown',f.canvas,{id:2,x:180});assert.equal(gestures,2);
});

test('programmatic navigation clears touch inertia without changing the current pose', t => {
  const f=fixture(t);f.controls.enableDamping=true;
  f.emit('pointerdown',f.canvas);f.emit('pointermove',f.canvas,{x:180,y:240});f.emit('pointerup',f.canvas,{x:180,y:240});
  const position=f.camera.position.clone(),target=f.controls.target.clone();f.controls.stopMotion();
  for(let i=0;i<60;i++)f.controls.update();
  assert.ok(f.camera.position.distanceTo(position)<1e-8);assert.ok(f.controls.target.distanceTo(target)<1e-8);
});

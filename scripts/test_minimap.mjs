import test from 'node:test';
import assert from 'node:assert/strict';
import {createMinimap} from '../site/minimap.js';

test('nearby map shapes are drawn at device resolution and limited to the visible grid cells', t => {
  const canvases = [], width = 172;
  function makeCanvas() {
    const draws = [], fills = [], transforms = [];
    const methods = {
      drawImage(source) { draws.push(source); },
      setTransform(...args) { transforms.push(args); },
      fill() { fills.push(this.fillStyle); },
      measureText() { return {width: 10}; },
    };
    const context = new Proxy(methods, {get: (self, key) => self[key] ?? (() => {})});
    const canvas = {getContext: () => context, draws, fills, transforms};
    canvases.push(canvas);
    return canvas;
  }
  const ResizeObserver = class {observe() {}};
  const globals = {
    document: {createElement: makeCanvas}, devicePixelRatio: 2,
    window: {ResizeObserver}, ResizeObserver,
    ImageData: class {constructor(w, h) {this.data = new Uint8ClampedArray(w * h * 4);}},
  };
  const before = Object.fromEntries(Object.keys(globals).map(k => [k, globalThis[k]]));
  Object.assign(globalThis, globals);
  t.after(() => Object.assign(globalThis, before));

  const el = {style: {}, classList: {contains: () => true}, clientWidth: width, append() {}, addEventListener() {}};
  const rect = x => [[x, 0], [x + 12, 0], [x + 12, 12], [x, 12]];
  const map = createMinimap({el, W: 3000, D: 2000, height: () => 50, roads: [],
    buildings: [{ring: rect(12)}, {kind: 'temple', ring: rect(800)}]});
  const at = (x, reach = 20) => ({target: [x, 0], look: [0, 1], ground: [[x - reach, -5], [x + reach, -5], [x + reach, 5]]});
  map.update(at(0));
  const canvas = canvases[0];
  assert.equal(canvas.width, width * 2);
  assert.deepEqual(canvas.transforms.at(-1), [2, 0, 0, 2, 0, 0]);
  assert.ok(canvas.fills.includes('rgba(255,252,242,.92)'));
  assert.ok(!canvas.fills.includes('rgba(201,65,44,.75)'));
  assert.equal(canvas.draws.at(-1), canvases[1]);

  canvas.fills.length = 0;
  map.update(at(800));
  assert.ok(!canvas.fills.includes('rgba(255,252,242,.92)'));
  assert.ok(canvas.fills.includes('rgba(201,65,44,.75)'));

  canvas.fills.length = 0;
  map.update(at(0, 320));
  assert.notEqual(canvas.draws.at(-1), canvases[1]);
  assert.ok(!canvas.fills.includes('rgba(255,252,242,.92)'));
});

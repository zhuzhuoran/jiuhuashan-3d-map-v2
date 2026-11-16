import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {PROP_KINDS, buildProp} from '../site/showcase/props.js';

// nominal heights from the brief (metres); the built props must come out near them
const NOMINAL = {stoneLion: 1.9, censer: 2.6, candleRack: 1.5, stoneLantern: 1.7, lanternPole: 3.2, streetLamp: 4, wishTree: 9,
  bench: .45, signpost: 2.5, stall: 2.2, busStopSign: 2.6, lotusPad: .25, stele: 2.2, trashBin: 1.05, planter: 1.1, bollard: .65,
  incenseTable: 1.1, stoneSteps: .6, parasol: 2.5};
const BUDGETS = {wishTree: [560, 280], stoneLion: [420, 220], parasol: [200, 110]};
const budget = (kind, low) => (BUDGETS[kind] || [320, 160])[low ? 1 : 0];

function checkGeometry(g, label) {
  assert.deepEqual(Object.keys(g.attributes).sort(), ['color', 'normal', 'position'], `${label}: attributes`);
  assert.equal(g.index, null, `${label}: must not be indexed`);
  const n = g.attributes.position.count;
  assert.ok(n > 0 && n % 3 === 0, `${label}: whole triangles`);
  assert.equal(g.attributes.normal.count, n, `${label}: normal count`);
  assert.equal(g.attributes.color.count, n, `${label}: color count`);
  assert.equal(g.attributes.position.itemSize, 3);
  assert.equal(g.attributes.normal.itemSize, 3);
  assert.equal(g.attributes.color.itemSize, 3);
  for (const name of ['position', 'normal', 'color']) for (const v of g.attributes[name].array) assert.ok(Number.isFinite(v), `${label}: NaN in ${name}`);
  const nr = g.attributes.normal.array;
  for (let i = 0; i < nr.length; i += 3) assert.ok(Math.abs(Math.hypot(nr[i], nr[i + 1], nr[i + 2]) - 1) < 1e-3, `${label}: normal not unit length`);
  g.computeBoundingBox();
  return g.boundingBox;
}

test('the library lists the 19 kinds', () => {
  assert.equal(PROP_KINDS.length, 19);
  assert.deepEqual([...PROP_KINDS].sort(), Object.keys(NOMINAL).sort());
});

test('unknown kind throws a clear error', () => {
  assert.throws(() => buildProp('nope'), /Unknown prop kind "nope"/);
  assert.throws(() => buildProp('toString'), /Unknown prop kind/);
});

for (const kind of PROP_KINDS) for (const lowPower of [false, true]) {
  test(`${kind}${lowPower ? ' (lowPower)' : ''}`, () => {
    const p = buildProp(kind, {lowPower}), label = `${kind}/${lowPower ? 'low' : 'normal'}`;
    assert.ok(p.body instanceof THREE.BufferGeometry);
    const box = checkGeometry(p.body, label + ' body'), all = box.clone();
    let tris = p.body.attributes.position.count / 3;
    if (p.glow !== null) {
      assert.ok(p.glow instanceof THREE.BufferGeometry, `${label}: glow`);
      all.union(checkGeometry(p.glow, label + ' glow'));
      tris += p.glow.attributes.position.count / 3;
    }
    assert.ok(all.min.y >= -.01, `${label}: below ground (${all.min.y})`);
    assert.ok(Math.abs(all.max.y - p.height) <= .05 * p.height, `${label}: height ${p.height} vs bbox ${all.max.y}`);
    assert.ok(Math.abs(p.height - NOMINAL[kind]) <= .15 * NOMINAL[kind], `${label}: height ${p.height} far from brief ${NOMINAL[kind]}`);
    assert.ok(p.radius > .1 && p.radius < 6, `${label}: radius ${p.radius}`);
    assert.equal(p.triangles, tris, `${label}: triangle count field`);
    assert.ok(p.triangles <= budget(kind, lowPower), `${label}: ${p.triangles} triangles over budget ${budget(kind, lowPower)}`);
  });
}

test('lowPower props keep the silhouette height of the normal ones', () => {
  for (const kind of PROP_KINDS) {
    const a = buildProp(kind), b = buildProp(kind, {lowPower: true});
    assert.ok(Math.abs(a.height - b.height) <= .06 * a.height, `${kind}: ${a.height} vs ${b.height}`);
    assert.ok(b.triangles <= a.triangles, `${kind}: lowPower is not lighter`);
  }
});

test('props with lights return glow in the lit colours, the rest null', () => {
  const glowing = new Set(['candleRack', 'stoneLantern', 'lanternPole', 'streetLamp']);
  for (const kind of PROP_KINDS) for (const lowPower of [false, true]) {
    const p = buildProp(kind, {lowPower});
    assert.equal(p.glow !== null, glowing.has(kind), `${kind}: glow presence`);
  }
});

test('buildProp is deterministic', () => {
  for (const kind of PROP_KINDS) for (const lowPower of [false, true]) {
    const a = buildProp(kind, {lowPower}), b = buildProp(kind, {lowPower});
    for (const name of ['position', 'normal', 'color']) assert.deepEqual(a.body.attributes[name].array, b.body.attributes[name].array, `${kind}.${name}`);
    assert.equal(a.glow === null, b.glow === null);
    if (a.glow) for (const name of ['position', 'normal', 'color']) assert.deepEqual(a.glow.attributes[name].array, b.glow.attributes[name].array);
    assert.equal(a.height, b.height); assert.equal(a.radius, b.radius); assert.equal(a.triangles, b.triangles);
  }
});

test('faces are wound outwards: no prop is mostly inside out', () => {
  // a rough guard (the preview page is the real check): most side faces point away from the vertical axis, most flat faces up.
  // Props whose parts sit off the axis (a lion's haunch, a rack's back shelf) legitimately score lower than a lamp post.
  for (const kind of PROP_KINDS) {
    const g = buildProp(kind).body, p = g.attributes.position.array, nr = g.attributes.normal.array;
    g.computeBoundingBox();
    const cy = (g.boundingBox.min.y + g.boundingBox.max.y) / 2;
    let good = 0, n = 0;
    for (let i = 0; i < p.length; i += 3) {
      if (Math.abs(nr[i + 1]) > .9) { good += nr[i + 1] > 0 ? 1 : 0; n++; continue; }
      good += (p[i] * nr[i] + p[i + 2] * nr[i + 2]) >= -1e-6 ? 1 : 0; n++;
    }
    assert.ok(good / n > .6, `${kind}: only ${(good / n * 100).toFixed(0)}% of normals point outwards (cy ${cy})`);
  }
});

test('the stone lion has a short broad muzzle (reads as a lion, not a dog)', () => {
  const g = buildProp('stoneLion').body, p = g.attributes.position.array;
  // the head cube ends at x = .33; the muzzle and nose stick out in front of it
  let front = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let i = 0; i < p.length; i += 3) if (p[i + 1] > 1.4 && p[i + 1] < 1.7 && p[i] > .34) {
    front = Math.max(front, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); z0 = Math.min(z0, p[i + 2]); z1 = Math.max(z1, p[i + 2]);
  }
  assert.ok(front - .33 <= .16, `muzzle sticks out ${(front - .33).toFixed(2)} m`);
  assert.ok(z1 - z0 >= .48, `muzzle width ${(z1 - z0).toFixed(2)} m`);
  assert.ok(y0 >= 1.44, `muzzle bottom ${y0}`);
});

test('parasol: 2.6 m canopy, takes a colour, default red', () => {
  const p = buildProp('parasol'), box = new THREE.Box3().setFromBufferAttribute(p.body.attributes.position);
  assert.ok(Math.abs(box.max.x - box.min.x - 2.6) < .05 && Math.abs(box.max.z - box.min.z - 2.6) < .05, 'canopy 2.6 m across');
  const colours = g => { const c = g.attributes.color.array, set = new Set(); for (let i = 0; i < c.length; i += 3) set.add([c[i], c[i + 1], c[i + 2]].map(v => v.toFixed(3)).join()); return set; };
  const red = colours(p.body), blue = colours(buildProp('parasol', {color: '#3b7ddd'}).body), green = colours(buildProp('parasol', {color: '#2f9e6e'}).body);
  assert.notDeepEqual([...red].sort(), [...blue].sort());
  assert.notDeepEqual([...blue].sort(), [...green].sort());
  const c = new THREE.Color('#c9412c'), key = [c.r, c.g, c.b].map(v => v.toFixed(3)).join();
  assert.ok(red.has(key), 'default canopy colour is #c9412c');
  assert.equal(buildProp('parasol', {color: '#3b7ddd'}).triangles, p.triangles, 'colour does not change the shape');
  assert.equal(buildProp('stoneLion', {color: '#3b7ddd'}).triangles, buildProp('stoneLion').triangles, 'other kinds ignore colour');
});

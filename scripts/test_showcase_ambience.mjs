import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {AMBIENCE_KINDS, createSmoke, createFlags, createKoi, createRipples, createBirds, createPigeons} from '../site/showcase/ambience.js';

test('still pigeons recompute both meshes from their original ground height', () => {
 const effect = createPigeons({area: [[0,0],[20,0],[20,20],[0,20]], ok: () => true,
   groundY: () => 900, count: 8, reducedMotion: true});
 let scale = 1;
 const transform = y => 100 + (y - 100) * scale;
 for (scale of [.625, 1.125, 1]) {
   effect.setExaggeration(transform);
   for (const mesh of effect.object.children) for (let i=0;i<mesh.count;i++)
     assert.equal(mesh.instanceMatrix.array[i*16+13],transform(900));
 }
});

// An irregular 30 x 18 m pond, deliberately concave on one side.
const RING = [[-15, -6], [-9, -9], [0, -7], [8, -9], [15, -4], [14, 5], [6, 9], [0, 4], [-7, 9], [-14, 6]];
const LEVEL = 10;
function inRing(ring, x, z) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, zi] = ring[i], [xj, zj] = ring[j];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
const distToRing = (ring, x, z) => {
  let best = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, az] = ring[j], [bx, bz] = ring[i], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
};
const mat = (hex, more) => new THREE.MeshLambertMaterial({color: hex, ...more});
const SOURCES = [{x: 0, y: 1, z: 0}, {x: 3, y: 1, z: 0, scale: 1.5}];
const POLES = [{x: 0, y: 0, z: 0}, {x: 5, y: 0, z: 1, yaw: 1, height: 8, colors: ['#ff0000', '#00ff00']}, {x: 9, y: 0, z: 2, yaw: 3}];
// the plaza for the pigeons: a 40 x 30 m rectangle with a 6 x 6 m block (a house) and a 3 m round pond in it
const AREA = [[-20, -15], [20, -15], [20, 15], [-20, 15]];
const OK = (x, z) => x > -19.5 && x < 19.5 && z > -14.5 && z < 14.5 && !(x > 4 && x < 10 && z > -3 && z < 3) && Math.hypot(x + 8, z - 5) > 3;
const make = {
  smoke: o => createSmoke({sources: SOURCES, ...o}),
  flags: o => createFlags({poles: POLES, material: mat, ...o}),
  koi: o => createKoi({ring: RING, level: LEVEL, ...o}),
  ripples: o => createRipples({ring: RING, level: LEVEL, ...o}),
  birds: o => createBirds({center: {x: 0, y: 5, z: 0}, ...o}),
  pigeons: o => createPigeons({area: AREA, ok: OK, groundY: () => 10, hubs: [{x: -5, z: 0, s: 4}, {x: 8, z: 8, s: 3, w: .5}], material: mat, ...o}),
};
const LIMITS = {smoke: 1, flags: 2, koi: 2, ripples: 1, birds: 1, pigeons: 2};
const instanced = fx => { const l = []; fx.object.traverse(o => { if (o.isInstancedMesh) l.push(o); }); return l; };
const allFinite = arr => { for (let i = 0; i < arr.length; i++) if (!Number.isFinite(arr[i])) return false; return true; };

test('kinds list', () => assert.deepEqual(AMBIENCE_KINDS, ['smoke', 'flags', 'koi', 'ripples', 'birds', 'pigeons']));

for (const kind of AMBIENCE_KINDS) {
  test(`${kind}: documented shape and draw call budget`, () => {
    for (const lowPower of [false, true]) {
      const fx = make[kind]({lowPower});
      assert.ok(fx.object instanceof THREE.Object3D);
      assert.equal(typeof fx.update, 'function'); assert.equal(typeof fx.setDusk, 'function');
      assert.ok(fx.triangles > 0 && Number.isFinite(fx.triangles));
      assert.ok(fx.drawCalls >= 1 && fx.drawCalls <= LIMITS[kind]);
      let meshes = 0; fx.object.traverse(o => { if (o.isMesh) meshes++; });
      assert.equal(meshes, fx.drawCalls);
      fx.setDusk(0); fx.setDusk(1); fx.update(1000, 16.7);
    }
  });
  test(`${kind}: empty input does not throw`, () => {
    const o = {smoke: {sources: []}, flags: {poles: []}, koi: {count: 0}, ripples: {count: 0}, birds: {count: 0}, pigeons: {count: 0}}[kind];
    const fx = ({smoke: createSmoke, flags: createFlags, koi: p => createKoi({ring: RING, level: LEVEL, ...p}),
      ripples: p => createRipples({ring: RING, level: LEVEL, ...p}), birds: createBirds, pigeons: p => createPigeons({area: AREA, ok: OK, ...p})})[kind](o);
    fx.update(0, 16); fx.setDusk(.5);
    assert.equal(fx.drawCalls, 0);
  });
  test(`${kind}: reducedMotion leaves instance matrices unchanged`, () => {
    const fx = make[kind]({reducedMotion: true});
    const before = instanced(fx).map(m => Float32Array.from(m.instanceMatrix.array));
    for (let t = 0; t < 300; t++) fx.update(t * 16.7, 16.7);
    instanced(fx).forEach((m, i) => assert.deepEqual(Array.from(m.instanceMatrix.array), Array.from(before[i])));
  });
}

for (const dt of [16.7, 100]) {
  test(`no NaN over 60 s at dt=${dt}; koi and ripples stay in the pond, pigeons on the ground`, () => {
    const fxs = AMBIENCE_KINDS.map(k => [k, make[k]({})]);
    const steps = Math.round(60000 / dt);
    let now = 0;
    for (let s = 0; s < steps; s++) {
      now += dt;
      for (const [kind, fx] of fxs) {
        fx.update(now, dt);
        if (s % 7 && s !== steps - 1) continue;
        for (const m of instanced(fx)) {
          assert.ok(allFinite(m.instanceMatrix.array), `${kind} matrix NaN at step ${s}`);
          if (kind === 'koi' && m.name === 'koi') for (let i = 0; i < m.count; i++) {
            const x = m.instanceMatrix.array[i * 16 + 12], y = m.instanceMatrix.array[i * 16 + 13], z = m.instanceMatrix.array[i * 16 + 14];
            assert.ok(inRing(RING, x, z), `koi ${i} left the pond at step ${s}`);
            assert.ok(distToRing(RING, x, z) >= .6 - 1e-6, `koi ${i} within 0.6 m of the bank at step ${s}`);
            assert.ok(Math.abs(y - (LEVEL + .03)) < 1e-6);
          }
          if (kind === 'pigeons' && m.name === 'pigeons') for (let i = 0; i < m.count; i++) {
            const a = m.instanceMatrix.array, fly = m.geometry.attributes.aFly.array[i];
            if (a[i * 16] === 0) continue;   // hidden
            if (fly === 0) {   // on the ground: on the paved ground, never in the block or the pond, on the paving
              assert.ok(OK(a[i * 16 + 12], a[i * 16 + 14]), `pigeon ${i} stands at ${a[i * 16 + 12].toFixed(2)}, ${a[i * 16 + 14].toFixed(2)} at step ${s}`);
              assert.ok(Math.abs(a[i * 16 + 13] - 10) < .02, 'pigeon height');
            } else assert.ok(a[i * 16 + 13] >= 10 && a[i * 16 + 13] < 10 + 13, 'a flying pigeon stays low');
          }
          if (kind === 'ripples') for (let i = 0; i < m.count; i++) {
            const a = m.instanceMatrix.array, r = a[i * 16];
            if (r === 0) continue;
            assert.ok(inRing(RING, a[i * 16 + 12], a[i * 16 + 14]));
            assert.ok(distToRing(RING, a[i * 16 + 12], a[i * 16 + 14]) >= r - 1e-6, `ripple ${i} crosses the bank`);
            assert.ok(Math.abs(a[i * 16 + 13] - (LEVEL + .02)) < 1e-6 && r <= 1.2 + 1e-6);
          }
        }
      }
    }
    for (const [kind, fx] of fxs) fx.object.traverse(o => { if (o.isMesh) for (const a of Object.values(o.geometry.attributes)) assert.ok(allFinite(a.array), `${kind} attribute NaN`); });
  });
}

test('koi keep to a small pond and to an odd ring', () => {
  const ring = [[0, 0], [8, 1], [9, 6], [2, 7]];
  const fx = createKoi({ring, level: 0, count: 14}), m = instanced(fx)[0];
  for (let s = 0; s < 3600; s++) fx.update(s * 16.7, 16.7);
  for (let i = 0; i < m.count; i++) assert.ok(inRing(ring, m.instanceMatrix.array[i * 16 + 12], m.instanceMatrix.array[i * 16 + 14]));
});

test('lowPower reduces koi and puffs', () => {
  assert.ok(make.koi({lowPower: true}).triangles < make.koi({}).triangles);
  assert.ok(make.smoke({lowPower: true}).triangles < make.smoke({}).triangles);
});

test('birds roost at dusk', () => {
  const fx = createBirds({center: {x: 0, y: 0, z: 0}}), mesh = instanced(fx)[0];
  fx.setDusk(.3); assert.equal(mesh.visible, true);
  fx.setDusk(1); assert.equal(mesh.visible, false);
  fx.setDusk(0); assert.equal(mesh.visible, true);
});

const pigeons = o => { const fx = make.pigeons(o), mesh = instanced(fx).find(m => m.name === 'pigeons'); return {fx, mesh, marks: instanced(fx).find(m => m.name === 'pigeon-marks'), fly: mesh.geometry.attributes.aFly.array}; };

test('pigeons: 130 on desktops, 55 on lowPower, two draw calls, standing where allowed, thickest round the hubs', () => {
  for (const [lowPower, n] of [[false, 130], [true, 55]]) {
    const {fx, mesh, marks} = pigeons({lowPower});
    assert.equal(mesh.count, n); assert.equal(marks.count, n); assert.equal(fx.drawCalls, 2); assert.equal(fx.count, n);
    assert.equal(instanced(fx).length, 2);
    const a = mesh.instanceMatrix.array;
    for (let i = 0; i < n; i++) assert.ok(OK(a[i * 16 + 12], a[i * 16 + 14]), 'standing on the paving');
    assert.deepEqual(Array.from(marks.instanceMatrix.array), Array.from(a), 'both meshes share the poses');
  }
  const {mesh} = pigeons({}), a = mesh.instanceMatrix.array;
  let near = 0; for (let i = 0; i < mesh.count; i++) if (Math.hypot(a[i * 16 + 12] + 5, a[i * 16 + 14]) < 8) near++;
  assert.ok(near / mesh.count > .35, `a crowd round the first hub: ${near} of ${mesh.count}`);   // 8 m radius is 20 % of the plaza's area
  assert.ok(pigeons({lowPower: true}).fx.triangles < pigeons({}).fx.triangles * .5);
});

test('pigeons: white 45 %, grey 35 %, black 15 %, brown-and-white 5 %, drawn 2.4 times larger than the 0.3 m bird', () => {
  const {mesh, marks} = pigeons({}), n = mesh.count, bodyC = mesh.instanceColor.array, markC = marks.instanceColor.array;
  const tally = {white: 0, grey: 0, black: 0, brown: 0};
  for (let i = 0; i < n; i++) {
    const r = bodyC[i * 3], g = bodyC[i * 3 + 1], b = bodyC[i * 3 + 2], mr = markC[i * 3], mg = markC[i * 3 + 1], mb = markC[i * 3 + 2], lum = (r + g + b) / 3, mlum = (mr + mg + mb) / 3;
    if (lum > .7 && mlum > .7) tally.white++; else if (lum > .7) tally.brown++; else if (lum < .15) tally.black++; else tally.grey++;
    if (tally.grey && lum > .15 && lum <= .7) assert.ok(mlum < lum, 'a grey bird has a darker head and wing bars');
  }
  assert.ok(Math.abs(tally.white - .45 * n) <= 3 && Math.abs(tally.grey - .35 * n) <= 3 && Math.abs(tally.black - .15 * n) <= 3 && Math.abs(tally.brown - .05 * n) <= 3, JSON.stringify(tally));
  const m = new THREE.Matrix4().fromArray(mesh.instanceMatrix.array, 0), s = new THREE.Vector3().setFromMatrixScale(m);
  assert.ok(Math.abs(s.x - 2.4) < 1e-6);
  const box = new THREE.Box3().setFromBufferAttribute(mesh.geometry.attributes.position);
  assert.ok(box.max.x - box.min.x >= .27 && box.max.x - box.min.x <= .34, 'a bird about 0.3 m long: ' + (box.max.x - box.min.x));
});

test('pigeons peck: heads dip about every second or two, each on its own phase, and nobody leaves the paving', () => {
  const {fx, mesh} = pigeons({}), n = mesh.count, a = mesh.instanceMatrix.array, pitch = new Float64Array(n * 600), start = Array.from(a);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), e = new THREE.Euler();
  for (let t = 0; t < 600; t++) {
    fx.update(1000 + t * 50, 50);
    for (let i = 0; i < n; i++) { m.fromArray(a, i * 16).decompose(p, q, s); e.setFromQuaternion(q, 'YZX'); pitch[t * n + i] = e.z; }
  }
  let dipping = 0, phases = new Set();
  for (let i = 0; i < n; i++) {
    let dips = 0, was = false, first = -1;
    for (let t = 0; t < 600; t++) { const d = pitch[t * n + i] < -.3; if (d && !was) { dips++; if (first < 0) first = t; } was = d; }
    if (dips >= 8) dipping++;
    if (first >= 0) phases.add(first % 40);
  }
  assert.ok(dipping > n * .4, `${dipping} of ${n} birds dipped 8 times or more in 30 s`);
  assert.ok(phases.size >= 15, 'dips are spread over many phases: ' + phases.size);
  assert.notDeepEqual(Array.from(a), start);
});

test('pigeons: every 20-40 s a group of 15-25 lifts off together, circles 6-12 m up and lands near where it started', () => {
  const {fx, mesh, fly} = pigeons({}), n = mesh.count, a = mesh.instanceMatrix.array, home = []; 
  for (let i = 0; i < n; i++) home.push([a[i * 16 + 12], a[i * 16 + 14]]);
  let now = 0, prev = 0, flocks = [], lastStart = -1, maxAlt = 0, minAltWhileFlying = Infinity;
  const ever = new Set(), peak = {c: 0};
  for (let t = 0; t < 130 * 60; t++) {   // 130 s at 60 fps
    now += 16.7; fx.update(now, 16.7);
    const f = fx.flying();
    if (f > 0 && prev === 0) { lastStart = now; flocks.push({at: now / 1000, size: f}); }
    if (f > 0) { peak.c = Math.max(peak.c, f); for (let i = 0; i < n; i++) if (fly[i]) { ever.add(i); const y = a[i * 16 + 13] - 10; maxAlt = Math.max(maxAlt, y); } }
    prev = f;
  }
  assert.ok(flocks.length >= 3 && flocks.length <= 7, 'flocks in 130 s: ' + flocks.length);
  for (let k = 1; k < flocks.length; k++) { const gap = flocks[k].at - flocks[k - 1].at; assert.ok(gap >= 20 && gap <= 52, 'gap ' + gap.toFixed(1) + ' s (flight time included)'); }
  assert.ok(peak.c >= 15 && peak.c <= 25, 'a group of ' + peak.c);
  assert.ok(maxAlt >= 6 && maxAlt <= 13, 'peak height ' + maxAlt.toFixed(1));
  // after the flights, birds that flew are back on their own spot: let everything land and compare with the start
  for (let t = 0; t < 20 * 60 && fx.flying() > 0; t++) { now += 16.7; fx.update(now, 16.7); }
  assert.equal(fx.flying(), 0);
  let near = 0, moved = 0; for (const i of ever) { const d = Math.hypot(a[i * 16 + 12] - home[i][0], a[i * 16 + 14] - home[i][1]); if (d < 2.1) near++; moved++; }
  assert.equal(near, moved, 'every bird that flew landed within 2 m of where it started');
  assert.ok(ever.size >= 15);
});

test('pigeons: at dusk nobody flies and about half are hidden; reducedMotion places them and keeps them still', () => {
  const {fx, mesh} = pigeons({}), n = mesh.count, a = mesh.instanceMatrix.array;
  fx.setDusk(.9);
  let hidden = 0; for (let i = 0; i < n; i++) if (a[i * 16] === 0) hidden++;
  assert.ok(hidden >= n * .35 && hidden <= n * .65, hidden + ' hidden');
  let now = 0; for (let t = 0; t < 120 * 60; t++) { now += 16.7; fx.update(now, 16.7); assert.equal(fx.flying(), 0, 'no flight at dusk'); }
  fx.setDusk(.6); hidden = 0; for (let i = 0; i < n; i++) if (a[i * 16] === 0) hidden++;
  assert.equal(hidden, 0);
  const still = pigeons({reducedMotion: true}), before = Array.from(still.mesh.instanceMatrix.array);
  for (let t = 0; t < 120 * 60; t++) still.fx.update(t * 16.7, 16.7);
  assert.deepEqual(Array.from(still.mesh.instanceMatrix.array), before); assert.equal(still.fx.flying(), 0);
  assert.ok(before.every(Number.isFinite));
});

test('pigeons: a plaza with no room for them does not throw', () => {
  const fx = createPigeons({area: AREA, ok: () => false, count: 20});
  fx.update(0, 16); fx.setDusk(1); assert.ok(fx.drawCalls === 2 || fx.drawCalls === 0);
  assert.equal(createPigeons({}).drawCalls, 0);
});

// ---- several spots: the effects are built per spot, so every one must be self-contained and independent ----
test('two spots far apart each get their own effects: separate objects, own state, nothing shared (the dusk and the clock of one never reach the other)', () => {
  const a = createSmoke({sources: [{x: 0, y: 1, z: 0}]}), b = createSmoke({sources: [{x: 3000, y: 6.5, z: -900, scale: 1.4}]});
  assert.notEqual(a.object, b.object);
  const uni = fx => instanced(fx)[0].material.uniforms;
  a.update(9000, 16); a.setDusk(1);
  assert.equal(uni(a).uTime.value, 9); assert.equal(uni(a).uDusk.value, 1);
  assert.equal(uni(b).uTime.value, 2.2, 'the other spot\'s smoke has not moved'); assert.equal(uni(b).uDusk.value, 0);
  const m = instanced(b)[0], e = m.instanceMatrix.array;
  assert.deepEqual([e[12], e[13], e[14]], [3000, 6.5, -900], 'a source keeps its own place and height (on a terrace, at a censer\'s top)');
  const f1 = createFlags({poles: POLES, material: mat}), f2 = createFlags({poles: POLES.slice(0, 1), material: mat});
  f1.update(5000, 16); assert.notEqual(f1.triangles, f2.triangles);
  // reducedMotion effects are built still and never change
  const still = createSmoke({sources: SOURCES, reducedMotion: true}); still.update(50000, 16); assert.equal(instanced(still)[0].material.uniforms.uTime.value, 2.2);
});

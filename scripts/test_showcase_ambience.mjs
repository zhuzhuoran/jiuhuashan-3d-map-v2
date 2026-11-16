import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {AMBIENCE_KINDS, createSmoke, createFlags, createKoi, createRipples, createBirds} from '../site/showcase/ambience.js';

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
const make = {
  smoke: o => createSmoke({sources: SOURCES, ...o}),
  flags: o => createFlags({poles: POLES, material: mat, ...o}),
  koi: o => createKoi({ring: RING, level: LEVEL, ...o}),
  ripples: o => createRipples({ring: RING, level: LEVEL, ...o}),
  birds: o => createBirds({center: {x: 0, y: 5, z: 0}, ...o}),
};
const LIMITS = {smoke: 1, flags: 2, koi: 2, ripples: 1, birds: 1};
const instanced = fx => { const l = []; fx.object.traverse(o => { if (o.isInstancedMesh) l.push(o); }); return l; };
const allFinite = arr => { for (let i = 0; i < arr.length; i++) if (!Number.isFinite(arr[i])) return false; return true; };

test('kinds list', () => assert.deepEqual(AMBIENCE_KINDS, ['smoke', 'flags', 'koi', 'ripples', 'birds']));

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
    const o = {smoke: {sources: []}, flags: {poles: []}, koi: {count: 0}, ripples: {count: 0}, birds: {count: 0}}[kind];
    const fx = ({smoke: createSmoke, flags: createFlags, koi: p => createKoi({ring: RING, level: LEVEL, ...p}),
      ripples: p => createRipples({ring: RING, level: LEVEL, ...p}), birds: createBirds})[kind](o);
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
  test(`no NaN over 60 s at dt=${dt}; koi and ripples stay in the pond`, () => {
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

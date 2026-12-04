import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createStreetLife} from '../site/street-life.js';

// A small synthetic town: an L-shaped primary (dead end at its west end) joined to a tertiary, which runs into a dead-end
// residential spur; a service road too narrow for traffic; two footpaths (one of them steps); houses, a temple, a car
// park and a plaza. Heights slope so vehicles have to follow h.
const ground = (x, z) => 100 + .04 * x + .02 * z;
function line(kind, width, corners, step = 4) {
  const pts = [];
  for (let i = 0; i < corners.length - 1; i++) {
    const [x0, z0] = corners[i], [x1, z1] = corners[i + 1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / step));
    for (let k = i ? 1 : 0; k <= n; k++) pts.push([x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n]);
  }
  return {kind, width, bridge: false, pts, h: pts.map(([x, z]) => ground(x, z) + .3)};
}
const square = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const ROADS = [
  line('primary', 6.5, [[0, 0], [600, 0], [600, 600]]),
  line('tertiary', 4.6, [[600, 600], [300, 600]]),
  line('residential', 4, [[300, 600], [300, 400]]),
  line('service', 3.4, [[100, 0], [100, -100]]),
  line('footway', 2.2, [[50, 50], [250, 50], [250, 250]]),
  line('steps', 2.4, [[400, 100], [400, 300]]),
  {kind: 'footway', width: 2, pts: [[5, 5]], h: [1]}, // degenerate, must be ignored
];
const RES = 2, PARK = square(100, 120, 160, 170), PLAZA = square(300, 100, 340, 140);
const BUILDINGS = [];
for (let i = 0; i < 12; i++) { const x = 120 + (i % 4) * 14, z = 70 + Math.floor(i / 4) * 14; BUILDINGS.push({rectCenter: [x + 4, z + 4], ring: square(x, z, x + 8, z + 8)}); }
BUILDINGS.push({rectCenter: [320, 120], ring: square(315, 115, 325, 125)}); // a hall in the plaza
const OPTS = {
  roads: ROADS, buildings: BUILDINGS, heightAt: ground,
  places: [{x: 260, z: 260, category: 'temple', n: '化城寺'}, {x: 500, z: 500, category: 'view', n: 'x'}],
  areas: [{kind: 'parking', ring: PARK}, {kind: 'plaza', ring: PLAZA}, {kind: 'wood', ring: square(0, 0, 10, 10)}],
};
const make = (extra = {}) => createStreetLife({parent: new THREE.Group(), material: (c, o) => new THREE.MeshBasicMaterial({color: c, ...o}), ...OPTS, ...extra});
const run = (life, seconds, distance = 400, step = 50, t0 = 0) => { for (let t = step; t <= seconds * 1000; t += step) life.update(t0 + t, step, distance); };
const snap = life => JSON.stringify([...life.debug.vehicles, ...life.debug.walkers, ...life.debug.standers, ...life.debug.parked].map(f => [f.x, f.y, f.z].map(v => +v.toFixed(4))));
const matrices = life => life.debug.meshes.filter(Boolean).map(m => Array.from(m.attr.array));
test('twenty height round trips preserve all instance matrices exactly', () => {
  const life = make({reducedMotion: true});
  const initial = matrices(life);
  let scale = 1;
  const transform = y => 114.5 + (y - 114.5) * scale;
  for (let i = 0; i < 20; i++) for (scale of [.625, 1.125, 1]) life.setExaggeration(transform);
  assert.deepEqual(matrices(life), initial);
});
function nearest(r, x, z) { // distance from (x, z) to a road's polyline, and the road height there
  let best = Infinity, h = 0;
  for (let i = 0; i < r.pts.length - 1; i++) {
    const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const t = l2 ? Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / l2)) : 0, d = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (d < best) { best = d; h = r.h[i] + (r.h[i + 1] - r.h[i]) * t; }
  }
  return {d: best, h};
}
const inRing = (ring, x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };

test('counts stay within the limits, are deterministic, and shrink on low power', () => {
  const a = make(), b = make(), low = make({lowPower: true}), c = a.counts;
  assert.ok(c.walkers > 0 && c.walkers <= 170, `walkers ${c.walkers}`);
  assert.ok(c.standers > 0 && c.standers <= 16 * 4, `standers ${c.standers}`);
  assert.ok(c.buses > 0 && c.buses <= 14, `buses ${c.buses}`);
  assert.ok(c.cars > 0 && c.cars <= 30, `cars ${c.cars}`);
  assert.ok(c.parked > 0 && c.parked <= 90, `parked ${c.parked}`);
  assert.deepEqual(a.counts, b.counts); assert.equal(snap(a), snap(b));
  run(a, 5); run(b, 5); assert.equal(snap(a), snap(b), 'same seed, same simulation');
  assert.notEqual(snap(make({seed: 7})), snap(make()));
  for (const k of Object.keys(c)) assert.ok(low.counts[k] <= c[k] && (c[k] < 3 || low.counts[k] < c[k]), `lowPower ${k}: ${low.counts[k]} vs ${c[k]}`);
  // the narrow service road never carries traffic, and buses start on primary / tertiary only
  for (const v of a.debug.vehicles) assert.notEqual(v.road.kind, 'service');
  const groups = a.debug.meshes.filter(Boolean).length; assert.ok(groups <= 6);
});

test('only the parked-car instances cast shadows, with invalidation on visibility and scale changes', () => {
  const life = make(), casters = life.group.children.filter(mesh => mesh.castShadow);
  assert.equal(casters.length, 2);
  assert.ok(casters.every(mesh => mesh.count === life.counts.parked));
  assert.equal(life.update(0, 16, 400), false);
  assert.equal(life.update(16, 16, 1200), true);
  assert.equal(life.update(32, 16, 1200), false);
  assert.equal(life.update(48, 16, 6000), true);
  assert.ok(casters.every(mesh => !mesh.visible));
  assert.equal(life.update(64, 16, 1200), true);
  assert.equal(life.setVisible(false), true);
  assert.equal(life.setVisible(false), false);
});

test('traffic stays on its lane, follows the road height, keeps its distance, and uses junctions and dead ends', () => {
  const life = make(), V = life.debug.vehicles;
  let minGap = Infinity;
  for (let t = 50; t <= 120000; t += 50) {
    life.update(t, 50, 400);
    if (t % 1000) continue;
    for (const v of V) {
      const r = ROADS[v.road.i], n = nearest(r, v.x, v.z);
      assert.ok(n.d <= v.road.lane + .5, `vehicle ${n.d.toFixed(2)} m off ${r.kind}`);
      assert.ok(Math.abs(v.y - n.h) <= .3, `height ${v.y} vs ${n.h}`);
    }
    for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++)
      if (V[i].road === V[j].road && V[i].dir === V[j].dir) minGap = Math.min(minGap, Math.abs(V[i].s - V[j].s));
  }
  assert.ok(minGap >= 3, `closest same-lane pair ${minGap.toFixed(2)} m`);
  for (const v of V) assert.ok(v.travelled > 100, `vehicle travelled only ${v.travelled.toFixed(1)} m`);
  assert.ok(V.some(v => v.roadChanges > 0), 'someone turned at a junction');
  assert.ok(V.some(v => v.lastUturnRoad === RES || (v.uturns > 0 && v.road.i === RES)), 'someone turned round at the dead end of the spur');
});

test('walkers keep to their path and range, standers stay put, parked cars are in the car park', () => {
  const life = make(), W = life.debug.walkers, start = W.map(w => w.s);
  life.update(0, 0, 400); // the stander circles widen with the figures' scale, so read them at the test distance
  const standers = life.debug.standers.map(f => [f.x, f.z]);
  run(life, 120);
  W.forEach((w, i) => {
    const r = ROADS[w.road.i];
    assert.ok(Math.abs(w.offset) <= r.width / 2, `offset ${w.offset} on ${r.kind}`);
    assert.ok(nearest(r, w.x, w.z).d <= r.width / 2 + 1e-6, 'walker off its path');
    assert.ok(w.s >= w.sMin - 1e-9 && w.s <= w.sMax + 1e-9, 'walker beyond its turn points');
    assert.ok(Math.abs(w.s - start[i]) <= 260 + 1, 'walker beyond its range');
    assert.ok(w.sMax - w.sMin <= 520 + 1);
  });
  assert.ok(W.some((w, i) => Math.abs(w.s - start[i]) > 5), 'walkers move');
  life.debug.standers.forEach((f, i) => { assert.equal(f.x, standers[i][0]); assert.equal(f.z, standers[i][1]); });
  for (const f of life.debug.parked) assert.ok(inRing(PARK, f.x, f.z));
  // monks are a minority
  const monks = life.debug.meshes[2] ? life.debug.meshes[2].tinted.count : 0;
  assert.ok(monks < life.counts.walkers * .5);
});

test('far away, hidden or reduced motion: nothing is drawn or nothing moves', () => {
  const life = make(); run(life, 2);
  const before = snap(life);
  run(life, 5, 6000, 50, 2000);
  for (const m of life.debug.meshes.filter(Boolean)) assert.equal(m.tinted.visible || m.fixed.visible, false);
  assert.equal(snap(life), before, 'frozen while too far to see');
  // between the two thresholds, people go and vehicles stay
  life.update(8000, 50, 3000);
  assert.equal(life.debug.meshes[3].tinted.visible, true); assert.equal(life.debug.meshes[0].tinted.visible, false);
  const mid = snap(life);
  life.setVisible(false); run(life, 5, 400, 50, 9000);
  assert.equal(life.group.visible, false); assert.equal(snap(life), mid, 'frozen while hidden');
  life.setVisible(true); run(life, 1, 400, 50, 15000); assert.notEqual(snap(life), mid, 'resumes when shown');

  const still = make({reducedMotion: true}); still.update(0, 16, 400);
  const pos = snap(still), mats = matrices(still);
  run(still, 10, 400);
  assert.equal(snap(still), pos); assert.deepEqual(matrices(still), mats);
  still.update(11000, 16, 1200); assert.notDeepEqual(matrices(still), mats, 'rescaled when the camera pulls back');
});

test('instance matrices are finite', () => {
  for (const life of [make(), make({lowPower: true}), make({reducedMotion: true})]) {
    run(life, 30, 900);
    for (const a of matrices(life)) assert.ok(a.every(Number.isFinite));
  }
});

test('bad input yields an empty but working module', () => {
  for (const extra of [{roads: [], buildings: [], places: undefined, areas: undefined}, {roads: [ROADS[4]], areas: undefined}, {roads: [{kind: 'primary', width: 6.5, pts: [[0, 0], [0, 0]], h: [1, 1]}]}]) {
    const life = make(extra); run(life, 2);
    assert.equal(life.counts.buses + life.counts.cars, 0);
    for (const a of matrices(life)) assert.ok(a.every(Number.isFinite));
  }
  const tiny = make({roads: [ROADS[4]], areas: undefined, places: undefined});
  assert.ok(tiny.counts.walkers > 0); assert.equal(tiny.counts.parked, 0);
});

test('archetypes stay within their triangle budgets', () => {
  const life = make(), tri = m => (m.tinted.geometry.attributes.position.count + m.fixed.geometry.attributes.position.count) / 3;
  const [hat, bare, monk, car, bus] = life.debug.meshes;
  if (hat) assert.ok(tri(hat) <= 150, `hat ${tri(hat)}`);
  if (bare) assert.ok(tri(bare) <= 150, `bare ${tri(bare)}`);
  if (monk) assert.ok(tri(monk) <= 150, `monk ${tri(monk)}`);
  assert.ok(tri(car) <= 140, `car ${tri(car)}`); assert.ok(tri(bus) <= 120, `bus ${tri(bus)}`);
});

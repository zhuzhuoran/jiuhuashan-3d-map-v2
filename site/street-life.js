// Ambient life on the roads: tourists and monks walking the footpaths, small groups standing about in squares and by the
// temples, scenic shuttle buses (景交车) and cars driving the car roads, and cars parked in the car parks.
// Everything is instanced: each archetype is two InstancedMeshes that share one instance-matrix buffer — a "tinted" one
// whose near-white vertex colours are multiplied by a per-instance colour (jacket, robe, paint) and a "fixed" one with
// baked colours (skin, hair, glass, tyres). Parked cars have a separate pair so they can cast cached shadows.
// Real-size people would be sub-pixel from the usual viewing heights, so like a toy map they grow with camera distance,
// and each class is hidden (and frozen) once it would only be noise.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rng, clamp} from './dom.js';

const CAR_KINDS = new Set(['primary', 'tertiary', 'residential', 'unclassified', 'service', 'bus_stop']);
const FOOT_KINDS = new Set(['footway', 'path', 'steps', 'alley']);

const SKIN = '#f0c8a0', HAIR = '#2e2a26', TROUSERS = '#3b4a63', HAT = '#f3e6c4', BAG = '#7c5b3c';
const GLASS = '#3b4a52', BUS_GLASS = '#2b3a40', TYRE = '#26282a', HEAD = '#ffe9a8', TAIL = '#c8261c', CREAM = '#f4f1e8';
const JACKETS = ['#e2862b', '#d9432f', '#f5be32', '#3b7ddd', '#2f9e6e', '#f4f1e8', '#e86a8f', '#7a52c2', '#50b7c9', '#c0452f'];
const ROBES = [['#d9a441', .75], ['#8f8f86', .15], ['#a8672e', .1]];
const PAINTS = [['#f4f1e8', .34], ['#c9ccd0', .2], ['#2b2f33', .16], ['#b63a2a', .1], ['#3b6fb5', .1], ['#e8e0c8', .1]];
const BUS_PAINTS = [['#2fae6a', .7], ['#f4f1e8', .15], ['#3b7ddd', .15]];

// A shape in place with a flat vertex colour (a number is a grey level, in sRGB like the hex colours). Non-indexed with
// face normals, so the toon ramp shades each face flatly like the rest of the scene.
function part(geometry, color, x = 0, y = 0, z = 0) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  g.deleteAttribute('uv'); g.translate(x, y, z); g.computeVertexNormals();
  const c = typeof color === 'number' ? new THREE.Color().setRGB(color, color, color, THREE.SRGBColorSpace) : new THREE.Color(color);
  const n = g.attributes.position.count, out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { out[i * 3] = c.r; out[i * 3 + 1] = c.g; out[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  return g;
}
const box = (w, h, d, color, x, y, z) => part(new THREE.BoxGeometry(w, h, d), color, x, y, z);
const ico = (r, color, x, y, z, sy = 1) => part(new THREE.IcosahedronGeometry(r, 0).scale(1, sy, 1), color, x, y, z);
// a light is a single quad facing +x (front) or -x (back): two triangles instead of a box's twelve
const lamp = (front, w, h, color, x, y, z) => part(new THREE.PlaneGeometry(w, h).rotateY(front ? Math.PI / 2 : -Math.PI / 2), color, x, y, z);
const model = (tinted, fixed) => ({tinted: mergeGeometries(tinted), fixed: mergeGeometries(fixed)});

// Models: forward +x, up +y, origin on the ground at the centre, real sizes in metres.
function tourist(hat) {
  const fixed = [box(.16, .78, .2, TROUSERS, 0, .39, .1), box(.16, .78, .2, TROUSERS, 0, .39, -.1), ico(.16, SKIN, 0, 1.56, 0)];
  if (hat) fixed.push(part(new THREE.CylinderGeometry(.27, .27, .03, 8), HAT, 0, 1.67, 0),
    part(new THREE.CylinderGeometry(.12, .14, .1, 6), HAT, 0, 1.73, 0), box(.14, .4, .3, BAG, -.2, 1.1, 0));
  else fixed.push(ico(.17, HAIR, -.025, 1.63, 0, .6)); // a flattened cap sitting toward the back of the head
  return model([box(.26, .6, .42, 1, 0, 1.08, 0), box(.13, .52, .11, .85, 0, 1.1, .275), box(.13, .52, .11, .85, 0, 1.1, -.275)], fixed);
}
function monk() {
  return model([part(new THREE.CylinderGeometry(.2, .27, 1.32, 6), 1, 0, .72, 0),
    box(.14, .5, .12, .85, 0, 1.1, .25), box(.14, .5, .12, .85, 0, 1.1, -.25)], [ico(.16, SKIN, 0, 1.56, 0)]);
}
// Wheels are boxes: at toy-map size a round tyre is not seen, and boxes keep the car under ~100 triangles.
function car() {
  const fixed = [box(2.3, .5, 1.55, GLASS, -.2, 1.15, 0)];
  for (const x of [-1.4, 1.4]) for (const z of [-.8, .8]) fixed.push(box(.62, .62, .22, TYRE, x, .31, z));
  for (const z of [-.6, .6]) fixed.push(lamp(true, .3, .14, HEAD, 2.205, .7, z), lamp(false, .3, .14, TAIL, -2.205, .72, z));
  // the roof panel is shorter than the cabin, so windscreen and rear window show as glass from the usual high viewpoint
  return model([box(4.4, .62, 1.75, 1, 0, .59, 0), box(1.25, .08, 1.46, 1, -.25, 1.44, 0)], fixed);
}
function bus() {
  const fixed = [box(8.64, .9, 2.54, BUS_GLASS, 0, 2, 0), box(8.4, .2, 2.4, CREAM, 0, 2.98, 0)];
  for (const x of [-2.9, 2.9]) for (const z of [-1.12, 1.12]) fixed.push(box(1, 1, .3, TYRE, x, .5, z));
  for (const z of [-.85, .85]) fixed.push(lamp(true, .4, .2, HEAD, 4.325, .9, z), lamp(false, .4, .2, TAIL, -4.325, .9, z));
  return model([box(8.6, 2.45, 2.5, 1, 0, 1.675, 0)], fixed);
}
const HAT_T = 0, BARE_T = 1, MONK = 2, CAR = 3, BUS = 4, PARKED = 5, PEOPLE = [HAT_T, BARE_T, MONK], VEHICLES = [CAR, BUS, PARKED];
const BUILD = [() => tourist(true), () => tourist(false), monk, car, bus];
const LEN = {[CAR]: 4.4, [BUS]: 8.6};

function inRing(ring, x, z) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], zi = ring[i][1], xj = ring[j][0], zj = ring[j][1];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
const wrap = a => a - Math.round(a / (Math.PI * 2)) * Math.PI * 2;
const yawOf = (dx, dz) => Math.atan2(-dz, dx); // rotation about +y that turns the model's +x onto (dx, dz)

export function createStreetLife(options = {}) {
  const {parent, material, heightAt = () => 0, lowPower = false, reducedMotion = false, seed = 20261114} = options;
  const buildings = options.buildings || [], places = options.places || [], areas = options.areas || [];
  const rand = rng(seed);
  const pickW = list => { let a = rand(); for (const [v, w] of list) if ((a -= w) < 0) return v; return list[0][0]; };
  const group = new THREE.Group(); group.name = 'street-life';
  if (parent) parent.add(group);

  // ---- roads: centreline samples as typed arrays plus cumulative arc length ----
  const R = [];
  (options.roads || []).forEach((r, i) => {
    const pts = r && r.pts; if (!Array.isArray(pts) || pts.length < 2) return;
    const car = CAR_KINDS.has(r.kind) && r.width >= 4, foot = FOOT_KINDS.has(r.kind);
    if (!car && !foot) return;
    const n = pts.length, x = new Float64Array(n), z = new Float64Array(n), h = new Float64Array(n), S = new Float64Array(n);
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let k = 0; k < n; k++) {
      x[k] = +pts[k][0]; z[k] = +pts[k][1];
      if (!Number.isFinite(x[k]) || !Number.isFinite(z[k])) return;
      const y = r.h && r.h[k]; h[k] = Number.isFinite(y) ? y : heightAt(x[k], z[k]) || 0;
      if (k) S[k] = S[k - 1] + Math.hypot(x[k] - x[k - 1], z[k] - z[k - 1]);
      minX = Math.min(minX, x[k]); maxX = Math.max(maxX, x[k]); minZ = Math.min(minZ, z[k]); maxZ = Math.max(maxZ, z[k]);
    }
    if (S[n - 1] < 1) return;
    const width = +r.width || 2;
    R.push({i, kind: r.kind, width, car, foot, n, x, z, h, S, L: S[n - 1], lane: Math.min(width * .24, 1.6), links: [[], []], minX, maxX, minZ, maxZ});
  });
  const carRoads = R.filter(r => r.car), footRoads = R.filter(r => r.foot);

  // Scratch output of sample(): ground point, unit direction of increasing s (averaged over ±1 sample so the heading
  // does not jump at every sample), and the height gradient along it. Module-free, allocation-free.
  let px = 0, py = 0, pz = 0, ux = 1, uz = 0, grad = 0;
  function sample(r, s, seg) {
    const S = r.S, n = r.n;
    while (seg < n - 2 && S[seg + 1] < s) seg++;
    while (seg > 0 && S[seg] > s) seg--;
    const d = S[seg + 1] - S[seg], t = d > 1e-6 ? clamp((s - S[seg]) / d, 0, 1) : 0;
    px = r.x[seg] + (r.x[seg + 1] - r.x[seg]) * t; pz = r.z[seg] + (r.z[seg + 1] - r.z[seg]) * t;
    py = r.h[seg] + (r.h[seg + 1] - r.h[seg]) * t;
    const a = seg > 0 ? seg - 1 : 0, b = seg + 2 < n ? seg + 2 : n - 1;
    let dx = r.x[b] - r.x[a], dz = r.z[b] - r.z[a], l = Math.hypot(dx, dz);
    if (l < 1e-6) { dx = r.x[seg + 1] - r.x[seg]; dz = r.z[seg + 1] - r.z[seg]; l = Math.hypot(dx, dz); }
    if (l > 1e-6) { ux = dx / l; uz = dz / l; }
    const ds = S[b] - S[a]; grad = ds > 1e-6 ? (r.h[b] - r.h[a]) / ds : 0;
    return seg;
  }
  const segAt = (r, s) => { let seg = 0; while (seg < r.n - 2 && r.S[seg + 1] < s) seg++; return seg; };

  // Junctions: each end of a car road links to the nearest sample of every other car road within 9 m.
  for (const r of carRoads) for (let e = 0; e < 2; e++) {
    const k = e ? r.n - 1 : 0, ex = r.x[k], ez = r.z[k];
    for (const q of carRoads) {
      if (q === r || ex < q.minX - 9 || ex > q.maxX + 9 || ez < q.minZ - 9 || ez > q.maxZ + 9) continue;
      let best = -1, bd = 81;
      for (let j = 0; j < q.n; j++) { const dx = q.x[j] - ex, dz = q.z[j] - ez, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = j; } }
      if (best >= 0) r.links[e].push({road: q, index: best, w: q.width * q.width});
    }
  }

  // ---- neighbourhood: buildings hashed into a coarse grid by their rect centre ----
  const CELL = 90, grid = new Map(), key = (cx, cz) => (cx + 32768) * 65536 + (cz + 32768);
  for (const b of buildings) {
    const c = b && b.rectCenter; if (!c || !Number.isFinite(c[0]) || !Number.isFinite(c[1])) continue;
    const kk = key(Math.floor(c[0] / CELL), Math.floor(c[1] / CELL));
    let list = grid.get(kk); if (!list) grid.set(kk, list = []); list.push(b);
  }
  function eachNear(x, z, fn) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const list = grid.get(key(cx + i, cz + j)); if (list) for (const b of list) fn(b); }
  }
  const builtUp = (x, z) => { let n = 0; eachNear(x, z, b => { const dx = b.rectCenter[0] - x, dz = b.rectCenter[1] - z; if (dx * dx + dz * dz < 8100) n++; }); return n; };
  const inBuilding = (x, z) => { let hit = false; eachNear(x, z, b => { if (!hit && Array.isArray(b.ring) && b.ring.length > 2 && inRing(b.ring, x, z)) hit = true; }); return hit; };
  const temples = places.filter(p => p && p.category === 'temple' && Number.isFinite(p.x) && Number.isFinite(p.z));
  const nearTemple = (x, z, d) => temples.some(t => (t.x - x) ** 2 + (t.z - z) ** 2 < d * d);

  // ---- figures: every placed thing records its archetype; instance indices are handed out once all are placed ----
  const figures = [[], [], [], [], [], []];
  const addFigure = (f, arch, tint) => { f.arch = arch; f.tint = tint; f.idx = figures[arch].length; figures[arch].push(f); return f; };

  // ---- vehicles ----
  const vehicles = [];
  function spawnVehicles(n, arch, pool) {
    const total = pool.reduce((a, r) => a + r.L, 0); if (!total) return;
    for (let c = 0; c < n; c++) for (let t = 0; t < 40; t++) {
      let a = rand() * total, r = pool[0];
      for (r of pool) { if (a < r.L) break; a -= r.L; }
      if (r.L < 14) continue;
      const s = clamp(a, 7, r.L - 7), seg = sample(r, s, segAt(r, s));
      if (vehicles.some(v => (v.cx - px) ** 2 + (v.cz - pz) ** 2 < 196)) continue;
      const dir = rand() < .5 ? 1 : -1, cruise = arch === BUS ? 6 + rand() * 2 : 7 + rand() * 4;
      const v = {road: r, seg, s, dir, cruise, speed: cruise, next: cruise, len: LEN[arch], wait: 0, cx: px, cz: pz,
        x: 0, y: 0, z: 0, yaw: yawOf(ux * dir, uz * dir), travelled: 0, roadChanges: 0, uturns: 0, lastUturnRoad: -1};
      vehicles.push(addFigure(v, arch, arch === BUS ? pickW(BUS_PAINTS) : pickW(PAINTS)));
      break;
    }
  }
  spawnVehicles(lowPower ? 6 : 14, BUS, carRoads.filter(r => r.kind === 'primary' || r.kind === 'tertiary'));
  spawnVehicles(lowPower ? 12 : 30, CAR, carRoads);
  const nBus = figures[BUS].length, nCar = figures[CAR].length;

  // ---- parked cars: bays laid in rows along each car park's longest edge ----
  const parked = [], parkCap = lowPower ? 40 : 90;
  for (const area of areas) {
    const ring = area && area.kind === 'parking' && area.ring; if (!Array.isArray(ring) || ring.length < 3) continue;
    let ex = 1, ez = 0, best = 0;
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
      if (l > best) { best = l; ex = dx / l; ez = dz / l; }
    }
    const vx = -ez, vz = ex; // across the rows
    let amin = Infinity, amax = -Infinity, bmin = Infinity, bmax = -Infinity;
    for (const p of ring) { const a = p[0] * ex + p[1] * ez, b = p[0] * vx + p[1] * vz; amin = Math.min(amin, a); amax = Math.max(amax, a); bmin = Math.min(bmin, b); bmax = Math.max(bmax, b); }
    const at = (a, b) => [ex * a + vx * b, ez * a + vz * b];
    const inside = (a, b) => { const p = at(a, b); return inRing(ring, p[0], p[1]); };
    for (let b0 = bmin + .3, row = 0; b0 + 5.2 <= bmax && parked.length < parkCap; b0 += 11.7, row++) {
      const face = row % 2 ? -1 : 1; // noses toward the aisle beside each row
      for (let a0 = amin + .3; a0 + 2.7 <= amax && parked.length < parkCap; a0 += 2.7) {
        if (!inside(a0, b0) || !inside(a0 + 2.7, b0) || !inside(a0, b0 + 5.2) || !inside(a0 + 2.7, b0 + 5.2)) continue;
        if (rand() >= .55) continue;
        const [x, z] = at(a0 + 1.35, b0 + 2.6);
        parked.push(addFigure({x, z, y: (heightAt(x, z) || 0) + .02, yaw: yawOf(vx * face, vz * face) + (rand() - .5) * .08}, PARKED, pickW(PAINTS)));
      }
    }
  }

  // ---- walkers: start samples drawn by how built-up (and how close to a temple) each footpath sample is ----
  const cum = [], sRoad = [], sIdx = [], sTemple = [];
  let wTotal = 0;
  for (const r of footRoads) for (let k = 0; k < r.n; k++) {
    const temple = nearTemple(r.x[k], r.z[k], 120);
    let w = Math.min(4, .12 + builtUp(r.x[k], r.z[k]) / 12 + (temple ? 2.5 : 0));
    if (r.kind === 'path') w *= .5;
    wTotal += w; cum.push(wTotal); sRoad.push(r); sIdx.push(k); sTemple.push(temple);
  }
  const drawSample = () => { const a = rand() * wTotal; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] <= a) lo = m + 1; else hi = m; } return lo; };
  const walkers = [], nWalk = cum.length ? (lowPower ? 70 : 170) : 0;
  const personArch = monkChance => rand() < monkChance ? MONK : rand() < .5 ? HAT_T : BARE_T;
  const tintOf = arch => arch === MONK ? pickW(ROBES) : JACKETS[Math.floor(rand() * JACKETS.length)];
  function walker(r, s, sMin, sMax, dir, speed, offset, arch) {
    const seg = segAt(r, s);
    return addFigure({road: r, seg, s, sMin, sMax, dir, speed, offset, phase: rand() * 6.28, x: 0, y: 0, z: 0, yaw: 0}, arch, tintOf(arch));
  }
  while (walkers.length < nWalk) {
    const i = drawSample(), r = sRoad[i], s0 = r.S[sIdx[i]], range = 60 + rand() * 200;
    const sMin = Math.max(0, s0 - range), sMax = Math.min(r.L, s0 + range), dir = rand() < .5 ? 1 : -1;
    const speed = (1 + rand() * .5) * (r.kind === 'steps' ? .6 : 1), half = r.width * .45;
    const offset = (rand() * 2 - 1) * .35 * r.width, arch = personArch(sTemple[i] ? .2 : .05);
    walkers.push(walker(r, s0, sMin, sMax, dir, speed, offset, arch));
    if (walkers.length < nWalk && rand() < .3) {
      // a companion 0.7 m beside, or — on a path too narrow for two abreast — a step behind
      const o2 = clamp(offset + (offset > 0 ? -.7 : .7), -half, half);
      const s2 = Math.abs(o2 - offset) < .5 ? clamp(s0 - dir * .8, sMin, sMax) : s0;
      walkers.push(walker(r, s2, sMin, sMax, dir, speed, o2, arch === MONK ? MONK : personArch(0)));
    }
  }

  // ---- standers: little circles of 2–4 people in plazas and on the path beside temples ----
  const standers = [], sites = [];
  for (const t of temples) {
    let best = -1, bd = 3600;
    for (let i = 0; i < sRoad.length; i++) { const r = sRoad[i], d = (r.x[sIdx[i]] - t.x) ** 2 + (r.z[sIdx[i]] - t.z) ** 2; if (d < bd) { bd = d; best = i; } }
    if (best >= 0) sites.push({temple: true, i: best});
  }
  const plazas = areas.filter(a => a && a.kind === 'plaza' && Array.isArray(a.ring) && a.ring.length > 2);
  const nGroups = sites.length || plazas.length ? (lowPower ? 7 : 16) : 0;
  for (let g = 0; g < nGroups; g++) {
    let cx, cz, cy, monkChance = 0;
    if (sites.length && (!plazas.length || rand() < .5)) {
      const site = sites[Math.floor(rand() * sites.length)], r = sRoad[site.i], k = sIdx[site.i];
      sample(r, r.S[k], Math.min(k, r.n - 2));
      const side = rand() < .5 ? -1 : 1, off = r.width / 2 * side; // at the road's edge, out of the walkers' way
      cx = px - uz * off; cz = pz + ux * off; cy = py; monkChance = .25;
    } else {
      const ring = plazas[Math.floor(rand() * plazas.length)].ring;
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (const p of ring) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
      for (let t = 0; t < 25 && cx === undefined; t++) {
        const x = x0 + rand() * (x1 - x0), z = z0 + rand() * (z1 - z0);
        if (inRing(ring, x, z) && !inBuilding(x, z)) { cx = x; cz = z; }
      }
      if (cx === undefined) continue;
      cy = heightAt(cx, cz) || 0;
    }
    const n = 2 + Math.floor(rand() * 3), radius = .6 + rand() * .3, a0 = rand() * 6.28;
    for (let j = 0; j < n; j++) {
      const a = a0 + j * Math.PI * 2 / n + (rand() - .5) * .5, arch = personArch(monkChance);
      standers.push(addFigure({cx, cz, y: cy, a, radius, face: yawOf(-Math.cos(a), -Math.sin(a)), phase: rand() * 6.28,
        rate: Math.PI * 2 / (3 + rand() * 4), x: cx + Math.cos(a) * radius, z: cz + Math.sin(a) * radius}, arch, tintOf(arch)));
    }
  }

  // ---- meshes: one tinted + one fixed InstancedMesh per archetype, sharing the instance matrices ----
  const mat = material('#ffffff', {vertexColors: true}), meshes = [], arrays = [], color = new THREE.Color();
  let carGeometry;
  for (let a = 0; a < figures.length; a++) {
    const list = figures[a]; if (!list.length) { meshes.push(null); arrays.push(null); continue; }
    const geo = a === CAR || a === PARKED ? (carGeometry ??= car()) : BUILD[a]();
    const tinted = new THREE.InstancedMesh(geo.tinted, mat, list.length), fixed = new THREE.InstancedMesh(geo.fixed, mat, list.length);
    fixed.instanceMatrix = tinted.instanceMatrix;
    // Parked cars only change scale with zoom. Walkers and traffic rewrite their matrices every frame.
    tinted.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (const f of list) tinted.setColorAt(f.idx, color.set(f.tint));
    for (const m of [tinted, fixed]) { m.castShadow = a === PARKED; m.receiveShadow = false; m.frustumCulled = false; m.raycast = () => {}; group.add(m); }
    meshes.push({tinted, fixed, attr: tinted.instanceMatrix, dirty: false});
    arrays.push(tinted.instanceMatrix.array);
  }

  // ---- matrix writers (reused scratch objects only) ----
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YZX'), p3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  let groundY = y => y;
  function put(f, x, y, z, yaw, pitch, roll, k) {
    f.baseY = f.y;
    f.relativeY = y - f.baseY;
    e.set(roll, yaw, pitch, 'YZX'); q.setFromEuler(e);
    m4.compose(p3.set(x, groundY(f.baseY) + f.relativeY, z), q, s3.set(k, k, k)); m4.toArray(arrays[f.arch], f.idx * 16);
    meshes[f.arch].dirty = true;
  }
  const ease = (yaw, target, dt) => dt > 0 ? yaw + clamp(wrap(target - yaw), -6 * dt, 6 * dt) : target;
  function placeVehicle(v, k, dt) {
    v.seg = sample(v.road, v.s, v.seg);
    const tx = ux * v.dir, tz = uz * v.dir, lane = v.road.lane;
    v.x = px - tz * lane; v.z = pz + tx * lane; v.y = py; // right of travel is (-tz, tx)
    v.yaw = ease(v.yaw, yawOf(tx, tz), dt);
    put(v, v.x, v.y, v.z, v.yaw, clamp(Math.atan(grad * v.dir), -.35, .35), 0, k);
  }
  function placeWalker(w, k, dt) {
    w.seg = sample(w.road, w.s, w.seg);
    w.x = px - uz * w.offset; w.z = pz + ux * w.offset; w.y = py; // offset across the road, kept as the walker turns
    w.yaw = ease(w.yaw, yawOf(ux * w.dir, uz * w.dir), dt);
    put(w, w.x, w.y + Math.abs(Math.sin(w.phase)) * .05 * k, w.z, w.yaw, 0, Math.sin(w.phase) * .07, k);
  }
  // the circle widens with the figures so they do not merge into one blob from far away
  function placeStander(f, k, now) {
    f.x = f.cx + Math.cos(f.a) * f.radius * k; f.z = f.cz + Math.sin(f.a) * f.radius * k;
    put(f, f.x, f.y, f.z, f.face + (reducedMotion ? 0 : Math.sin(now / 1000 * f.rate + f.phase) * .15), 0, 0, k);
  }

  // ---- simulation ----
  function clear(v, r, s, dir) {
    for (let j = 0; j < vehicles.length; j++) {
      const u = vehicles[j];
      if (u !== v && u.road === r && u.dir === dir && Math.abs(u.s - s) < (u.len + v.len) / 2 + 2) return false;
    }
    return true;
  }
  function uturn(v, endS, over) {
    const s = clamp(endS - v.dir * over, 0, v.road.L);
    if (!clear(v, v.road, s, -v.dir)) return false;
    v.dir = -v.dir; v.s = s; v.uturns++; v.lastUturnRoad = v.road.i; v.wait = 0;
    return true;
  }
  function atEnd(v, dt) {
    const r = v.road, end = v.dir > 0 ? 1 : 0, endS = end ? r.L : 0, over = Math.min(Math.abs(v.s - endS), 20), links = r.links[end];
    if (!links.length) { if (!uturn(v, endS, over)) { v.s = endS; v.speed = 0; } return; }
    let total = 0; for (let i = 0; i < links.length; i++) total += links[i].w;
    let a = rand() * total, first = 0;
    while (first < links.length - 1 && (a -= links[first].w) >= 0) first++;
    for (let t = 0; t < links.length; t++) {
      const l = links[(first + t) % links.length], qr = l.road, sj = qr.S[l.index];
      const fwd = qr.L - sj >= 40, back = sj >= 40;
      // with neither direction offering 40 m, take the longer one rather than refusing the junction
      let d = fwd && back ? (rand() < .5 ? 1 : -1) : fwd ? 1 : back ? -1 : qr.L - sj >= sj ? 1 : -1;
      for (let o = 0; o < 2; o++, d = -d) {
        if (o && !(d > 0 ? fwd : back)) continue;
        const s = clamp(sj + d * over, 0, qr.L);
        if (!clear(v, qr, s, d)) continue;
        v.road = qr; v.s = s; v.dir = d; v.seg = Math.min(l.index, qr.n - 2); v.roadChanges++; v.wait = 0;
        return;
      }
    }
    // every way out is occupied: wait at the end of the road, and after a few seconds give up and turn round
    v.s = endS; v.speed = 0; v.wait += dt;
    if (v.wait > 4) uturn(v, endS, 0);
  }
  function stepVehicles(dt) {
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      let lead = null, gap = Infinity;
      for (let j = 0; j < vehicles.length; j++) {
        const u = vehicles[j]; if (u === v || u.road !== v.road || u.dir !== v.dir) continue;
        const d = (u.s - v.s) * v.dir;
        if ((d > 0 || (d === 0 && j > i)) && d < gap) { gap = d; lead = u; }
      }
      let target = v.cruise;
      if (lead) {
        const min = (v.len + lead.len) / 2 + 4;
        if (gap <= min) target = 0; else if (gap < min + 6) target = Math.min(target, lead.speed);
      }
      v.next = target;
    }
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      v.speed = v.next < v.speed ? v.next : Math.min(v.next, v.speed + 2.5 * dt); // brake at once, pull away gently
      const ds = v.speed * dt;
      v.s += v.dir * ds; v.travelled += ds;
      if (v.s > v.road.L || v.s < 0) atEnd(v, dt);
    }
  }
  const STEP = 1.9 / 1.3 * Math.PI; // walk-cycle phase per metre: ~1.9 steps a second at 1.3 m/s, one step per half cycle
  function stepWalkers(dt) {
    for (let i = 0; i < walkers.length; i++) {
      const w = walkers[i], ds = w.speed * dt;
      w.s += w.dir * ds; w.phase += ds * STEP;
      if (w.s > w.sMax) { w.s = Math.max(w.sMin, 2 * w.sMax - w.s); w.dir = -1; }
      else if (w.s < w.sMin) { w.s = Math.min(w.sMax, 2 * w.sMin - w.s); w.dir = 1; }
    }
  }

  // ---- initial placement, so the matrices are valid before the first update ----
  const kP0 = 1.25, kV0 = 1.15;
  for (const v of vehicles) placeVehicle(v, kV0, 0);
  for (const f of parked) put(f, f.x, f.y, f.z, f.yaw, 0, 0, kV0);
  for (const w of walkers) placeWalker(w, kP0, 0);
  for (const f of standers) placeStander(f, kP0, 0);
  let lastKP = kP0, lastKV = kV0, shown = true, peopleOn = true, vehiclesOn = true;
  const flush = list => { for (const a of list) { const m = meshes[a]; if (m && m.dirty) { m.attr.needsUpdate = true; m.dirty = false; } } };
  const show = (list, on) => { for (const a of list) if (meshes[a]) meshes[a].tinted.visible = meshes[a].fixed.visible = on; };
  flush(PEOPLE); flush(VEHICLES);
  const peopleFar = lowPower ? 1700 : 2300, moving = !reducedMotion;

  function update(now, dt, distance) {
    if (!shown) return false;
    dt = clamp(dt || 0, 0, 100) / 1000;
    const pOn = distance < peopleFar, vOn = distance < 5200;
    if (pOn !== peopleOn) show(PEOPLE, peopleOn = pOn);
    let shadowChanged = vOn !== vehiclesOn && parked.length > 0;
    if (vOn !== vehiclesOn) show(VEHICLES, vehiclesOn = vOn);
    if (vOn) {
      const k = clamp(distance / 700, 1.15, 2.3), rescale = Math.abs(k - lastKV) > lastKV * .02;
      if (moving && dt > 0) stepVehicles(dt);
      if (moving || rescale) for (let i = 0; i < vehicles.length; i++) placeVehicle(vehicles[i], k, dt);
      if (rescale) {
        for (const f of parked) put(f, f.x, f.y, f.z, f.yaw, 0, 0, k);
        lastKV = k;
        shadowChanged ||= parked.length > 0;
      }
      flush(VEHICLES);
    }
    if (pOn) {
      const k = clamp(distance / 300, 1.25, 3.2), rescale = Math.abs(k - lastKP) > lastKP * .02;
      if (moving && dt > 0) stepWalkers(dt);
      if (moving || rescale) for (let i = 0; i < walkers.length; i++) placeWalker(walkers[i], k, dt);
      if (moving || rescale) for (let i = 0; i < standers.length; i++) placeStander(standers[i], k, now);
      if (rescale) lastKP = k;
      flush(PEOPLE);
    }
    return shadowChanged;
  }

  return {
    update,
    setExaggeration(transform) {
      for (const list of figures) for (const f of list) {
        arrays[f.arch][f.idx * 16 + 13] = transform(f.baseY) + f.relativeY;
        meshes[f.arch].dirty = true;
      }
      groundY = transform;
      flush(PEOPLE); flush(VEHICLES);
    },
    setVisible(on) {
      const shadowChanged = shown !== !!on && vehiclesOn && parked.length > 0;
      shown = !!on; group.visible = shown;
      return shadowChanged;
    },
    counts: {walkers: walkers.length, standers: standers.length, buses: nBus, cars: nCar, parked: parked.length},
    group,
    debug: {walkers, vehicles, standers, parked, meshes},
  };
}

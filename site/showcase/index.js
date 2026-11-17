// 精品点 (showcase spots): small areas of the map dressed as densely as a diorama, with street furniture, a few looping
// animations and things that light up in the evening. The first one is the 化城寺 forecourt and its 放生池.
// The first version of this spot was dressed from imagination and did not look like the place; it was redone from the owner's
// photos (see huacheng.js for what each thing is based on and what is only approximate).
//
// app.js calls createShowcase() once after the roads, the pond and street life exist, then update() every frame,
// setDusk() while the evening toggle fades, and pick() for a tap that hit no label, place or building.
//
//   createShowcase({parent, material, heightAt, pond, buildings, roads, lowPower, reducedMotion})
//     parent         THREE.Object3D the showcase group is added to (world space: x east, z south, y up, metres)
//     material       (hex, more) => THREE.Material, the scene's own factory (toon ramp on desktops, Lambert on phones)
//     heightAt       (x, z) => ground height in metres
//     pond           {ring, level, rail} of 化城寺放生池 as built, or null:
//                      ring   [[x, z], …] the water's edge (the basin outline, a vertex about every 1.9 m)
//                      level  the water surface height in metres
//                      rail   [[x, z, y], …] one per ring vertex: where the stone balustrade stands, 0.33 m out from
//                             the water's edge on the coping, y the coping top; the posts are 1.04 m tall from there.
//                             Where the outline runs under a house the coping and rail are left out (posts may too).
//     buildings      G.buildings: [{ring: [[x, z], …], …}], used to keep the paving and the props out of the houses
//     roads          laidRoads: [{kind, width, bridge, pts: [[x, z], …]}], the footways, alleys and roads as laid; the
//                    paving stays off them and no prop stands on their centre line
//     lowPower       phones and touch tablets: lighter shapes, fewer of them
//     reducedMotion  everything is placed but nothing moves
//   returns
//     group                        the THREE.Group holding everything (group.userData.placed lists what stands where)
//     update(now, dt, distance)    now and dt in ms; distance from the camera to its target in metres. Beyond about 1.1 km
//                                  (0.8 km on lowPower) the whole group hides and its effects stop updating
//     setDusk(k)                   0 = day … 1 = evening: lanterns, lamps and candle flames light up, halos appear and a
//                                  warm pool of light lies on the ground under each of them
//     pick(raycaster)              {title, text, point: THREE.Vector3} for the noted thing under the ray, or null
//     setVisible(on)               false (the lowest quality tier) hides everything for good
//     counts                       {props, triangles, drawCalls}
//
// A spot is plain data (see huacheng.js): its props, its paving, its pigeons, the notes a tap shows and the invisible tap spheres.
// To add a second spot, write another data file and list it in SPOTS below.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {buildProp} from './props.js';
import {createSmoke, createFlags, createKoi, createRipples, createBirds, createPigeons} from './ambience.js';
import {huacheng} from './huacheng.js';

const SPOTS = [huacheng];
const FAR = 1100, FAR_LOW = 800, HYSTERESIS = 1.06;   // metres from the camera target; the group hides beyond FAR * HYSTERESIS and comes back inside FAR
const DEG = Math.PI / 180;
const MAP_SCALE = 1.25;                                // the map draws small things a little larger than life ...
const TRUE_SIZE = new Set(['stoneSteps', 'lotusPad', 'wishTree', 'stonePlatform', 'planeTree']);   // ... except these
const GLOW_DAY = .62;                                  // an unlit lantern is just a red paper lantern
const HALO_OPACITY = .55, HALO_SIZE = 2.2;
const POOL = {streetLamp: [4.5, '#ffd98a'], lanternPole: [3, '#ff9a5a'], stoneLantern: [1.8, '#ffd98a'], candleRack: [1.5, '#ffd98a']};   // radius m, colour of a light pool
const POOL_PEAK = .4, POOL_LIFT = .06;

// ---------- small geometry helpers ----------
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function inRing(ring, x, z) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], zi = ring[i][1], xj = ring[j][0], zj = ring[j][1];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
function distSeg(x, z, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz, t = l2 > 1e-12 ? clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1) : 0;
  return Math.hypot(x - ax - dx * t, z - az - dz * t);
}
function distLine(pts, x, z, closed) {
  let best = Infinity;
  for (let i = closed ? 0 : 1; i < pts.length; i++) {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[i];
    best = Math.min(best, distSeg(x, z, a[0], a[1], b[0], b[1]));
  }
  return best;
}
const boundsOf = pts => { let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; for (const p of pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); } return {x0, x1, z0, z1}; };
const validRing = ring => Array.isArray(ring) && ring.length >= 3 && ring.every(p => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]));
function hash2(i, j, seed) {   // a stable pseudo-random number in [0, 1) for a pair of integers
  let h = Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263) + Math.imul(seed | 0, 2147483647) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

// ---------- stone paving ----------
// The plaza floor: large weathered granite slabs laid in concentric arcs round the pond (photos user1 and user4). The paved
// zone is cfg.zone, a convex polygon, minus every house, minus cfg.exclude (rings of stonework built elsewhere, such as the
// temple stair; the paving stops at their outline) and minus the pond with its coping (the basin outline plus 0.4 m). The centre of the arcs is the centroid of the pond's outline (of the zone, with no pond). The slabs are
// cfg.course (0.5 m) deep and 1.2-1.6 m long, each course a ring round the centre with its joints staggered against the
// courses on either side. A slab that the zone's edge, a house wall or the coping cuts is cut along that edge (the slab is
// clipped against a straight line there), so the paving runs right up to a wall without a strip of bare ground. The slabs
// follow the ground (heightAt + cfg.lift): one merged mesh, one draw call, kerb included. On desktops each slab has a
// thin dark joint along two sides; on lowPower each slab is one flat polygon with no joints.
function buildPaving(cfg, ctx) {
  const {pond, buildings, heightAt, material, lowPower} = ctx;
  const zone = cfg.zone;
  if (!validRing(zone)) return null;
  const JW = .04, lift = cfg.lift ?? .2, seed = cfg.seed ?? 3, CW = cfg.course ?? .5, LMIN = cfg.lenMin ?? 1.2, LMAX = cfg.lenMax ?? 1.6;
  const HOUSE_GAP = .06, EXCL_GAP = .02, POND_GAP = .4, ring = pond ? pond.ring : null;
  const polyCentroid = poly => {
    let a = 0, cx = 0, cz = 0;
    for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], w = p[0] * q[1] - q[0] * p[1]; a += w; cx += (p[0] + q[0]) * w; cz += (p[1] + q[1]) * w; }
    return Math.abs(a) < 1e-9 ? [poly[0][0], poly[0][1]] : [cx / (3 * a), cz / (3 * a)];
  };
  const [ox, oz] = polyCentroid(ring && validRing(ring) ? ring : zone);
  const B = boundsOf(zone), zc = polyCentroid(zone);
  const near = (b, m) => b.x1 >= B.x0 - m && b.x0 <= B.x1 + m && b.z1 >= B.z0 - m && b.z0 <= B.z1 + m;
  // what the slabs keep out of: the houses (the slab edge stops a hand's breadth from the wall) and the spot's `exclude` rings
  // (stonework built elsewhere, such as the temple stair: the slab edge stops at its outline). keep: how far a pigeon stays
  // away; kerb: how far a kerb stays away
  const houses = [];
  for (const b of buildings || []) if (validRing(b.ring) && near(boundsOf(b.ring), 2)) houses.push({ring: b.ring, bb: boundsOf(b.ring), gap: HOUSE_GAP, keep: .6, kerb: .7});
  for (const r of cfg.exclude || []) if (validRing(r)) houses.push({ring: r, bb: boundsOf(r), gap: EXCL_GAP, keep: .3, kerb: .35});
  // the zone's edges as half-planes (inside is positive); the zone must be convex, else a slab only goes in if all its corners are inside
  const planes = [];
  for (let i = 0; i < zone.length; i++) {
    const a = zone[i], b = zone[(i + 1) % zone.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l;
    if ((zc[0] - a[0]) * nx + (zc[1] - a[1]) * nz < 0) { nx = -nx; nz = -nz; }
    planes.push({ax: a[0], az: a[1], nx, nz, off: 0, zone: true});
  }
  const convex = planes.every(p => zone.every(q => (q[0] - p.ax) * p.nx + (q[1] - p.az) * p.nz >= -1e-6));
  const zoneDepth = (x, z) => { let d = Infinity; for (const p of planes) d = Math.min(d, (x - p.ax) * p.nx + (z - p.az) * p.nz); return d; };
  const nearestEdge = (rg, x, z) => {   // the half-plane of rg's nearest edge, facing the point; null when the point is inside rg
    let best = Infinity, e = null;
    for (let i = 0, j = rg.length - 1; i < rg.length; j = i++) {
      const d = distSeg(x, z, rg[j][0], rg[j][1], rg[i][0], rg[i][1]);
      if (d < best) { best = d; e = [rg[j], rg[i]]; }
    }
    const l = Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]) || 1;
    let nx = -(e[1][1] - e[0][1]) / l, nz = (e[1][0] - e[0][0]) / l;
    if ((x - e[0][0]) * nx + (z - e[0][1]) * nz < 0) { nx = -nx; nz = -nz; }
    return {d: best, plane: {ax: e[0][0], az: e[0][1], nx, nz}};
  };
  // is (x, z) clear of every house and excluded ring, by the margin of `mode` ('slab': just inside the slab edge, 'pigeon', 'kerb'),
  // and at least `mp` from the water (and not in it)?
  const free = (x, z, mode, mp) => {
    if (ring && (inRing(ring, x, z) || distLine(ring, x, z, true) < mp)) return false;
    for (const h of houses) {
      const mh = mode === 'slab' ? h.gap - .03 : mode === 'pigeon' ? h.keep : h.kerb;
      if (x < h.bb.x0 - mh || x > h.bb.x1 + mh || z < h.bb.z0 - mh || z > h.bb.z1 + mh) continue;
      if (inRing(h.ring, x, z) || (mh > 0 && distLine(h.ring, x, z, true) < mh)) return false;
    }
    return true;
  };
  const clipPlane = (poly, p) => {   // Sutherland-Hodgman against n.(q - a) >= off
    const f = q => (q[0] - p.ax) * p.nx + (q[1] - p.az) * p.nz - p.off, out = [];
    for (let k = 0; k < poly.length; k++) {
      const a = poly[k], b = poly[(k + 1) % poly.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa > 0 && fb < 0) || (fa < 0 && fb > 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    return out;
  };
  const clipAll = (poly, list) => { for (const p of list) { poly = clipPlane(poly, p); if (poly.length < 3) return []; } return poly; };
  const areaOf = poly => { let t = 0; for (let k = 0; k < poly.length; k++) { const p = poly[k], q = poly[(k + 1) % poly.length]; t += p[0] * q[1] - q[0] * p[1]; } return Math.abs(t) / 2; };
  // ---- the courses: a ring round (ox, oz) per 0.5 m of radius, cut into slabs of 1.2-1.6 m (staggered by a random start) ----
  let rmax = 0; for (const p of zone) rmax = Math.max(rmax, Math.hypot(p[0] - ox, p[1] - oz));
  const courses = [], cells = new Map(), nCourse = Math.ceil((rmax + 1) / CW);
  const cellId = (i, j) => i * 4096 + j;
  const polar = (r, a) => [ox + Math.cos(a) * r, oz + Math.sin(a) * r];
  const tones = (cfg.tones || ['#8c867a', '#7f7a6f', '#969084', '#75706a']).map(c => new THREE.Color(c));
  const joint = new THREE.Color(cfg.joint || '#5e5a53'), kerbCol = new THREE.Color(cfg.kerbColor || '#6b665c'), tmp = new THREE.Color(), kc = new THREE.Color();
  const pos = [], nor = [], col = [];
  // The slabs ride on the highest ground within half a metre, so where a grassy bank rises beside a wall or a stair they stay above it
  // instead of sinking under it and leaving a strip of grass (on flat ground this is just the ground).
  const rideAt = (x, z) => Math.max(heightAt(x, z), heightAt(x + .5, z), heightAt(x - .5, z), heightAt(x, z + .5), heightAt(x, z - .5));
  const P = (x, z) => [x, rideAt(x, z) + lift, z];
  const UP = [0, 1, 0];
  const tri = (p, q, r, c, hint = UP) => {   // wound so that the face looks along `hint` (up for slabs)
    let u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { [q, r] = [r, q]; n = [-n[0], -n[1], -n[2]]; }
    const l = Math.hypot(n[0], n[1], n[2]) || 1;
    if (l < 1e-9) return;
    for (const s of [p, q, r]) { pos.push(s[0], s[1], s[2]); nor.push(n[0] / l, n[1] / l, n[2] / l); col.push(c.r, c.g, c.b); }
  };
  const quad = (p, q, r, s, c, hint) => { tri(p, q, r, c, hint); tri(p, r, s, c, hint); };
  const fan = (poly, c, dy = 0) => { const v = poly.map(q => { const t = P(q[0], q[1]); t[1] += dy; return t; }); for (let k = 1; k < v.length - 1; k++) tri(v[0], v[k], v[k + 1], c); };
  const kerbRuns = [];
  for (let i = 0; i < nCourse; i++) {
    const r0 = i * CW, r1 = r0 + CW, rm = r0 + CW / 2;
    if (rm < 2) continue;
    const n = Math.max(3, Math.round(Math.PI * 2 * rm / ((LMIN + LMAX) / 2))), w = [], start = hash2(i, 0, seed + 9) * Math.PI * 2, bounds = new Float64Array(n + 1);
    let tot = 0; for (let j = 0; j < n; j++) { w.push(LMIN + (LMAX - LMIN) * hash2(i, j, seed + 7)); tot += w[j]; }
    for (let j = 0; j < n; j++) bounds[j + 1] = bounds[j] + w[j] / tot * Math.PI * 2;
    courses[i] = {start, n, bounds};
    for (let j = 0; j < n; j++) {
      const a0 = start + bounds[j], a1 = start + bounds[j + 1], am = (a0 + a1) / 2, mid = polar(rm, am);
      if (zoneDepth(mid[0], mid[1]) < -1.6) continue;
      const quadW = [polar(r0, a0), polar(r1, a0), polar(r1, a1), polar(r0, a1)];
      if (!convex && !quadW.every(q => inRing(zone, q[0], q[1]))) continue;
      const cut = convex ? planes.filter(p => (mid[0] - p.ax) * p.nx + (mid[1] - p.az) * p.nz < 1.5) : [];
      // houses and the water: clip along the nearest wall of each house in reach / the nearest edge of the basin
      let skip = false;
      for (const h of houses) {   // every house within reach cuts the slab along its nearest wall
        if (mid[0] < h.bb.x0 - 1.8 || mid[0] > h.bb.x1 + 1.8 || mid[1] < h.bb.z0 - 1.8 || mid[1] > h.bb.z1 + 1.8) continue;
        if (inRing(h.ring, mid[0], mid[1])) { skip = true; break; }
        const e = nearestEdge(h.ring, mid[0], mid[1]);
        if (e.d < 1.8) cut.push({...e.plane, off: h.gap});
      }
      if (skip) continue;
      if (ring) {
        if (inRing(ring, mid[0], mid[1])) continue;
        const e = nearestEdge(ring, mid[0], mid[1]);
        if (e.d < 1.8) cut.push({...e.plane, off: POND_GAP});
      }
      const poly = clipAll(quadW, cut);
      if (poly.length < 3 || areaOf(poly) < .008) continue;   // even a small corner of a slab goes in, so the paving reaches the edge
      // the clipped slab must now be clear of the water and of every house
      if (!poly.every(q => free(q[0], q[1], 'slab', POND_GAP - .03))) continue;
      cells.set(cellId(i, j), true);
      const hs = hash2(i, j, seed), base = hs < .07 ? tones[3] : tones[Math.min(tones.length - 1, Math.floor(hash2(i, j, seed + 1) * tones.length))];
      tmp.copy(base).multiplyScalar(1 + (hash2(i, j, seed + 2) - .5) * .12);
      if (lowPower) fan(poly, tmp);
      else {
        // the slab; a tapering joint along its start side (one triangle) and a joint along its inner side. The joints lie 1.2 cm
        // below the slabs and the inner one starts a little inside the course before it, so where two courses' straight edges
        // do not quite meet the gap shows dark joint, never the ground.
        const ja = JW / rm, R0 = r0 + JW, e = LMAX * LMAX / (8 * rm) + .015;
        for (const [pl, c, dy] of [[[polar(R0, a0), polar(r1, a0 + ja), polar(r1, a1), polar(R0, a1)], tmp, 0], [[polar(R0, a0), polar(r1, a0), polar(r1, a0 + ja)], joint, -.012], [[polar(r0 - e, a0), polar(R0, a0), polar(R0, a1), polar(r0 - e, a1)], joint, -.012]]) {
          const q = clipAll(pl, cut); if (q.length >= 3) fan(q, c, dy);
        }
      }
      // kerb runs: the sides of the clipped slab that lie on the zone's own edge
      for (const p of cut) if (p.zone) for (let k = 0; k < poly.length; k++) {
        const a = poly[k], b = poly[(k + 1) % poly.length];
        if (Math.abs((a[0] - p.ax) * p.nx + (a[1] - p.az) * p.nz) < 1e-5 && Math.abs((b[0] - p.ax) * p.nx + (b[1] - p.az) * p.nz) < 1e-5) kerbRuns.push([a, b, -p.nx, -p.nz, i, j]);
      }
    }
  }
  // The kerb: a course of darker granite along the zone's edge where the paving meets open ground, 0.25 m wide and 0.05 m
  // proud of the slabs, with a face down to the ground. None where the paving meets a house wall or the pond's coping.
  if (cfg.kerb !== false) {
    const KW = .25, KH = .05;
    const K = (x, z, dy) => { const h = rideAt(x, z); return [x, h + lift + dy, z, h]; };
    for (const [A, Bq, ox_, oz_, ci, cj] of kerbRuns) {
      const ax = A[0], az = A[1], bx = Bq[0], bz = Bq[1], l = Math.hypot(bx - ax, bz - az);
      if (l < .05) continue;
      const mx = (ax + bx) / 2 + ox_ * .35, mz = (az + bz) / 2 + oz_ * .35;
      if (!free(mx, mz, 'kerb', 1.4) || !free(ax + ox_ * KW, az + oz_ * KW, 'kerb', 1.4) || !free(bx + ox_ * KW, bz + oz_ * KW, 'kerb', 1.4)) continue;   // nor if it would stand against a wall or the coping
      const ux = (bx - ax) / l * KW / 2, uz = (bz - az) / l * KW / 2, p0x = ax - ux, p0z = az - uz, p1x = bx + ux, p1z = bz + uz;
      kc.copy(kerbCol).multiplyScalar(1 + (hash2(ci, cj, seed + 5) - .5) * .1);
      const i0 = K(p0x, p0z, KH), i1 = K(p1x, p1z, KH), o1 = K(p1x + ox_ * KW, p1z + oz_ * KW, KH), o0 = K(p0x + ox_ * KW, p0z + oz_ * KW, KH);
      quad(i0, i1, o1, o0, kc);
      const ov = [ox_, 0, oz_], d1 = K(p1x + ox_ * KW, p1z + oz_ * KW, 0), d0 = K(p0x + ox_ * KW, p0z + oz_ * KW, 0);
      quad([o0[0], o0[1], o0[2]], [o1[0], o1[1], o1[2]], [d1[0], d1[3] - .03, d1[2]], [d0[0], d0[3] - .03, d0[2]], kc, ov);
    }
  }
  if (!cells.size) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(geo, material('#ffffff', {vertexColors: true}));
  mesh.name = 'showcase-paving'; mesh.raycast = () => {};
  // is there a slab under (x, z)? (binary search of the course's joints)
  const slabAt = (x, z) => {
    const r = Math.hypot(x - ox, z - oz), i = Math.floor(r / CW), c = courses[i];
    if (!c) return false;
    let a = (Math.atan2(z - oz, x - ox) - c.start) % (Math.PI * 2); if (a < 0) a += Math.PI * 2;
    let lo = 0, hi = c.n - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (c.bounds[m] <= a) lo = m; else hi = m - 1; }
    return cells.has(cellId(i, lo)) && inRing(zone, x, z) && free(x, z, 'slab', POND_GAP - .03);   // and on the clipped slab, not on the part of the cell that was cut away
  };
  return {mesh, zone, triangles: pos.length / 9, cells: cells.size, liftAt: (x, z) => (slabAt(x, z) ? lift : 0), free, slabAt, centre: [ox, oz]};
}

// ---------- props ----------
// where the lit parts of a prop are, as {x, y, z, size} in the prop's own frame: the glow triangles grouped by distance
const HALO_JOIN = {lanternPole: .35, candleRack: .8};
const HALO_COLOR = {lanternPole: '#ff8a4a'};
function haloSpots(kind, glow) {
  if (!glow) return [];
  const p = glow.attributes.position.array, join = HALO_JOIN[kind] ?? .4, groups = [];
  for (let i = 0; i < p.length; i += 9) {
    const cx = (p[i] + p[i + 3] + p[i + 6]) / 3, cy = (p[i + 1] + p[i + 4] + p[i + 7]) / 3, cz = (p[i + 2] + p[i + 5] + p[i + 8]) / 3;
    let g = groups.find(q => Math.hypot(q.cx - cx, q.cy - cy, q.cz - cz) < join);
    if (!g) groups.push(g = {cx, cy, cz, n: 0, lo: [Infinity, Infinity, Infinity], hi: [-Infinity, -Infinity, -Infinity]});
    g.cx += (cx - g.cx) / (g.n + 1); g.cy += (cy - g.cy) / (g.n + 1); g.cz += (cz - g.cz) / (g.n + 1); g.n++;
    for (let k = 0; k < 9; k += 3) for (let a = 0; a < 3; a++) { g.lo[a] = Math.min(g.lo[a], p[i + k + a]); g.hi[a] = Math.max(g.hi[a], p[i + k + a]); }
  }
  return groups.map(g => ({x: (g.lo[0] + g.hi[0]) / 2, y: (g.lo[1] + g.hi[1]) / 2, z: (g.lo[2] + g.hi[2]) / 2,
    size: HALO_SIZE * Math.max(.3, g.hi[0] - g.lo[0], g.hi[1] - g.lo[1], g.hi[2] - g.lo[2]), color: HALO_COLOR[kind] || '#ffd98a'}));
}
const HALO_VERT = `
attribute float aSize; attribute vec3 aColor;
varying vec2 vUv; varying vec3 vCol;
void main() {
  vec4 mv = modelViewMatrix * vec4(vec3(instanceMatrix[3]), 1.0);
  mv.xy += position.xy * aSize;
  mv.z += aSize * .35;   // a little toward the camera, so the lamp's own frame does not cut the glow in half
  gl_Position = projectionMatrix * mv;
  vUv = position.xy * 2.0; vCol = aColor;
}`;
const HALO_FRAG = `
uniform float uK;
varying vec2 vUv; varying vec3 vCol;
void main() {
  float d = length(vUv);
  if (d > 1.0) discard;
  float a = exp(-d * d * 3.2) * (1.0 - smoothstep(.7, 1.0, d)) * uK * ${HALO_OPACITY.toFixed(2)};
  gl_FragColor = vec4(vCol, a);
  #include <colorspace_fragment>
}`;

function buildSpot(spot, ctx) {
  const {material, heightAt, pond, lowPower, reducedMotion} = ctx;
  const object = new THREE.Group(); object.name = 'showcase-' + (spot.id || 'spot');
  const ring = pond && validRing(pond.ring) ? pond.ring : null, level = pond && Number.isFinite(pond.level) ? pond.level : 0;
  const effects = [];   // {object, update, setDusk, triangles, drawCalls}
  let triangles = 0, drawCalls = 0;

  const paving = spot.paving ? buildPaving(spot.paving, {...ctx, pond: ring ? {ring} : null}) : null;
  if (paving) { object.add(paving.mesh); triangles += paving.triangles; drawCalls++; }

  // which props: the pond's own are left out when there is no pond; on lowPower a third of the fillers go
  let fillerNo = 0;
  const entries = (spot.props || []).filter(e => {
    if (e.group === 'pond' && !ring) return false;
    if (e.filler && lowPower && fillerNo++ % 3 === 1) return false;
    return Number.isFinite(e.x) && Number.isFinite(e.z);
  });
  const protos = new Map(), protoOf = e => {
    const k = [e.kind, e.color || '', e.w || '', e.d || '', e.h || '', lowPower ? 1 : 0].join('|');
    if (!protos.has(k)) { const p = buildProp(e.kind, {lowPower, color: e.color, w: e.w, d: e.d, h: e.h, mirror: e.mirror}); p.halos = haloSpots(e.kind, p.glow); protos.set(k, p); }
    return protos.get(k);
  };
  const bodies = [], glows = [], halos = [], placed = [];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  for (const e of entries) {
    const proto = protoOf(e), s = (TRUE_SIZE.has(e.kind) ? 1 : MAP_SCALE) * (e.scale ?? 1), yaw = (e.yaw || 0) * DEG;
    // the lowest ground under the footprint (a prop on a slope stands on its downhill foot and sinks its uphill one)
    let y;
    if (e.kind === 'lotusPad') y = level + .02;
    else {
      const fr = Math.min(proto.radius * s * .6, 1.2), at = (x, z) => heightAt(x, z) + (paving ? paving.liftAt(x, z) : 0);
      y = at(e.x, e.z);
      for (let k = 0; k < 8; k++) y = Math.min(y, at(e.x + Math.cos(k * Math.PI / 4) * fr, e.z + Math.sin(k * Math.PI / 4) * fr));
    }
    q.setFromAxisAngle(up, yaw); m4.compose(v3.set(e.x, y, e.z), q, s3.set(s, s, s));
    bodies.push(proto.body.clone().applyMatrix4(m4));
    if (proto.glow) glows.push(proto.glow.clone().applyMatrix4(m4));
    const cs = Math.cos(yaw), sn = Math.sin(yaw);
    for (const h of proto.halos) halos.push({x: e.x + (h.x * cs + h.z * sn) * s, y: y + h.y * s, z: e.z + (-h.x * sn + h.z * cs) * s, size: h.size * s, color: h.color});
    placed.push({e, yaw, x: e.x, y, z: e.z, s, top: y + proto.height * s, radius: Math.max(proto.radius * s, proto.height * s / 2) * .9, mid: y + proto.height * s / 2});
  }
  const glowMat = new THREE.MeshBasicMaterial({vertexColors: true, toneMapped: false});
  glowMat.color.setScalar(GLOW_DAY);
  if (bodies.length) {
    const body = new THREE.Mesh(mergeGeometries(bodies), material('#ffffff', {vertexColors: true}));
    body.name = 'showcase-props'; body.raycast = () => {}; object.add(body); drawCalls++;
    triangles += body.geometry.attributes.position.count / 3;
    for (const g of bodies) g.dispose();
  }
  if (glows.length) {
    const glow = new THREE.Mesh(mergeGeometries(glows), glowMat);
    glow.name = 'showcase-glow'; glow.raycast = () => {}; object.add(glow); drawCalls++;
    triangles += glow.geometry.attributes.position.count / 3;
  }
  // halos: one instanced quad per lit thing, additive, visible only in the evening
  let haloMesh = null;
  const haloK = {value: 0};
  if (halos.length) {
    const geo = new THREE.PlaneGeometry(1, 1), size = new Float32Array(halos.length), color = new Float32Array(halos.length * 3), c = new THREE.Color();
    haloMesh = new THREE.InstancedMesh(geo, new THREE.ShaderMaterial({
      uniforms: {uK: haloK}, vertexShader: HALO_VERT, fragmentShader: HALO_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    }), halos.length);
    halos.forEach((h, i) => {
      m4.makeTranslation(h.x, h.y, h.z); haloMesh.setMatrixAt(i, m4); size[i] = h.size; c.set(h.color); color.set([c.r, c.g, c.b], i * 3);
    });
    geo.setAttribute('aSize', new THREE.InstancedBufferAttribute(size, 1)); geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(color, 3));
    haloMesh.frustumCulled = false; haloMesh.raycast = () => {}; haloMesh.renderOrder = 4; haloMesh.name = 'showcase-halos'; haloMesh.visible = false;
    object.add(haloMesh); triangles += halos.length * 2; drawCalls++;
  }


  // light pools: a soft warm disc on the ground under every lamp, lantern pole, stone lantern and candle rack; additive,
  // fading to nothing at the rim, draped on the ground (and on the paving); one merged mesh, visible only in the evening
  const poolsAt = placed.filter(p => POOL[p.e.kind]);
  let poolMesh = null;
  const poolMat = new THREE.MeshBasicMaterial({vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false,
    side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2});
  if (poolsAt.length) {
    const N = lowPower ? 10 : 16, RINGS = [0, .33, .66, 1], W = [1, .5, .15, 0], pp = [], pc = [], c = new THREE.Color();
    const groundAt = (x, z) => heightAt(x, z) + (paving ? paving.liftAt(x, z) : 0) + POOL_LIFT;
    for (const p of poolsAt) {
      const [radius, hex] = POOL[p.e.kind]; c.set(hex);
      const ring = k => Array.from({length: N}, (_, i) => { const a = i / N * Math.PI * 2, x = p.x + Math.cos(a) * radius * RINGS[k], z = p.z + Math.sin(a) * radius * RINGS[k]; return [x, groundAt(x, z), z]; });
      const centre = [p.x, groundAt(p.x, p.z), p.z], rs = [null, ring(1), ring(2), ring(3)];
      const put = (v, w) => { pp.push(v[0], v[1], v[2]); pc.push(c.r * w * POOL_PEAK, c.g * w * POOL_PEAK, c.b * w * POOL_PEAK); };
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N;
        put(centre, W[0]); put(rs[1][i], W[1]); put(rs[1][j], W[1]);
        for (let k = 1; k < 3; k++) {
          put(rs[k][i], W[k]); put(rs[k + 1][i], W[k + 1]); put(rs[k + 1][j], W[k + 1]);
          put(rs[k][i], W[k]); put(rs[k + 1][j], W[k + 1]); put(rs[k][j], W[k]);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(pc, 3));
    poolMesh = new THREE.Mesh(geo, poolMat); poolMesh.name = 'showcase-pools'; poolMesh.raycast = () => {}; poolMesh.renderOrder = 2; poolMesh.visible = false; poolMesh.frustumCulled = false;
    object.add(poolMesh); triangles += pp.length / 9; drawCalls++;
  }

  // effects
  const groundAt = (x, z) => heightAt(x, z) + (paving ? paving.liftAt(x, z) : 0);
  const fx = {material, lowPower, reducedMotion};
  if (spot.smoke?.length) effects.push(createSmoke({...fx, sources: spot.smoke.map(s => ({x: s.x, z: s.z, y: groundAt(s.x, s.z) + (s.y ?? 1), scale: s.scale ?? 1}))}));
  if (spot.flags?.length) effects.push(createFlags({...fx, poles: spot.flags.map(f => ({x: f.x, z: f.z, y: groundAt(f.x, f.z), yaw: (f.yaw || 0) * DEG, height: f.height ?? 6, colors: f.colors}))}));
  if (ring) {
    const b = boundsOf(ring), cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    effects.push(createKoi({...fx, ring, level, count: spot.koi?.count ?? 12}));
    effects.push(createRipples({...fx, ring, level, count: spot.ripples ?? 5}));
    if (spot.birds) effects.push(createBirds({...fx, center: {x: cx, y: level + (spot.birds.rise ?? 0), z: cz}, radius: spot.birds.radius ?? 30, count: spot.birds.count ?? 6}));
  }
  if (spot.pigeons && paving) {
    // where a pigeon may stand: on a slab, clear of the walls and the water, and not on the solid little props
    const SOLID = {feedBasin: .75, pigeonHouse: .6, stool: .4, planter: .8, planeTree: .6, parasol: .5};
    const solid = placed.filter(p => SOLID[p.e.kind] || p.e.kind === 'stonePlatform');
    const ok = (x, z) => {
      if (!paving.slabAt(x, z) || !paving.free(x, z, 'pigeon', .9)) return false;
      for (const p of solid) {
        if (p.e.kind === 'stonePlatform') {
          const c = Math.cos(p.yaw), sn = Math.sin(p.yaw), dx = x - p.x, dz = z - p.z, lx = dx * c - dz * sn, lz = dx * sn + dz * c;   // into the platform's own frame
          if (Math.abs(lx) < (p.e.d ?? 7) / 2 + .5 && Math.abs(lz) < (p.e.w ?? 12) / 2 + .5) return false;
        } else if (Math.hypot(x - p.x, z - p.z) < SOLID[p.e.kind] * p.s / 1.25) return false;
      }
      return true;
    };
    const hubs = [...placed.filter(p => p.e.kind === 'feedBasin').map(p => ({x: p.x, z: p.z, s: spot.pigeons.spread ?? 4.5, w: 1})), ...(spot.pigeons.hubs || []).map(h => ({w: 1, s: 8, ...h}))];
    effects.push(createPigeons({...fx, area: paving.zone, ok, groundY: groundAt, hubs, count: spot.pigeons.count ?? 130}));
  }
  for (const f of effects) { object.add(f.object); triangles += f.triangles || 0; drawCalls += f.drawCalls || 0; }

  // taps: only noted things answer. A noted prop is a bounding sphere (the stone platform an oriented box), the spot's `picks` are
  // invisible spheres (the temple stairs and the gate doors), and the water plane inside the pond is the pond. Unnoted props
  // (parasols, planters, pigeons ...) are not tappable and do not stand in the way of a tap.
  const sphere = new THREE.Sphere(), hit = new THREE.Vector3(), notes = spot.notes || {}, box3 = new THREE.Box3(), rayL = new THREE.Ray();
  const taps = [];
  for (const p of placed) {
    if (!p.e.note || !notes[p.e.note]) continue;
    if (p.e.kind === 'stonePlatform') {
      const inv = new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y, p.z), new THREE.Quaternion().setFromAxisAngle(up, p.yaw), new THREE.Vector3(1, 1, 1)).invert();
      taps.push({box: new THREE.Box3(new THREE.Vector3(-(p.e.d ?? 7) / 2, 0, -(p.e.w ?? 12) / 2), new THREE.Vector3((p.e.d ?? 7) / 2, p.height, (p.e.w ?? 12) / 2)), inv, note: notes[p.e.note], point: new THREE.Vector3(p.x, p.top, p.z)});
    } else taps.push({c: new THREE.Vector3(p.x, p.mid, p.z), r: p.radius, note: notes[p.e.note], point: new THREE.Vector3(p.x, p.top, p.z)});
  }
  for (const k of spot.picks || []) {
    if (!notes[k.note] || !Number.isFinite(k.x) || !Number.isFinite(k.z)) continue;
    const c = new THREE.Vector3(k.x, heightAt(k.x, k.z) + (k.up ?? 3), k.z);
    taps.push({c, r: k.r, note: notes[k.note], point: c.clone()});
  }
  function pick(raycaster) {
    const ray = raycaster.ray;
    let bestT = Infinity, note = null, point = null;
    for (const tp of taps) {
      let t;
      if (tp.box) { rayL.copy(ray).applyMatrix4(tp.inv); if (!rayL.intersectBox(tp.box, hit)) continue; t = hit.distanceTo(rayL.origin); }
      else { sphere.center.copy(tp.c); sphere.radius = tp.r; if (!ray.intersectSphere(sphere, hit)) continue; t = hit.distanceTo(ray.origin); }
      if (t < bestT) { bestT = t; note = tp.note; point = tp.point; }
    }
    if (ring && notes.pond && Math.abs(ray.direction.y) > 1e-6) {
      const t = (level - ray.origin.y) / ray.direction.y;
      if (t > 0 && t < bestT) {
        const x = ray.origin.x + ray.direction.x * t, z = ray.origin.z + ray.direction.z * t;
        if (inRing(ring, x, z)) { bestT = t; note = notes.pond; point = new THREE.Vector3(x, level + 1.2, z); }
      }
    }
    return note ? {title: note.title, text: note.text, point: point.clone()} : null;
  }
  return {
    object, pick, effects, counts: {props: placed.length, triangles, drawCalls},
    pools: poolsAt.length, paved: (x, z) => !!paving && paving.slabAt(x, z),
    placed: placed.map(p => ({kind: p.e.kind, x: p.x, y: p.y, z: p.z, scale: p.s, yaw: p.yaw, w: p.e.w, d: p.e.d, note: p.e.note || null, group: p.e.group || null})),
    setDusk(k) {
      glowMat.color.setScalar(GLOW_DAY + (1 - GLOW_DAY) * k);
      haloK.value = k; if (haloMesh) haloMesh.visible = k > .001;
      poolMat.opacity = k; if (poolMesh) poolMesh.visible = k > .001;
      for (const f of effects) f.setDusk(k);
    },
  };
}

export function createShowcase(options = {}) {
  const {parent, material = (hex, more) => new THREE.MeshLambertMaterial({color: hex, ...more}), heightAt = () => 0, pond = null, lowPower = false, reducedMotion = false} = options;
  const ctx = {parent, material, heightAt, pond, lowPower, reducedMotion, buildings: options.buildings || [], roads: options.roads || []};
  const group = new THREE.Group(); group.name = 'showcase';
  if (parent) parent.add(group);
  const spots = SPOTS.map(s => buildSpot(s, ctx));
  group.userData.lightPools = spots.reduce((t, s) => t + s.pools, 0);
  group.userData.paved = (x, z) => spots.some(s => s.paved(x, z));   // is there a paving slab under (x, z)? (for tests)
  group.userData.placed = spots.flatMap(s => s.placed);   // what was put where (for tests and debugging)
  for (const s of spots) group.add(s.object);
  const counts = {props: 0, triangles: 0, drawCalls: 0};
  for (const s of spots) for (const k of Object.keys(counts)) counts[k] += s.counts[k];
  const far = lowPower ? FAR_LOW : FAR;
  let dusk = 0, enabled = true, near = true;
  return {
    group,
    update(now, dt, distance) {
      if (!enabled) { group.visible = false; return; }
      if (Number.isFinite(distance)) {
        if (near && distance > far * HYSTERESIS) near = false;
        else if (!near && distance < far) near = true;
      }
      group.visible = near;
      if (!near) return;
      for (const s of spots) for (const f of s.effects) f.update(now, dt);
    },
    setDusk(k) { dusk = clamp(+k || 0, 0, 1); for (const s of spots) s.setDusk(dusk); },
    pick(raycaster) {
      if (!enabled || !group.visible) return null;
      let best = null;
      for (const s of spots) { const r = s.pick(raycaster); if (r && (!best || r.point.distanceTo(raycaster.ray.origin) < best.point.distanceTo(raycaster.ray.origin))) best = r; }
      return best;
    },
    setVisible(on) { enabled = !!on; group.visible = enabled && near; },
    counts,
    get dusk() { return dusk; },
  };
}

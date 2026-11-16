// 精品点 (showcase spots): small areas of the map dressed as densely as a diorama, with street furniture, a few looping
// animations and things that light up in the evening. The first one is the 化城寺 forecourt and its 放生池.
// Everything here is atmosphere, like the people in street-life.js: typical of a temple forecourt, not surveyed. The few
// things that are documented (stone steps, a pair of stone lions, red lanterns, the crescent pond, the paved square, the
// coloured umbrellas in front of the shops) are marked in the spot's data file.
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
//                      rail   [[x, z, y], …] one per ring vertex: where the marble balustrade stands, 0.33 m out from
//                             the water's edge on the coping, y the coping top; the posts are 1.42 m tall from there.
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
// A spot is plain data (see huacheng.js): its props, its paving, its banner poles, smoke sources and the notes a tap shows.
// To add a second spot, write another data file and list it in SPOTS below.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {buildProp} from './props.js';
import {createSmoke, createFlags, createKoi, createRipples, createBirds} from './ambience.js';
import {huacheng} from './huacheng.js';

const SPOTS = [huacheng];
const FAR = 1100, FAR_LOW = 800, HYSTERESIS = 1.06;   // metres from the camera target; the group hides beyond FAR * HYSTERESIS and comes back inside FAR
const DEG = Math.PI / 180;
const MAP_SCALE = 1.25;                                // the map draws small things a little larger than life ...
const TRUE_SIZE = new Set(['stoneSteps', 'lotusPad', 'wishTree']);   // ... except these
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
// Slabs of 1.0 x 0.5 m laid in running bond (every row shifted half a slab), the long side along cfg.grain. A slab goes in
// when it lies in the paved zone (within cfg.apron metres of the pond, or inside one of cfg.areas; a slab the zone's edge
// crosses is cut along the edge) and the whole slab is clear of the water, of every house (grown by 0.4 m) and of the footways and alleys. The slabs follow the ground
// (heightAt + cfg.lift): one merged mesh, one draw call, kerb included. On desktops each slab has a thin dark joint on two
// sides; on lowPower each is one flat polygon.
function buildPaving(cfg, ctx) {
  const {pond, buildings, roads, heightAt, material, lowPower} = ctx;
  const WAY_EDGE = -.3;   // slabs may run a hand's breadth under the edge of a footway: no gap of bare grass beside it
  const L = 1.0, Wd = .5, JW = .04, lift = cfg.lift ?? .2, apron = cfg.apron ?? 7, seed = cfg.seed ?? 3;
  const gl = Math.hypot(cfg.grain[0], cfg.grain[1]) || 1, gx = cfg.grain[0] / gl, gz = cfg.grain[1] / gl, hx = -gz, hz = gx;
  const [ox, oz] = cfg.origin, ring = pond ? pond.ring : null;
  const areas = (cfg.areas || []).filter(validRing);
  const pts = [...areas.flat()];
  if (ring) for (const p of ring) pts.push([p[0] - apron - 1, p[1] - apron - 1], [p[0] + apron + 1, p[1] + apron + 1]);
  if (!pts.length) return null;
  const B = boundsOf(pts);
  // what the slabs must keep clear of, reduced to the area in question
  const near = (b, m) => b.x1 >= B.x0 - m && b.x0 <= B.x1 + m && b.z1 >= B.z0 - m && b.z0 <= B.z1 + m;
  const houses = [], ways = [];
  for (const b of buildings || []) if (validRing(b.ring)) { const bb = boundsOf(b.ring); if (near(bb, 2)) houses.push(b.ring); }
  for (const r of roads || []) if (r && !r.bridge && Array.isArray(r.pts) && r.pts.length > 1) { const bb = boundsOf(r.pts); if (near(bb, 4)) ways.push({pts: r.pts, hw: (r.width || 2) / 2}); }
  const clear = (x, z, margin) => {
    if (ring && (inRing(ring, x, z) || distLine(ring, x, z, true) < margin.pond)) return false;
    for (const h of houses) if (inRing(h, x, z) || distLine(h, x, z, true) < .4) return false;
    for (const w of ways) if (distLine(w.pts, x, z, false) < w.hw + margin.way) return false;
    return true;
  };
  // grid range in the slab frame
  const corners = [[B.x0, B.z0], [B.x1, B.z0], [B.x0, B.z1], [B.x1, B.z1]];
  let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
  for (const [x, z] of corners) { const a = (x - ox) * gx + (z - oz) * gz, b = (x - ox) * hx + (z - oz) * hz; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
  const rowOff = i => ((i % 2) + 2) % 2 * .5 * L;
  const cells = new Map();
  const key = (i, j) => i + ',' + j;
  const keyAt = (x, z) => {
    const a = (x - ox) * gx + (z - oz) * gz, b = (x - ox) * hx + (z - oz) * hz, i = Math.floor(b / Wd);
    return key(i, Math.floor((a - rowOff(i)) / L));
  };
  const cellAt = (x, z) => cells.get(keyAt(x, z));
  const wx = (a, b) => ox + a * gx + b * hx, wz = (a, b) => oz + a * gz + b * hz;
  // The paved zone's signed distance (negative inside): the apron is the pond's outline pushed out by `apron`, the areas are
  // polygons; the zone is their union. A slab that the zone's edge crosses is cut along that edge (a straight cut, since the
  // edge is nearly straight over one slab), so the border follows the zone's curve smoothly instead of in saw-teeth.
  const signed = (x, z) => {
    let d = Infinity;
    if (ring) d = distLine(ring, x, z, true) - apron;
    for (const a of areas) { const q = distLine(a, x, z, true); d = Math.min(d, inRing(a, x, z) ? -q : q); }
    return d;
  };
  const clipHalf = (poly, f) => {   // Sutherland-Hodgman against f(a, b) <= 0, f linear
    const out = [];
    for (let k = 0; k < poly.length; k++) {
      const p = poly[k], q = poly[(k + 1) % poly.length], fp = f(p[0], p[1]), fq = f(q[0], q[1]);
      if (fp <= 0) out.push(p);
      if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)) { const t = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    }
    return out;
  };
  const areaOf = poly => { let t = 0; for (let k = 0; k < poly.length; k++) { const p = poly[k], q = poly[(k + 1) % poly.length]; t += p[0] * q[1] - q[0] * p[1]; } return Math.abs(t) / 2; };
  const EPS = .05;
  for (let i = Math.floor(b0 / Wd); i <= Math.ceil(b1 / Wd); i++) {
    const off = rowOff(i), cb = (i + .5) * Wd;
    for (let j = Math.floor((a0 - off) / L); j <= Math.ceil((a1 - off) / L); j++) {
      const ca = off + (j + .5) * L, cx = wx(ca, cb), cz = wz(ca, cb), sd = signed(cx, cz);
      if (sd > .6) continue;
      let poly = [[ca - L / 2, cb - Wd / 2], [ca + L / 2, cb - Wd / 2], [ca + L / 2, cb + Wd / 2], [ca - L / 2, cb + Wd / 2]], cut = null;
      if (sd > -.8) {   // near the zone's edge: cut the slab along it
        let nx = (signed(cx + EPS, cz) - signed(cx - EPS, cz)) / (2 * EPS), nz = (signed(cx, cz + EPS) - signed(cx, cz - EPS)) / (2 * EPS);
        const nl = Math.hypot(nx, nz) || 1; nx /= nl; nz /= nl;
        const f = (a, b) => sd + nx * (wx(a, b) - cx) + nz * (wz(a, b) - cz);
        poly = clipHalf(poly, f);
        if (poly.length < 3 || areaOf(poly) < .3 * L * Wd) continue;
        cut = {f, nx, nz, edge: poly.filter(q => Math.abs(f(q[0], q[1])) < 1e-6)};
        if (areaOf(poly) > .97 * L * Wd) cut = null;
      }
      // the clipped slab must be clear of water, houses and ways
      let ok = clear(cx, cz, {pond: .7, way: WAY_EDGE});
      if (ok) for (const q of poly) if (!clear(wx(q[0], q[1]), wz(q[0], q[1]), {pond: .5, way: WAY_EDGE})) { ok = false; break; }
      if (ok) cells.set(key(i, j), {i, j, off, ca, cb, cx, cz, poly, cut});
    }
  }
  // colours
  const tones = (cfg.tones || ['#c9c3b5', '#bdb7a9', '#d2ccbe']).map(c => new THREE.Color(c));
  const dark = new THREE.Color(cfg.dark || '#aaa497'), joint = new THREE.Color(cfg.joint || '#8d887a'), edge = new THREE.Color(cfg.border || '#948e80');
  const pos = [], nor = [], col = [], tmp = new THREE.Color();
  const P = (a, b) => { const x = wx(a, b), z = wz(a, b); return [x, heightAt(x, z) + lift, z]; };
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
  const fan = (poly, c) => { const v = poly.map(q => P(q[0], q[1])); for (let k = 1; k < v.length - 1; k++) tri(v[0], v[k], v[k + 1], c); };
  for (const c of cells.values()) {
    const r = hash2(c.i, c.j, seed), base = r < .08 ? dark : tones[Math.min(tones.length - 1, Math.floor(hash2(c.i, c.j, seed + 1) * tones.length))];
    tmp.copy(base).multiplyScalar(1 + (hash2(c.i, c.j, seed + 2) - .5) * .05);
    const x0 = c.ca - L / 2, x1 = c.ca + L / 2, y0 = c.cb - Wd / 2, y1 = c.cb + Wd / 2;
    if (c.cut || [[0, -1], [0, 1], [-1, 0], [1, 0]].some(([da, db]) => !cellAt(c.cx + (da * (L / 2 + .3)) * gx + (db * (Wd / 2 + .3)) * hx, c.cz + (da * (L / 2 + .3)) * gz + (db * (Wd / 2 + .3)) * hz))) tmp.lerp(edge, .45);
    if (lowPower) { fan(c.poly, tmp); continue; }
    const xj = x0 + JW, yj = y0 + JW;
    const parts = [[[xj, yj], [x1, yj], [x1, y1], [xj, y1]], [[x0, y0], [xj, y0], [xj, y1], [x0, y1]], [[xj, y0], [x1, y0], [x1, yj], [xj, yj]]];   // slab, joint across its start, joint along its side
    parts.forEach((pt, k) => { const q = c.cut ? clipHalf(pt, c.cut.f) : pt; if (q.length >= 3) fan(q, k ? joint : tmp); });
  }
  // The kerb: a course of darker granite round the outer edge, 0.25 m wide and 0.05 m proud of the slabs, with a face down to
  // the lawn. It lies along every cut edge (the zone's border) and along any slab side that borders open ground. None where
  // the paving meets a house, the pond's coping or a footway.
  if (cfg.kerb !== false) {
    const KW = .25, KH = .05, kerbCol = new THREE.Color(cfg.kerbColor || '#a39d90'), kc = new THREE.Color();
    const free = (x, z) => {
      if (ring && (inRing(ring, x, z) || distLine(ring, x, z, true) < 1.4)) return false;
      for (const h of houses) if (inRing(h, x, z) || distLine(h, x, z, true) < .7) return false;
      for (const w of ways) if (distLine(w.pts, x, z, false) < w.hw + .35) return false;
      return true;
    };
    const K = (x, z, dy) => { const h = heightAt(x, z); return [x, h + lift + dy, z, h]; };
    const run = (ax, az, bx, bz, ox_, oz_, seedK) => {   // kerb along the segment a -> b, outward direction (ox_, oz_)
      const mx = (ax + bx) / 2 + ox_ * .35, mz = (az + bz) / 2 + oz_ * .35;
      if (cellAt(mx, mz) || !free(mx, mz)) return;
      for (const t of [0, 1]) if (!free(ax + (bx - ax) * t + ox_ * KW, az + (bz - az) * t + oz_ * KW)) return;   // nor if either end of it would stand against a wall or the coping
      const l = Math.hypot(bx - ax, bz - az); if (l < .05) return;
      const ux = (bx - ax) / l * KW / 2, uz = (bz - az) / l * KW / 2;
      const p0x = ax - ux, p0z = az - uz, p1x = bx + ux, p1z = bz + uz;
      kc.copy(kerbCol).multiplyScalar(1 + (hash2(Math.round(mx * 8), Math.round(mz * 8), seed + 5 + seedK) - .5) * .06);
      const i0 = K(p0x, p0z, KH), i1 = K(p1x, p1z, KH), o1 = K(p1x + ox_ * KW, p1z + oz_ * KW, KH), o0 = K(p0x + ox_ * KW, p0z + oz_ * KW, KH);
      quad(i0, i1, o1, o0, kc);
      const ov = [ox_, 0, oz_], d1 = K(p1x + ox_ * KW, p1z + oz_ * KW, 0), d0 = K(p0x + ox_ * KW, p0z + oz_ * KW, 0);
      quad([o0[0], o0[1], o0[2]], [o1[0], o1[1], o1[2]], [d1[0], d1[3] - .03, d1[2]], [d0[0], d0[3] - .03, d0[2]], kc, ov);
      if (!lowPower) { const s1 = K(p1x, p1z, 0), s0 = K(p0x, p0z, 0); quad(s0, s1, i1, i0, kc, [-ov[0], 0, -ov[2]]); }
    };
    for (const c of cells.values()) {
      if (c.cut && c.cut.edge.length >= 2) {
        const e = c.cut.edge, A = e[0], Bq = e[e.length - 1];
        run(wx(A[0], A[1]), wz(A[0], A[1]), wx(Bq[0], Bq[1]), wz(Bq[0], Bq[1]), c.cut.nx, c.cut.nz, 1);
      }
      const x0 = c.ca - L / 2, x1 = c.ca + L / 2, y0 = c.cb - Wd / 2, y1 = c.cb + Wd / 2;
      if (c.cut) continue;
      for (const [alongA, fixed, sg, from, to] of [[1, y0, -1, x0, x1], [1, y1, 1, x0, x1], [0, x0, -1, y0, y1], [0, x1, 1, y0, y1]]) {
        const A = alongA ? [from, fixed] : [fixed, from], Bq = alongA ? [to, fixed] : [fixed, to], ov = alongA ? [hx * sg, hz * sg] : [gx * sg, gz * sg];
        run(wx(A[0], A[1]), wz(A[0], A[1]), wx(Bq[0], Bq[1]), wz(Bq[0], Bq[1]), ov[0], ov[1], 2);
      }
    }
  }
  if (!cells.size) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(geo, material('#ffffff', {vertexColors: true}));
  mesh.name = 'showcase-paving'; mesh.raycast = () => {};
  return {mesh, triangles: pos.length / 9, cells: cells.size, liftAt: (x, z) => (cellAt(x, z) ? lift : 0)};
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
    const k = e.kind + '|' + (e.color || '') + '|' + (lowPower ? 1 : 0);
    if (!protos.has(k)) { const p = buildProp(e.kind, {lowPower, color: e.color}); p.halos = haloSpots(e.kind, p.glow); protos.set(k, p); }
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
    placed.push({e, x: e.x, y, z: e.z, s, top: y + proto.height * s, radius: Math.max(proto.radius * s, proto.height * s / 2) * .9, mid: y + proto.height * s / 2});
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
  for (const f of effects) { object.add(f.object); triangles += f.triangles || 0; drawCalls += f.drawCalls || 0; }

  // taps: a bounding sphere per prop, and the water plane inside the pond
  const sphere = new THREE.Sphere(), hit = new THREE.Vector3(), notes = spot.notes || {};
  function pick(raycaster) {
    const ray = raycaster.ray;
    let bestT = Infinity, note = null, point = null;
    for (const p of placed) {
      sphere.center.set(p.x, p.mid, p.z); sphere.radius = p.radius;
      if (!ray.intersectSphere(sphere, hit)) continue;
      const t = hit.distanceTo(ray.origin);
      if (t < bestT) { bestT = t; note = p.e.note ? notes[p.e.note] : null; point = p.e.note ? new THREE.Vector3(p.x, p.top, p.z) : null; }
    }
    if (ring && notes.pond && Math.abs(ray.direction.y) > 1e-6) {
      const t = (level - ray.origin.y) / ray.direction.y;
      if (t > 0 && t < bestT) {
        const x = ray.origin.x + ray.direction.x * t, z = ray.origin.z + ray.direction.z * t;
        if (inRing(ring, x, z)) { bestT = t; note = notes.pond; point = new THREE.Vector3(x, level + 1.2, z); }
      }
    }
    return note ? {title: note.title, text: note.text, point} : null;
  }
  return {
    object, pick, effects, counts: {props: placed.length, triangles, drawCalls},
    pools: poolsAt.length,
    placed: placed.map(p => ({kind: p.e.kind, x: p.x, y: p.y, z: p.z, scale: p.s, note: p.e.note || null, group: p.e.group || null})),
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

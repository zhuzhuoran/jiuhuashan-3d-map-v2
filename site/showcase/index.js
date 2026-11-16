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
//     setDusk(k)                   0 = day … 1 = evening: lanterns, lamps and candle flames light up, halos appear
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
// when its centre is in the paved zone (within cfg.apron metres of the pond, or inside one of cfg.areas) and the whole slab
// is clear of the water, of every house (grown by 0.4 m) and of the footways and alleys. The slabs follow the ground
// (heightAt + cfg.lift): one merged mesh, one draw call. On desktops each slab has a thin dark joint on two sides (6
// triangles); on lowPower each is one flat quad (2 triangles).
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
  for (let i = Math.floor(b0 / Wd); i <= Math.ceil(b1 / Wd); i++) {
    const off = rowOff(i);
    for (let j = Math.floor((a0 - off) / L); j <= Math.ceil((a1 - off) / L); j++) {
      const ca = off + (j + .5) * L, cb = (i + .5) * Wd, cx = ox + ca * gx + cb * hx, cz = oz + ca * gz + cb * hz;
      const dp = ring ? distLine(ring, cx, cz, true) : Infinity;
      const inZone = (ring && dp <= apron) || areas.some(a => inRing(a, cx, cz));
      if (!inZone) continue;
      let ok = clear(cx, cz, {pond: .7, way: WAY_EDGE});
      if (ok) for (const [da, db] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) {
        const a = ca + da * L, b = cb + db * Wd;
        if (!clear(ox + a * gx + b * hx, oz + a * gz + b * hz, {pond: .5, way: WAY_EDGE})) { ok = false; break; }
      }
      if (ok) cells.set(key(i, j), {i, j, off, ca, cb, cx, cz});
    }
  }
  const cellAt = (x, z) => {
    const a = (x - ox) * gx + (z - oz) * gz, b = (x - ox) * hx + (z - oz) * hz, i = Math.floor(b / Wd), off = rowOff(i);
    return cells.get(key(i, Math.floor((a - off) / L)));
  };
  // colours
  const tones = (cfg.tones || ['#c9c3b5', '#bdb7a9', '#d2ccbe']).map(c => new THREE.Color(c));
  const dark = new THREE.Color(cfg.dark || '#aaa497'), joint = new THREE.Color(cfg.joint || '#8d887a'), edge = new THREE.Color(cfg.border || '#948e80');
  const pos = [], nor = [], col = [], tmp = new THREE.Color();
  const P = (a, b) => { const x = ox + a * gx + b * hx, z = oz + a * gz + b * hz; return [x, heightAt(x, z) + lift, z]; };
  const tri = (p, q, r, c) => {
    let u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[1] < 0) { [q, r] = [r, q]; n = [-n[0], -n[1], -n[2]]; }
    const l = Math.hypot(n[0], n[1], n[2]) || 1;
    for (const s of [p, q, r]) { pos.push(s[0], s[1], s[2]); nor.push(n[0] / l, n[1] / l, n[2] / l); col.push(c.r, c.g, c.b); }
  };
  const quad = (p, q, r, s, c) => { tri(p, q, r, c); tri(p, r, s, c); };
  for (const c of cells.values()) {
    const r = hash2(c.i, c.j, seed), base = r < .08 ? dark : tones[Math.min(tones.length - 1, Math.floor(hash2(c.i, c.j, seed + 1) * tones.length))];
    tmp.copy(base).multiplyScalar(1 + (hash2(c.i, c.j, seed + 2) - .5) * .05);
    const x0 = c.ca - L / 2, x1 = c.ca + L / 2, y0 = c.cb - Wd / 2, y1 = c.cb + Wd / 2;
    const rim = [[0, -1], [0, 1], [-1, 0], [1, 0]].some(([da, db]) => !cellAt(c.cx + (da * (L / 2 + .3)) * gx + (db * (Wd / 2 + .3)) * hx, c.cz + (da * (L / 2 + .3)) * gz + (db * (Wd / 2 + .3)) * hz));
    if (rim) tmp.lerp(edge, .45);
    if (lowPower) { quad(P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1), tmp); continue; }
    const xj = x0 + JW, yj = y0 + JW, g = [[P(x0, y0), P(x0, yj), P(x0, y1)], [P(xj, y0), P(xj, yj), P(xj, y1)], [P(x1, y0), P(x1, yj), P(x1, y1)]];
    quad(g[1][1], g[2][1], g[2][2], g[1][2], tmp);                 // the slab
    quad(g[0][0], g[1][0], g[1][2], g[0][2], joint);               // the joint across its start
    quad(g[1][0], g[2][0], g[2][1], g[1][1], joint);               // the joint along its side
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
    placed: placed.map(p => ({kind: p.e.kind, x: p.x, y: p.y, z: p.z, scale: p.s, note: p.e.note || null, group: p.e.group || null})),
    setDusk(k) {
      glowMat.color.setScalar(GLOW_DAY + (1 - GLOW_DAY) * k);
      haloK.value = k; if (haloMesh) haloMesh.visible = k > .001;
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

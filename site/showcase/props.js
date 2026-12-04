// A library of small 3D props (stone lions, incense burners, lanterns, feed basins, parasols, trees ...) for dressing a scenic spot like a
// diorama. Same house style as street-life.js: flat-shaded faceted shapes with a flat per-vertex colour, no textures, one
// merged non-indexed geometry per prop. Everything is built at real size in metres: origin on the ground in the middle of
// the footprint, +y up, the prop's front faces +x. Parts that light up in the evening (lantern bodies, flames, lamp panes)
// come back as a separate "glow" geometry in their lit colour so the caller can draw them with an unlit material.
//
//   buildProp(kind, {lowPower, color, w, d, h, mirror, variant, n}) -> {body, glow | null, height, radius, triangles, anchors}
//   (color: the canopy colour of a parasol, default '#c9412c'; w, d, h: length, depth and height of a stonePlatform in metres,
//   default 12 x 7 x 0.9; variant, n: a few kinds have a second form or a count of tiers; every kind ignores the options it
//   does not use. anchors: {smoke: y} on the censers, the height in metres at which incense smoke leaves them.)
//   The kinds added for the temple spots are each drawn from one photo of the dossiers in build/showcase/ref/<temple>/; the
//   photo is named in a comment above its builder. FENCE_KINDS lists the tileable segment kinds (length along the prop's z axis,
//   front on +x) that index.js lays along a path.
//
// Pure: no DOM, no randomness beyond fixed seeds, so the same call always returns the same geometry.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// ---- palette (kept inside what the map already uses) ----
const GR = '#b9b3a6', GR_D = '#a39d90', GR_L = '#d2ccbe', MARBLE = '#eeeae0';
const WOOD_D = '#5a3f2b', WOOD_L = '#7c5b3c', INK = '#25331f', RED = '#c9412c', LAC = '#a8321f';
const APRICOT = '#e2b458', GOLD = '#e6b93a', BRONZE = '#5d5a45', VERD = '#6f8a72', IRON = '#2e2f2d';
const GLOW = '#ffd98a', LANTERN = '#ff7a3d', CREAM = '#fffcf2', GREEN_SIGN = '#2fae6a', PANEL = '#f4f1e8';
const FOREST = ['#2f6b3c', '#3f8048', '#56964f', '#74ad58'];
const SOIL = '#6b563f', SHADOW = '#1f2420', STONE_INK = '#6e695d', PINK = '#ee9db4', PINK_L = '#f6c3d0';
const R2 = Math.SQRT2;

// ---- geometry helpers ----
// A shape in place with a flat vertex colour. Non-indexed with face normals, no uv.
function part(geometry, color, x = 0, y = 0, z = 0) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  g.deleteAttribute('uv'); g.translate(x, y, z); g.computeVertexNormals();
  const c = new THREE.Color(color);
  const n = g.attributes.position.count, out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { out[i * 3] = c.r; out[i * 3 + 1] = c.g; out[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  return g;
}
// keep only some face groups of an indexed primitive (drops the hidden cap or underside), and any zero-area triangle
// (a cone's apex ring) so every face has a real normal
function keepGroups(g, keep) {
  const src = g.index.array, p = g.attributes.position, out = [];
  const same = (a, b) => p.getX(a) === p.getX(b) && p.getY(a) === p.getY(b) && p.getZ(a) === p.getZ(b);
  for (const gr of g.groups) if (keep(gr.materialIndex)) for (let i = gr.start; i < gr.start + gr.count; i += 3) {
    const a = src[i], b = src[i + 1], c = src[i + 2];
    if (!same(a, b) && !same(b, c) && !same(a, c)) out.push(a, b, c);
  }
  g.setIndex(out); g.clearGroups();
  return g;
}
// y is the BOTTOM of the box; the underside is skipped when it rests on the ground (or sb is set)
const boxG = (w, h, d, sb) => { const g = new THREE.BoxGeometry(w, h, d); return sb ? keepGroups(g, m => m !== 3) : g; };
const box = (w, h, d, color, x, y0, z, sb = y0 <= .02) => part(boxG(w, h, d, sb), color, x, y0 + h / 2, z);
// cylinder / cone (rt = top radius, rb = bottom radius); caps: 'top' | 'bottom' | 'both' | 'none'
function cylG(rt, rb, h, seg, caps = 'top', rot = 0) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  keepGroups(g, m => m === 0 || (m === 1 && (caps === 'top' || caps === 'both')) || (m === 2 && (caps === 'bottom' || caps === 'both')));
  return rot ? g.rotateY(rot) : g;
}
const cyl = (rt, rb, h, seg, color, x, y0, z, caps = 'top', rot = 0) => part(cylG(rt, rb, h, seg, caps, rot), color, x, y0 + h / 2, z);
// square hip roof / pyramid frustum with straight edges: half-widths at the top and at the bottom
const roof4 = (halfTop, halfBase, h, color, x, y0, z) => cyl(halfTop * R2, halfBase * R2, h, 4, color, x, y0, z, 'none', Math.PI / 4);
const ico = (r, color, x, y, z, sy = 1, detail = 0) => part(new THREE.IcosahedronGeometry(r, detail).scale(1, sy, 1), color, x, y, z);
// a tapered round limb between two points (a branch, a brace, a petal)
function limbG(p0, p1, r0, r1, seg, caps) {
  const a = new THREE.Vector3(...p0), d = new THREE.Vector3(...p1).sub(a), len = d.length();
  const g = cylG(r1, r0, len, seg, caps);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  return g.translate(a.x + d.x * len / 2, a.y + d.y * len / 2, a.z + d.z * len / 2);
}
const limb = (p0, p1, r0, r1, seg, color, caps = 'none') => part(limbG(p0, p1, r0, r1, seg, caps), color);

// A flat convex polygon (fan), wound so that it faces the hint direction.
function fanG(pts, hint) {
  const pos = [];
  for (let i = 1; i < pts.length - 1; i++) {
    let a = pts[0], b = pts[i], c = pts[i + 1];
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) [b, c] = [c, b];
    pos.push(...a, ...b, ...c);
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
}
const flat = (pts, hint, color) => part(fanG(pts, hint), color);
const qx = (wz, hy, color, x, yc, z, s = 1) => flat([[x, yc - hy / 2, z - wz / 2], [x, yc - hy / 2, z + wz / 2], [x, yc + hy / 2, z + wz / 2], [x, yc + hy / 2, z - wz / 2]], [s, 0, 0], color);
const qy = (wx, wz, color, x, y, z) => flat([[x - wx / 2, y, z - wz / 2], [x + wx / 2, y, z - wz / 2], [x + wx / 2, y, z + wz / 2], [x - wx / 2, y, z + wz / 2]], [0, 1, 0], color);

// A convex polygon (u, v) extruded between w0 and w1; map(u, v, w) puts it in 3D. Faces point away from the centre; skip(n)
// drops faces by normal (e.g. the underside). Used for gable roofs, arrow boards, cheek walls.
function prismG(pts, w0, w1, map, skip) {
  const n = pts.length, P0 = pts.map(([u, v]) => map(u, v, w0)), P1 = pts.map(([u, v]) => map(u, v, w1));
  const c = [0, 0, 0];
  for (const p of [...P0, ...P1]) { c[0] += p[0] / (2 * n); c[1] += p[1] / (2 * n); c[2] += p[2] / (2 * n); }
  const pos = [];
  const emit = (a, b, d) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let nr = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const m = [(a[0] + b[0] + d[0]) / 3 - c[0], (a[1] + b[1] + d[1]) / 3 - c[1], (a[2] + b[2] + d[2]) / 3 - c[2]];
    if (nr[0] * m[0] + nr[1] * m[1] + nr[2] * m[2] < 0) { [b, d] = [d, b]; nr = nr.map(t => -t); }
    const l = Math.hypot(...nr) || 1;
    if (skip && skip({x: nr[0] / l, y: nr[1] / l, z: nr[2] / l})) return;
    pos.push(...a, ...b, ...d);
  };
  for (let i = 1; i < n - 1; i++) { emit(P0[0], P0[i], P0[i + 1]); emit(P1[0], P1[i], P1[i + 1]); }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; emit(P0[i], P0[j], P1[j]); emit(P0[i], P1[j], P1[i]); }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
}
const noUnder = n => n.y < -.9;
const XYZ = (u, v, w) => [u, v, w];     // polygon in the xy plane, extruded along z
const ZYX = (u, v, w) => [w, v, u];     // polygon in the zy plane, extruded along x

// a ring wall (outer face, inner face, top) of `seg` flat segments
function ring(ro, ri, h, seg, y0, color) {
  const out = [], P = (r, a, y) => [r * Math.cos(a), y, r * Math.sin(a)];
  for (let i = 0; i < seg; i++) {
    const a0 = i / seg * 2 * Math.PI, a1 = (i + 1) / seg * 2 * Math.PI, am = (a0 + a1) / 2, ux = Math.cos(am), uz = Math.sin(am);
    out.push(flat([P(ro, a0, y0), P(ro, a1, y0), P(ro, a1, y0 + h), P(ro, a0, y0 + h)], [ux, 0, uz], color),
      flat([P(ri, a0, y0), P(ri, a1, y0), P(ri, a1, y0 + h), P(ri, a0, y0 + h)], [-ux, 0, -uz], color),
      flat([P(ro, a0, y0 + h), P(ro, a1, y0 + h), P(ri, a1, y0 + h), P(ri, a0, y0 + h)], [0, 1, 0], color));
  }
  return out;
}
// a two-sided hanging tag (two coincident quads facing opposite ways); phi = direction it faces, in the xz plane
function tag(x, yTop, z, phi, w, h, color) {
  const dx = Math.cos(phi), dz = Math.sin(phi), tx = -dz * w / 2, tz = dx * w / 2, e = .004;
  const q = s => [[x + tx + dx * e * s, yTop, z + tz + dz * e * s], [x - tx + dx * e * s, yTop, z - tz + dz * e * s],
    [x - tx + dx * e * s, yTop - h, z - tz + dz * e * s], [x + tx + dx * e * s, yTop - h, z + tz + dz * e * s]];
  return [flat(q(1), [dx, 0, dz], color), flat(q(-1), [-dx, 0, -dz], color)];
}
function seeded(seed) {
  return () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// ---- the props: each returns {body: [...parts], glow: [...parts]} ----

function stoneLion(lo) {
  const MOUTH = '#4a463e';
  // a box that leans back (rotated about its bottom centre)
  const lean = (w, h, d, color, x, y0, z, a) => part(boxG(w, h, d, true).translate(0, h / 2, 0).rotateZ(a), color, x, y0, z);
  const b = [box(1.05, .12, .75, GR, 0, 0, 0), box(.85, .36, .55, GR_D, 0, .12, 0, true), box(.95, .12, .65, GR_L, 0, .48, 0, true),   // plinth
    lean(.46, .85, .42, GR, -.06, .6, 0, .1),                                  // torso, leaning back
    box(.22, .55, .42, GR, .2, .65, 0, true),                                  // chest pushed forward
    box(.26, .07, .46, LAC, .2, 1.05, 0, true), cyl(0, .06, .1, 4, GOLD, .34, .93, 0, 'none'),   // collar band and bell
    box(.13, .66, .13, GR_D, .38, .69, -.14, true), box(.2, .09, .17, GR, .42, .6, -.14, true),   // right foreleg and paw
    box(.13, .44, .13, GR_D, .38, .91, .14, true), box(.26, .09, .17, GR, .45, .82, .14, true),    // left foreleg, its paw on the ball
    ico(.11, GR_L, .57, .71, .14, 1, lo ? 0 : 1),
    limb([-.3, .7, 0], [-.48, 1.0, 0], .08, 0, 4, GR_D),                       // upturned tail
    // head: cube skull pushed forward, broad muzzle, dark mouth, flat nose, bulging eyes under heavy brows, small ears
    box(.5, .5, .52, GR_L, .08, 1.3, 0, true), box(.12, .22, .5, MARBLE, .39, 1.45, 0, true),   // short broad muzzle, high on the face
    qx(.38, .05, MOUTH, .451, 1.51, 0),
    qx(.04, .04, MOUTH, .394, 1.7, .15), qx(.04, .04, MOUTH, .394, 1.7, -.15),
    cyl(0, .06, .1, 4, GR_D, 0, 1.8, .2, 'none'), cyl(0, .06, .1, 4, GR_D, 0, 1.8, -.2, 'none')];
  if (!lo) b.push(box(.06, .06, .24, GR_D, .45, 1.6, 0, true), box(.1, .07, .5, GR_D, .3, 1.76, 0, true),   // flat nose, heavy brow
    part(new THREE.OctahedronGeometry(.065), MARBLE, .33, 1.7, .15), part(new THREE.OctahedronGeometry(.065), MARBLE, .33, 1.7, -.15));
  if (!lo) b.push(box(.3, .3, .16, GR_D, -.2, .6, .27, true), box(.3, .3, .16, GR_D, -.2, .6, -.27, true));
  // mane: a collar of flattened curls round the back and sides of the head and down the nape, never over the face
  const mane = [[-.2, 1.72, 0], [-.17, 1.7, .2], [-.17, 1.7, -.2], [.02, 1.58, .33], [.02, 1.58, -.33], [.02, 1.4, .32], [.02, 1.4, -.32], [-.24, 1.5, 0], [-.27, 1.3, 0]];
  for (const [x, y, z] of mane.slice(0, 7)) b.push(lo ? part(new THREE.OctahedronGeometry(.16).scale(1, .7, 1), GR_D, x, y, z) : ico(.15, GR_D, x, y, z, .7));
  return {body: b};
}

function censer(lo) {
  const b = [box(1.1, .1, 1.1, GR, 0, 0, 0)];
  for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3; b.push(cyl(.06, .09, .3, 4, BRONZE, .3 * Math.cos(a), .1, .3 * Math.sin(a))); }
  b.push(cyl(.5, .36, .4, 8, BRONZE, 0, .38, 0));                               // round belly
  if (!lo) b.push(cyl(.55, .5, .07, 8, VERD, 0, .78, 0), part(new THREE.CircleGeometry(.42, 8).rotateX(-Math.PI / 2), SHADOW, 0, .855, 0));
  for (const s of [-1, 1]) {                                                      // ear handles
    b.push(box(.1, .34, .1, BRONZE, 0, .7, s * .6, true));
    if (!lo) b.push(box(.14, .06, .16, VERD, 0, 1.04, s * .6, true));
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.push(box(.09, 1.72, .09, BRONZE, sx * .46, .1, sz * .46, true));   // four posts
  if (!lo) b.push(box(1.14, .08, 1.14, BRONZE, 0, 1.82, 0));
  b.push(roof4(.24, .65, .3, VERD, 0, 1.9, 0));                                   // lower tier
  if (!lo) b.push(box(.34, .12, .34, BRONZE, 0, 2.2, 0, true));
  b.push(roof4(.06, .4, lo ? .36 : .22, VERD, 0, lo ? 2.18 : 2.32, 0), cyl(0, .05, .14, 4, GOLD, 0, 2.54, 0, 'none'));
  return {body: b};
}

function candleRack(lo) {
  const b = [], g = [];
  if (!lo) b.push(box(.8, .1, 1.8, GR_D, 0, 0, 0));
  const y0 = lo ? 0 : .1;
  for (const sz of [-1, 1]) {
    b.push(box(.06, 1.42 - y0, .06, IRON, -.37, y0, sz * .85, true));
    if (!lo) b.push(box(.06, 1.3 - y0, .06, IRON, -.03, y0, sz * .85, true));
  }
  b.push(box(.42, .05, 1.7, IRON, .22, .45, 0, true), box(.38, .05, 1.7, IRON, -.2, .85, 0, true));
  if (!lo) b.push(box(.04, .09, 1.7, IRON, .43, .45, 0, true));
  b.push(part(boxG(.5, .05, 1.9, true).rotateZ(-.25), IRON, -.24, 1.43, 0));     // sloped canopy, high at the back
  const n = lo ? 4 : 7, step = lo ? .5 : .25;
  for (let i = 0; i < n; i++) {
    const z = (i - (n - 1) / 2) * step;
    for (const [x, y] of [[.22, .5], [-.2, .9]]) {
      b.push(cyl(.045, .045, .3, 3, RED, x, y, z));
      g.push(cyl(0, .05, .13, 3, GLOW, x, y + .3, z, 'none'));
    }
  }
  return {body: b, glow: g};
}

// dongya/web_05_yellow_hall_lanterns.jpg (a pair of grey stone lanterns at the yellow hall's door) and roushen/web_09_yellow_hall_stair.jpg
// (ornate ones along the stair): a wide lotus-petal foot, a slender shaft with a ring, a lotus seat, a six-sided fire box with latticed
// windows (the lit part), and a broad flared roof with a ball on top. About 1.9 m.
function stoneLantern(lo) {
  const s = lo ? 4 : 6, b = [cyl(.34, .4, .14, s, GR_D, 0, 0, 0), cyl(.26, .34, .12, s, GR, 0, .14, 0, 'none'), cyl(.1, .13, .5, s, GR, 0, .26, 0, 'none'), cyl(.17, .1, .08, s, GR_L, 0, .5, 0, 'none'),
    cyl(.2, .1, .12, s, GR_L, 0, .76, 0, 'none'), cyl(.3, .24, .08, s, GR_D, 0, .88, 0, 'top'), cyl(.24, .24, .4, s, GR, 0, .96, 0, 'none'),
    cyl(.36, .46, .1, s, GR_D, 0, 1.36, 0, 'none'), cyl(.07, .36, .26, s, GR, 0, 1.46, 0, 'none'), ico(.09, GR_L, 0, 1.78, 0, 1.2)];
  if (!lo) b.push(cyl(.06, .06, .06, s, GR_D, 0, .42, 0, 'none'));
  const g = [];                                                                   // the fire box's windows, on four of its six faces
  for (let k = 0; k < (lo ? 2 : 4); k++) {
    const a = (lo ? k * 2 : k) * Math.PI / (lo ? 2 : 2) + (lo ? Math.PI / 4 : Math.PI / 6), r = .24 * Math.cos(Math.PI / s) + .006, ca = Math.cos(a), sa = Math.sin(a), at = (u, y) => [ca * r - sa * u, y, sa * r + ca * u];
    g.push(flat([at(-.1, 1.04), at(.1, 1.04), at(.1, 1.3), at(-.1, 1.3)], [ca, 0, sa], GLOW));
  }
  return {body: b, glow: g};
}

function lanternPole(lo) {
  const b = [box(.34, .18, .34, GR, 0, 0, 0), box(.14, 2.85, .14, WOOD_D, 0, .18, 0, true), roof4(.02, .22, .16, WOOD_L, 0, 3.03, 0),
    box(.1, .1, 1.4, WOOD_D, 0, 2.78, 0)], g = [];
  if (!lo) for (const s of [-1, 1]) b.push(limb([0, 2.45, 0], [0, 2.8, s * .45], .045, .035, 4, WOOD_L));
  for (const s of [-1, 1]) {
    const z = s * .55;
    if (!lo) b.push(cyl(.012, .012, .17, 4, IRON, 0, 2.6, z, 'none'));
    b.push(cyl(.05, .1, .07, lo ? 4 : 6, GOLD, 0, 2.58, z, 'top'), cyl(.07, .05, .05, lo ? 4 : 6, GOLD, 0, 2.07, z, 'bottom'),
      cyl(.05, 0, .28, 4, RED, 0, 1.8, z, 'none'));
    g.push(ico(.23, LANTERN, 0, 2.34, z, 1.15));
  }
  return {body: b, glow: g};
}

function streetLamp(lo) {
  const b = [roof4(.13, .2, .4, GR_D, 0, 0, 0), cyl(.055, .07, 2.6, 6, IRON, 0, .4, 0, 'none'), box(.5, .05, .5, IRON, 0, 3, 0, true),
    box(.52, .05, .52, IRON, 0, 3.55, 0, true), roof4(.04, .34, .26, IRON, 0, 3.6, 0), cyl(0, .05, .14, 4, GOLD, 0, 3.86, 0, 'none')];
  if (!lo) b.push(cyl(.1, .06, .12, 6, IRON, 0, 2.88, 0, 'top'));
  for (const sx of [-1, 1]) for (const sz of lo ? [sx] : [-1, 1]) b.push(box(.06, .5, .06, IRON, sx * .19, 3.05, sz * .19, true));
  return {body: b, glow: [cyl(.26, .26, .5, 4, '#ffe3a8', 0, 3.05, 0, 'none', Math.PI / 4)]};
}

function wishTree(lo) {
  const b = [...ring(1.2, .95, .32, lo ? 6 : 8, 0, GR), part(new THREE.CircleGeometry(.95, lo ? 6 : 8).rotateX(-Math.PI / 2), SOIL, 0, .26, 0),
    limb([0, .2, 0], [.4, 2.1, 0], .65, .5, 6, WOOD_D),                            // short stout leaning trunk
    limb([.4, 2, 0], [-2, 4.3, 1.2], .38, .2, 6, WOOD_D), limb([.4, 2, 0], [2, 4.3, .9], .38, .2, 6, WOOD_D),
    limb([.4, 2, 0], [.2, 4.4, -2.2], .34, .2, 6, WOOD_L)];                      // three thick boughs
  // layered, flattened crown masses spreading about 7.5 m: three low ones on the boughs, two above, one on top
  const crowns = [[-2, 4.8, 1.2, 1.7, .5, 0], [2, 4.8, .9, 1.7, .5, 1], [.2, 4.9, -2.2, 1.7, .5, 0],
    [-.8, 6.1, -.6, 1.9, .55, 2], [1.2, 6.4, .6, 1.6, .55, 2], [0, 7.5, 0, 1.4, .6, 3]];
  crowns.forEach(([x, y, z, r, sy, c], i) => b.push(ico(r, FOREST[c], x, y, z, sy, !lo && i < 3 ? 1 : 0)));
  // long red (a few gold) wish strips hanging from the rim and underside of the lower crowns, on their outer sides
  const rnd = seeded(11), n = lo ? 8 : 17;
  for (let i = 0; i < n; i++) {
    const [cx, cy, cz, r, sy] = crowns[i % 3], th = Math.atan2(cz, cx || .01) + (cx < 0 ? Math.PI : 0) + (rnd() - .5) * 2.6, f = .88 + rnd() * .1;
    b.push(...tag(cx + Math.cos(th) * r * f, cy - r * sy * Math.sqrt(1 - f * f) + .25, cz + Math.sin(th) * r * f, th, .14, .8 + rnd() * .2, i % 5 === 4 ? '#f5be32' : '#d9432f'));
  }
  return {body: b};
}

function bench() {
  return {body: [box(.38, .32, .3, GR_D, 0, 0, -.55), box(.38, .32, .3, GR_D, 0, 0, .55), box(.46, .13, 1.6, GR_L, 0, .32, 0)]};
}

function signpost(lo) {
  const b = [box(.3, .14, .3, GR, 0, 0, 0), box(.14, 2.1, .14, WOOD_D, 0, .14, 0, true), roof4(.04, .2, .18, IRON, 0, 2.24, 0)];
  if (!lo) b.push(ico(.05, GOLD, 0, 2.46, 0));
  // three vertical arrow boards (cream with an ink edge) pointing different ways
  for (const [yc, ang, len] of [[1.36, -.6, 1.1], [1.7, 2.6, 1], [2.04, .55, 1.15]]) {
    const h = .3, t = .22, m = .035;
    const ink = [[-m, -h / 2 - m], [len - t, -h / 2 - m], [len + m * 1.5, 0], [len - t, h / 2 + m], [-m, h / 2 + m]];
    const face = [[0, -h / 2], [len - t, -h / 2], [len, 0], [len - t, h / 2], [0, h / 2]];
    for (const [s, hint] of [[1, [0, 0, 1]], [-1, [0, 0, -1]]]) b.push(part(fanG(face.map(([u, v]) => [u, v, s * .0355]), hint).rotateY(ang).translate(0, yc, 0), CREAM));
    b.push(part(prismG(ink, -.035, .035, XYZ).rotateY(ang).translate(0, yc, 0), INK));
  }
  return {body: b};
}

function stall(lo) {
  const b = [box(.8, .5, 1.7, WOOD_L, 0, .42, 0, true), box(.9, .05, 1.8, WOOD_D, 0, .92, 0), qx(1.5, .3, LAC, .401, .66, 0)];
  for (const s of [-1, 1]) b.push(part(cylG(.38, .38, .1, lo ? 5 : 8, 'both').rotateX(Math.PI / 2), WOOD_D, 0, .38, s * .96));
  if (!lo) for (const s of [-1, 1]) b.push(box(.9, .06, .06, WOOD_D, -.85, .5, s * .4, true));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) if (!lo || sx < 0) b.push(box(.07, .93, .07, WOOD_D, sx * .4, .97, sz * .82, true));
  // striped red / yellow canopy: strips of a gable roof across the cart, a fringe hanging in front
  const N = lo ? 4 : 6, W = 1.9 / N;
  for (let i = 0; i < N; i++) {
    const z0 = -.95 + i * W, z1 = z0 + W, c = i % 2 ? GOLD : RED;
    b.push(part(prismG([[-.5, 0], [.5, 0], [0, .3]], z0, z1, (u, v, w) => [u, 1.9 + v, w], n => Math.abs(n.z) > .9), c));
    if (!lo) b.push(flat([[.505, 1.9, z0], [.505, 1.9, z1], [.505, 1.72, (z0 + z1) / 2]], [1, 0, 0], c));
  }
  b.push(flat([[-.5, 1.9, -.95], [.5, 1.9, -.95], [0, 2.2, -.95]], [0, 0, -1], GOLD), flat([[-.5, 1.9, .95], [.5, 1.9, .95], [0, 2.2, .95]], [0, 0, 1], GOLD));
  // incense bundles standing in a rack, and boxes of stock
  if (!lo) b.push(box(.22, .1, 1.1, WOOD_D, -.2, .97, -.36, true));
  for (let i = 0; i < (lo ? 3 : 5); i++) b.push(cyl(.05, .05, .8, 4, i % 2 ? GOLD : RED, -.2, lo ? .97 : 1.07, (lo ? -.7 + .35 * i : -.8 + .22 * i)));
  b.push(box(.3, .2, .4, APRICOT, .15, .97, .55, true));
  if (!lo) b.push(box(.24, .16, .3, LAC, .15, 1.17, .55, true), box(.2, .12, .26, GOLD, .15, 1.33, .55, true));
  return {body: b};
}

function busStopSign() {
  const w = .4, h = .475, c = .14, board = [[-w + c, -h], [w - c, -h], [w, -h + c], [w, h - c], [w - c, h], [-w + c, h], [-w, h - c], [-w, -h + c]];
  const yc = 2.125, at = (pts, x) => pts.map(([u, v]) => [x, yc + v, u]);
  const pw = .28, ph = .24, pc = .08, pan = [[-pw + pc, -ph], [pw - pc, -ph], [pw, -ph + pc], [pw, ph - pc], [pw - pc, ph], [-pw + pc, ph], [-pw, ph - pc], [-pw, -ph + pc]];
  const pyY = v => yc + .18 + v;
  return {body: [roof4(.15, .15, .1, GR_D, 0, 0, 0), cyl(.045, .055, 2.35, 6, IRON, 0, .1, 0, 'top'),
    part(prismG(board, .06, .12, ZYX).translate(0, yc, 0), GREEN_SIGN),
    flat(at(pan, .1205).map(([x, y, z]) => [x, y + .16, z]), [1, 0, 0], PANEL),
    qx(.34, .2, GREEN_SIGN, .122, pyY(0), 0), qx(.28, .07, PANEL, .1225, pyY(.04), 0),   // a tiny bus pictogram
    qx(.07, .05, IRON, .1225, pyY(-.11), -.1), qx(.07, .05, IRON, .1225, pyY(-.11), .1),
    box(.4, .4, 1.1, GR, .55, 0, 0), box(.5, .06, 1.2, WOOD_L, .55, .4, 0)]};
}

function lotusPad(lo) {
  const b = [], leaves = [[.48, -.12, .1, '#4f8f4a', .6], [.34, .38, -.28, '#5aa04f', 2.8], [.28, .2, .5, '#6bb05a', 4.4],
    [.24, -.5, -.35, '#3f8048', 5.2], [.2, -.35, .55, '#5aa04f', 1.5]];
  leaves.slice(0, lo ? 4 : 5).forEach(([r, x, z, col, rot], i) => {
    const notch = i === 0 || i === 3, g = notch ? new THREE.CircleGeometry(r, 10, rot, Math.PI * 1.8) : new THREE.CircleGeometry(r, 10);
    b.push(part(g.rotateX(-Math.PI / 2), col, x, .02 + .008 * i, z));
  });
  const fx = .28, fz = .02, fy = .05;
  const petals = (n, r0, r1, y1, rad, col, off) => {
    for (let i = 0; i < n; i++) {
      const a = off + i * 2 * Math.PI / n, ca = Math.cos(a), sa = Math.sin(a);
      b.push(limb([fx + ca * r0, fy, fz + sa * r0], [fx + ca * r1, y1, fz + sa * r1], rad, 0, 4, col));
    }
  };
  petals(lo ? 5 : 6, .04, .13, .25, .055, PINK, 0);
  if (!lo) petals(4, .02, .04, .25, .045, PINK_L, .4);
  b.push(cyl(.035, .04, .05, 5, GOLD, fx, .17, fz));
  return {body: b};
}

function stele() {
  const arch = [[-.28, .58], [.28, .58]];
  for (let k = 0; k <= 4; k++) { const a = k * Math.PI / 4; arch.push([.28 * Math.cos(a), 1.5 + .28 * Math.sin(a)]); }
  const b = [box(.7, .18, 1.3, GR_D, 0, 0, 0), box(.55, .18, 1.0, GR, 0, .18, 0), box(.22, 1.44, .8, GR_L, 0, .36, 0, true),
    part(keepGroups(new THREE.CylinderGeometry(.4, .4, .22, 8, 1, false, 0, Math.PI), () => true).rotateZ(Math.PI / 2), GR_L, 0, 1.8, 0),
    flat(arch.map(([z, y]) => [.116, y, z]), [1, 0, 0], STONE_INK)];
  for (const z of [-.18, -.06, .06, .18]) b.push(qx(.035, .8, SHADOW, .118, 1.08, z));
  return {body: b};
}

function trashBin() {
  const b = [box(.56, .1, 1.08, GR_D, 0, 0, 0), box(.52, .78, 1.04, WOOD_L, 0, .1, 0, true),
    part(prismG([[-.34, 0], [.34, 0], [0, .17]], -.6, .6, (u, v, w) => [u, .88 + v, w], noUnder), WOOD_D)];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.push(box(.07, .8, .07, WOOD_D, sx * .27, .1, sz * .53, true));
  for (const [z, col] of [[-.27, GREEN_SIGN], [.27, APRICOT]]) {
    b.push(qx(.36, .22, SHADOW, .262, .55, z), qx(.36, .08, col, .262, .74, z), box(.06, .05, .4, WOOD_D, .27, .66, z, true));
  }
  return {body: b};
}

function planter(lo) {
  const b = [box(.86, .46, .86, GR, 0, 0, 0), box(.94, .08, .94, GR_L, 0, .46, 0), qy(.7, .7, SOIL, 0, .545, 0)];
  if (!lo) for (const s of [-1, 1]) b.push(qx(.5, .22, GR_D, s * .431, .24, 0, s),   // carved panels on the sides
    flat([[-.25, .13, s * .431], [-.25, .35, s * .431], [.25, .35, s * .431], [.25, .13, s * .431]], [0, 0, s], GR_D));
  b.push(ico(.33, FOREST[1], 0, .79, 0, .95, lo ? 0 : 1));
  if (!lo) b.push(ico(.15, FOREST[2], .1, .98, .05));
  return {body: b};
}

function bollard() {
  return {body: [cyl(.15, .17, .42, 8, GR, 0, 0, 0), cyl(.19, .19, .05, 8, GR_L, 0, .42, 0), cyl(.02, .13, .19, 6, GR_L, 0, .47, 0, 'none')]};
}

function incenseTable(lo) {
  const b = [box(.74, .07, 1.64, LAC, 0, .86, 0, true), qy(.5, 1, APRICOT, 0, .931, 0)];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.push(box(.07, .86, .07, WOOD_D, sx * .28, 0, sz * .72));
  if (!lo) b.push(box(.6, .1, 1.5, LAC, 0, .76, 0, true));
  b.push(box(.03, .62, 1.52, APRICOT, .385, .3, 0, true));
  if (!lo) {
    b.push(qx(.5, .3, GOLD, .401, .6, 0));
    for (let i = 0; i < 6; i++) { const z0 = -.76 + i * .253; b.push(flat([[.401, .3, z0], [.401, .3, z0 + .253], [.401, .2, z0 + .1265]], [1, 0, 0], GOLD)); }
  }
  b.push(cyl(.14, .09, .1, 8, BRONZE, 0, .942, 0));
  for (const s of [-1, 1]) {
    b.push(cyl(.045, .075, .12, 6, MARBLE, 0, .942, s * .55));
    if (!lo) b.push(ico(.045, RED, 0, 1.075, s * .55));
  }
  return {body: b};
}

function stoneSteps() {
  const b = [];
  for (let k = 0; k < 4; k++) b.push(box(.4, .15 * (k + 1), 2.56, k % 2 ? GR_D : GR, .8 - .4 * k - .2, 0, 0));
  for (const s of [-1, 1]) {
    const z0 = s > 0 ? 1.28 : -1.5, z1 = z0 + .22;
    b.push(part(prismG([[.8, 0], [.8, .3], [-.8, .6], [-.8, 0]], z0, z1, XYZ, noUnder), GR_D),
      part(prismG([[.8, .3], [.8, .33], [-.8, .63], [-.8, .6]], z0 - .02, z1 + .02, XYZ, noUnder), GR_L),
      box(.24, .42, .24, GR, .68, 0, s * 1.39), ico(.09, GR_L, .68, .5, s * 1.39));
  }
  return {body: b};
}

// a market umbrella: eight-panel canopy 2.6 m across, a small round table round the pole, two stools
function parasol(lo, {color = RED} = {}) {
  const b = [], R = 1.3, N = 8, yR = 2.05, yTop = 2.45, cream = '#f4efe3', dark = new THREE.Color(color).multiplyScalar(.62);
  const rim = a => [Math.cos(a) * R, yR, Math.sin(a) * R];
  b.push(cyl(.04, .05, yR, 6, IRON, 0, 0, 0, 'none'), cyl(.02, .03, .08, 4, GOLD, 0, yTop - .02, 0, 'none'));
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, c = (i + 1) * 2 * Math.PI / N, m = (a + c) / 2, mid = [Math.cos(m) * .45, 1, Math.sin(m) * .45];
    b.push(flat([[0, yTop, 0], rim(a), rim(c)], mid, i % 2 ? cream : color));
    if (!lo) {                                                                   // a short fringe under each panel
      const lowr = p => [p[0], p[1] - .12, p[2]];
      b.push(flat([rim(a), rim(c), lowr(rim(c)), lowr(rim(a))], [Math.cos(m), 0, Math.sin(m)], i % 2 ? color : cream));
    }
  }
  b.push(flat(Array.from({length: N}, (_, i) => rim(i * 2 * Math.PI / N)), [0, -1, 0], '#' + dark.getHexString()));   // underside
  b.push(cyl(.5, .5, .05, 8, WOOD_L, 0, .7, 0, 'top'), cyl(.07, .1, .7, 6, WOOD_D, 0, 0, 0, 'none'));
  for (const s of [-1, 1]) {
    b.push(lo ? box(.4, .06, .4, WOOD_L, 0, .42, s * .85, true) : cyl(.22, .22, .06, 6, WOOD_L, 0, .42, s * .85, 'top'));
    b.push(lo ? box(.12, .42, .12, WOOD_D, 0, 0, s * .85, true) : cyl(.1, .13, .42, 4, WOOD_D, 0, 0, s * .85, 'none', Math.PI / 4));
  }
  return {body: b};
}

// ---- the plaza in front of 化城寺, drawn from the owner's photos (see huacheng.js) ----

// A black round stone basin of pigeon feed on a rough pale stone base, with a shallow metal bowl on top (photo user4).
function feedBasin(lo) {
  const DRUM = '#2d302f', DRUM_L = '#3e4240', PALE = '#c9c4b6', PALE_D = '#aaa598', METAL = '#b9bec2', GRAIN = '#c9a96a';
  const b = [cyl(.4, .46, .2, 6, PALE, 0, 0, 0, 'top', .3), cyl(.34, .4, .12, 5, PALE_D, 0, .2, 0, 'top', .8)];   // base: two uneven blocks
  if (!lo) b.push(ico(.16, PALE, .34, .1, .12, .7), ico(.13, PALE_D, -.3, .09, -.2, .7), ico(.12, PALE, .02, .08, -.4, .7));
  const seg = lo ? 8 : 10;
  b.push(cyl(.43, .37, .12, seg, DRUM_L, 0, .32, 0, 'none'), cyl(.47, .44, .2, seg, DRUM, 0, .44, 0, 'none'),   // the drum: waist, belly, shoulder, rim
    cyl(.4, .47, .14, seg, DRUM, 0, .64, 0, 'none'), cyl(.4, .4, .07, seg, DRUM_L, 0, .78, 0, 'top'));
  b.push(cyl(.4, .27, .13, seg, METAL, 0, .85, 0, 'bottom'), part(new THREE.CircleGeometry(.33, seg).rotateX(-Math.PI / 2), GRAIN, 0, .97, 0));
  return {body: b};
}

// A little wooden pigeon house on four legs with a pitched roof; the opening faces +x.
function pigeonHouse(lo) {
  const WOOD = '#8a6a46', y0 = .3, H = .3, D = .46, W = .62;
  const b = [box(D, H, W, WOOD, 0, y0, 0, true), part(prismG([[-.38, 0], [.38, 0], [0, .18]], -(D / 2 + .06), D / 2 + .06, ZYX, noUnder).translate(0, y0 + H, 0), WOOD_L),
    qx(.3, .17, SHADOW, D / 2 + .002, y0 + H / 2, 0)];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) if (!lo || sx < 0 || sz < 0) b.push(box(.05, y0, .05, WOOD_D, sx * .19, 0, sz * .26, true));
  if (!lo) b.push(box(.1, .03, .3, WOOD_D, D / 2 + .05, y0 - .01, 0, true));   // a landing ledge
  return {body: b};
}

// A red plastic stool with a white feed basket on it.
function stool(lo) {
  const RED_P = '#cf3b2e', b = [cyl(.2, .18, .04, 8, RED_P, 0, .4, 0, 'top'), box(.34, .09, .24, PANEL, 0, .44, 0, true)];
  for (const [sx, sz] of lo ? [[-1, -1], [1, 1]] : [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.push(limb([sx * .09, .4, sz * .09], [sx * .16, 0, sz * .16], .025, .02, 4, RED_P));
  if (!lo) b.push(cyl(.15, .15, .02, 8, RED_P, 0, .17, 0, 'top'));
  return {body: b};
}

// The raised stone platform (the 娘娘塔 site): rubble-stone sides in courses, a granite coping, a flagstone top, a pale inscribed
// tablet in the front (+x) face and a flight of steps against that face at its +z end. w = length along z, d = depth along x,
// h = height; origin in the middle of the footprint.
function stonePlatform(lo, {w: L = 12, d: D = 7, h: H = .9, mirror = false} = {}) {
  const M = mirror ? -1 : 1;   // mirror: the tablet at the +z end of the front face and the steps at the -z end
  const ROCK = ['#6b625a', '#756b61', '#5f5851', '#7a7066'], COP = '#b3ad9f', FLAG = ['#9d978c', '#a6a095', '#948e83'], JOINT = '#6f6a60', rnd = seeded(5), b = [];
  const courses = lo ? 2 : 3, ch = (H - .12) / courses, cell = lo ? 2.6 : 1.3;
  const wall = (ax, az, bx, bz, nx, nz) => {
    const len = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(len / cell));
    for (let c = 0; c < courses; c++) {
      const cuts = [0];
      for (let k = 0; k < n; k++) { const t = (k + (c % 2 ? .5 : 1)) / n; if (t > .02 && t < .98) cuts.push(t); }
      cuts.push(1);
      for (let k = 0; k + 1 < cuts.length; k++) {
        const t0 = cuts[k], t1 = cuts[k + 1], P = (t, y) => [ax + (bx - ax) * t, y, az + (bz - az) * t], y0 = c * ch, y1 = y0 + ch;
        b.push(flat([P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1)], [nx, 0, nz], ROCK[Math.floor(rnd() * ROCK.length)]));
      }
    }
  };
  const x = D / 2, z = L / 2;
  wall(x, z, x, -z, 1, 0); wall(-x, -z, -x, z, -1, 0); wall(-x, z, x, z, 0, 1); wall(x, -z, -x, -z, 0, -1);
  b.push(box(.34, .12, L + .12, COP, x - .12, H - .12, 0, true), box(.34, .12, L + .12, COP, -x + .12, H - .12, 0, true),   // coping along the long sides
    box(D - .5, .12, .34, COP, 0, H - .12, z - .12, true), box(D - .5, .12, .34, COP, 0, H - .12, -z + .12, true));
  // the top: flagstones in running bond, slightly lighter than the plaza's, on a dark joint underlay (a thin gap between them)
  const iw = D - .56, il = L - .56, fy = H - .02;
  if (lo) b.push(qy(iw, il, FLAG[1], 0, fy, 0));
  else {
    b.push(qy(iw, il, JOINT, 0, fy - .012, 0));
    const fl = 1.6, fw = .8, rows = Math.round(iw / fw), rw = iw / rows;
    for (let r = 0; r < rows; r++) {
      const xc = -iw / 2 + (r + .5) * rw, off = (r % 2) * fl / 2, cuts = [];
      for (let t = -il / 2 - off; t < il / 2; t += fl) cuts.push(Math.max(-il / 2, t), Math.min(il / 2, t + fl));
      for (let k = 0; k < cuts.length; k += 2) {
        const z0 = cuts[k] + .015, z1 = cuts[k + 1] - .015;
        if (z1 - z0 > .1) b.push(flat([[xc - rw / 2 + .015, fy, z0], [xc + rw / 2 - .015, fy, z0], [xc + rw / 2 - .015, fy, z1], [xc - rw / 2 + .015, fy, z1]], [0, 1, 0], FLAG[(r * 3 + k / 2) % 3]));
      }
    }
  }
  // a pale stone tablet let into the front face, in a dark frame (the inscription is not drawn)
  const tz = M * (-L / 2 + 3.4), ty = H * .5;
  b.push(qx(1.5, .5, '#5f5851', x + .006, ty, tz), qx(1.3, .36, '#ddd8c9', x + .012, ty, tz));
  for (let i = 0; i < 3; i++) b.push(qx(.05, .2, '#7a756a', x + .016, ty, tz - .35 + i * .35));
  const stepBounds = [];
  for (let k = 0; k < 3; k++) {
    const step = box(.34, .225 * (k + 1), 2.4, k % 2 ? GR_D : GR, x + .16 + .34 * (2 - k), 0, M * (z - 1.8));
    step.computeBoundingBox();
    stepBounds.push(step.boundingBox);
    b.push(step);
  }
  return {body: b, stepBounds};
}

// A plane tree (法国梧桐): a tall pale mottled trunk bare to about 5 m, then a broad, open crown of five flattened masses with
// gaps between them, in the map's greens; about 10 m.
function planeTree(lo) {
  const PALE_T = ['#d6d0c0', '#b4b79f', '#cfc9b8', '#b9b2a1', '#d2cdbd'], seg = lo ? 5 : 6;
  const b = [];
  for (let k = 0; k < 5; k++) b.push(limb([.04 * k, k * 1.05 + (k ? 0 : .04), 0], [.04 * (k + 1), (k + 1) * 1.05, 0], .25 - .02 * k, .23 - .02 * k, seg, PALE_T[k]));
  const crown = [[-2.8, 6.6, 1.1, 1.9, .42, 1], [2.7, 7, -.7, 2, .42, 2], [.2, 8.5, .1, 1.7, .42, 3], [.6, 6.6, -3, 1.6, .42, 1], [-.4, 6.9, 3, 1.5, .42, 2]];
  // limbs from the top of the trunk out under each mass of leaves
  for (const [x, y, z] of crown) b.push(limb([.18, 4.9, 0], [x * .8, y - .5, z * .8], .13, .07, 5, PALE_T[3]));
  crown.forEach(([x, y, z, r, sy, c], i) => b.push(ico(r, FOREST[c], x, y, z, sy, !lo && i < 3 ? 1 : 0)));
  return {body: b};
}

// =====================================================================================================================
// Kinds drawn from the temple dossiers (build/showcase/ref/<temple>/). Each comment names the photo the shape comes from.
// =====================================================================================================================
const BRZ = '#434d47', BRZ_L = '#5c6a60', BELL = '#b08f46', DARK_STONE = '#4b4a46', BLACK_WOOD = '#2a2927';
const clampN = (v, a, b) => Math.min(b, Math.max(a, v));
// colour each face of a (non-indexed) geometry by how much it faces up, plus a little per-face noise
function shadeFaces(g, base, seed, up = .28) {
  const n = g.attributes.normal.array, col = g.attributes.color.array, c = new THREE.Color(base), rnd = seeded(seed);
  for (let i = 0; i < n.length; i += 9) {
    const k = .86 + up * Math.max(0, n[i + 1]) + (rnd() - .5) * .1;
    for (let v = 0; v < 3; v++) { col[i + v * 3] = Math.min(1, c.r * k); col[i + v * 3 + 1] = Math.min(1, c.g * k); col[i + v * 3 + 2] = Math.min(1, c.b * k); }
  }
  return g;
}

// The metal of the censers: black-bronze / dark iron with a faint warm brown on the raised edges (owner_1_hall_front_stair.jpg and
// owner_2_forecourt_censers.jpg of 肉身宝殿: the pagoda censers and the big tripod censer are nearly black, not green). `color` replaces the
// body tone (e.g. '#434d47' for the verdigris of qiyuan/local_01_shanmen_2024.jpg); the lighter tone and the warm edge follow from it.
const IRON_BRONZE = '#2d2f30';
function bronze(color) {
  const c = new THREE.Color(color || IRON_BRONZE), hex = k => '#' + c.clone().multiplyScalar(k).getHexString();
  const hi = c.clone().lerp(new THREE.Color('#8a6f52'), .42).multiplyScalar(1.12);
  return {d: hex(1), l: hex(1.45), hi: '#' + hi.getHexString(), col: '#' + c.clone().lerp(new THREE.Color('#6b5a48'), .25).getHexString()};
}

// roushen/owner_2_forecourt_censers.jpg (left: the slim bell-hung one, dark, on a bowl) and roushen/web_14_censer_snow.jpg (three tiers, bells and
// dragon-head corners on a bowl with three feet), qiyuan/local_01_shanmen_2024.jpg (the plain three-tier one on a stone slab),
// tiantai/web_04_two_iron_pagoda_censers.jpg (the tall bell-hung ones with a gilded finial, n: 5). variant 'bells' hangs a bell from each
// corner of every roof; n: number of tiers (2-5, default 3); color: the bronze (default black-bronze).
function pagodaCenser(lo, {variant, n = 3, color} = {}) {
  const T = clampN(Math.round(n), 2, 5), seg = lo ? 4 : 6, bells = variant === 'bells', M = bronze(color), gild = T >= 5, b = [box(1.5, .16, 1.5, GR_D, 0, 0, 0)];
  for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3 + .5; b.push(cyl(.07, .1, .36, 4, M.d, .52 * Math.cos(a), .16, .52 * Math.sin(a), lo ? 'none' : 'top')); }
  b.push(cyl(.95, .55, .38, lo ? 6 : 8, M.d, 0, .46, 0, 'none'), cyl(.8, .95, .26, lo ? 6 : 8, M.l, 0, .84, 0, 'none'), cyl(.82, .82, .08, lo ? 6 : 8, M.hi, 0, 1.1, 0, 'top'));
  if (!lo) for (const s of [-1, 1]) b.push(box(.1, .4, .1, M.d, 0, 1.0, s * .9, true));          // the two ear handles
  let y = 1.18;
  for (let t = 0; t < T; t++) {
    const rc = .4 - .035 * t, rr = .78 - .1 * t;
    b.push(cyl(rc, rc + .03, .56, seg, M.l, 0, y, 0, 'none'));   // the open lantern drum
    if (!lo) b.push(cyl(rc + .06, rc + .06, .06, seg, M.hi, 0, y + .5, 0, 'none'));   // its rail
    b.push(cyl(.2, rr, .2, seg, M.d, 0, y + .56, 0, 'none'));                                     // the roof
    if (bells && !lo) for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; b.push(cyl(0, .07, .13, 4, gild ? BELL : M.hi, Math.cos(a) * rr * .95, y + .42, Math.sin(a) * rr * .95, 'none')); }
    y += .84;
  }
  b.push(cyl(0, .1, .34, 6, gild ? GOLD : M.hi, 0, y, 0, 'none'), ico(.09, gild ? GOLD : M.hi, 0, y + .38, 0));
  return {body: b, anchors: {smoke: 1.1}};
}

// roushen/owner_2_forecourt_censers.jpg (right, the big one) and roushen/local_01_hall_front_2019.jpg: a wide round belly on three beast legs, a
// meander band round the rim, four dragon-wrapped columns standing on the rim and carrying two tiers of round fluted roofs, and a tall
// chimney-like finial with a flat top. ganlu/web_07_incense_burner_hall_front.jpg: the same bowl with an open eight-sided drum under a
// two-layer lid and a dark finial (variant 'drum'). color: the bronze (default black-bronze).
function tripodCenser(lo, {variant, color} = {}) {
  const seg = lo ? 6 : 8, drum = variant === 'drum', M = bronze(color), b = [];
  for (let i = 0; i < 3; i++) {                                                   // the beast legs: a flared shank and a clawed foot
    const a = i * 2 * Math.PI / 3 + .3, x = .66 * Math.cos(a), z = .66 * Math.sin(a);
    b.push(cyl(.08, .15, .5, lo ? 4 : 5, M.d, x, .02, z, lo ? 'none' : 'top'));
    if (!lo) b.push(cyl(.14, .1, .14, 5, M.hi, x, .5, z, 'none'));
  }
  b.push(cyl(.94, .6, .24, seg, M.d, 0, .52, 0, 'none'), cyl(1.06, .94, .3, seg, M.d, 0, .76, 0, 'none'), cyl(.92, 1.06, .26, seg, M.l, 0, 1.06, 0, 'none'),   // a rounded belly
    cyl(.97, .97, .1, seg, M.hi, 0, 1.28, 0, 'top'));                             // the rim band
  if (drum) {
    b.push(cyl(.55, .6, .8, seg, M.l, 0, 1.38, 0, 'none'));
    if (!lo) for (let k = 0; k < 4; k++) {                   // dark openings in four of the drum's faces
      const a = k * Math.PI / 2 + Math.PI / 8, r = .6 * Math.cos(Math.PI / 8) + .01, ca = Math.cos(a), sa = Math.sin(a), at = (u, y) => [ca * r - sa * u, y, sa * r + ca * u];
      b.push(flat([at(-.16, 1.57), at(.16, 1.57), at(.16, 2.02), at(-.16, 2.02)], [ca, 0, sa], SHADOW));
    }
    b.push(cyl(.3, .78, .2, seg, M.d, 0, 2.18, 0, 'none'), cyl(.08, .42, .18, seg, M.l, 0, 2.38, 0, 'none'), cyl(.14, .14, .3, 6, M.d, 0, 2.56, 0, 'top'));
  } else {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {                         // four dragon-wrapped columns, a warm brown-black
      const x = sx * .62, z = sz * .62;
      b.push(lo ? cyl(.08, .08, .95, 4, M.col, x, 1.34, z, 'none') : box(.15, .95, .15, M.col, x, 1.34, z, true));
      if (!lo) b.push(box(.22, .08, .22, M.hi, x, 1.62, z, true));                  // a coil of the dragon
    }
    b.push(cyl(.62, 1.14, .17, seg, M.d, 0, 2.29, 0, 'none'), cyl(.4, .82, .15, seg, M.d, 0, 2.52, 0, 'none'));   // the two round roofs
    if (!lo) b.push(cyl(1.15, 1.15, .07, seg, M.l, 0, 2.29, 0, 'none'), cyl(.83, .83, .06, seg, M.l, 0, 2.52, 0, 'none'));   // their fluted skirts
    b.push(cyl(.17, .21, .55, seg, M.d, 0, 2.67, 0, 'top'));                             // the tall finial with a flat top
  }
  return {body: b, anchors: {smoke: 1.3}};
}

// dongya/web_05_yellow_hall_lanterns.jpg (the black tiered censer at the left of the small yellow hall, lit inside) and
// dongya/local_01 (its top behind the pavilion): a dark square tower of three storeys with flared roofs, a rail round each
// and warm light in the openings. The windows are the glow part.
function blackCenser(lo) {
  const b = [box(1.5, .16, 1.5, GR_D, 0, 0, 0), box(1.14, .62, 1.14, '#3b3733', 0, .16, 0, true), box(1.3, .08, 1.3, DARK_STONE, 0, .78, 0, true)], g = [];
  let y = .86;
  for (let t = 0; t < 3; t++) {
    const h = .6 - t * .04, hw = .74 - t * .09;
    b.push(box(hw * 2, h, hw * 2, BLACK_WOOD, 0, y, 0, true));
    for (const s of [-1, 1]) {
      g.push(qx(hw * 1.1, h * .55, GLOW, s * (hw + .004), y + h * .5, 0, s));
      g.push(flat([[-hw * .55, y + h * .22, s * (hw + .004)], [hw * .55, y + h * .22, s * (hw + .004)], [hw * .55, y + h * .78, s * (hw + .004)], [-hw * .55, y + h * .78, s * (hw + .004)]], [0, 0, s], GLOW));
    }
    if (!lo) b.push(box(hw * 2 + .22, .05, hw * 2 + .22, DARK_STONE, 0, y + h, 0, true));
    b.push(roof4(.1, hw + .32, .3, '#1f1f1e', 0, y + h + (lo ? 0 : .05), 0));
    if (!lo) for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.push(cyl(0, .045, .2, 3, '#1f1f1e', sx * (hw + .3), y + h + .07, sz * (hw + .3), 'none'));
    y += h + .35;
  }
  b.push(cyl(0, .1, .3, 4, GOLD, 0, y - .06, 0, 'none'), ico(.1, GOLD, 0, y + .32, 0));
  return {body: b, glow: g};
}

// roushen/web_09_yellow_hall_stair.jpg and roushen/local_03_dizang_chansi_stair.jpg: the small yellow-roofed incense kiosk standing
// at the foot of the stair, a dark body with a flat yellow roof and a little ornament on the ridge.
function kioskCenser(lo, {color} = {}) {
  const M = bronze(color), b = [box(1.1, .12, 1.7, GR_D, 0, 0, 0), box(.92, .84, 1.5, M.d, 0, .12, 0, true), box(1.02, .08, 1.6, M.hi, 0, .96, 0, true),
    box(1.2, .1, 1.9, '#e2b83a', 0, 1.04, 0, true), box(.2, .16, .6, '#e2b83a', 0, 1.14, 0, true), cyl(0, .06, .22, 4, GOLD, 0, 1.3, 0, 'none')];
  if (!lo) for (const s of [-1, 1]) b.push(qx(.5, .36, SHADOW, .462, .56, s * .4), box(.07, .06, 1.9, '#c79a28', .6, 1.04, 0, true));
  return {body: b, anchors: {smoke: 1.0}};
}

// roushen/local_01_hall_front_2019.jpg, right edge: the 華表, a dark stone column with a dragon coiled up it, a flared cap with
// wings (a cloud plate), a beast on top and a lantern hanging from one wing; it stands on a lotus-petal drum.
function dragonPillar(lo) {
  const sg = lo ? 6 : 8, b = [cyl(.78, .9, .3, sg, GR_D, 0, 0, 0, 'top'), cyl(.5, .72, .3, sg, GR, 0, .3, 0, 'top'), cyl(.36, .42, 4.6, sg, DARK_STONE, 0, .6, 0, lo ? 'none' : 'top')], g = [];
  const N = lo ? 4 : 9;
  for (let k = 0; k < N; k++) {                                   // the dragon's body: a helix of scales round the shaft
    const a = k * 1.05, y = .95 + k * (lo ? 1.0 : .44);
    b.push(part(boxG(.24, lo ? .5 : .34, .36, true).rotateY(-a + Math.PI / 2), '#66655f', Math.cos(a) * .42, y, Math.sin(a) * .42));
  }
  b.push(ico(.2, '#5a5955', .3, 4.8, 0), cyl(.3, .26, .22, sg, GR, 0, 5.2, 0, 'top'), box(.3, .1, 1.7, DARK_STONE, 0, 5.46, 0, true));   // the dragon's head, the plate, the cross wings
  if (!lo) for (const s of [-1, 1]) b.push(limb([0, 5.5, s * .8], [0, 5.9, s * 1.1], .09, .04, 4, DARK_STONE));
  b.push(ico(.22, DARK_STONE, 0, 5.78, 0, 1.2));
  b.push(limb([0, 5.5, .8], [.5, 5.3, .8], .03, .03, 3, IRON), box(.28, .06, .28, IRON, .5, 5.0, .8, true), box(.28, .06, .28, IRON, .5, 4.68, .8, true));
  g.push(box(.24, .3, .24, GLOW, .5, 4.74, .8, true));
  return {body: b, glow: g};
}

// roushen/local_01 (a white pole twelve metres tall with a red flag at the top) and tiantai/local_feirenjian_2010.jpg (the same
// pole at the terrace corner). variant 'pennant': baisui/web_06_stele_censer_lion.jpg, a long yellow streamer on a pole at the stair
// head; variant 'banner': ganlu/web_06_approach_stair_lions_banner.jpg, a tall red banner hung from a bracket on a short pole.
// color is the cloth colour.
function flagpole(lo, {color, variant} = {}) {
  const H = variant === 'banner' ? 3.4 : variant === 'pennant' ? 8 : 10;
  const b = [cyl(.34, .42, .3, 6, GR_D, 0, 0, 0, 'top'), cyl(.04, .07, H - .3, 5, variant === 'banner' ? '#6b5a47' : '#f1f1ec', 0, .3, 0, 'none'), ico(.09, GOLD, 0, H + .04, 0)];
  const cloth = (pts, hint, c) => { b.push(flat(pts, hint, c), flat(pts.slice().reverse(), [-hint[0], -hint[1], -hint[2]], c)); };
  if (variant === 'banner') {
    const c = color || '#cf2f33';
    b.push(box(.06, .06, .8, '#6b5a47', 0, H - .25, .4, true));
    cloth([[0, H - .3, .12], [0, H - .3, .7], [0, H - 2.3, .7], [0, H - 2.3, .12]], [1, 0, 0], c);
    if (!lo) cloth([[0, H - .7, .3], [0, H - .7, .5], [0, H - .9, .5], [0, H - .9, .3]], [1, 0, 0], '#f4efe3');
  } else if (variant === 'pennant') {
    const c = color || '#e8c23a';
    cloth([[0, H - .2, .05], [.14, H - .2, 1.5], [.4, H - .4, 3.2], [.2, H - .8, 3.2], [.1, H - .8, 1.5], [0, H - .8, .05]], [1, 0, 0], c);
  } else {
    const c = color || '#d62d2d', top = H - .15;
    cloth([[0, top, .05], [.2, top - .06, .95], [.0, top - .1, 1.9], [.0, top - 1.25, 1.9], [.2, top - 1.2, .95], [0, top - 1.15, .05]], [1, 0, 0], c);
    if (!lo) cloth([[.0, top - .12, .2], [.0, top - .12, .45], [.0, top - .37, .45], [.0, top - .37, .2]], [1, 0, 0], '#f0c53a');
  }
  return {body: b};
}

// qiyuan/local_01_shanmen_2024.jpg and qiyuan/web_12_plaza_relief_wall_video.jpg: the long carved stone wall along the plaza, a
// pink-grey frame round a grey panel of figures and trees in low relief, a grey coping. ganlu/web_04_entry_court_relief_wall_block.jpg
// shows a brown relief of monks on a yellow wall (color: the relief's tone). A fence segment: w long along z, front on +x, 2.6 m tall.
function reliefWall(lo, {w: L = 3, color} = {}) {
  const FRAME = '#cdbfb6', FRAME_D = '#a99d96', PAN = color || '#8f979b', b = [box(.5, 2.5, L, FRAME, 0, 0, 0), box(.6, .14, L, '#8a8a86', 0, 2.5, 0, true), box(.54, .3, L, FRAME_D, 0, 0, 0, true)];
  b.push(qx(L - .22, 1.7, FRAME_D, .253, 1.4, 0), qx(L - .36, 1.56, PAN, .257, 1.4, 0));
  b.push(qx(L - .22, 1.7, FRAME_D, -.253, 1.4, 0, -1), qx(L - .36, 1.56, FRAME, -.257, 1.4, 0, -1));
  const rnd = seeded(Math.round(L * 100)), c = new THREE.Color(PAN), n = lo ? 4 : Math.max(5, Math.round(L * 2.6));
  for (let i = 0; i < n; i++) {                                    // low relief: lumps of lighter and darker stone
    const z = -L / 2 + .3 + (L - .6) * (i + rnd() * .6) / n, y = .85 + rnd() * 1.1, w = .26 + rnd() * .3, h = .3 + rnd() * .5, k = rnd() < .5 ? 1.22 : .8;
    b.push(box(.04, h, w, '#' + c.clone().multiplyScalar(k).getHexString(), .258, y, z, true));
  }
  return {body: b};
}

// qiyuan/local_01_shanmen_2024.jpg, top right: the saturated ochre perimeter wall above the relief wall, with a dark grey tile
// coping, octagonal windows and black wall lanterns (their panes are the glow part). ganlu/web_04 shows the same yellow wall with grey coping.
// A fence segment: w along z, front on +x, 2.4 m tall.
function yellowWall(lo, {w: L = 3, color} = {}) {
  const b = [box(.46, 2.3, L, color || '#eab020', 0, 0, 0), box(.58, .16, L, '#4d4a47', 0, 2.3, 0, true), box(.64, .06, L, '#3a3836', 0, 2.46, 0, true)], g = [];
  const oct = Array.from({length: 8}, (_, k) => [.234, 1.5 + Math.sin(k * Math.PI / 4 + Math.PI / 8) * .3, Math.cos(k * Math.PI / 4 + Math.PI / 8) * .3 - L * .22]);
  b.push(flat(oct, [1, 0, 0], '#3b3532'));
  if (!lo) b.push(flat(oct.map(([x, y, z]) => [x + .001, 1.5 + (y - 1.5) * .72, (z + L * .22) * .72 - L * .22]), [1, 0, 0], '#6b5a4a'));
  const lz = L * .26;
  b.push(box(.14, .3, .14, '#232220', .3, 1.55, lz, true), box(.2, .04, .2, '#232220', .3, 1.85, lz, true));
  g.push(qx(.1, .18, GLOW, .372, 1.67, lz, 1));
  return {body: b, glow: g};
}

// qiyuan/local_01_shanmen_2024.jpg and qiyuan/web_12_plaza_relief_wall_video.jpg: a bonsai pine in a dark round pot on a square white stone stand, standing in front of the relief wall.
function bonsai(lo) {
  const b = [box(.56, .08, .56, '#dedacd', 0, 0, 0), box(.36, .3, .36, '#d0ccbf', 0, .08, 0, true), box(.52, .07, .52, '#dedacd', 0, .38, 0, true),
    cyl(.24, .17, .2, lo ? 5 : 7, '#2e2b2a', 0, .45, 0, 'top'),
    limb([0, .62, 0], [.08, .95, .02], .05, .035, 4, WOOD_D), limb([.08, .95, .02], [-.1, 1.2, 0], .035, .02, 4, WOOD_D)];
  const pads = [[-.28, 1.0, .05, .24, 0], [.3, 1.14, -.05, .27, 1], [-.02, 1.34, 0, .3, 2], [.05, 1.02, .28, .2, 1]];
  pads.slice(0, lo ? 3 : 4).forEach(([x, y, z, r, c], i) => b.push(ico(r, ['#2f6b3c', '#3b7a45', '#4b8c4d'][c], x, y, z, .55, lo ? 0 : (i < 2 ? 1 : 0))));
  return {body: b};
}

// dongya/local_01_bell_pavilion_stairs_2017.jpg (飞弘桥): a tall block of grey granite with a black panel and red characters, on a
// stone base. baisui/web_06_stele_censer_lion.jpg shows the wider form with gold characters: variant 'wide'. color: the characters.
function redStele(lo, {color, variant} = {}) {
  const wide = variant === 'wide', Z = wide ? 1.7 : 1.1, H = wide ? 1.8 : 2.1, c = color || (wide ? '#d9b04a' : '#c7352b');
  const b = [box(.6, .3, Z + .3, GR_D, 0, 0, 0), box(.34, H, Z, '#aaa69b', 0, .3, 0, true), qx(Z - .36, H - .44, '#17171b', .172, .3 + H / 2, 0)];
  b.push(box(.12, .04, Z + .2, GR_L, .27, .3, 0, true));
  const chars = wide ? 2 : 3, rows = wide ? 4 : 1;
  for (let r = 0; r < rows; r++) for (let k = 0; k < chars * (wide ? 2 : 1); k++) {
    const z = wide ? -Z / 2 + .45 + k * (Z - .9) / (chars * 2 - 1) : 0, y = wide ? .3 + H * .75 - r * .3 : .3 + H * .74 - k * .46;
    if (!wide && k >= chars) break;
    const w = wide ? .13 : .3, h = wide ? .2 : .34;   // a character: two bars across, a stroke down and a dot
    b.push(qx(w, .045, c, .174, y + h * .32, z), qx(.045, h, c, .174, y, z - w * .12), qx(w * .8, .045, c, .174, y - h * .32, z + w * .05));
    if (!lo) b.push(qx(.05, .05, c, .174, y + h * .05, z + w * .3));
  }
  return {body: b};
}

// A stone post of a balustrade: a square post with a cube cap, built as halves so two segments make a whole post at a joint.
// z0: the post's centre along z; dir: +1 if the half lies on the +z side of it, -1 for the other
const postHalf = (z0, dir, h, color, capColor) => [box(.2, h, .1, color, 0, 0, z0 + dir * .05, true), box(.28, .12, .14, capColor, 0, h, z0 + dir * .07, true)];

// tiantai/web_03_podium_wall_arch_censer_hall.jpg and tiantai/local_feirenjian_2010.jpg (a white granite balustrade, posts with small
// caps, panels carved with clouds), roushen/local_01 (white with carved ends), baisui/local_03_wubai_luohan_hall_2010.jpg (the plain
// rough tan granite one: variant 'rails', two rails between the posts, color '#b9ae98'). A fence segment: w long, .95 m tall.
function whiteBalustrade(lo, {w: L = 1.8, color, variant} = {}) {
  const C = color || '#dcd9cf', Cd = '#' + new THREE.Color(C).multiplyScalar(.86).getHexString(), b = [];
  b.push(...postHalf(-L / 2, 1, .9, C, C), ...postHalf(L / 2, -1, .9, C, C));
  if (variant === 'rails') b.push(box(.16, .09, L - .2, C, 0, .78, 0, true), box(.14, .09, L - .2, C, 0, .36, 0, true), box(.2, .1, L, Cd, 0, 0, 0));
  else {
    b.push(box(.18, .1, L - .2, C, 0, .76, 0, true), box(.2, .16, L, Cd, 0, 0, 0), box(.13, .46, L - .2, C, 0, .16, 0, true));
    if (!lo) for (const s of [-1, 1]) b.push(qx(L - .56, .3, Cd, s * .0705, .4, 0, s), qx(L - .7, .16, C, s * .0715, .4, 0, s));
  }
  return {body: b};
}

// dongya/web_02_lotus_sculpture_plaza.jpg and dongya/web_07_ribbon_railing_walk.jpg: the railing along the ridge walk wrapped in red
// cloth, the grey posts with their cube caps showing above it and strips of cloth hanging from it. A fence segment, .95 m tall.
function redClothFence(lo, {w: L = 1.8, color} = {}) {
  const RC = color || '#c8262b', RD = '#9c1c22', P = '#c9c7bd', b = [box(.2, .14, L, '#aaa69b', 0, 0, 0)];
  b.push(...postHalf(-L / 2, 1, .92, P, '#dad8cf'), ...postHalf(L / 2, -1, .92, P, '#dad8cf'));
  b.push(box(.2, .72, L - .24, RC, 0, .14, 0, true));
  b.push(part(prismG([[-.1, 0], [.1, 0], [0, .1]], -(L - .24) / 2, (L - .24) / 2, XYZ, noUnder).translate(0, .86, 0), RC));
  const n = lo ? 3 : 6, rnd = seeded(31);
  for (let i = 0; i < n; i++) { const z = -L / 2 + .2 + (L - .4) * (i + .5) / n, h = .22 + rnd() * .3; b.push(box(.03, h, .07, RD, .115, .6 - h * .4 + .14 * 0, z, true)); }
  return {body: b};
}

// dongya/local_01_bell_pavilion_stairs_2017.jpg (right edge), dongya/web_07_ribbon_railing_walk.jpg: the grey railing with cube-capped
// posts and panels edged in red, a chain of brass padlocks sagging along the top and a few red ribbons. A fence segment, 1 m tall.
function chainRail(lo, {w: L = 1.8} = {}) {
  const P = '#c3c1b7', RED_E = '#c0392b', b = [box(.22, .14, L, '#a7a398', 0, 0, 0)];
  b.push(...postHalf(-L / 2, 1, .94, P, '#d6d4ca'), ...postHalf(L / 2, -1, .94, P, '#d6d4ca'));
  b.push(box(.14, .44, L - .2, '#b4b1a6', 0, .16, 0, true), box(.18, .08, L - .2, P, 0, .6, 0, true));
  const t = .035, pw = L - .5, y0 = .22, y1 = .52;
  for (const s of [-1, 1]) {
    const x = s * .0725;
    b.push(qx(pw, t, RED_E, x, y0, 0, s), qx(pw, t, RED_E, x, y1, 0, s), qx(t, y1 - y0, RED_E, x, (y0 + y1) / 2, -pw / 2, s), qx(t, y1 - y0, RED_E, x, (y0 + y1) / 2, pw / 2, s));
  }
  const N = lo ? 4 : 7, ch = z => .96 - .09 * (1 - Math.pow(z / (L / 2 - .15), 2)), pts = Array.from({length: N + 1}, (_, i) => -L / 2 + .15 + (L - .3) * i / N);
  for (let i = 0; i < N; i++) b.push(limb([.09, ch(pts[i]) + .02, pts[i]], [.09, ch(pts[i + 1]) + .02, pts[i + 1]], .013, .013, 3, IRON));
  const locks = lo ? 2 : 5;
  for (let i = 0; i < locks; i++) { const z = -L / 2 + .35 + (L - .7) * i / Math.max(1, locks - 1); b.push(box(.05, .08, .045, '#c8a23c', .09, ch(z) - .07, z, true)); }
  if (!lo) b.push(box(.02, .24, .06, '#c8262b', .1, .66, -.4, true), box(.02, .18, .06, '#c8262b', .1, .7, .3, true));
  return {body: b};
}

// qiyuan/local_01 (the tall rust-brown conifers beside the plaza, a dawn-redwood in its autumn colour) and roushen/local_02_main_gate_2019.jpg
// (clipped dark green conifers beside the gate: pass color '#2f6b3c' and h: 5). h: height, default 12 m.
function conifer(lo, {color, h: H = 12} = {}) {
  const base = new THREE.Color(color || '#a85d33'), seg = lo ? 5 : 6, T = 5, b = [limb([0, 0, 0], [0, H * .3, 0], .32, .2, 5, WOOD_D)], k = H / 12;
  const shade = [1, .86, 1.1, .92, 1.05];
  for (let t = 0; t < T; t++) {
    const y0 = 1.4 * k + t * (H - 3 * k) / T * .98, hh = (H - 1.5 * k) / T * 1.5, rb = (2.3 - t * .36) * Math.sqrt(k + .15), rt = rb * .5;
    b.push(cyl(rt, rb, hh, seg, '#' + base.clone().multiplyScalar(shade[t]).getHexString(), (t % 2 ? .08 : -.06) * k, y0, (t % 2 ? -.05 : .07) * k, 'none', t * .5));
  }
  b.push(cyl(0, .55 * Math.sqrt(k + .15), 2 * k, seg, '#' + base.clone().multiplyScalar(1.08).getHexString(), 0, H - 2 * k, 0, 'none'));
  return {body: b};
}

// baisui/local_03_wubai_luohan_hall_2010.jpg (the pine beside the hall: a leaning trunk and layers of dark needles), tiantai/local_tiantai_stair_2019.jpg
// (pines on the cliffs, flat layered crowns), qiyuan/local_01 (pines behind the plaza).
function mountainPine(lo) {
  const G1 = '#2d5a38', G2 = '#3a6b3e', G3 = '#27502f', b = [limb([0, .1, 0], [.3, 2.2, 0], .26, .17, 5, WOOD_D), limb([.3, 2.2, 0], [-.4, 4.1, .2], .17, .1, 5, WOOD_D),
    limb([.1, 1.9, 0], [-1.6, 3.1, .3], .09, .05, 4, WOOD_D), limb([.3, 2.8, 0], [1.7, 3.8, -.2], .09, .05, 4, WOOD_D)];
  const pads = [[-1.9, 3.35, .4, 1.5, G1, 1], [1.8, 4.0, -.25, 1.6, G2, 1], [-.35, 5.0, .2, 1.7, G3, 1], [1.1, 2.75, 1.1, 1.1, G2, 0], [-1.2, 4.5, -1.1, 1.2, G1, 0]];
  pads.slice(0, lo ? 4 : 5).forEach(([x, y, z, r, c, d], i) => b.push(ico(r, c, x, y, z, .36, lo ? 0 : d)));
  return {body: b};
}

// baisui/local_01_entrance_plaque_2019.jpg (the tan, mossy boulder at the foot of the gate wall), tiantai/local_feirenjian_2010.jpg and
// tiantai/local_tiantai_stair_2019.jpg (bare grey granite). w, d, h: the size, default 2.6 x 1.9 x 1.4 m; color: the stone.
function boulder(lo, {w: W = 2.6, d: D = 1.9, h: H = 1.4, color} = {}) {
  const g = new THREE.IcosahedronGeometry(1, lo ? 1 : 2), p = g.attributes.position, rnd = seeded(7), key = new Map();
  for (let i = 0; i < p.count; i++) {   // the same jitter for the same point, so the surface stays whole
    const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1000)).join(',');
    if (!key.has(k)) key.set(k, .8 + rnd() * .4);
    const j = key.get(k), y = Math.max(p.getY(i) * j, -.5);
    p.setXYZ(i, p.getX(i) * j * 1.05, (y + .5) / 1.5 * H, p.getZ(i) * j * .95);
  }
  g.scale(W / 2.1, 1, D / 2.1);
  const body = shadeFaces(part(g, '#ffffff'), color || '#a59f92', 5);
  return {body: [body]};
}

// dongya/web_02_lotus_sculpture_plaza.jpg: a lotus about two and a half metres across, white petals with red tips, standing on rough rocks.
function lotusSculpture(lo) {
  const b = [ico(.8, GR_D, -.2, .45, .1, .55), ico(.6, GR, .6, .32, -.4, .5), ico(.5, GR_D, -.8, .27, -.5, .5)];
  const petal = (r0, y0, r1, y1, w, a, tipC) => {
    const ca = Math.cos(a), sa = Math.sin(a), P = (r, y, s) => [ca * r - sa * s, y, sa * r + ca * s];
    const rm = r0 + (r1 - r0) * .72, ym = y0 + (y1 - y0) * .72, hint = [-sa, 0, ca];
    const white = [P(r0, y0, -w * .35), P(r0, y0, w * .35), P(rm, ym, w * .5), P(rm, ym, -w * .5)], tip = [P(rm, ym, -w * .5), P(rm, ym, w * .5), P(r1, y1, 0)];
    const up = [Math.cos(a) * -(y1 - y0), r1 - r0, Math.sin(a) * -(y1 - y0)];
    for (const s of [1, -1]) { const h = up.map(v => v * s); b.push(flat(s > 0 ? white : white.slice().reverse(), h, '#f6eee8'), flat(s > 0 ? tip : tip.slice().reverse(), h, '#d63a3a')); }
  };
  const n1 = lo ? 6 : 8;
  for (let i = 0; i < n1; i++) petal(.25, .55, 1.25, 1.1, .62, i * 2 * Math.PI / n1, 1);
  for (let i = 0; i < (lo ? 4 : 6); i++) petal(.12, .6, .55, 1.35, .38, i * 2 * Math.PI / (lo ? 4 : 6) + .4, 1);
  b.push(cyl(.12, .1, .12, 5, GOLD, 0, .62, 0, 'top'));
  return {body: b};
}

// baisui/local_03_wubai_luohan_hall_2010.jpg (a row of red lanterns hung between the hall's columns), qiyuan/web_14_gate_hanging_lanterns.jpg
// (orange ones on the gate): big round lanterns, one every 1.5 m, hanging from a wire that runs along the eave. A fence segment: w long
// along z; the wire is at the prop's top (1.2 m), so set its y to the eave height minus 1.2. The lantern bodies are the glow part.
function lanternWire(lo, {w: L = 3, color} = {}) {
  const c = color || '#d92d27', b = [box(.025, .025, L, IRON, 0, 1.17, 0, true)], g = [], n = Math.max(1, Math.round(L / 1.5));
  for (let i = 0; i < n; i++) {
    const z = -L / 2 + L * (i + .5) / n;
    b.push(cyl(.012, .012, .1, 3, IRON, 0, 1.08, z, 'none'), cyl(.09, .11, .06, lo ? 4 : 6, GOLD, 0, 1.0, z, 'top'), cyl(.07, .02, .3, 3, GOLD, 0, .06, z, 'none'), cyl(.1, .07, .05, lo ? 4 : 6, GOLD, 0, .3, z, 'bottom'));
    g.push(ico(.3, c, 0, .62, z, 1.05, lo ? 0 : 1));
  }
  return {body: b, glow: g};
}

// baisui/local_03_wubai_luohan_hall_2010.jpg and ganlu/web_07_incense_burner_hall_front.jpg: the big glazed jar used as a planter on
// the hall terrace and by the steps. color: the glaze, default brown (baisui); '#6f8a52' is the green one at ganlu.
function glazedJar(lo, {color} = {}) {
  const C = color || '#6b4a2b', L = '#' + new THREE.Color(C).multiplyScalar(1.25).getHexString(), s = lo ? 6 : 8;
  const b = [cyl(.5, .3, .42, s, C, 0, 0, 0, 'top'), cyl(.42, .5, .3, s, C, 0, .42, 0, 'none'), cyl(.26, .42, .16, s, C, 0, .72, 0, 'none'), cyl(.3, .3, .07, s, L, 0, .88, 0, 'top'),
    part(new THREE.CircleGeometry(.24, s).rotateX(-Math.PI / 2), SOIL, 0, .94, 0)];
  b.push(ico(.14, FOREST[1], 0, 1.04, 0, .8));
  if (!lo) b.push(cyl(.52, .52, .05, s, L, 0, .38, 0, 'top'), ico(.1, FOREST[2], .1, 1.12, .06));
  return {body: b};
}

// ---- the Shenguang plaza kinds: each drawn from the owner's photos of 2026-11-17 in build/showcase/ref/shenguang/ ----
const SG_TAN = '#e2caa0', SG_TAN_D = '#cdb184', SG_TAN_L = '#ecd7b0', SG_GREY = '#c4c3b8', SG_GREY_L = '#d6d5cb', SG_PLINTH = '#b3b2a9', SG_COPE = '#9d9a91', SG_CAP = '#2d2926';
const qz = (wx, hy, color, x, yc, z, s = 1) => flat([[x - wx / 2, yc - hy / 2, z], [x + wx / 2, yc - hy / 2, z], [x + wx / 2, yc + hy / 2, z], [x - wx / 2, yc + hy / 2, z]], [0, 0, s], color);
// an axis-aligned slab from its six limits (x0..x1, y0..y1, z0..z1)
const slab = (x0, x1, y0, y1, z0, z1, color, sb = y0 <= .02) => box(x1 - x0, y1 - y0, z1 - z0, color, (x0 + x1) / 2, y0, (z0 + z1) / 2, sb);
// a polygon of (z, y) points lying on the plane x, facing +x
const polyX = (x, color, pts) => flat(pts.map(([z, y]) => [x, y, z]), [1, 0, 0], color);

// owner_4_relief_wall_and_stage.jpg and owner_3_relief_wall_right_end_and_stair.jpg: the retaining wall of the upper terrace as an unrolled hand-scroll.
// From the front (+x, looking at the wall) the right-hand end is at -z: grey weathered stone blocks, a tan rolled-scroll cylinder with dark caps,
// a plain tan granite field, then the long recessed grey-green relief of ridges, pines and clouds in square panels, a tan border and the left roll
// and block strip. A plinth below, a coping above, shrubs over the top edge. Its flat back is the plane x = 0 (it stands against a terrace),
// the front about .85 m out. w: total length along z (default 38), h: height (default 8). Used when h is given; without h the same kind is the
// small temple fence segment above.
function scrollReliefWall(lo, {w: L = 38, h: H = 8} = {}) {
  const u = H / 8, T = .7, pl = .55 * u, cope = .3 * u, hTop = H - cope, g = Math.min(2.5, L * .07), rr = Math.max(.2, .33 * u), b = [];
  const FIELD = '#565e57', JOINT = '#444b45', RIDGE_B = '#6b726b', RIDGE_M = '#5d655e', RIDGE_F = '#4e564f', CLOUD = '#666d66', PINE = '#4a514b';
  const zA = -L / 2, zB = L / 2, zR1 = zA + g, tanW = Math.max(1.2, .14 * (L - 2 * g)), zT1 = zR1 + 2 * rr + tanW, zL1 = zB - g, tanB = Math.max(.5, .03 * (L - 2 * g)), zT0 = zL1 - 2 * rr - tanB;
  const yb = pl + .3 * u, yt = hTop - .45 * u, fh = yt - yb, Lf = zT0 - zT1, xf = T - .08;
  // body: plinth, coping, the two block strips, the tan fields
  b.push(slab(0, T + .1, 0, pl, zA, zB, SG_PLINTH), slab(0, T + .1, hTop, H, zA, zB, SG_COPE));
  b.push(slab(0, T, pl, hTop, zA, zR1, SG_GREY), slab(0, T, pl, hTop, zL1, zB, SG_GREY));
  b.push(slab(0, T, pl, hTop, zR1 + 2 * rr, zT1, SG_TAN), slab(0, T, pl, hTop, zT0, zL1 - 2 * rr, SG_TAN));
  b.push(slab(0, T, pl, yb, zT1, zT0, SG_TAN), slab(0, T, yt, hTop, zT1, zT0, SG_TAN), slab(0, xf, yb, yt, zT1, zT0, FIELD));
  // grey-green stone blocks on the strips: pale and dark courses
  for (const [z0, z1] of [[zA, zR1], [zL1, zB]]) {
    const rows = lo ? 3 : 6;
    for (let i = 0; i < rows; i++) {
      const y = pl + (hTop - pl) * (i + .5) / rows;
      if (i % 2 === 0) b.push(qx(z1 - z0, (hTop - pl) / rows * .8, SG_GREY_L, T + .003, y, (z0 + z1) / 2));
      b.push(qx(z1 - z0, .03, '#76756d', T + .004, pl + (hTop - pl) * i / rows, (z0 + z1) / 2));
    }
  }
  // joints of the tan field and of the tan border (granite slabs)
  const tj = lo ? 1 : 3;
  for (let i = 1; i <= tj; i++) b.push(qx(.03, hTop - pl, SG_TAN_D, T + .003, (hTop + pl) / 2, zR1 + 2 * rr + tanW * i / (tj + 1)));
  if (!lo) for (let i = 1; i <= 3; i++) b.push(qx(tanW, .03, SG_TAN_D, T + .003, pl + (hTop - pl) * i / 4, zR1 + 2 * rr + tanW / 2));
  // the two rolls with their dark caps
  const rseg = lo ? 4 : 6, rx = T - rr * .55, ry0 = pl + .3 * u;
  for (const zc of [zR1 + rr, zL1 - rr]) {
    b.push(cyl(rr, rr, hTop - .12 * u - ry0 - .22 * u, rseg, SG_TAN_L, rx, ry0 + .22 * u, zc, 'none'),
      cyl(rr + .04, rr + .04, .2 * u, rseg, SG_CAP, rx, ry0, zc, 'bottom'), cyl(rr + .04, rr + .04, .2 * u, rseg, SG_CAP, rx, hTop - .32 * u, zc, 'top'));
  }
  // the relief: panel joints, three layers of ridges, pines, clouds. Everything lies just in front of the recessed field.
  const ps = (lo ? 3 : 1.5) * u, cols = Math.max(3, Math.round(Lf / ps)), rows = Math.max(2, Math.round(fh / ps)), rnd = seeded(Math.round(L * 7 + H * 3));
  const k = Math.max(.3, Math.min(1.3, L / 38)) * (lo ? .55 : 1);
  for (let i = 1; i < cols; i++) b.push(qx(.035, fh, JOINT, xf + .004, (yb + yt) / 2, zT1 + Lf * i / cols));
  for (let j = 1; j < rows; j++) b.push(qx(Lf, .035, JOINT, xf + .004, yb + fh * j / rows, (zT0 + zT1) / 2));
  const ridges = (n, color, dx, lo0, hi0, wf) => {
    const step = Lf / n;
    for (let i = 0; i < n; i++) {
      const zc = zT1 + (i + .5 + (rnd() - .5) * .5) * step, wb = step * wf, yp = yb + fh * (lo0 + (hi0 - lo0) * rnd());
      b.push(polyX(xf + dx, color, [[zc - wb / 2, yb], [zc + wb / 2, yb], [zc + wb * .1, yp], [zc - wb * .22, yp - fh * .08]]));
    }
  };
  ridges(Math.max(4, Math.round(15 * k)), RIDGE_B, .006, .55, .95, 1.7);
  ridges(Math.max(4, Math.round(15 * k)), RIDGE_M, .011, .3, .7, 1.7);
  ridges(Math.max(4, Math.round(13 * k)), RIDGE_F, .016, .1, .4, 1.8);
  // pines: small dark triangles (one face each) on the lower ridges
  const pines = Math.max(6, Math.round(34 * k * (lo ? .6 : 1))), pw = .22 * u, ph = .55 * u;
  for (let i = 0; i < pines; i++) {
    const z = zT1 + Lf * (i + rnd() * .8) / pines, y = yb + fh * (.05 + rnd() * .4);
    b.push(polyX(xf + .024, PINE, [[z - pw, y], [z + pw, y], [z, y + ph]]));
  }
  const clouds = Math.max(3, Math.round(12 * k * (lo ? .5 : 1)));
  for (let i = 0; i < clouds; i++) {
    const z = zT1 + Lf * (i + .3 + rnd() * .4) / clouds, y = yb + fh * (.55 + rnd() * .4), cw = (.5 + rnd() * .6) * u, ch = .14 * u;
    b.push(polyX(xf + .021, CLOUD, [[z - cw, y], [z - cw * .4, y - ch], [z + cw * .5, y - ch * .8], [z + cw, y], [z + cw * .3, y + ch], [z - cw * .5, y + ch * .8]]));
  }
  // shrubs growing over the coping and a few hanging down the front
  // low faceted mounds (squashed domes .6 to .9 m high, two greens) sitting on the coping, some leaning out over the front edge
  const shr = Math.max(4, Math.round(L / 3.2 * (lo ? .4 : 1))), GREEN = ['#3b6a38', '#58934a'];
  for (let i = 0; i < shr; i++) {
    const z = zA + L * (i + .2 + rnd() * .6) / shr, r = (.4 + rnd() * .4) * Math.sqrt(u), hh = (.6 + rnd() * .3) * Math.sqrt(u);
    b.push(cyl(r * .4, r, hh, lo ? 4 : 5, GREEN[i % 2], .42 + rnd() * .3, H - .05, z, 'top', rnd() * 1.2));
  }
  return {body: b};
}

// owner_2_lower_plaza_from_south.jpg (the two masts at the left on a green block, the single one at the right) and owner_5_upper_terrace_lawn_platform.jpg:
// a dark brown steel mast with a small black pagoda roof (upturned corners) and tiers of horizontal arms along z; each arm ends in a little hook and carries a
// row of red cylindrical lanterns with a white wave band (the glow part), the lower tiers wider. variant 'pair': two masts on one long green block with slanted
// stay rods; 'single' (default): one mast on its own block. h: height of the whole mast to the roof tip (default 12), n: tiers (default 5).
function lanternTower(lo, {variant = 'single', h: H = 12, n: N = 5} = {}) {
  // lanterns: deep red drums .66 m across and .9 m tall, a white band (38 % of the height) with one thin navy stripe, packed .8 m apart
  const DARK = '#3a2d2a', ROOF = '#4d423b', ROOF_D = '#3a312c', BASE = '#3f8467', PITCH = .8, LAN_RED = '#d92a29', LAN_WHITE = '#f4f6fb', LAN_NAVY = '#1d2a58', b = [], gl = [];
  const mast = (cx, cz, Lc, Rc, hooks) => {
    b.push(box(.34, H - .75, .34, DARK, cx, .4, cz, true), box(4.5, .18, 4.5, ROOF_D, cx, H - 1.15, cz, false), roof4(.15, 2.25, .6, ROOF, cx, H - .97, cz), cyl(0, .18, .3, 4, ROOF, cx, H - .3, cz, 'none'));
    for (const sx of [-1, 1]) for (const sz of lo && sx > 0 ? [] : [-1, 1]) b.push(limb([cx + sx * 2.2, H - 1.0, cz + sz * 2.2], [cx + sx * 2.42, H - .66, cz + sz * 2.42], .11, .03, 3, ROOF_D));
    for (let i = 0; i < N; i++) {
      const y = H - 1.4 - i * 1.2, lc = Lc[Math.min(i, Lc.length - 1)], rc = Rc[Math.min(i, Rc.length - 1)], zl = lc * PITCH + .3, zr = rc * PITCH + .65;
      b.push(limb([cx, y, cz + zl], [cx, y, cz - zr], .05, .05, 3, DARK));
      if (hooks) b.push(limb([cx, y, cz - zr], [cx, y + .28, cz - zr - .2], .05, .03, 3, DARK));
      const lan = z => {
        gl.push(cyl(.33, .33, .9, 4, LAN_RED, cx, y - .98, z, 'none', Math.PI / 4));
        if (!lo) gl.push(cyl(.34, .34, .34, 4, LAN_WHITE, cx, y - .7, z, 'none', Math.PI / 4), cyl(.35, .35, .05, 4, LAN_NAVY, cx, y - .55, z, 'none', Math.PI / 4));
      };
      for (let k = 0; k < lc; k++) lan(cz + .5 + k * PITCH);
      for (let k = 0; k < rc; k++) lan(cz - .5 - k * PITCH);
    }
    for (const s of [-1, 1]) b.push(limb([cx, 4.6, cz], [cx, .35, cz + s * 2.4], .05, .05, 3, '#5b3d31'));
  };
  const L5 = [2, 2, 2, 2, 2], R5 = [2, 2, 3, 3, 3];
  if (variant === 'pair') {
    b.push(box(5.2, .45, 1.7, BASE, 0, 0, -.45));
    mast(1.5, 0, L5, R5, true);
    mast(-1.5, -.9, [2, 2, 2, 2, 2], [2, 2, 2, 2, 3], false);
  } else {
    b.push(box(1.5, .4, 1.5, BASE, 0, 0, 0));
    mast(0, 0, L5, R5, true);
  }
  return {body: b, glow: gl};
}

// owner_2_lower_plaza_from_south.jpg (centre): a black square post, wider at the top, on a round green base, carrying an upright ring about 4 m across
// of plum-blossom and round-fan shapes in coral, mint and cream on a thin dark hoop; the ring's face is toward +x. h: post height (default 7).
function ringSculpture(lo, {h: H = 7} = {}) {
  const POST = '#2a292d', CORAL = '#ff6e5a', MINT = '#8fe6d2', CREAM = '#fff0c8', cy = H + 1.1, R = 1.5, b = [cyl(1.5, 1.65, .5, lo ? 6 : 8, '#3f8a63', 0, 0, 0, 'top'), roof4(.28, .19, H - .5, POST, 0, .5, 0)];
  const at = (a, r, dx = 0) => [dx, cy + Math.sin(a) * r, Math.cos(a) * r];
  const seg = lo ? 8 : 12;
  for (let i = 0; i < seg; i++) b.push(limb(at(i / seg * 2 * Math.PI, R), at((i + 1) / seg * 2 * Math.PI, R), .06, .06, 3, '#4a3532'));
  const two = (pts, color, e = .004) => { b.push(flat(pts.map(([x, y, z]) => [x + e, y, z]), [1, 0, 0], color), flat(pts.map(([x, y, z]) => [x - e, y, z]), [-1, 0, 0], color)); };
  // a petal: (a) its angle round the ring, (r) its distance from the centre, rl: length along the radius, rw: width across it
  const petal = (a, r, rl, rw, color, sides, hole) => {
    const ca = Math.cos(a), sa = Math.sin(a), P = (s, t) => [0, cy + sa * (r + s) + ca * t, ca * (r + s) - sa * t], pts = [], mid = [];
    for (let k = 0; k < sides; k++) { const q = k / sides * 2 * Math.PI; pts.push(P(Math.cos(q) * rl, Math.sin(q) * rw)); mid.push(P(Math.cos(q) * rl * .42, Math.sin(q) * rw * .42)); }
    two(pts, color);
    if (hole) two(mid.filter((_, k) => k % 2 === 0 || sides < 8), '#fff6dc', .01);
  };
  const out = lo ? 8 : 14, inn = lo ? 4 : 10, sd = lo ? 6 : 8;
  for (let i = 0; i < out; i++) {                   // outer ring of mint ovals and coral blossoms
    const a = (i + .3) / out * 2 * Math.PI;
    if (i % 2 === 0) petal(a, R + .6, .5, .36, MINT, sd, !lo); else petal(a, R + .22, .34, .34, CORAL, sd);
  }
  for (let i = 0; i < inn; i++) petal((i + .6) / inn * 2 * Math.PI, R - .5, .44, .4, i % 3 === 2 ? CREAM : CORAL, sd);   // inner blossoms
  
  return {body: b};
}

// owner_2_lower_plaza_from_south.jpg (left of centre, in front of the navy container) and the heart crop of it: a glossy red heart about 2 m high lying
// tilted on its side on the ground, its face turned up and toward +x; no writing. h: its height (default 2).
function heartSculpture(lo, {h: H = 2} = {}) {
  // a pillow-shaped heart: the outline of the classic heart curve, one inset ring and a raised centre on each face, thickness along x
  const N = lo ? 10 : 16, out = [], inn = [];
  for (let i = 0; i < N; i++) {
    const t = i / N * 2 * Math.PI;
    out.push([16 * Math.pow(Math.sin(t), 3) / 16, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]);
  }
  const cy = out.reduce((a, p) => a + p[1], 0) / N + .12, pos = [];
  for (const [zz, yy] of out) inn.push([zz * .55, cy + (yy - cy) * .55]);
  const tri = (a, b, c, side) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], nx = u[1] * v[2] - u[2] * v[1];
    pos.push(...a, ...(nx * side < 0 ? [c, b] : [b, c]).flat());
  };
  const A = .55, X = .78;
  for (const side of [1, -1]) {
    const P = (q, x) => [x * side, q[1], q[0]], ring0 = out.map(q => P(q, 0)), apex = [X * side, cy, 0];
    if (lo) { for (let i = 0; i < N; i++) tri(ring0[i], ring0[(i + 1) % N], apex, side); continue; }
    const ring1 = inn.map(q => P(q, A));
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      tri(ring0[i], ring0[j], ring1[j], side); tri(ring0[i], ring1[j], ring1[i], side); tri(ring1[i], ring1[j], apex, side);
    }
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.applyMatrix4(new THREE.Matrix4().makeRotationY(.4).multiply(new THREE.Matrix4().makeRotationZ(.5)).multiply(new THREE.Matrix4().makeRotationX(.25)));
  g.computeBoundingBox();
  const bb = g.boundingBox.clone(), sc = H / (bb.max.y - bb.min.y);
  g.scale(sc, sc, sc);
  return {body: [part(g, '#d6212b', -(bb.max.x + bb.min.x) / 2 * sc, -bb.min.y * sc, -(bb.max.z + bb.min.z) / 2 * sc)]};
}

// owner_4_relief_wall_and_stage.jpg (and owner_2): the event stage in front of the relief wall: a red platform with an L-shaped front (the back block
// spans the whole length, a deeper block juts forward in front of the screen), red sides and an orange-red top; along its back edge (-x) a big dark
// grey LED screen about 12 m x 5 m in a crimson and pink frame whose top corners end in upturned tips; small black spotlights along the top of the
// frame and along the front of the screen. No lettering. w: length along z (default 12), d: depth (default 6), h: platform height (default 1); the frame and screen scale with w (about 10.5 m of frame and 4.3 m of height at the default).
function eventStage(lo, {w: W = 12, d: D = 6, h: H = 1} = {}) {
  const RED_S = '#e0302a', TOP = '#ff6a3a', CRIM = '#c93a58', PINKF = '#fbd6e0', SCREEN = '#4b4e54', BLK = '#19191b', b = [];
  const x0 = -D / 2, xm = x0 + D * .5, x1 = D / 2, z0 = -W * .38, z1 = W * .08;
  b.push(slab(x0, xm, 0, H, -W / 2, W / 2, RED_S), slab(xm, x1, 0, H, z0, z1, RED_S), qy(xm - x0, W, TOP, (x0 + xm) / 2, H + .003, 0), qy(x1 - xm, z1 - z0, TOP, (xm + x1) / 2, H + .003, (z0 + z1) / 2));
  // measured from owner_2 against the people and the wall: framed decor about 10.5 m wide, its beam top about 4.25 m above the plaza, the dark screen 7.4 x 2.9 m
  const s = W / 12, sw = 7.4 * s, sh = 2.9 * s, wing = 1.55 * s, post = .45 * s, bm = .3 * s, zc = -W * .12, xf = x0 + .35, yS = H + .05, yT = yS + sh + bm;
  b.push(qx(sw, sh, SCREEN, xf + .133, yS + sh / 2, zc));
  b.push(slab(xf - .13, xf + .13, yS + sh, yT, zc - sw / 2 - wing, zc + sw / 2 + wing, PINKF));
  for (const sg of [-1, 1]) {
    const zi = zc + sg * sw / 2, zo = zc + sg * (sw / 2 + wing), zl = Math.min(zi, zo), zh = Math.max(zi, zo);
    b.push(slab(xf - .13, xf + .13, H, yS + sh, zl, zh, CRIM), slab(xf - .14, xf + .14, yS, yS + sh, zi, zi + sg * post, PINKF, true));
    b.push(part(prismG([[zi, yT], [zo, yT], [zo + sg * .15 * s, yT + .25 * s]], xf - .13, xf + .13, ZYX), PINKF));
  }
  const nl = lo ? 3 : 7;
  for (let i = 0; i < nl; i++) {
    const z = zc - sw / 2 + sw * (i + .5) / nl;
    b.push(box(.3 * s + .05, .25, .26, BLK, xf + .25, yT, z, true), box(.3 * s + .06, .32, .26, BLK, xf + .7, H, z, true));
  }
  return {body: b};
}

// owner_2_lower_plaza_from_south.jpg (right: cream two-storey units; left: the navy one and white kiosks) and its crops: shipping-container market stalls,
// front (+x) the shutter / glass side, w along z, d deep. 'navy': two-storey navy container with a slanted glass front, white-framed windows and a white
// sign board; 'white2': cream two-storey unit with grey roller shutters, an awning, and a roof terrace behind a steel railing with a white pergola frame;
// 'white1' (default): single-storey white shuttered kiosk with an orange sign band, a striped awning and a white railing frame on its roof.
function containerStall(lo, {variant = 'white1', w: W = 6, d: D = 3} = {}) {
  const WHITE = '#f3f2ee', CREAMC = '#f3f2ee', NAVY = '#1c2540', SHUT = '#cbcdce', SHUT_D = '#b9bcbd', RAIL = '#ffffff', STEEL = '#5d6770', ORANGE = '#ffb52e', b = [], f = D / 2 + .004;
  const rail = (y0, hgt, x0, x1, z0, z1, color, mid) => {          // a railing round a rectangle on a roof: posts, top and mid rails
    const t = .05, post = (x, z) => b.push(box(t, hgt, t, color, x, y0, z, true));
    post(x0, z0); post(x0, z1); post(x1, z0); post(x1, z1);
    const nz = lo ? 0 : Math.max(0, Math.round((z1 - z0) / 1.6) - 1);
    for (let i = 1; i <= nz; i++) post(x1, z0 + (z1 - z0) * i / (nz + 1));
    for (const x of [x0, x1]) b.push(box(t, t, z1 - z0, color, x, y0 + hgt - t, (z0 + z1) / 2, true), ...(mid && !lo ? [box(t, t, z1 - z0, color, x, y0 + hgt * .5, (z0 + z1) / 2, true)] : []));
    for (const z of [z0, z1]) b.push(box(x1 - x0, t, t, color, (x0 + x1) / 2, y0 + hgt - t, z, true));
  };
  const shutters = (y, hh, n) => { for (let i = 0; i < n; i++) b.push(qx((W - .5) / n - .12, hh, i % 2 ? SHUT_D : SHUT, f, y, -W / 2 + .25 + (W - .5) * (i + .5) / n)); };
  const awning = (y, drop, c1, c2, run) => {
    const n = lo ? 3 : Math.max(4, Math.round(W / .7));
    for (let i = 0; i < n; i++) { const za = -W / 2 + W * i / n, zb = -W / 2 + W * (i + 1) / n; b.push(flat([[D / 2, y, za], [D / 2, y, zb], [D / 2 + run, y - drop, zb], [D / 2 + run, y - drop, za]], [.4, 1, 0], i % 2 ? c1 : c2)); }
  };
  if (variant === 'navy') {
    b.push(box(D, 2.6, W, NAVY, 0, 0, 0), slab(-D / 2, D / 2 - .4, 2.6, 5.3, -W / 2, W / 2, NAVY), box(D + .1, .1, W + .1, '#131a2e', 0, 5.3, 0, true));
    const zg = -W / 2 + .5, zg1 = -W * .08;
    b.push(part(prismG([[D / 2 - .4, 3.0], [D / 2 - .05, 3.0], [D / 2 + .12, 5.0], [D / 2 - .4, 5.0]], zg, zg1, XYZ), '#7f93a3'));
    b.push(box(.07, .07, zg1 - zg, RAIL, D / 2 + .12, 4.98, (zg + zg1) / 2, true), box(.07, 2.0, .07, RAIL, D / 2 + .0, 3.0, zg1, true), box(.07, .07, zg1 - zg, RAIL, D / 2 - .05, 2.97, (zg + zg1) / 2, true));
    for (const z of [W * .28, W * .43]) b.push(qx(1.05, 1.4, RAIL, D / 2 - .395, 4.0, z), qx(.75, 1.05, '#27324f', D / 2 - .39, 4.0, z));
    b.push(qx(W * .55, .5, '#ffffff', f + .02, 2.7, -W * .12), qx(.5, .35, '#c8312b', f + .03, 2.7, -W * .12 - W * .22));
    shutters(1.3, 2, 2); b.push(qx(1.1, 2.1, '#f2f2ee', f + .003, 1.1, W * .36));
  } else if (variant === 'white2') {
    b.push(box(D, 2.6, W, CREAMC, 0, 0, 0), slab(-D / 2, D / 2 - .3, 2.6, 5.2, -W / 2, W / 2, '#eceae4'), box(D + .1, .1, W + .1, '#dddbd4', 0, 5.2, 0, true));
    shutters(1.3, 2.1, Math.max(2, Math.round(W / 2.2))); awning(2.65, .45, '#d9d9d4', '#c4c6c3', .95);
    b.push(qx(W * .6, 1.3, STEEL, D / 2 - .295, 3.9, 0), qx(W * .6 - .2, 1.1, '#6f8895', D / 2 - .29, 3.9, 0));
    rail(5.3, 1.05, -D / 2 + .1, D / 2 - .1, -W / 2 + .1, W / 2 - .1, STEEL, false);
    if (!lo) rail(5.3, 1.35, -D / 2 + .1, 0, -W / 2 + .1, -W * .05, RAIL, false);
  } else {
    b.push(box(D, 2.6, W, WHITE, 0, 0, 0), box(D + .1, .12, W + .1, '#d3d1c9', 0, 2.6, 0, true));
    shutters(1.2, 1.7, Math.max(2, Math.round(W / 1.7)));
    b.push(qx(W - .3, .5, ORANGE, f + .01, 2.3, 0), qx(W - .3, .08, '#7a3b1a', f + .02, 2.1, 0));
    awning(2.0, .5, '#e9e7df', ORANGE, .85);
    rail(2.72, 1.1, -D / 2 + .1, D / 2 - .1, -W / 2 + .1, W / 2 - .1, RAIL, true);
  }
  return {body: b};
}

// owner_3_relief_wall_right_end_and_stair.jpg (top right, at the head of the stair) and owner_7_stair_down_to_upper_terrace.jpg (left): a small timber kiosk,
// warm brown plank walls, an open counter on the +x side under a lintel, a grey pitched roof (ridge along z) with dark eaves and a timber gable.
// w: length along z (default 4), d: depth (default 3).
function timberKiosk(lo, {w: W = 4, d: D = 3} = {}) {
  const WOOD = '#c78a50', WOOD_G = '#8a5a34', DARKW = '#4a3328', ROOFC = '#7b8289', wh = 2.5, b = [];
  b.push(slab(-D / 2, -D / 2 + .12, 0, wh, -W / 2, W / 2, WOOD), slab(-D / 2, D / 2, 0, wh, -W / 2, -W / 2 + .12, WOOD), slab(-D / 2, D / 2, 0, wh, W / 2 - .12, W / 2, WOOD));
  b.push(slab(D / 2 - .5, D / 2, 0, 1.0, -W / 2 + .12, W / 2 - .12, WOOD), slab(D / 2 - .7, D / 2 + .08, 1.0, 1.07, -W / 2 + .12, W / 2 - .12, '#b78c5c'));
  b.push(slab(D / 2 - .14, D / 2, wh - .4, wh, -W / 2, W / 2, WOOD), slab(D / 2 - .14, D / 2, 1.07, wh - .4, -W / 2, -W / 2 + .14, WOOD), slab(D / 2 - .14, D / 2, 1.07, wh - .4, W / 2 - .14, W / 2, WOOD));
  b.push(qx(W - .4, 1.3, '#2a1e18', -D / 2 + .125, 1.75, 0));
  const nf = Math.max(3, Math.round(W / .5)), ns = lo ? 0 : Math.round(D / .5);
  for (let i = 1; i < nf && !lo; i++) b.push(qx(.03, .93, WOOD_G, D / 2 + .003, .5, -W / 2 + .12 + (W - .24) * i / nf));
  for (let i = 1; i < ns; i++) for (const sg of [-1, 1]) b.push(qz(.03, wh, WOOD_G, -D / 2 + D * i / ns, wh / 2, sg * (W / 2 + .003), sg));
  b.push(part(prismG([[-D / 2 - .6, wh], [D / 2 + .6, wh], [0, wh + 1.0]], -W / 2 - .35, W / 2 + .35, XYZ, noUnder), ROOFC));
  for (const sg of [-1, 1]) {
    b.push(flat([[-D / 2, wh, sg * (W / 2 + .2)], [D / 2, wh, sg * (W / 2 + .2)], [0, wh + .8, sg * (W / 2 + .2)]], [0, 0, sg], WOOD));
    b.push(box(.1, .16, W + .7, DARKW, sg * (D / 2 + .55), wh - .08, 0, true));
  }
  return {body: b};
}

const BUILDERS = {stoneLion, censer, candleRack, stoneLantern, lanternPole, streetLamp, wishTree, bench, signpost, stall,
  busStopSign, lotusPad, stele, trashBin, planter, bollard, incenseTable, stoneSteps, parasol, feedBasin, pigeonHouse, stool, stonePlatform, planeTree,
  pagodaCenser, tripodCenser, blackCenser, kioskCenser, dragonPillar, flagpole, reliefWall: (lo, o = {}) => Number.isFinite(o.h) ? scrollReliefWall(lo, o) : reliefWall(lo, o), lanternTower, ringSculpture, heartSculpture, eventStage, containerStall, timberKiosk, yellowWall, bonsai, redStele, whiteBalustrade, redClothFence, chainRail,
  conifer, mountainPine, boulder, lotusSculpture, lanternWire, glazedJar};
// the tileable segment kinds: len is the length along the prop's z axis that one segment is drawn for (index.js stretches it a little to fit a path)
export const FENCE_KINDS = {whiteBalustrade: {len: 1.8}, redClothFence: {len: 1.8}, chainRail: {len: 1.8}, reliefWall: {len: 3}, yellowWall: {len: 3}, lanternWire: {len: 3}};
export const PROP_KINDS = Object.keys(BUILDERS);

export function buildProp(kind, {lowPower = false, color, w, d, h, mirror, variant, n} = {}) {
  const build = Object.prototype.hasOwnProperty.call(BUILDERS, kind) ? BUILDERS[kind] : null;
  if (!build) throw new Error(`Unknown prop kind "${kind}"; expected one of: ${PROP_KINDS.join(', ')}`);
  const opts = {};
  if (color) opts.color = color;
  if (Number.isFinite(w)) opts.w = w;
  if (Number.isFinite(d)) opts.d = d;
  if (Number.isFinite(h)) opts.h = h;
  if (mirror) opts.mirror = true;
  if (typeof variant === 'string') opts.variant = variant;
  if (Number.isFinite(n)) opts.n = n;
  const {body, glow, anchors, stepBounds} = build(!!lowPower, opts);
  const bodyGeo = mergeGeometries(body), glowGeo = glow && glow.length ? mergeGeometries(glow) : null;
  let height = 0, radius = 0;
  for (const g of glowGeo ? [bodyGeo, glowGeo] : [bodyGeo]) {
    const p = g.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { height = Math.max(height, p[i + 1]); radius = Math.max(radius, Math.hypot(p[i], p[i + 2])); }
  }
  const triangles = (bodyGeo.attributes.position.count + (glowGeo ? glowGeo.attributes.position.count : 0)) / 3;
  return {body: bodyGeo, glow: glowGeo, height, radius, triangles, anchors: anchors || {}, stepBounds};
}

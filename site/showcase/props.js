// A library of small 3D props (stone lions, incense burners, lanterns, feed basins, parasols, trees ...) for dressing a scenic spot like a
// diorama. Same house style as street-life.js: flat-shaded faceted shapes with a flat per-vertex colour, no textures, one
// merged non-indexed geometry per prop. Everything is built at real size in metres: origin on the ground in the middle of
// the footprint, +y up, the prop's front faces +x. Parts that light up in the evening (lantern bodies, flames, lamp panes)
// come back as a separate "glow" geometry in their lit colour so the caller can draw them with an unlit material.
//
//   buildProp(kind, {lowPower, color, w, d, h}) -> {body, glow | null, height, radius, triangles}
//   (color: the canopy colour of a parasol, default '#c9412c'; w, d, h: length, depth and height of a stonePlatform in metres,
//   default 12 x 7 x 0.9; other kinds ignore them)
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

function stoneLantern() {
  const b = [cyl(.28, .38, .14, 6, GR_D, 0, 0, 0), cyl(.1, .12, .42, 6, GR, 0, .14, 0, 'none'), cyl(.3, .3, .1, 6, GR_L, 0, .56, 0),
    box(.46, .5, .46, GR_D, 0, .66, 0, true), box(.7, .07, .7, GR, 0, 1.16, 0, true),
    roof4(.07, .33, .27, GR_D, 0, 1.23, 0), ico(.09, GR_L, 0, 1.57, 0, 1.2)];
  const g = [];                                                                   // the four fire-box windows
  for (const s of [-1, 1]) g.push(qx(.26, .3, GLOW, s * .231, .87, 0, s),
    flat([[-.13, .72, s * .231], [.13, .72, s * .231], [.13, 1.02, s * .231], [-.13, 1.02, s * .231]], [0, 0, s], GLOW));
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
  for (let k = 0; k < 3; k++) b.push(box(.34, .225 * (k + 1), 2.4, k % 2 ? GR_D : GR, x + .16 + .34 * (2 - k), 0, M * (z - 1.8)));   // steps, lowest furthest out
  return {body: b};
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

const BUILDERS = {stoneLion, censer, candleRack, stoneLantern, lanternPole, streetLamp, wishTree, bench, signpost, stall,
  busStopSign, lotusPad, stele, trashBin, planter, bollard, incenseTable, stoneSteps, parasol, feedBasin, pigeonHouse, stool, stonePlatform, planeTree};
export const PROP_KINDS = Object.keys(BUILDERS);

export function buildProp(kind, {lowPower = false, color, w, d, h, mirror} = {}) {
  const build = Object.prototype.hasOwnProperty.call(BUILDERS, kind) ? BUILDERS[kind] : null;
  if (!build) throw new Error(`Unknown prop kind "${kind}"; expected one of: ${PROP_KINDS.join(', ')}`);
  const opts = {};
  if (color) opts.color = color;
  if (Number.isFinite(w)) opts.w = w;
  if (Number.isFinite(d)) opts.d = d;
  if (Number.isFinite(h)) opts.h = h;
  if (mirror) opts.mirror = true;
  const {body, glow} = build(!!lowPower, opts);
  const bodyGeo = mergeGeometries(body), glowGeo = glow && glow.length ? mergeGeometries(glow) : null;
  let height = 0, radius = 0;
  for (const g of glowGeo ? [bodyGeo, glowGeo] : [bodyGeo]) {
    const p = g.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { height = Math.max(height, p[i + 1]); radius = Math.max(radius, Math.hypot(p[i], p[i + 2])); }
  }
  const triangles = (bodyGeo.attributes.position.count + (glowGeo ? glowGeo.attributes.position.count : 0)) / 3;
  return {body: bodyGeo, glow: glowGeo, height, radius, triangles};
}

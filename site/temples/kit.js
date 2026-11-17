// Parametric builders for temple architecture (the "kit" handed to a temple module's build(kit)). Everything here is
// written the way app.js draws the rest of the scene: geometry goes into Batches (one mesh per material), materials come
// from the scene's own factory (toon on desktops, Lambert on phones), small parts sit in groups that the map hides from
// afar (near: beyond 560 m, mid: beyond 1.9 km), and nothing adds lights, shadow maps or post-processing. Glowing
// things (lanterns, plaques) use emissive materials, which app.js raises when 傍晚亮灯 is on.
//
// The contract (every builder, its parameters, units and defaults) is the comment at the top of ./index.js.
// createKit(env) runs inside app.js and standalone (scripts/temples-preview, scripts/test_temples.mjs): it needs only
// THREE (imported), a material factory and a height function.
import * as THREE from 'three';
import {clamp, rng} from '../dom.js';

// ---------------------------------------------------------------------------------------------------------------
// Shared with app.js (it imports these instead of keeping its own copies)
// ---------------------------------------------------------------------------------------------------------------
const batchColors = new Map(), batchColor = co => { if (typeof co !== 'string') return new THREE.Color(co); let c = batchColors.get(co); if (!c) batchColors.set(co, c = new THREE.Color(co)); return c; };
// Triangles with a colour per vertex and a uv each; mesh() makes one BufferGeometry of them. ids: one number per
// triangle (app.js uses them for building picking and dusk glow).
export class Batch {
 constructor() { this.p = []; this.c = []; this.uv = []; this.ids = []; }
 tri(a, b, c, co = '#ffffff', uvs = null, id = -1) { this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); const col = batchColor(co), r = col.r, g = col.g, v = col.b; this.c.push(r, g, v, r, g, v, r, g, v);
  if (uvs) this.uv.push(uvs[0][0], uvs[0][1], uvs[1][0], uvs[1][1], uvs[2][0], uvs[2][1]); else this.uv.push(a[0] / 8, a[2] / 8, b[0] / 8, b[2] / 8, c[0] / 8, c[2] / 8); this.ids.push(id); } // plain pushes: no spread or temporary arrays per triangle
 quad(a, b, c, d, co, uvs = null, id = -1) { this.tri(a, b, c, co, uvs ? [uvs[0], uvs[1], uvs[2]] : null, id); this.tri(a, c, d, co, uvs ? [uvs[0], uvs[2], uvs[3]] : null, id); }
 mesh(material, parent) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.computeVertexNormals(); const m = new THREE.Mesh(g, material); m.castShadow = true; m.receiveShadow = true; m.userData.triangleIds = this.ids; parent.add(m); return m; }
 get count() { return this.ids.length; }
}
// Axis-aligned block in a group's local frame (no bottom face), added to a Batch with wall-texture UVs.
export function slab(bt, x0, x1, y0, y1, z0, z1, co) { const u = (a, b, h) => [[0, 0], [a / 8, 0], [a / 8, h / 8], [0, h / 8]], h = y1 - y0, dx = x1 - x0, dz = z1 - z0;
 bt.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], co, u(dx, 0, h)); bt.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], co, u(dx, 0, h));
 bt.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], co, u(dz, 0, h)); bt.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], co, u(dz, 0, h));
 bt.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], co, [[x0 / 8, z1 / 8], [x1 / 8, z1 / 8], [x1 / 8, z0 / 8], [x0 / 8, z0 / 8]]); }
// Canvas helpers for painted details (plaques, couplets, tiles); textures stay small and are drawn once.
export function paintTex(w, h, draw, {repeat = false} = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
export const speckle = (ct, w, h, seed, n) => { const r = rng(seed); for (let i = 0; i < n; i++) { ct.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '50,55,44'},${r() * .07})`; ct.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); } };
// the plain wall ('wall') and roof ('roof') tiles of the hand-built landmarks
export function paintTileTexture(mode) { const c = document.createElement('canvas'); c.width = c.height = 256; const ct = c.getContext('2d'); ct.fillStyle = mode === 'roof' ? '#e4e2da' : '#e6e3d9'; ct.fillRect(0, 0, 256, 256); const r = rng(mode === 'roof' ? 44 : 98); for (let i = 0; i < 3500; i++) { ct.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '50,55,44'},${r() * .07})`; ct.fillRect(r() * 256, r() * 256, 1 + r() * 3, 1 + r() * 2); } if (mode === 'roof') { for (let x = 0; x < 256; x += 12) { ct.fillStyle = '#e3dfd540'; ct.fillRect(x, 0, 3, 256); ct.fillStyle = '#222c2c2c'; ct.fillRect(x + 8, 0, 2, 256); } for (let y = 0; y < 256; y += 20) { ct.fillStyle = '#23333122'; ct.fillRect(0, y, 256, 1); } } const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; return tex; }
// rows of tiles running down the slope (0.75 m apart, 6 m per repeat): the town's roofs and the temple halls'
export function paintHouseRoof() { return paintTex(256, 256, (ct, w, h) => { ct.fillStyle = '#f3f0e8'; ct.fillRect(0, 0, w, h); speckle(ct, w, h, 44, 2200);
 // a gutter line, the lit shoulder of the tile row beside it, and a soft hollow between rows
 for (let x = 0; x < w; x += 32) { ct.fillStyle = 'rgba(22,30,44,.3)'; ct.fillRect(x, 0, 5, h); ct.fillStyle = 'rgba(255,255,255,.34)'; ct.fillRect(x + 5, 0, 5, h); ct.fillStyle = 'rgba(22,30,44,.07)'; ct.fillRect(x + 19, 0, 9, h); }
 // tile courses across the slope, each casting a hairline of shade on the one below
 for (let y = 0; y < h; y += 32) { ct.fillStyle = 'rgba(22,30,44,.13)'; ct.fillRect(0, y, w, 3); ct.fillStyle = 'rgba(255,255,255,.1)'; ct.fillRect(0, y + 3, w, 2); } }, {repeat: true}); }
export const SERIF = '"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';
const shade = (hex, k) => { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return '#' + c.getHexString(); };

// Named colours a module may use instead of hex (any '#rrggbb' works too).
export const COLORS = {
 // roofs
 darkTile: '#5f5a55', greyBrown: '#7a6c60', blueGrey: '#61748a', ironGrey: '#55606a', yellowGlaze: '#efba36', orangeGlaze: '#d3663c',
 redTile: '#a93c2e', greenGlaze: '#5f8a4a', greenYellowGlaze: '#b9b14a', brownTile: '#6e5646',
 // walls
 templeYellow: '#f2b33a', ochre: '#e3a53a', mustard: '#e0a92e', lime: '#fbf4e6', white: '#f6f2e8', templeRed: '#a8302a', pinkMauve: '#c29a9a', grey: '#b9b4a6',
 // timber, stone, metal
 column: '#b8332a', greenColumn: '#3f7f5a', beam: '#2f6f6c', beamLine: '#e2b64a', door: '#8e2a20', darkDoor: '#4a2a22', granite: '#b9b7a4', marble: '#e4e0d6', gold: '#e0a83a', black: '#1a1715'};
const col = (c, d) => c == null ? d : COLORS[c] || c;

// ---------------------------------------------------------------------------------------------------------------
// The kit
// ---------------------------------------------------------------------------------------------------------------
// env:
//   material(hex, more)   the scene's material factory (app.js: mat); more = THREE material parameters
//   rawMaterial(params)   optional: the factory without app's defaults (app.js: StdMat) – signs and lanterns use it
//   heightAt(x, z)        the ground as rendered (app.js: hMesh)
//   groundAt(x, z)        the smooth ground (app.js: hAt); defaults to heightAt
//   group(x, z, name)     makes a THREE.Group at (x, ground, z), adds it to the scene and to the landmark list and makes
//                         tapping it open the place called name (app.js: localGroup); default: a plain group in env.parent
//   near, mid             arrays app.js hides beyond 560 m and 1.9 km (nearDetail, midDetail)
//   cutGround(ring)       hides the terrain inside a world polygon [[x, z], …] (app.js: the road mask); optional
//   cutInset              how far inside its edge a cut must stop to stay covered (app.js: about 0.13 m)
//   roadAt(x, z, r, skip, loose)  app.js's nearest laid road point [x, z, y, halfWidth, id] or null (after the roads)
//   buildings             G.buildings (for {footprint: id})
//   textures              {wall, roof, houseRoof} to share with the scene; painted here when missing
//   lowPower              phones: builders default to their lighter shapes
//   setTop(name, y)       optional: where the label of place `name` floats
export function createKit(env) {
 const mat = env.material, raw = env.rawMaterial || (p => mat('#ffffff', p)), heightAt = env.heightAt, groundAt = env.groundAt || env.heightAt;
 const lowPower = !!env.lowPower, near = env.near || [], mid = env.mid || [], parentAll = env.parent || new THREE.Group();
 const group = env.group || ((x, z, name) => { const g = new THREE.Group(); g.position.set(x, groundAt(x, z), z); g.userData.landmark = name; parentAll.add(g); return g; });
 const tex = env.textures || {}; let granTex = null, stoneTex = null, rubbleTex = null;
 const T = {get wall() { return tex.wall ??= paintTileTexture('wall'); }, get roof() { return tex.roof ??= paintTileTexture('roof'); }, get houseRoof() { return tex.houseRoof ??= paintHouseRoof(); },
  // granite flags and steps: a jointed, speckled texture (the 化城寺 forecourt's)
  get granite() { return granTex ??= paintTex(256, 256, (c, w, h) => { c.fillStyle = '#eceae4'; c.fillRect(0, 0, w, h); const Rn = rng(77); for (let i = 0; i < 3200; i++) { const v = 196 + Rn() * 58 | 0; c.fillStyle = `rgb(${v},${v - 2},${v - 7})`; c.fillRect(Rn() * w, Rn() * h, 1 + Rn() * 2, 1 + Rn() * 2); }
   c.fillStyle = 'rgba(66,62,55,.8)'; for (let row = 0; row < 4; row++) { const y = row * 64; c.fillRect(0, y, w, 2); for (let x = Rn() * 70; x < w; x += 56 + Rn() * 84) c.fillRect(x, y, 2, 64); } }, {repeat: true}); },
  // coursed stone: long blocks in running bond, 0.5 m courses (2 m per repeat)
  get coursed() { return stoneTex ??= paintTex(256, 256, (c, w) => { const R = rng(415); c.fillStyle = '#5f5b54'; c.fillRect(0, 0, w, w); for (let row = 0; row < 4; row++) { let x = -(row % 2) * 40 - R() * 20; while (x < w) { const bw = 56 + R() * 50, v = 200 + R() * 40 | 0; c.fillStyle = `rgb(${v},${v - 3},${v - 9})`; c.fillRect(x + 2, row * 64 + 2, bw - 4, 60); x += bw; } } speckle(c, w, w, 416, 2400); }, {repeat: true}); },
  // rubble: irregular stones in dark mortar (2 m per repeat)
  get rubble() { return rubbleTex ??= paintTex(256, 256, (c, w) => { const R = rng(417); c.fillStyle = '#4a4741'; c.fillRect(0, 0, w, w); for (let i = 0; i < 70; i++) { const x = R() * w, y = R() * w, r = 10 + R() * 16, v = 170 + R() * 60 | 0; c.fillStyle = `rgb(${v},${v - 4},${v - 10})`; c.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + R() * .5, rr = r * (.7 + R() * .4); k ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); } speckle(c, w, w, 418, 2000); }, {repeat: true}); }};

 // ---- bookkeeping: what each temple built and how many triangles it costs ----
 const stats = new Map(), walkways = [], surfaces = [], reserved = [], landmarks = new Map();
 const trianglesOf = o => { let n = 0; o.traverse(m => { if (m.isMesh) { const g = m.geometry, k = (g.index ? g.index.count : g.attributes.position.count) / 3; n += k * (m.isInstancedMesh ? m.count : 1); } }); return n; };
 const fineOf = g => { const f = new THREE.Group(); f.name = 'near'; g.add(f); near.push(f); return f; };
 const withFine = g => g.userData.fine ??= fineOf(g);
 const note = (scope, builder, g, extra = {}) => { const tri = trianglesOf(g), s = stats.get(scope) || {triangles: 0, structures: []}; s.triangles += tri; s.structures.push({builder, triangles: tri}); stats.set(scope, s); return {group: g, triangles: tri, ...extra}; };

 // ---- placement: centre, facing, size; local +z is the front, local +x the right-hand side of someone facing it ----
 const byId = id => env.buildings?.find(b => b.id === id);
 const dirOf = (o, cx, cz) => { if (o.toward) { const dx = o.toward[0] - cx, dz = o.toward[1] - cz, l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; }
  const a = (o.facing ?? 180) * Math.PI / 180; return [Math.sin(a), -Math.cos(a)]; };
 function frameOf(o, defW, defD) { let cx, cz, w = o.width ?? defW, d = o.depth ?? defD, fx, fz, b = null;
  if (o.footprint) { b = byId(o.footprint); if (!b) throw new Error(`footprint ${o.footprint} is not in the map data`); [cx, cz] = b.rectCenter;
   if (o.facing == null && !o.toward) { fx = -b.axis[1]; fz = b.axis[0]; w = o.width ?? b.width; d = o.depth ?? b.depth; }
   else { [fx, fz] = dirOf(o, cx, cz); const along = Math.abs(fx * b.axis[0] + fz * b.axis[1]) > Math.SQRT1_2; w = o.width ?? (along ? b.depth : b.width); d = o.depth ?? (along ? b.width : b.depth); } }
  else { if (!o.at) throw new Error('needs at: [x, z] or footprint: id'); [cx, cz] = o.at; [fx, fz] = dirOf(o, cx, cz); }
  const rot = Math.atan2(fx, fz), c = Math.cos(rot), s = Math.sin(rot);
  return {cx, cz, w, d, fx, fz, rot, b, at: (lx, lz) => [cx + lx * c + lz * s, cz - lx * s + lz * c], local: (x, z) => { const dx = x - cx, dz = z - cz; return [dx * c - dz * s, dx * s + dz * c]; }}; }
 // the ground datum of a footprint: as the map's buildings (the 70th percentile of the ground under it)
 const baseUnder = (F, w = F.w, d = F.d) => { const hs = []; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) hs.push(groundAt(...F.at(i * w / 2, j * d / 2))); hs.sort((a, b) => a - b); return hs[Math.floor((hs.length - 1) * .7)]; };
 const lowUnder = (F, y, w, d, k = 1.1) => { let low = 0; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, -1], [1, 0], [-1, 0]]) low = Math.min(low, groundAt(...F.at(x * w / 2 * k, z * d / 2 * k)) - y); return low; };
 const place = (g, F, y) => { g.position.y = y; g.rotation.y = F.rot; return g; };
 const frameInfo = (F, y) => ({at: F.at, local: F.local, y: ly => y + ly, rot: F.rot, facing: (Math.atan2(F.fx, -F.fz) * 180 / Math.PI + 360) % 360, centre: [F.cx, F.cz], width: F.w, depth: F.d});

 // ---- small geometry helpers (local coordinates) ----
 // a flat convex polygon in a plane: origin o, right axis u, up axis v (unit vectors), points [[s, t], …] in metres
 const fan = (bt, o, u, v, pts, co) => { const P = ([s, t]) => [o[0] + u[0] * s + v[0] * t, o[1] + u[1] * s + v[1] * t, o[2] + u[2] * s + v[2] * t], c = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0]), C = P(c);
  for (let i = 0; i < pts.length; i++) bt.tri(C, P(pts[i]), P(pts[(i + 1) % pts.length]), co, [[c[0] / 2, c[1] / 2], [pts[i][0] / 2, pts[i][1] / 2], [pts[(i + 1) % pts.length][0] / 2, pts[(i + 1) % pts.length][1] / 2]]); };
 // outlines: an arch (straight jambs, round head) standing on t = 0, and a circle, both counter-clockwise
 const archPts = (w, h, seg = 7) => { const r = w / 2, s = Math.max(0, h - r), p = [[r, 0]]; for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI; p.push([Math.cos(a) * r, s + Math.sin(a) * r]); } p.push([-r, 0]); return p; };
 const circlePts = (r, seg = 10) => [...Array(seg)].map((_, k) => [Math.cos(k / seg * 6.2832) * r, Math.sin(k / seg * 6.2832) * r]);
 // a post with a regular cross-section (sides 4–8)
 const prism = (bt, x, z, r, y0, y1, sides, co, a0 = Math.PI / sides) => { for (let k = 0; k < sides; k++) { const a = a0 + k / sides * 6.2832, b = a0 + (k + 1) / sides * 6.2832, p = [x + Math.cos(a) * r, z + Math.sin(a) * r], q = [x + Math.cos(b) * r, z + Math.sin(b) * r];
  bt.quad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], co, [[0, y0 / 4], [.25, y0 / 4], [.25, y1 / 4], [0, y1 / 4]]); bt.tri([x, y1, z], [q[0], y1, q[1]], [p[0], y1, p[1]], co); } };
 // a bar between two ground points, thickness 2·half, bottom ya0→yb0 and top ya1→yb1 (balustrade panels, rails, ramps)
 const bar = (bt, a, b, ya0, yb0, ya1, yb1, half, co, top = true) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l * half, nz = dx / l * half;
  const A0 = [a[0] + nx, ya0, a[1] + nz], B0 = [b[0] + nx, yb0, b[1] + nz], A1 = [a[0] - nx, ya0, a[1] - nz], B1 = [b[0] - nx, yb0, b[1] - nz], a0 = [a[0] + nx, ya1, a[1] + nz], b0 = [b[0] + nx, yb1, b[1] + nz], a1 = [a[0] - nx, ya1, a[1] - nz], b1 = [b[0] - nx, yb1, b[1] - nz];
  bt.quad(A0, B0, b0, a0, co); bt.quad(B1, A1, a1, b1, co); bt.quad(A1, A0, a0, a1, co); bt.quad(B0, B1, b1, b0, co); if (top) bt.quad(a0, b0, b1, a1, co); };
 // a stone balustrade along a polyline of [x, z, y] (y: where it stands): posts with caps every `every` metres, and along
 // each straight piece one panel, an optional coloured edge line and a top rail (about 6 triangles a metre)
 function balustrade(bt, pts, {height = 1, every, post = '#e4e0d6', panel = null, edge = null, closed = false} = {}) { every ??= lowPower ? 2.6 : 1.9;
  const P = closed ? [...pts, pts[0]] : pts, panelC = panel || shade(post, -.04), postAt = (x, z, yb) => bar(bt, [x - .12, z], [x + .12, z], yb, yb, yb + height, yb + height, .12, post);
  for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[2] - a[2]); if (l < .05) continue; const m = Math.max(1, Math.round(l / every)), A = [a[0], a[2]], B = [b[0], b[2]];
   for (let k = 0; k < m; k++) { const t = k / m; postAt(a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t, a[1] + (b[1] - a[1]) * t); }
   if (!lowPower) bar(bt, A, B, a[1] + .1, b[1] + .1, a[1] + height * .72, b[1] + height * .72, .07, panelC, false); // panel
   if (edge) bar(bt, A, B, a[1] + height * .62, b[1] + height * .62, a[1] + height * .7, b[1] + height * .7, .085, edge, false); // a coloured edge line (东崖禅寺's red)
   bar(bt, A, B, a[1] + height * .78, b[1] + height * .78, a[1] + height * .9, b[1] + height * .9, .09, post); // top rail
   if (i === P.length - 1 && !closed) postAt(b[0], b[2], b[1]); } }

 // ---- 歇山 / 庑殿 / 悬山 roofs with swept-up corners over the rectangle ±ex × ±ez, eave at ye (local coords) ----
 // Exactly the roof templeHall() drew (app.js before 2026-11-17) when kind 'xieshan', N 10, no edge colour.
 function roofTop(rf, body, trimB, {ex, ez, ye, rise, col, lift = 1.5, kind = 'xieshan', N = 10, edge = null, gable = '#b8332a', ornaments = true, ox = 0, oz = 0, ridgeH = .55}) {
  const ys = kind === 'xieshan' ? ye + rise * .48 : ye + rise, yr = ye + rise, gx = kind === 'gable' ? ex : kind === 'hip' ? Math.max(.6, ex - ez) : Math.max(1, ex - ez * .62), gz = kind === 'xieshan' ? ez * .5 : 0;
  const up = t => lift * Math.pow(t, 3); // corner sweep
  const eaveL = (x, z) => [x + ox, ye + up(Math.max(Math.abs(x) / ex, Math.abs(z) / ez)), z + oz], S = (x, y, z) => [x + ox, y, z + oz];
  const split = (a, b, c, d, co, uvs) => { if (!edge) return rf.quad(a, b, c, d, co, uvs); const L = (p, q) => p.map((v, i) => v + (q[i] - v) * .2), m0 = L(a, d), m1 = L(b, c);
   rf.quad(a, b, m1, m0, edge); rf.quad(m0, m1, c, d, co); };
  // long sides: strips between eave edge (z=±ez) and step edge (z=±gz, |x|<=gx)
  for (const sz of [-1, 1]) for (let k = 0; k < N; k++) { const t0 = -1 + 2 * k / N, t1 = -1 + 2 * (k + 1) / N;
   split(eaveL(t0 * ex, sz * ez), eaveL(t1 * ex, sz * ez), S(t1 * gx, ys, sz * gz), S(t0 * gx, ys, sz * gz), col); }
  if (kind !== 'gable') for (const sx of [-1, 1]) for (let k = 0; k < N; k++) { const t0 = -1 + 2 * k / N, t1 = -1 + 2 * (k + 1) / N;
   split(eaveL(sx * ex, t0 * ez), eaveL(sx * ex, t1 * ez), S(sx * gx, ys, t1 * gz), S(sx * gx, ys, t0 * gz), col, [[t0 * ez / 8, ex / 8], [t1 * ez / 8, ex / 8], [t1 * gz / 8, gx / 8], [t0 * gz / 8, gx / 8]]); } // tile rows run down this slope too
  if (kind === 'xieshan') { for (const sz of [-1, 1]) rf.quad(S(-gx, ys, sz * gz), S(gx, ys, sz * gz), S(gx + .15, yr, 0), S(-gx - .15, yr, 0), col); // upper gable slopes
   for (const sx of [-1, 1]) body.tri(S(sx * gx, ys, -gz), S(sx * gx, ys, gz), S(sx * gx, yr, 0), gable); } // 山花 gable triangles
  if (kind === 'gable') for (const sx of [-1, 1]) body.tri(S(sx * ex * .985, ye + lift, -ez * .96), S(sx * ex * .985, ye + lift, ez * .96), S(sx * ex * .985, yr, 0), gable);
  slab(trimB, -gx - .4 + ox, gx + .4 + ox, yr - .15, yr + ridgeH, -.32 + oz, .32 + oz, edge || shade(col, -.18)); // ridge
  if (ornaments) for (const sx of [-1, 1]) { const x = sx * (gx + .1) + ox; slab(trimB, x - .35, x + .35, yr, yr + 1.7, -.3 + oz, .3 + oz, '#c9952e'); slab(trimB, x - (sx > 0 ? .9 : -.5), x + (sx > 0 ? -.5 : .9), yr + 1.2, yr + 1.7, -.26 + oz, .26 + oz, '#c9952e'); } // 鸱吻
  if (kind !== 'gable') for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) slab(trimB, sx * ex - .18 + ox, sx * ex + .18 + ox, ye + lift - .05, ye + lift + .45, sz * ez - .18 + oz, sz * ez + .18 + oz, shade(col, -.22)); // corner tips
  return yr; }
 // a lower eave (腰檐 / the lower roof of 重檐): a skirt from the eave rectangle ±ex × ±ez at yl up to the walls ±ix × ±iz
 function skirt(rf, {ex, ez, ix, iz, yl, h = 1.9, col, lift = 1.1, N = 10, edge = null, ox = 0, oz = 0}) { const top = yl + h, up = t => lift * Math.pow(t, 3), E = (x, z) => [x + ox, yl + up(Math.max(Math.abs(x) / ex, Math.abs(z) / ez)), z + oz], S = (x, y, z) => [x + ox, y, z + oz];
  const q = (a, b, c, d, uvs) => { if (!edge) return rf.quad(a, b, c, d, col, uvs); const L = (p, r) => p.map((v, i) => v + (r[i] - v) * .25), m0 = L(a, d), m1 = L(b, c); rf.quad(a, b, m1, m0, edge); rf.quad(m0, m1, c, d, col); };
  for (const sz of [-1, 1]) for (let k = 0; k < N; k++) { const t0 = -1 + 2 * k / N, t1 = -1 + 2 * (k + 1) / N; q(E(t0 * ex, sz * ez), E(t1 * ex, sz * ez), S(t1 * ix, top, sz * iz), S(t0 * ix, top, sz * iz)); }
  for (const sx of [-1, 1]) for (let k = 0; k < N; k++) { const t0 = -1 + 2 * k / N, t1 = -1 + 2 * (k + 1) / N; q(E(sx * ex, t0 * ez), E(sx * ex, t1 * ez), S(sx * ix, top, t1 * iz), S(sx * ix, top, t0 * iz), [[t0 * ez / 8, ex / 8], [t1 * ez / 8, ex / 8], [t1 * iz / 8, ix / 8], [t0 * iz / 8, ix / 8]]); }
  return top; }

 // ---- signs: plaques, couplets and roundels share one painted sheet per temple (one texture, one material) ----
 function signSheet(W = 512, H = 512) { const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = raw({map: t, roughness: .6, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .1});
  let sx = 0, sy = 0, rowH = 0;
  const sheet = {texture: t, material: m, canvas: c, W, H,
   // reserve a w × h px rectangle [x0, y0, x1, y1] (shelves, left to right); null when the sheet is full
   alloc(w, h) { w = Math.min(W, Math.ceil(w)); h = Math.min(H, Math.ceil(h)); if (sx + w > W) { sx = 0; sy += rowH + 4; rowH = 0; } if (sy + h > H) return null; const r = [sx, sy, sx + w, sy + h]; sx += w + 4; rowH = Math.max(rowH, h); return r; },
   // a gilt board (the 化城寺 gate's): gold frame, dark gold rule, coloured field, characters in gold
   board([x0, y0, x1, y1], {text = '', field = '#1e3c86', ink = '#f2d070', frame = '#b98a2c', rule = '#e8c565', dark = '#9b6e22', rtl = true, vertical = false, font = SERIF, weight = 700, shape = 'rect'} = {}) {
    const w = x1 - x0, h = y1 - y0, chars = [...text]; if (rtl && !vertical) chars.reverse(); t.needsUpdate = true;
    if (shape === 'round') { const r = Math.min(w, h) / 2, cx = x0 + w / 2, cy = y0 + h / 2; for (const [rr, f] of [[r, frame], [r - 5, rule], [r - 10, dark], [r - 14, field]]) { ctx.fillStyle = f; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 6.2832); ctx.fill(); }
     ctx.fillStyle = ink; ctx.font = `${weight} ${Math.round((r - 14) * 1.25)}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(chars[0] || '', cx, cy + 2); return; }
    ctx.fillStyle = frame; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = rule; ctx.fillRect(x0 + 7, y0 + 7, w - 14, h - 14); ctx.fillStyle = dark; ctx.fillRect(x0 + 15, y0 + 15, w - 30, h - 30); ctx.fillStyle = field; ctx.fillRect(x0 + 21, y0 + 21, w - 42, h - 42);
    if (!chars.length) return; ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const n = chars.length;
    if (vertical) { ctx.font = `${weight} ${Math.round(Math.min((w - 42) * .8, (h - 42) / n * .9))}px ${font}`; chars.forEach((ch, j) => ctx.fillText(ch, x0 + w / 2, y0 + 21 + (h - 42) * (j + .5) / n + 2)); }
    else { ctx.font = `${weight} ${Math.round(Math.min((h - 42) * .8, (w - 42) / n * .9))}px ${font}`; chars.forEach((ch, j) => ctx.fillText(ch, x0 + 21 + (w - 42) * (j + .5) / n, y0 + h / 2 + 3)); } },
   // a couplet strip: a coloured field and its characters top to bottom; without text, brush marks standing for them
   strip([x0, y0, x1, y1], {text = '', field = '#b02a20', ink = '#2a1a14', font = SERIF, rand = null} = {}) { const w = x1 - x0, h = y1 - y0; t.needsUpdate = true; ctx.fillStyle = field; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = ink; const k = w / 40;
    if (!text) { const R = rand || rng(919), rows = Math.round((h - 14) / 43); for (let q = 0; q < rows; q++) { const yy = y0 + 14 + q * 43; for (let j = 0; j < 4; j++) ctx.fillRect(x0 + (9 + R() * 14) * k, yy + R() * 26, (4 + R() * 12) * k, 3 + R() * 4); ctx.fillRect(x0 + 17 * k, yy + 2, 4 * k, 28); } return; }
    const chars = [...text], n = chars.length; ctx.font = `700 ${Math.round(Math.min(w * .78, (h - 8) / n * .9))}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; chars.forEach((ch, j) => ctx.fillText(ch, x0 + w / 2, y0 + 4 + (h - 8) * (j + .5) / n + 1)); },
   // a plane showing the rectangle [a, b, c, d] (px) of the sheet, w × h m, its bottom edge centred at (x, yb, z), facing
   // the parent's +z (rotY turns it about its own centre)
   place(parent, [a, b, c, d], x, yb, z, w, h, rotY = 0) { const geo = new THREE.PlaneGeometry(w, h), uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (a + (c - a) * uv.getX(k)) / W, 1 - (d - (d - b) * uv.getY(k)) / H); const o = new THREE.Mesh(geo, m); o.position.set(x, yb + h / 2, z); if (rotY) o.rotation.y = rotY; parent.add(o); return o; }};
  return sheet; }
 const sheets = new Map(); // one sheet per temple (scope), a new page when it is full
 const PPM = 120; // sheet pixels per metre of sign (a 3 m plaque: 360 px)
 function signRect(scope, wpx, hpx) { let list = sheets.get(scope); if (!list) sheets.set(scope, list = [signSheet()]); let r = list.at(-1).alloc(wpx, hpx); if (!r) { list.push(signSheet()); r = list.at(-1).alloc(wpx, hpx); } return [list.at(-1), r]; }
 // a plaque in a parent's local frame: board centred on x, bottom at yb, in the plane z (facing +z), with a backing board
 function plaqueAt(scope, parent, x, yb, z, w, h, o = {}) { const k = Math.min(PPM, 500 / w, 500 / h), [sh, r] = signRect(scope, Math.max(44, w * k), Math.max(44, h * k));
  if (o.kind === 'strip') sh.strip(r, o); else sh.board(r, o); sh.place(parent, r, x, yb, z + .045, w, h);
  if (o.backing !== false) { const bb = new Batch(); slab(bb, x - w / 2 - .03, x + w / 2 + .03, yb - .03, yb + h + .03, z - .04, z + .04, o.frame || '#b98a2c'); bb.mesh(mat('#ffffff', {vertexColors: true}), parent); } }
 // red paper lanterns (the 化城寺 gate's): a sphere centred at (x, yc, z) with gold caps and a tassel, glowing at dusk
 const lanternMats = new Map();
 function lanternAt(parent, batch, x, yc, z, {r = .38, color = '#d0321f', geometry = null} = {}) { let lm = lanternMats.get(color); if (!lm) lanternMats.set(color, lm = raw({color, emissive: '#8a1208', emissiveIntensity: .55, roughness: .5}));
  const l = new THREE.Mesh(geometry || new THREE.SphereGeometry(r, lowPower ? 7 : 10, lowPower ? 5 : 7), lm); l.position.set(x, yc, z); l.scale.y = 1.1; parent.add(l); const cw = .16 * r / .38;
  slab(batch, x - cw, x + cw, yc + r, yc + r + .08, z - cw, z + cw, '#c99a3a'); slab(batch, x - cw, x + cw, yc - r - .08, yc - r, z - cw, z + cw, '#c99a3a'); slab(batch, x - .05, x + .05, yc - r - .32, yc - r - .08, z - .05, z + .05, '#e7b83c'); return l; }
 // a weathered stone lion seated on (x, y, z) facing +z, about 1.36 m tall (the 化城寺 stair's)
 function lionAt(lb, x, y, z, s = 1) { const P = (a, b, c, d, e, f, co) => slab(lb, x + a * s, x + b * s, y + c * s, y + d * s, z + e * s, z + f * s, co), S = '#6f6a60', M = '#5d5850', F = '#837d71';
  P(-.38, .38, 0, .1, -.5, .5, S); P(-.37, .37, .1, .55, -.48, 0, S); P(-.3, .3, .4, .95, -.25, .2, S); P(-.28, -.1, .1, .76, .12, .42, S); P(.1, .28, .1, .76, .12, .42, S); P(.1, .3, .1, .28, .4, .56, S);
  P(-.42, .42, .78, 1.3, -.16, .3, M); P(-.27, .27, .82, 1.2, .3, .45, F); P(-.14, .14, .85, 1.02, .45, .56, F); P(-.36, -.22, 1.25, 1.36, 0, .16, M); P(.22, .36, 1.25, 1.36, 0, .16, M); }

 // ---- stone faces with the granite texture projected on each face's own plane ----
 const uvq = (a, b, d, Tt) => { const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], nx = Math.abs(e[1] * f[2] - e[2] * f[1]), ny = Math.abs(e[2] * f[0] - e[0] * f[2]), nz = Math.abs(e[0] * f[1] - e[1] * f[0]);
  return v => ny >= nx && ny >= nz ? [v[0] / Tt, v[2] / Tt] : nz >= nx ? [v[0] / Tt, v[1] / Tt] : [v[2] / Tt, v[1] / Tt]; };
 const Qf = Tt => (bt, a, b, c, d, co) => { const u = uvq(a, b, d, Tt); bt.quad(a, b, c, d, co, [u(a), u(b), u(c), u(d)]); };
 const blkf = Q => (bt, x0, x1, y0_, y1, z0, z1, co, top = co) => { Q(bt, [x0, y0_, z1], [x1, y0_, z1], [x1, y1, z1], [x0, y1, z1], co); Q(bt, [x1, y0_, z0], [x0, y0_, z0], [x0, y1, z0], [x1, y1, z0], co); Q(bt, [x1, y0_, z1], [x1, y0_, z0], [x1, y1, z0], [x1, y1, z1], co); Q(bt, [x0, y0_, z0], [x0, y0_, z1], [x0, y1, z1], [x0, y1, z0], co); Q(bt, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], top); };
 const STONE = {flag: '#a39b8c', edge: '#8c8679', riser: '#8b857a', tread: ['#aca597', '#a49d8f', '#b1aa9c'], ramp: '#98928a', cheek: '#958f83', plinth: '#857f73', plinthCap: '#7b756a'};

 // =================================================================================================================
 // stair: the engine. Local frame (group at frame origin, rotation frame.rot, y0 its height): the stair runs DOWN along
 // +z. P (all local metres, heights relative to y0):
 //   runs [{zTop, n, tread, riser, yTop}]  flights of n steps from zTop; flat landings between runs
 //   flights [[x0, x1], …], ramps [[x0, x1], …]  side-by-side flights and the smooth ramps (礓磋) between them
 //   platforms [[x0, x1, z0, z1], …] at the top level; porch [x0, x1, z0, z1] a flagged floor just above it
 //   parapets [[x0, x1, z0, z1], …] low walls on the top level, never lower than the ground beside them
 //   cheeks [{x: z => outer x, inner, z: [z0, z1], out}]  side walls (x0 = x(z) … inner), out: where to sample the ground
 //   landing {x: [x0, x1], z: [z0, z1], y}  at the foot; foot {K, tread, riser, walk: x => y, x: [x0, x1], wW, wE}
 //   steps from the landing down to a sloping path; lo: how deep the stonework goes; cut: local polygon to hide the
 //   terrain in; covers(x, z): world test of the stonework's outline; lane: [x0, x1] walkers keep to
 //   lions: {run, plinth}  a lion halfway down each ramp of that run; balustrade: {…} rails on the cheeks
 // =================================================================================================================
 function stairEngine(scope, P) {
  const {parent, fine, y0, frame} = P, wp = frame.at, Tt = P.tile ?? 2.4, Q = Qf(Tt), blk = blkf(Q), C = {...STONE, ...(P.colors || {})};
  const terr = (x, z) => heightAt(...wp(x, z)) - y0, runs = P.runs, R0 = runs[0], RL = runs.at(-1), zB = r => r.zBottom ?? r.zTop + r.n * r.tread, yB = r => r.yBottom ?? r.yTop - r.n * r.riser, zEnd = zB(RL), yBot = yB(RL);
  const yf = R0.yTop, L = P.landing || {x: [P.flights[0][0], P.flights.at(-1)[1]], z: [zEnd, zEnd], y: yBot}, yl = L.y, zL = L.z[1], F = P.foot, lo = P.lo;
  const footTop = (j, x) => j <= 0 || !F ? yl : Math.max(yl - j * F.riser, F.walk(x));
  const runAt = z => runs.find(r => z >= r.zTop && z < zB(r)), noseOf = r => z => r.yTop - (z - r.zTop) / r.tread * r.riser;
  const surf = z => { if (z < R0.zTop) return yf; const r = runAt(z); if (r) return noseOf(r)(z); if (z < zEnd) { const prev = runs.filter(r => zB(r) <= z).at(-1); return yB(prev); } return z < zL || !F ? yl : footTop(Math.ceil((z - zL) / F.tread), P.surfX ?? P.flights[0][0]); };
  const st = new Batch(), lb = new Batch();
  if (P.porch) { const [x0, x1, z0, z1] = P.porch; Q(st, [x0, yf + .01, z0], [x1, yf + .01, z0], [x1, yf + .01, z1], [x0, yf + .01, z1], C.flag); }
  for (const [x0, x1, z0, z1] of P.platforms || []) blk(st, x0, x1, lo, yf, z0, z1, C.edge, C.flag);
  // a low stone parapet along the top level's open sides, never lower than the slope beside it
  const parapet = (x0, x1, z0, z1) => { const ax = Math.abs(x1 - x0) > Math.abs(z1 - z0), m = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(z1 - z0)) / 2.2));
   for (let k = 0; k < m; k++) { const a = k / m, b = (k + 1) / m, xa = ax ? x0 + (x1 - x0) * a : x0, xb = ax ? x0 + (x1 - x0) * b : x1, za = ax ? z0 : z0 + (z1 - z0) * a, zb = ax ? z1 : z0 + (z1 - z0) * b, ox = ax ? 0 : Math.sign(x0) * .5, oz = ax ? .5 : 0;
    const top = Math.max(yf + .5, terr((xa + xb) / 2 + ox, (za + zb) / 2 + oz) + .2, terr(xa + ox, za + oz) + .2, terr(xb + ox, zb + oz) + .2); blk(st, Math.min(xa, xb), Math.max(xa, xb), yf - .1, top, Math.min(za, zb), Math.max(za, zb), C.cheek); } };
  for (const p of P.parapets || []) parapet(...p);
  // the flights: each step is one course of blocks, its own row of the texture, so the bed joints fall between the steps
  for (const r of runs) P.flights.forEach(([xa, xb], fi) => { for (let q = 0; q < r.n; q++) { const z0 = r.zTop + q * r.tread, z1 = z0 + r.tread, yt = r.yTop - (q + 1) * r.riser;
   const v = (q % 4) * .25 + .04, ua = xa / Tt + q * .37, ub = xb / Tt + q * .37;
   st.quad([xa, yt, z0], [xb, yt, z0], [xb, yt + r.riser, z0], [xa, yt + r.riser, z0], C.riser, [[ua, v], [ub, v], [ub, v + .08], [ua, v + .08]]); st.quad([xa, yt, z0], [xb, yt, z0], [xb, yt, z1], [xa, yt, z1], C.tread[(q * 7 + fi * 5) % 3], [[ua, v + .17], [ub, v + .17], [ub, v + .03], [ua, v + .03]]); } });
  // the ramps, smooth sloping stone a hand above the step nosings, and on one run a lion on its plinth halfway down each
  runs.forEach((r, ri) => { const zT = r.zTop, zF = zB(r), nose = noseOf(r);
   for (const [ra, rb] of P.ramps || []) { const t0 = r.yTop + .06, t1 = yB(r) + .06, d = r.riser + .12;
    Q(st, [ra, t0, zT], [rb, t0, zT], [rb, t1, zF], [ra, t1, zF], C.ramp); for (const x of [ra, rb]) Q(st, [x, t0, zT], [x, t1, zF], [x, t1 - d, zF], [x, t0 - d, zT], C.edge); for (const [z, t] of [[zT, t0], [zF, t1]]) Q(st, [ra, t - d, z], [rb, t - d, z], [rb, t, z], [ra, t, z], C.edge);
    if (P.lions && P.lions.run === ri) { const zl = zT + (zF - zT) * .46, c = (ra + rb) / 2, top = nose(zl) + .06 + (P.lions.plinth ?? 1.2); blk(st, c - .47, c + .47, nose(zl + .55) - .05, top - .1, zl - .55, zl + .55, C.plinth); blk(st, c - .54, c + .54, top - .1, top, zl - .62, zl + .62, C.plinthCap); lionAt(lb, c, top, zl); } } });
  for (let k = 1; k < runs.length; k++) { const a = runs[k - 1], z0 = zB(a), z1 = runs[k].zTop; if (z1 - z0 > .01) blk(st, P.flights[0][0], P.flights.at(-1)[1], lo, yB(a), z0, z1, C.edge, C.flag); } // landings between runs
  // cheek walls (or a kerb under a balustrade), never lower than the ground outside
  const cheek = (x0f, x1, za, zb, out, h = .5) => { const m = Math.ceil((zb - za) / 1.1); let prev = null; for (let k = 0; k <= m; k++) { const z = za + (zb - za) * k / m, x0 = x0f(z), t = Math.max(surf(z) + h, terr(x0 + out, z) + .2);
    if (prev) { const [z0, t0, xp] = prev; Q(st, [xp, t0, z0], [x1, t0, z0], [x1, t, z], [x0, t, z], C.cheek); Q(st, [xp, lo, z0], [x0, lo, z], [x0, t, z], [xp, t0, z0], C.cheek); Q(st, [x1, lo, z0], [x1, lo, z], [x1, t, z], [x1, t0, z0], C.cheek); }
    else Q(st, [x0, lo, z], [x1, lo, z], [x1, t, z], [x0, t, z], C.cheek); prev = [z, t, x0]; } Q(st, [prev[2], lo, prev[0]], [x1, lo, prev[0]], [x1, prev[1], prev[0]], [prev[2], prev[1], prev[0]], C.cheek); };
  for (const c of P.cheeks || []) cheek(c.x, c.inner, c.z[0], c.z[1], c.out, c.h ?? .5);
  // the landing, then the steps down to the walkway: as many as the falling walkway needs, the rest flat at its level
  if (P.landing) blk(st, L.x[0], L.x[1], lo, yl, L.z[0], zL, C.edge, C.flag);
  if (F && F.K > 0) { const [XW, XE] = F.x, cross = y => { const x = XW + (y - F.wW) / (F.wE - F.wW || 1e-6) * (XE - XW); return x > XW && x < XE ? [x] : []; };
   for (let j = 1; j <= F.K; j++) { const z0 = zL + (j - 1) * F.tread, z1 = z0 + F.tread, xs = [XW, XE, ...cross(yl - j * F.riser), ...cross(yl - (j - 1) * F.riser)].sort((a, b) => a - b);
    for (let k = 1; k < xs.length; k++) { const xa = xs[k - 1], xb = xs[k]; if (xb - xa < 1e-3) continue; const ta = footTop(j, xa), tb = footTop(j, xb), pa = footTop(j - 1, xa), pb = footTop(j - 1, xb);
     Q(st, [xa, ta, z0], [xb, tb, z0], [xb, tb, z1], [xa, ta, z1], j % 2 ? C.tread[0] : C.tread[1]); if (pa - ta > 1e-3 || pb - tb > 1e-3) Q(st, [xa, ta, z0], [xb, tb, z0], [xb, pb, z0], [xa, pa, z0], C.riser); }
    Q(st, [XE, lo, z0], [XE, lo, z1], [XE, footTop(j, XE), z1], [XE, footTop(j, XE), z0], C.edge); } }
  // balustrades on the cheeks (rails following the nosings), when asked for
  const rail = new Batch(); if (P.balustrade) for (const c of P.cheeks || []) { const xm = (c.x(c.z[0]) + c.inner) / 2, pts = []; const m = Math.max(2, Math.ceil((c.z[1] - c.z[0]) / 3.2)); for (let k = 0; k <= m; k++) { const z = c.z[0] + (c.z[1] - c.z[0]) * k / m; pts.push([xm, surf(z) + (c.h ?? .5) - .02, z]); } balustrade(rail, pts, P.balustrade); }
  const sm = st.mesh(mat('#ffffff', {vertexColors: true, map: T.granite, side: THREE.DoubleSide}), parent); sm.userData.stair = true;
  if (lb.count) lb.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), fine || parent);
  if (rail.count) rail.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), fine || parent);
  if (P.cut && env.cutGround) env.cutGround(P.cut.map(q => wp(...q)));
  const c0 = Math.cos(frame.rot), s0 = Math.sin(frame.rot), XW = L.x[0], XE = L.x[1];
  const top = (dx, dz) => { const lx = dx * c0 - dz * s0, lz = dx * s0 + dz * c0; let y; const r = runAt(lz);
   if (lz < R0.zTop) y = yf; else if (r) y = (P.ramps || []).some(([a, b]) => lx >= a && lx <= b) ? noseOf(r)(lz) + .06 : r.yTop - Math.min(r.n, Math.max(1, Math.ceil((lz - r.zTop) / r.tread))) * r.riser;
   else if (lz < zEnd) y = surf(lz); else if (lz < zL) y = yl; else y = F ? footTop(Math.min(F.K, Math.ceil((lz - zL) / F.tread)), clamp(lx, XW, XE)) : yl; return y + y0; };
  const cx = frame.cx, cz = frame.cz, covers = P.covers;
  const handle = {covers, surface: (x, z) => covers(x, z) ? top(x - cx, z - cz) : null, local: frame.local, world: frame.at, flight: [R0.zTop, zEnd], lane: P.lane || [-Infinity, Infinity],
   info: {width: +(P.flights.at(-1)[1] - P.flights[0][0]).toFixed(2), risers: runs.reduce((s, r) => s + r.n, 0), riser: +R0.riser.toFixed(3), tread: +R0.tread.toFixed(3), rise: +(yf - yl).toFixed(2), runs: runs.length}};
  if (P.record) { const tri = st.count + lb.count + rail.count, s2 = stats.get(scope) || {triangles: 0, structures: []}; s2.triangles += tri; s2.structures.push({builder: 'stair', triangles: tri}); stats.set(scope, s2); handle.triangles = tri; }
  walkways.push(handle); return handle; }

 // =================================================================================================================
 // the builders (see index.js for the parameters)
 // =================================================================================================================
 function hall(scope, o = {}) {
  const F = frameOf(o, 14, 10), lite = o.lite ?? lowPower, eaves = o.eaves ?? 1, double = eaves >= 2, N = lite ? 6 : 10;
  const y = o.y ?? (F.b && o.footprint ? F.b.base : baseUnder(F)), g = place(group(F.cx, F.cz, o.place ?? scope), F, y); if (F.b) g.userData.buildingId = F.b.id;
  const wp = F.at, W = F.w / 2, D = F.d / 2, H = o.height ?? Math.max(o.wallHeight ?? 0, double ? 11 : 7.5), stone = new Batch(), body = new Batch(), rf = new Batch(), trimB = new Batch();
  let low = 0; for (const [x, z] of [[-W, -D], [W, -D], [W, D], [-W, D], [0, D], [0, -D]]) low = Math.min(low, groundAt(...wp(x * 1.1, z * 1.1)) - y);
  const Tp = o.podium ?? .9; slab(stone, -W - .6, W + .6, low - .5, Tp, -D - .6, D + .6, col(o.podiumColor, '#d8d0bc')); slab(stone, -W - .75, W + .75, Tp - .12, Tp + .05, -D - .75, D + .75, col(o.podiumCap, '#c4bba5'));
  // front steps down the long side facing +z
  const ns = o.steps ?? Math.max(1, Math.round(Tp / .225)), sr = Tp / (ns + 1 / 11), sw = (o.stepWidth ?? 6.4) / 2;
  for (let q = 0; q < ns; q++) slab(stone, -sw, sw, low - .5, Tp - q * sr, D + .6 + q * .38, D + .98 + q * .38, col(o.stepColor, '#d2cab5'));
  const porch = o.porch ?? 'gallery', gal = o.galleryDepth ?? 1.9, ix = W - gal, iz = D - gal, Hc = double ? H * .56 : H * .86; // gallery depth; column-top height
  const wallC = col(o.wallColor, '#f2b33a'), red = col(o.columns === false ? null : o.columns, '#b8332a'), cols = o.columns !== false;
  const bx = porch === 'gallery' ? ix : W - .3, bzB = porch === 'gallery' ? -iz : -D + .3, bzF = porch === 'none' ? D - .3 : iz;
  slab(body, -bx, bx, Tp, Hc, bzB, bzF, wallC); // hall body (behind the gallery / porch)
  const post = (x, z, y0, y1) => slab(body, x - .28, x + .28, y0, y1, z - .28, z + .28, red);
  const nx = Math.max(2, Math.round(2 * W / 3.4)), nz = Math.max(2, Math.round(2 * D / 3.4));
  if (cols && porch !== 'none') { for (let k = 0; k <= nx; k++) { const x = -W + .5 + k * (2 * W - 1) / nx; if (porch === 'gallery') post(x, -D + .5, Tp, Hc); post(x, D - .5, Tp, Hc); }
   if (porch === 'gallery') for (let k = 1; k < nz; k++) { const z = -D + .5 + k * (2 * D - 1) / nz; post(-W + .5, z, Tp, Hc); post(W - .5, z, Tp, Hc); } }
  // painted beam band (额枋) on the column tops, gold line under it
  const band = (x0, x1, z0, z1, yb) => { slab(trimB, x0, x1, yb - .75, yb, z0, z1, col(o.beam, '#2f6f6c')); slab(trimB, x0 - .01, x1 + .01, yb - .85, yb - .75, z0 - .01, z1 + .01, col(o.beamLine, '#e2b64a')); };
  if (porch === 'gallery') { band(-W + .2, W - .2, -D + .2, -D + .75, Hc); band(-W + .2, W - .2, D - .75, D - .2, Hc); band(-W + .2, -W + .75, -D + .2, D - .2, Hc); band(W - .75, W - .2, -D + .2, D - .2, Hc); }
  else if (porch === 'front') band(-W + .2, W - .2, D - .75, D - .2, Hc); else band(-bx - .05, bx + .05, bzF, bzF + .12, Hc);
  // doors on the front wall: by default the lattice doors (red panels with a gold grid) across it
  const doorTop = Math.min(Hc - 1, Tp + 4.2), fine = () => withFine(g);
  if (!o.doors) { const nd = Math.max(3, Math.min(7, Math.round(2 * bx / 3.4) | 1)), dw = 2 * bx / nd, dc = col(o.doorColor, '#8e2a20');
   for (let k = 0; k < nd; k++) { const x0 = -bx + k * dw + .25, x1 = -bx + (k + 1) * dw - .25; slab(trimB, x0, x1, Tp + .1, doorTop, bzF, bzF + .08, dc);
    if (!lite) { for (let q = 1; q < 4; q++) { const yy = Tp + .1 + q * (doorTop - Tp - .1) / 4; slab(trimB, x0, x1, yy - .04, yy + .04, bzF + .08, bzF + .12, '#d9ad4c'); }
     slab(trimB, (x0 + x1) / 2 - .04, (x0 + x1) / 2 + .04, Tp + .1, doorTop, bzF + .08, bzF + .12, '#d9ad4c'); } } }
  else { const D0 = o.doors, list = Array.isArray(D0) ? D0 : (() => { const n = D0.count ?? 3, w = D0.width ?? Math.min(2.2, 2 * bx / n * .62), h = D0.height ?? Math.min(Hc - 1.2 - Tp, 3.4); return [...Array(n)].map((_, k) => ({x: -bx + (k + .5) * 2 * bx / n, w, h, shape: D0.shape, color: D0.color, lattice: D0.lattice})); })();
   for (const d of list) { const w = d.w ?? 2, h = d.h ?? 3.2, dc = col(d.color, '#8e2a20'), z = bzF;
    if ((d.shape ?? 'rect') === 'arch') { fan(trimB, [d.x, Tp + .02, z + .03], [1, 0, 0], [0, 1, 0], archPts(w + .32, h + .18, lite ? 5 : 8), col(d.frame, '#cdc6b6')); fan(trimB, [d.x, Tp + .05, z + .05], [1, 0, 0], [0, 1, 0], archPts(w, h, lite ? 5 : 8), dc); }
    else { slab(trimB, d.x - w / 2 - .14, d.x + w / 2 + .14, Tp + .05, Tp + h + .14, z, z + .05, col(d.frame, '#5a3a2a')); slab(trimB, d.x - w / 2, d.x + w / 2, Tp + .1, Tp + h, z + .05, z + .09, dc);
     if (d.lattice !== false && !lite) for (let q = 1; q < 4; q++) { const yy = Tp + .1 + q * (h - .1) / 4; slab(trimB, d.x - w / 2, d.x + w / 2, yy - .04, yy + .04, z + .09, z + .12, '#d9ad4c'); } } } }
  // windows on the side walls (and the front's end bays): round, arched or square
  if (o.windows) { const Wn = o.windows, shape = Wn.shape ?? 'round', s = Wn.size ?? 1, wc = col(Wn.color, '#3a2f28'), fc = col(Wn.frame, '#e9e2cf'), yc = Tp + (Hc - Tp) * (Wn.height ?? .55), seg = lite ? 6 : 10;
   const win = (o3, u, v) => { if (shape === 'round') { fan(trimB, o3, u, v, circlePts(s / 2 + .14, seg), fc); fan(trimB, o3.map((q, i) => q + [-u[2], 0, u[0]][i] * .02), u, v, circlePts(s / 2, seg), wc); }
    else if (shape === 'arch') { const b = [o3[0] - v[0] * s * .65, o3[1] - s * .65, o3[2]]; fan(trimB, b, u, v, archPts(s + .24, s * 1.4 + .12, seg >> 1), fc); fan(trimB, b.map((q, i) => q + [-u[2], 0, u[0]][i] * .02), u, v, archPts(s, s * 1.4, seg >> 1), wc); }
    else { fan(trimB, o3, u, v, [[-s / 2 - .12, -s / 2 - .12], [s / 2 + .12, -s / 2 - .12], [s / 2 + .12, s / 2 + .12], [-s / 2 - .12, s / 2 + .12]], fc); fan(trimB, o3.map((q, i) => q + [-u[2], 0, u[0]][i] * .02), u, v, [[-s / 2, -s / 2], [s / 2, -s / 2], [s / 2, s / 2], [-s / 2, s / 2]], wc); } };
   const n = Wn.count ?? Math.max(1, Math.round((bzF - bzB) / 4)); for (const sx of [-1, 1]) for (let k = 0; k < n; k++) { const z = bzB + (k + .5) * (bzF - bzB) / n; win([sx * (bx + .03), yc, z], [0, 0, -sx], [0, 1, 0]); }
   for (let k = 0; k < (Wn.front ?? 0); k++) for (const sx of [-1, 1]) win([sx * bx * (.92 - k * .2), yc, bzF + .03], [1, 0, 0], [0, 1, 0]); }
  // the roof(s)
  const roofC = col(o.roofColor, '#f0b52e'), rise = o.rise ?? Math.max(o.roofRise ?? 0, D * .55, 3.5), kind = o.roof ?? 'xieshan', edge = o.roofEdge ? col(o.roofEdge) : null, lift = o.lift;
  let ridge; if (double) { const uix = ix - .2, uiz = iz - .2; slab(body, -uix, uix, Hc, H, -uiz, uiz, wallC);
   for (let k = 0; k <= nx; k++) { const x = -uix + k * 2 * uix / nx; slab(body, x - .22, x + .22, Hc + 1.4, H, uiz, uiz + .06, red); slab(body, x - .22, x + .22, Hc + 1.4, H, -uiz - .06, -uiz, red); }
   if (o.upperLattice) for (let k = 0; k < nx; k++) { const x0 = -uix + k * 2 * uix / nx + .3, x1 = -uix + (k + 1) * 2 * uix / nx - .3; slab(trimB, x0, x1, Hc + 2.1, H - .9, uiz + .02, uiz + .07, col(o.upperLattice)); }
   skirt(rf, {ex: W + 1.3, ez: D + 1.3, ix: uix, iz: uiz, yl: Hc + .2, col: roofC, N, edge, lift: lift != null ? lift * .73 : 1.1});
   band(-uix, uix, uiz, uiz + .1, H); band(-uix, uix, -uiz - .1, -uiz, H);
   ridge = roofTop(rf, body, trimB, {ex: uix + 1.6, ez: uiz + 1.6, ye: H, rise, col: roofC, lift: lift ?? 1.6, kind, N, edge, ornaments: o.ornaments !== false, gable: col(o.gableColor, '#b8332a')}); }
  else ridge = roofTop(rf, body, trimB, {ex: W + 1.4, ez: D + 1.4, ye: Hc + .15, rise, col: roofC, lift: lift ?? 1.5, kind, N, edge, ornaments: o.ornaments !== false, gable: col(o.gableColor, '#b8332a')});
  if (o.finial) { const fb = new Batch(), fy = ridge + .5; if (o.finial === 'spike') { prism(fb, 0, 0, .09, fy, fy + 2.2, 6, '#c9952e'); slab(fb, -.55, .55, fy + 1.4, fy + 1.5, -.05, .05, '#c9952e'); prism(fb, 0, 0, .3, fy, fy + .5, 8, '#c9952e'); }
   else { prism(fb, 0, 0, .35, fy, fy + .6, 8, '#c9952e'); prism(fb, 0, 0, .22, fy + .6, fy + 1.3, 8, '#e0a83a'); } fb.mesh(mat('#ffffff', {vertexColors: true, roughness: .5}), g); }
  stone.mesh(mat('#ffffff', {vertexColors: true}), g); body.mesh(mat('#ffffff', {vertexColors: true, map: T.wall, side: THREE.DoubleSide}), g);
  rf.mesh(mat('#ffffff', {vertexColors: true, map: T.houseRoof, side: THREE.DoubleSide}), g); trimB.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), g);
  // plaques and lanterns on the front (near detail)
  const front = porch === 'none' ? bzF : D - .5;
  for (const p of [].concat(o.plaque || [], o.plaques || [])) { const w = p.width ?? Math.min(4.2, W * .5), h = p.height ?? w * .32;
   const yb = p.y != null ? Tp + p.y : double ? Hc + 1.9 + (H - Hc - 1.9 - h) * .45 : doorTop + Math.max(.1, (Hc - .9 - doorTop - h) / 2); plaqueAt(scope, fine(), p.x ?? 0, yb, double && p.y == null ? iz - .2 + .1 : front + .32, w, h, p); }
  // lanterns hang in the middle of the column bays nearest the centre (or spread along the wall when there are no columns)
  if (o.lanterns) { const n = o.lanterns, fb = new Batch(), colX = [...Array(nx + 1)].map((_, k) => -W + .5 + k * (2 * W - 1) / nx), mids = colX.slice(1).map((x, k) => (x + colX[k]) / 2).sort((a, b) => Math.abs(a) - Math.abs(b) || a - b);
   const xs = porch === 'none' || !cols ? [...Array(n)].map((_, k) => n === 1 ? 0 : -bx * .7 + k * bx * 1.4 / (n - 1)) : mids.slice(0, n).sort((a, b) => a - b), lz = porch === 'none' || !cols ? bzF + .55 : D - .5;
   for (const x of xs) lanternAt(fine(), fb, x, Hc - 1.35, lz, {}); fb.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), fine()); }
  if (o.label) env.setTop?.(o.label, y + ridge + 2);
  return note(scope, 'hall', g, {frame: frameInfo(F, y), floor: y + Tp, eave: y + (double ? H : Hc), ridge: y + ridge}); }

 // a storeyed gate block (山门 such as 祇园寺's): a plain walled block of `storeys` floors with a pitched roof and stepped
 // gable walls, and on its front, over the arched door, 1–3 stacked eave roofs, each narrower and higher, the top one
 // rising above the block's roof on a short tower
 function gateTower(scope, o = {}) {
  const F = frameOf(o, 12, 7), lite = o.lite ?? lowPower, N = lite ? 6 : 10, y = o.y ?? baseUnder(F), g = place(group(F.cx, F.cz, o.place ?? scope), F, y);
  const W = F.w / 2, D = F.d / 2, storeys = o.storeys ?? 3, sh = o.storeyHeight ?? 3.2, Hb = storeys * sh + .3, roofs = clamp(Math.round(o.roofs ?? 3), 1, 3), tw = Math.min(F.w, o.towerWidth ?? Math.min(F.w, 7)) / 2;
  const wallC = col(o.wallColor, '#e3a53a'), rc = col(o.roofColor, '#efba36'), wrc = col(o.wingRoofColor, '#7a6c60'), zf = D + (o.projection ?? .35);
  const stone = new Batch(), body = new Batch(), rf = new Batch(), wingRoof = new Batch(), trimB = new Batch(), wide = W > tw + .4;
  const low = lowUnder(F, y, F.w, F.d); slab(stone, -W - .3, W + .3, low - .5, .3, -D - .3, zf + .4, col(o.plinthColor, '#b9b4a6'));
  // the block, its pitched roof along the front, stepped gable walls (马头墙) at the ends
  const ry = Hb + Math.max(1.2, D * .42); slab(body, -W, W, .3, Hb, -D, D, wallC);
  for (const sz of [-1, 1]) wingRoof.quad([-W, Hb - .3, sz * (D + .55)], [W, Hb - .3, sz * (D + .55)], [W, ry, 0], [-W, ry, 0], wrc, [[-W / 6, 0], [W / 6, 0], [W / 6, (D + .6) / 6], [-W / 6, (D + .6) / 6]]);
  slab(trimB, -W, W, ry - .1, ry + .25, -.25, .25, shade(wrc, -.15));
  for (const s of [-1, 1]) { const xe = s * W; if (o.stepGables !== false) { const prof = [.55, .85, 1, .85, .55]; for (let q = 0; q < 5; q++) { const z0 = -D + q * 2 * D / 5, z1 = -D + (q + 1) * 2 * D / 5, tp = Hb + (ry - Hb + .9) * prof[q] + .2; slab(body, Math.min(xe, xe - s * .4), Math.max(xe, xe - s * .4), Hb, tp, z0, z1, wallC); slab(trimB, Math.min(xe - s * .55, xe + s * .15), Math.max(xe - s * .55, xe + s * .15), tp, tp + .2, z0 - .05, z1 + .05, '#3e4144'); } }
   else for (const sz of [-1, 1]) body.tri([xe, Hb, sz * D], [xe, Hb, 0], [xe, ry, 0], wallC); }
  // the gate bay: a panel a hand proud of the wall from the ground to the top tier; the tiers of eaves on it
  const doorH = o.doorHeight ?? Math.min(3.6, sh * 1.05), y0t = Math.max(doorH + 1.1, Math.min(sh * 1.25, Hb - 1)), yTop = roofs > 1 ? Hb + 1.3 : Math.max(y0t, Hb * .5), beam = col(o.beam, '#5a3a2a');
  const tierY = k => roofs === 1 ? yTop : y0t + (yTop - y0t) * k / (roofs - 1), tierW = k => tw * (1 - .12 * k);
  slab(body, -tw, tw, .3, roofs > 1 ? yTop : Math.min(Hb, yTop + .2), D, zf, wallC);
  if (roofs > 1) slab(body, -tierW(roofs - 1), tierW(roofs - 1), Hb - .3, yTop, D - 2.6, zf, wallC); // the short tower over the block's roof
  let ridge = 0; for (let k = 0; k < roofs; k++) { const yk = tierY(k), wk = tierW(k), top = k === roofs - 1, ez = top ? (zf - D + 2.6) / 2 + 1.5 : 1.9, oz = top ? (zf + D - 2.6) / 2 + .3 : zf + .15;
   slab(trimB, -wk, wk, yk - .45, yk, D, zf + .12, beam); // the bracket band under each eave
   ridge = Math.max(ridge, roofTop(rf, body, trimB, {ex: wk + (top ? 1.2 : .95), ez, ye: yk, rise: top ? Math.max(2.2, ez * .9) : 1.8, ridgeH: top ? .55 : .2, col: rc, lift: o.lift ?? (top ? 1.2 : 1), N: top ? N : Math.max(4, N >> 1), ornaments: top && o.ornaments !== false, oz, gable: col(o.gableColor, '#b8332a')})); }
  // the arched door(s), small square windows on the upper floors
  const dw = o.doorWidth ?? Math.min(2.4, tw * .7), doors = o.doors ?? 1;
  for (let k = 0; k < doors; k++) { const mid = k === (doors - 1) / 2 || doors === 1, x = doors === 1 ? 0 : (k - (doors - 1) / 2) * Math.max(tw * .9, (W + tw) * .5), zz = Math.abs(x) <= tw ? zf : D, w = mid ? dw : dw * .75, h = mid ? doorH : doorH * .8;
   fan(trimB, [x, .3, zz + .02], [1, 0, 0], [0, 1, 0], archPts(w + .4, h + .2, lite ? 5 : 8), col(o.doorFrame, '#c9bfa8')); fan(trimB, [x, .32, zz + .04], [1, 0, 0], [0, 1, 0], archPts(w, h, lite ? 5 : 8), col(o.doorColor, '#4a2a22')); }
  const winC = col(o.windowColor, '#2b2622'), ws = o.windowSize ?? .7, win = (x, yc, z) => { slab(trimB, x - ws / 2 - .1, x + ws / 2 + .1, yc - ws / 2 - .1, yc + ws / 2 + .1, z, z + .04, '#5a4633'); slab(trimB, x - ws / 2, x + ws / 2, yc - ws / 2, yc + ws / 2, z + .04, z + .07, winC); };
  if (wide) for (let l = 0; l < storeys; l++) { const yc = .3 + l * sh + sh * .6, n = Math.max(1, Math.round((W - tw) / 3.2)); for (const s of [-1, 1]) for (let k = 0; k < n; k++) win(s * (tw + (k + .5) * (W - tw) / n), yc, D); }
  stone.mesh(mat('#ffffff', {vertexColors: true}), g); body.mesh(mat('#ffffff', {vertexColors: true, map: T.wall, side: THREE.DoubleSide}), g);
  rf.mesh(mat('#ffffff', {vertexColors: true, map: T.houseRoof, side: THREE.DoubleSide}), g); wingRoof.mesh(mat('#ffffff', {vertexColors: true, map: T.houseRoof, side: THREE.DoubleSide}), g); trimB.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), g);
  if (o.plaque) { const p = o.plaque, k = roofs - 1, w = p.width ?? Math.min(3.2, tierW(k) * 1.1), h = p.height ?? w * .3, yb = p.y ?? (roofs > 1 ? tierY(k) - .5 - h : y0t - .7 - h); plaqueAt(scope, withFine(g), p.x ?? 0, yb, zf + .5, w, h, {field: '#1a1715', ink: '#f2d070', ...p}); }
  if (o.label) env.setTop?.(o.label, y + ridge + 2);
  return note(scope, 'gateTower', g, {frame: frameInfo(F, y), ridge: y + ridge, front: zf}); }

 function pavilion(scope, o = {}) {
  const plan = o.plan ?? 'square', k = {square: 4, hex: 6, oct: 8, round: 16}[plan] ?? 4, size = o.size ?? 4, R = plan === 'square' ? size / Math.SQRT2 : size / 2, lite = o.lite ?? lowPower;
  const F = frameOf({...o, width: size, depth: size}, size, size), dk = o.deck?.height ?? 0, colH = o.height ?? 3.2, tiers = clamp(Math.round(o.tiers ?? 1), 1, 2), a0 = Math.PI / k + Math.PI / 2;
  const y = o.y ?? baseUnder(F), g = place(group(F.cx, F.cz, o.place ?? scope), F, y), low = lowUnder(F, y, size, size);
  const base = new Batch(), body = new Batch(), rf = new Batch(), trimB = new Batch(), fb = new Batch(), sides = lite ? 4 : 6, ring = r => [...Array(k)].map((_, i) => [Math.cos(a0 + i / k * 6.2832) * r, Math.sin(a0 + i / k * 6.2832) * r]);
  const polyPrism = (bt, r, y0, y1, c, cTop = c) => { const p = ring(r); for (let i = 0; i < k; i++) { const a = p[i], b = p[(i + 1) % k]; bt.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], c); bt.tri([0, y1, 0], [b[0], y1, b[1]], [a[0], y1, a[1]], cTop); } };
  const roofC = col(o.roofColor, '#5f5a55'), red = col(o.columns, '#b8332a'), lift = plan === 'round' ? 0 : o.lift ?? .9, S = plan === 'round' ? 1 : lite ? 2 : 4;
  let floor = .45;
  if (dk > 0) { const dc = col(o.deck.columns, '#3f7f5a'); for (const [x, z] of ring(R * .85)) prism(base, x, z, .3, low - .4, dk, sides, dc); polyPrism(base, R + .9, dk - .35, dk, col(o.deck.color, '#b8b3a6'), col(o.deck.floor, '#c9c3b2'));
   const rp = ring(R + .75).map(([x, z]) => [x, dk, z]); const open = o.deck.opening ?? true; balustrade(fb, rp, {post: col(o.deck.rail, '#d9d4c7'), edge: o.deck.railEdge ? col(o.deck.railEdge) : null, closed: !open, height: 1}); floor = dk; }
  else polyPrism(base, R + .55, low - .4, .45, col(o.podiumColor, '#bdb7a8'), col(o.floorColor, '#cfc9b8'));
  const posts = ring(R).filter((_, i) => plan !== 'round' || i % 2 === 0); for (const [x, z] of posts) prism(body, x, z, .17, floor, floor + colH, sides, red); // a round pavilion stands on 8 columns
  // a bench rail between the columns, open at the front
  if (o.rail !== false) { const p = ring(R); for (let i = 0; i < k - (plan === 'round' ? 2 : 1); i++) { const a = p[i], b = p[(i + 1) % k]; bar(trimB, a, b, floor + .35, floor + .35, floor + .5, floor + .5, .14, red); } }
  // beam ring under the eave
  { const p = ring(R + .06), yb = floor + colH; for (let i = 0; i < k; i++) { const a = p[i], b = p[(i + 1) % k]; bar(trimB, a, b, yb - .45, yb - .45, yb, yb, .1, col(o.beam, '#2f6f6c')); } }
  // the roof: a concave pyramid (攒尖), eave corners swept up, apex finial; a lower skirt for two tiers
  const cone = (Re, ye, rise, lf) => { const E = ring(Re), M = ring(Re * .5), A = [0, ye + rise, 0], ym = ye + rise * .3;
   for (let i = 0; i < k; i++) { const a = E[i], b = E[(i + 1) % k], ma = M[i], mb = M[(i + 1) % k];
    for (let s = 0; s < S; s++) { const t0 = s / S, t1 = (s + 1) / S, L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], up = t => lf * Math.pow(Math.abs(2 * t - 1), 3);
     const e0 = L(a, b, t0), e1 = L(b, a, 1 - t1), m0 = L(ma, mb, t0), m1 = L(ma, mb, t1);
     rf.quad([e0[0], ye + up(t0), e0[1]], [e1[0], ye + up(t1), e1[1]], [m1[0], ym, m1[1]], [m0[0], ym, m0[1]], roofC, [[t0 * Re / 3, 0], [t1 * Re / 3, 0], [t1 * Re / 6, Re / 6], [t0 * Re / 6, Re / 6]]);
     rf.tri([m0[0], ym, m0[1]], [m1[0], ym, m1[1]], A, roofC); }
    if (!lite && plan !== 'round') { const c = shade(roofC, -.1), m = [ma[0], ma[1]]; bar(trimB, [a[0] * .97, a[1] * .97], m, ye + lf + .02, ym + .02, ye + lf + .16, ym + .16, .09, c); bar(trimB, m, [0, 0], ym + .02, A[1] - .1, ym + .16, A[1] + .05, .09, c); } } // hip ridges, following the roof's curve
   return A[1]; };
  let ridge, yb = floor + colH;
  if (tiers === 2) { const ri = R * .72, top2 = yb + .85; const p = ring(R + 1.05), q = ring(ri);
   for (let i = 0; i < k; i++) { const a = p[i], b = p[(i + 1) % k], c = q[(i + 1) % k], d = q[i]; rf.quad([a[0], yb + lift * .6, a[1]], [b[0], yb + lift * .6, b[1]], [c[0], top2, c[1]], [d[0], top2, d[1]], roofC); }
   polyPrism(body, ri, top2 - .1, top2 + 1.5, col(o.drumColor, red)); ridge = cone(ri + 1, top2 + 1.5, (ri + 1) * .95, lift); }
  else ridge = cone(R + 1.1, yb + .1, o.rise ?? (R + 1.1) * .9, lift);
  if (o.finial !== false) { prism(trimB, 0, 0, .22, ridge - .1, ridge + .5, 6, '#c9952e'); prism(trimB, 0, 0, .12, ridge + .5, ridge + 1.1, 6, '#e0a83a'); }
  base.mesh(mat('#ffffff', {vertexColors: true}), g); body.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), g); rf.mesh(mat('#ffffff', {vertexColors: true, map: T.houseRoof, side: THREE.DoubleSide}), g); trimB.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), g);
  if (fb.count) fb.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), withFine(g));
  if (o.plaque) { const p = o.plaque, w = p.width ?? Math.min(2.4, size * .55), h = p.height ?? w * .32, ap = R * Math.cos(Math.PI / k); plaqueAt(scope, withFine(g), 0, yb - .5 - h, ap + .12, w, h, {field: '#1a1715', ink: '#f2d070', ...p}); }
  if (o.label) env.setTop?.(o.label, y + ridge + 2);
  return note(scope, 'pavilion', g, {frame: frameInfo(F, y), floor: y + floor, ridge: y + ridge}); }

 // the stair builder for modules: from a foot point up to a top point
 function stair(scope, o = {}) {
  if (!o.foot || !o.top) throw new Error('stair needs foot: [x, z] and top: [x, z]');
  const [tx, tz] = o.top, [fx0, fz0] = o.foot, len = Math.hypot(fx0 - tx, fz0 - tz); if (len < .5) throw new Error('stair: foot and top are less than 0.5 m apart');
  const F = frameOf({at: o.top, toward: o.foot}, 1, 1), yTopA = o.topY ?? groundAt(tx, tz), yFootA = o.footY ?? groundAt(fx0, fz0), rise = Math.max(.15, yTopA - yFootA);
  const g = place(group(tx, tz, o.place ?? scope), F, yTopA), fine = withFine(g);
  const Wd = o.width ?? 4, f = Math.max(1, Math.round(o.flights ?? 1)), rw = o.ramp ?? (f > 1 ? 1.2 : 0), fw = (Wd - (f - 1) * rw) / f, cw = o.cheekWidth ?? .4;
  const n = Math.max(1, Math.round(rise / (o.riser ?? .16))), hr = rise / n, m = Math.min(n - 1, Math.max(0, Math.round(o.landings ?? 0))), ld = o.landingDepth ?? 1.6, tl = o.topLanding ?? 0, fl = o.footLanding ?? 0;
  const td = Math.max(.12, (len - tl - fl - m * ld) / n), FL = [], RA = []; for (let i = 0; i < f; i++) { const x0 = -Wd / 2 + i * (fw + rw); FL.push([x0, x0 + fw]); if (i < f - 1) RA.push([x0 + fw, x0 + fw + rw]); }
  const runs = []; let z = tl, yy = 0; for (let k = 0; k <= m; k++) { const nk = Math.round(n * (k + 1) / (m + 1)) - Math.round(n * k / (m + 1)); runs.push({zTop: z, n: Math.max(1, nk), tread: td, riser: hr, yTop: yy}); z += Math.max(1, nk) * td; yy -= Math.max(1, nk) * hr; if (k < m) z += ld; }
  const zL = z + fl, X0 = -Wd / 2, X1 = Wd / 2; let lo = 1e9; for (let zz = 0; zz <= zL; zz += 1) for (const xx of [X0 - cw, 0, X1 + cw]) lo = Math.min(lo, heightAt(...F.at(xx, zz)) - yTopA); lo -= 1.2;
  const kind = o.cheeks ?? 'wall', ch = kind === 'none' ? .02 : kind === 'balustrade' ? .14 : (o.cheekHeight ?? .5);
  const cheeks = [{x: () => X0 - cw, inner: X0, z: [0, zL], out: -.4, h: ch}, {x: () => X1, inner: X1 + cw, z: [0, zL], out: .4, h: ch}];
  const ci = env.cutInset ?? .13, cut = [[X0 - cw + ci, ci], [X1 + cw - ci, ci], [X1 + cw - ci, zL - ci], [X0 - cw + ci, zL - ci]];
  const covers = (x, zz) => { const [lx, lz] = F.local(x, zz); return lz >= 0 && lz <= zL && lx >= X0 - cw && lx <= X1 + cw; };
  const mid = FL[Math.floor(f / 2)], lane = f > 1 ? [mid[0] + .3, mid[1] - .3] : [X0 + .4, X1 - .4];
  const lions = o.lions === 'ramps' || o.lions === 'both' ? {run: Math.floor(runs.length / 2), plinth: o.lionPlinth ?? 1.2} : null;
  const P = {parent: g, fine, y0: yTopA, frame: {...F, cx: tx, cz: tz}, runs, flights: FL, ramps: RA, platforms: tl > 0 ? [[X0, X1, 0, tl]] : [], parapets: [], cheeks, lo, cut: o.cut === false ? null : cut, covers, lane, lions,
   landing: {x: [X0, X1], z: [z, zL], y: yy}, foot: null, colors: o.colors, balustrade: kind === 'balustrade' ? {post: col(o.railColor, '#e4e0d6'), edge: o.railEdge ? col(o.railEdge) : null, height: o.railHeight ?? .95} : null};
  const h = stairEngine(scope, P);
  if (o.lions === 'foot' || o.lions === 'both') { const lb = new Batch(), st = new Batch(), Q = Qf(2.4), blk = blkf(Q); for (const s of [-1, 1]) { const x = s * (Wd / 2 + cw + .6), zz = Math.max(0, zL - .8), yb = heightAt(...F.at(x, zz)) - yTopA; blk(st, x - .5, x + .5, yb - .5, yb + .8, zz - .6, zz + .6, STONE.plinth); lionAt(lb, x, yb + .8, zz); }
   st.mesh(mat('#ffffff', {vertexColors: true, map: T.granite, side: THREE.DoubleSide}), g); lb.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), fine); }
  return note(scope, 'stair', g, {surface: h.surface, covers, info: {...h.info, slope: +(Math.atan2(hr, td) * 180 / Math.PI).toFixed(1), steep: td < .26}}); }

 // a wall along a path: plastered (tile coping, round windows) or stone (coursed / rubble, stepped tiers), with arch gates
 function wall(scope, o = {}) {
  const path = o.path; if (!path || path.length < 2) throw new Error('wall needs path: [[x, z], …] (2 or more points)');
  const closed = !!o.closed, pts = closed ? [...path, path[0]] : path, kind = o.kind ?? 'plaster', t = (o.thickness ?? (kind === 'stone' ? .8 : .45)) / 2, lite = o.lite ?? lowPower;
  const g = group(path[0][0], path[0][1], o.place ?? scope), y0 = g.position.y, L = (x, z) => [x - path[0][0], z - path[0][1]];
  const wc = col(o.color, kind === 'stone' ? '#b3ab9b' : '#e3a53a'), body = new Batch(), cap = new Batch(), trimB = new Batch(), step = o.step ?? 2;
  // tiers (stone only): each a band of wall standing on the one below, set back toward the inside (left of the path's
  // direction; inside: 'right' for the other side); one tier of o.height otherwise
  const tiers = kind === 'stone' && o.tiers ? o.tiers : [{height: o.height ?? 3.2}], side = o.inside === 'right' ? -1 : 1, total = tiers.reduce((s2, tr) => s2 + tr.height, 0);
  const gates = (o.gates || []).map(G0 => ({...G0, w: G0.width ?? 2.4, h: G0.height ?? 3})); let s0 = 0, railPts = [];
  const topAt = (gl, ti) => { const upto = tiers.slice(0, ti + 1).reduce((s2, tr) => s2 + tr.height, 0); return o.topY != null ? o.topY - y0 - (total - upto) : gl + upto; };
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .05) continue; const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, nx = -uz, nz = ux;
   const gs = gates.filter(G0 => G0.at - G0.w / 2 >= s0 - .01 && G0.at + G0.w / 2 <= s0 + l + .01), cuts = gs.map(G0 => [G0.at - s0 - G0.w / 2, G0.at - s0 + G0.w / 2]).sort((p, q) => p[0] - q[0]);
   const spans = []; let c = 0; for (const [p, q] of cuts) { if (p > c) spans.push([c, p]); c = q; } if (c < l) spans.push([c, l]);
   tiers.forEach((tr, ti) => { const off = side * (tr.setback ?? 0) * ti, th = tr.thickness ? tr.thickness / 2 : t, last = ti === tiers.length - 1;
    for (const [p, q] of (ti > 0 && tiers.length > 1 ? [[0, l]] : spans)) { const m = Math.max(1, Math.ceil((q - p) / step)); /* gates go through the lowest tier only */ for (let k = 0; k < m; k++) { const ta = p + (q - p) * k / m, tb = p + (q - p) * (k + 1) / m;
     const A = [a[0] + ux * ta + nx * off, a[1] + uz * ta + nz * off], B = [a[0] + ux * tb + nx * off, a[1] + uz * tb + nz * off], ga = groundAt(...A) - y0, gb = groundAt(...B) - y0;
     const botA = ti ? topAt(ga, ti - 1) - .05 : Math.min(ga, gb) - .4, botB = ti ? topAt(gb, ti - 1) - .05 : botA, topA = topAt(ga, ti), topB = topAt(gb, ti), la = L(...A), lb2 = L(...B), uA = ta / 2, uB = tb / 2;
     const P = (q2, sg) => [q2[0] + nx * th * sg, q2[1] + nz * th * sg];
     for (const sg of [1, -1]) { const P1 = P(la, sg), P2 = P(lb2, sg); body.quad([P1[0], botA, P1[1]], [P2[0], botB, P2[1]], [P2[0], topB, P2[1]], [P1[0], topA, P1[1]], wc, [[uA, botA / 2], [uB, botB / 2], [uB, topB / 2], [uA, topA / 2]]); }
     body.quad([...P(la, 1).slice(0, 1), topA, P(la, 1)[1]], [P(lb2, 1)[0], topB, P(lb2, 1)[1]], [P(lb2, -1)[0], topB, P(lb2, -1)[1]], [P(la, -1)[0], topA, P(la, -1)[1]], kind === 'stone' ? shade(wc, .05) : wc, [[uA, 0], [uB, 0], [uB, .25], [uA, .25]]);
     const caps = []; if (k === 0 && (ta > .01 || (i === 1 && !closed))) caps.push([la, botA, topA]); if (k === m - 1 && (tb < l - .01 || (i === pts.length - 1 && !closed))) caps.push([lb2, botB, topB]);
     for (const [P0, yb0, yt] of caps) body.quad([P(P0, -1)[0], yb0, P(P0, -1)[1]], [P(P0, 1)[0], yb0, P(P0, 1)[1]], [P(P0, 1)[0], yt, P(P0, 1)[1]], [P(P0, -1)[0], yt, P(P0, -1)[1]], wc);
     if (last && kind === 'plaster' && o.cap !== false) { const cc = col(o.capColor, '#4b5663'), w2 = th + .22; for (const sg of [-1, 1]) cap.quad([la[0] + nx * w2 * sg, topA - .02, la[1] + nz * w2 * sg], [lb2[0] + nx * w2 * sg, topB - .02, lb2[1] + nz * w2 * sg], [lb2[0], topB + .38, lb2[1]], [la[0], topA + .38, la[1]], cc, [[uA, 0], [uB, 0], [uB, .2], [uA, .2]]); }
     if (last && o.balustrade) { if (!k) railPts = [[la[0], topA, la[1]]]; railPts.push([lb2[0], topB, lb2[1]]); } }
     if (last && o.balustrade && railPts.length > 1) balustrade(trimB, railPts, {post: col(o.balustrade.color, '#e4e0d6'), edge: o.balustrade.edge ? col(o.balustrade.edge) : null, height: o.balustrade.height ?? 1, every: o.balustrade.every}); } });
   // round (or square) windows every few metres on both faces of the top tier
   if (o.windows) { const Wn = o.windows, every = Wn.every ?? 6, s = Wn.size ?? .9, seg = lite ? 6 : 10, pp = (Wn.shape ?? 'round') === 'round' ? circlePts : (r => [[-r, -r], [r, -r], [r, r], [-r, r]]);
    for (const [p, q] of spans) for (let d = p + every / 2; d <= q - s; d += every) { const P0 = [a[0] + ux * d, a[1] + uz * d], gl = groundAt(...P0) - y0, wy = Wn.y != null ? gl + Wn.y : (topAt(gl, tiers.length - 1) + (tiers.length > 1 ? topAt(gl, tiers.length - 2) : gl)) / 2, l0 = L(...P0), th = t;
     for (const sg of [-1, 1]) { const u = [ux * sg, 0, uz * sg], v = [0, 1, 0]; fan(trimB, [l0[0] + nx * (th + .02) * sg, wy, l0[1] + nz * (th + .02) * sg], u, v, pp(s / 2 + .12, seg), col(Wn.frame, '#d9d0bb')); fan(trimB, [l0[0] + nx * (th + .04) * sg, wy, l0[1] + nz * (th + .04) * sg], u, v, pp(s / 2, seg), col(Wn.color, '#3a3430')); } } }
   // gates: an arched opening through the wall (jambs, soffit, the wall over it) and an optional plaque over it
   for (const G0 of gs) { const d = G0.at - s0, P0 = [a[0] + ux * d, a[1] + uz * d], l0 = L(...P0), gy = groundAt(...P0) - y0, topY = topAt(gy, tiers.length > 1 ? 0 : tiers.length - 1), r = G0.w / 2, sp = gy + Math.max(.2, Math.min(G0.h, topY - gy - .3) - r), seg = lite ? 6 : 10;
    const at = (aa, sg) => [l0[0] + ux * Math.cos(aa) * r + nx * t * sg, sp + Math.sin(aa) * r, l0[1] + uz * Math.cos(aa) * r + nz * t * sg], uvAt = (pt, yy) => [(G0.at + ((pt[0] - l0[0]) * ux + (pt[2] - l0[1]) * uz)) / 2, yy / 2];
    for (let k = 0; k < seg; k++) { const a0 = k / seg * Math.PI, a1 = (k + 1) / seg * Math.PI; for (const sg of [-1, 1]) { const p = at(a0, sg), q = at(a1, sg), P2 = [q[0], topY, q[2]], P3 = [p[0], topY, p[2]]; body.quad(p, q, P2, P3, wc, [uvAt(p, p[1]), uvAt(q, q[1]), uvAt(P2, topY), uvAt(P3, topY)]); } body.quad(at(a0, 1), at(a1, 1), at(a1, -1), at(a0, -1), shade(wc, -.12)); }
    { const e0 = [l0[0] - ux * r, l0[1] - uz * r], e1 = [l0[0] + ux * r, l0[1] + uz * r]; body.quad([e0[0] + nx * t, topY, e0[1] + nz * t], [e1[0] + nx * t, topY, e1[1] + nz * t], [e1[0] - nx * t, topY, e1[1] - nz * t], [e0[0] - nx * t, topY, e0[1] - nz * t], kind === 'stone' ? shade(wc, .05) : wc); // the top over the opening
     if (kind === 'plaster' && o.cap !== false && tiers.length === 1) { const cc = col(o.capColor, '#4b5663'), w2 = t + .22; for (const sg of [-1, 1]) cap.quad([e0[0] + nx * w2 * sg, topY - .02, e0[1] + nz * w2 * sg], [e1[0] + nx * w2 * sg, topY - .02, e1[1] + nz * w2 * sg], [e1[0], topY + .38, e1[1]], [e0[0], topY + .38, e0[1]], cc); } }
    for (const e of [-1, 1]) { const x = l0[0] + ux * r * e, z = l0[1] + uz * r * e; body.quad([x + nx * t, gy - .3, z + nz * t], [x - nx * t, gy - .3, z - nz * t], [x - nx * t, sp, z - nz * t], [x + nx * t, sp, z + nz * t], shade(wc, -.12)); }
    if (G0.plaque) { const p = G0.plaque, w = p.width ?? Math.min(G0.w * 1.1, 3), h = p.height ?? w * .32, sgn = p.side === 'back' ? -1 : 1, pg = new THREE.Group(); pg.position.set(l0[0] + nx * (t + .02) * sgn, 0, l0[1] + nz * (t + .02) * sgn); pg.rotation.y = Math.atan2(nx * sgn, nz * sgn); withFine(g).add(pg); plaqueAt(scope, pg, 0, Math.min(topY - h - .15, sp + r + .25), 0, w, h, p); } }
   s0 += l; }
  body.mesh(mat('#ffffff', {vertexColors: true, map: kind === 'stone' ? (o.pattern === 'rubble' ? T.rubble : T.coursed) : T.wall, side: THREE.DoubleSide}), g);
  if (cap.count) cap.mesh(mat('#ffffff', {vertexColors: true, map: T.houseRoof, side: THREE.DoubleSide}), g);
  if (trimB.count) trimB.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), withFine(g));
  return note(scope, 'wall', g, {length: s0}); }

 // a flat stone platform on a polygon: paving on top, retaining walls round it, an optional balustrade
 function terrace(scope, o = {}) {
  const poly = o.polygon; if (!poly || poly.length < 3) throw new Error('terrace needs polygon: [[x, z], …] (3 or more points)');
  const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cz = poly.reduce((s, p) => s + p[1], 0) / poly.length, inside = (x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  let hi = -1e9, lo = 1e9; const xs = poly.map(p => p[0]), zs = poly.map(p => p[1]); for (const p of poly) { const h = groundAt(...p); hi = Math.max(hi, h); lo = Math.min(lo, h); }
  for (let x = Math.min(...xs); x <= Math.max(...xs); x += 2) for (let z = Math.min(...zs); z <= Math.max(...zs); z += 2) if (inside(x, z)) { const h = groundAt(x, z); hi = Math.max(hi, h); lo = Math.min(lo, h); }
  const yT = o.y ?? hi + (o.height ?? .6), g = group(cx, cz, o.place ?? scope); g.position.y = yT; const top = new Batch(), side = new Batch(), rail = new Batch(), Lc = ([x, z]) => [x - cx, z - cz];
  const tris = THREE.ShapeUtils.triangulateShape(poly.map(p => new THREE.Vector2(...Lc(p))), []), pc = col(o.paving, '#b5ae9f'); for (const [i, j, k] of tris) { const [a, b, c] = [poly[i], poly[j], poly[k]].map(Lc); const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
   const A = [a[0], .02, a[1]], B = [b[0], .02, b[1]], C = [c[0], .02, c[1]], uv = p => [p[0] / 2.4, p[2] / 2.4]; if (s > 0) top.tri(A, C, B, pc, [uv(A), uv(C), uv(B)]); else top.tri(A, B, C, pc, [uv(A), uv(B), uv(C)]); }
  const ec = col(o.edgeColor, '#9d978a'), open = new Set(o.openEdges || []), rp = [];
  for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.ceil(l / 2.5));
   for (let k = 0; k < m; k++) { const p = [a[0] + (b[0] - a[0]) * k / m, a[1] + (b[1] - a[1]) * k / m], q = [a[0] + (b[0] - a[0]) * (k + 1) / m, a[1] + (b[1] - a[1]) * (k + 1) / m], yb = Math.min(groundAt(...p), groundAt(...q)) - .4 - yT, P = Lc(p), Qq = Lc(q);
    const tp = Math.max(.02, groundAt(...p) - yT + .05), tq = Math.max(.02, groundAt(...q) - yT + .05); // up to the ground where the terrace is cut into the slope
    side.quad([P[0], yb, P[1]], [Qq[0], yb, Qq[1]], [Qq[0], tq, Qq[1]], [P[0], tp, P[1]], ec, [[0, yb / 2], [l / m / 2, yb / 2], [l / m / 2, tq / 2], [0, tp / 2]]); }
   if (o.balustrade && !open.has(i)) { const s = -ringSign(poly), l2 = l || 1, nx = -(b[1] - a[1]) / l2 * .25 * s, nz = (b[0] - a[0]) / l2 * .25 * s, A2 = Lc(a), B2 = Lc(b); balustrade(rail, [[A2[0] + nx, 0, A2[1] + nz], [B2[0] + nx, 0, B2[1] + nz]], {post: col(o.balustrade.color, '#e4e0d6'), edge: o.balustrade.edge ? col(o.balustrade.edge) : null, height: o.balustrade.height ?? 1}); } }
  top.mesh(mat('#ffffff', {vertexColors: true, map: T.granite, side: THREE.DoubleSide}), g); side.mesh(mat('#ffffff', {vertexColors: true, map: o.pattern === 'rubble' ? T.rubble : T.coursed, side: THREE.DoubleSide}), g);
  if (rail.count) rail.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), withFine(g));
  if (o.cut ?? (lo + .05 > yT || hi > yT - .05)) { const ci = env.cutInset ?? .13, c2 = poly.map(([x, z]) => { const dx = cx - x, dz = cz - z, l = Math.hypot(dx, dz) || 1; return [x + dx / l * ci, z + dz / l * ci]; }); env.cutGround?.(c2); }
  const handle = {covers: inside, surface: (x, z) => inside(x, z) ? yT + .02 : null}; surfaces.push(handle);
  return note(scope, 'terrace', g, {y: yT, ...handle}); }
 function ringSign(r) { let s = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; s += p[0] * q[1] - q[0] * p[1]; }); return s > 0 ? -1 : 1; } // outward normal sign for (−dz, dx)

 // a free-standing plaque (world placement)
 function plaque(scope, o = {}) { const F = frameOf({...o, width: 1, depth: 1}, 1, 1), w = o.width ?? 2.4, h = o.height ?? (o.vertical ? w * 3.2 : w * .32), y = o.y ?? groundAt(...F.at(0, 0)) + 3;
  const g = place(group(F.cx, F.cz, o.place ?? scope), F, y), fg = withFine(g); plaqueAt(scope, fg, 0, 0, 0, w, h, o); return note(scope, 'plaque', g, {frame: frameInfo(F, y)}); }
 // a pair of couplet strips either side of a door (texts: [right, left] as seen facing them)
 function couplets(scope, o = {}) { const F = frameOf({...o, width: 1, depth: 1}, 1, 1), w = o.width ?? .32, h = o.height ?? 2.6, gap = o.gap ?? 2.6, y = o.y ?? groundAt(...F.at(0, 0)) + .6, texts = o.texts || ['', ''], R = rng(o.seed ?? 919);
  const g = place(group(F.cx, F.cz, o.place ?? scope), F, y), fg = withFine(g);
  [gap / 2, -gap / 2].forEach((x, i) => plaqueAt(scope, fg, x, 0, 0, w, h, {kind: 'strip', text: texts[i] || '', field: col(o.field, '#b02a20'), ink: col(o.ink, texts[i] ? '#f2d070' : '#2a1a14'), rand: R, backing: false}));
  return note(scope, 'couplets', g, {frame: frameInfo(F, y)}); }
 // red lanterns hung in a row (y: the lanterns' centres)
 function lanterns(scope, o = {}) { const F = frameOf({...o, width: 1, depth: 1}, 1, 1), n = o.count ?? 2, sp = o.spacing ?? 2.4, r = o.radius ?? .38, y = o.y ?? groundAt(...F.at(0, 0)) + 3.3;
  const g = place(group(F.cx, F.cz, o.place ?? scope), F, y), fg = withFine(g), fb = new Batch(), geo = new THREE.SphereGeometry(r, lowPower ? 7 : 10, lowPower ? 5 : 7);
  for (let k = 0; k < n; k++) lanternAt(fg, fb, (k - (n - 1) / 2) * sp, 0, 0, {r, color: col(o.color, '#d0321f'), geometry: geo}); fb.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), fg);
  return note(scope, 'lanterns', g, {frame: frameInfo(F, y)}); }
 // a flagpole on a stone plinth with a flag (or a long pennant: pennant true)
 function flagpole(scope, o = {}) { const F = frameOf({...o, width: 1, depth: 1}, 1, 1), H = o.height ?? 12, y = o.y ?? groundAt(...F.at(0, 0)), g = place(group(F.cx, F.cz, o.place ?? scope), F, y), b = new Batch(), fl = new Batch();
  slab(b, -.55, .55, -.4, .45, -.55, .55, '#b9b4a6'); prism(b, 0, 0, .09, .45, H, 6, col(o.poleColor, '#e8e6e0')); prism(b, 0, 0, .13, H, H + .25, 6, '#c9952e');
  const fw = o.flagWidth ?? (o.pennant ? .9 : 2.4), fh = o.flagHeight ?? (o.pennant ? 5 : 1.6), fc = col(o.color, o.pennant ? '#e8b923' : '#d22b20'), y1 = H - .15, y0 = y1 - fh;
  for (let k = 0; k < 3; k++) { const x0 = .1 + k * fw / 3, x1 = .1 + (k + 1) * fw / 3, z0 = Math.sin(k * 1.4) * .18, z1 = Math.sin((k + 1) * 1.4) * .18; fl.quad([x0, y0 + (o.pennant ? k * fh * .02 : 0), z0], [x1, y0 + (o.pennant ? (k + 1) * fh * .02 : 0), z1], [x1, y1, z1], [x0, y1, z0], fc); }
  b.mesh(mat('#ffffff', {vertexColors: true}), g); fl.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), g); return note(scope, 'flagpole', g, {top: y + H}); }
 // a bare granite boulder or slab, sunk a little into the ground, optionally with a carved inscription facing `facing`
 function rock(scope, o = {}) { const F = frameOf({...o, width: 1, depth: 1}, 1, 1), [w, h, d] = o.size ?? [4, 2.6, 3.2], slabby = o.kind === 'slab', R = rng(o.seed ?? 7);
  const gy = Math.min(...[[0, 0], [-w / 2, 0], [w / 2, 0], [0, -d / 2], [0, d / 2]].map(p => groundAt(...F.at(...p)))), y = o.y ?? gy - h * .18, g = place(group(F.cx, F.cz, o.place ?? scope), F, y);
  const geo = new THREE.IcosahedronGeometry(1, lowPower ? 0 : 1), P = geo.attributes.position, j = new Map(), key = v => v.map(q => Math.round(q * 1e3)).join(',');
  for (let i = 0; i < P.count; i++) { const v = [P.getX(i), P.getY(i), P.getZ(i)], k = key(v); if (!j.has(k)) j.set(k, .78 + R() * .36); const s = j.get(k); P.setXYZ(i, v[0] * s * w / 2, Math.max(-.2, v[1]) * s * h / (slabby ? 2 : 1.6) + h * .4, Math.min(v[2] * s * d / 2, o.inscription ? d * .3 : 1e9)); } // an inscription gets a dressed face to sit on
  geo.computeVertexNormals(); const m = new THREE.Mesh(geo, mat(col(o.color, '#aaa597'), {roughness: 1})); m.castShadow = m.receiveShadow = true; g.add(m);
  if (o.inscription) { const I = o.inscription, text = [...(I.text || '')], vert = I.vertical ?? true, n = Math.max(1, text.length), iw = I.width ?? (vert ? Math.min(w * .3, h * .6 / n) : Math.min(w * .7, h * .5 * n)), ih = I.height ?? (vert ? Math.min(h * .6, iw * n * .95) : iw / n * 1.05);
   const t = paintTex(vert ? 128 : 128 * n, vert ? 128 * n : 128, (c, cw, chh) => { c.clearRect(0, 0, cw, chh); c.fillStyle = col(I.color, '#b8231b'); c.font = `700 104px ${I.font || SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; text.forEach((ch, i) => vert ? c.fillText(ch, 64, 64 + i * 128) : c.fillText(ch, 64 + (I.rtl === false ? i : n - 1 - i) * 128, 64)); });
   const pl = new THREE.Mesh(new THREE.PlaneGeometry(iw, ih), mat('#ffffff', {map: t, transparent: true, alphaTest: .35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}));
   pl.position.set(I.x ?? 0, h * .6 + (I.y ?? 0), d * .3 + .03); withFine(g).add(pl); }
  return note(scope, 'rock', g, {top: y + h * 1.25}); }
 // a stone lion on a plinth, facing `facing`
 function lion(scope, o = {}) { const F = frameOf({...o, width: 1, depth: 1}, 1, 1), y = o.y ?? groundAt(...F.at(0, 0)), g = place(group(F.cx, F.cz, o.place ?? scope), F, y), st = new Batch(), lb = new Batch(), Q = Qf(2.4), blk = blkf(Q), ph = o.plinth ?? 1, s = o.scale ?? 1;
  blk(st, -.5 * s, .5 * s, -.4, ph, -.6 * s, .6 * s, STONE.plinth); blk(st, -.56 * s, .56 * s, ph - .1, ph, -.66 * s, .66 * s, STONE.plinthCap); lionAt(lb, 0, ph, 0, s);
  st.mesh(mat('#ffffff', {vertexColors: true, map: T.granite, side: THREE.DoubleSide}), g); lb.mesh(mat('#ffffff', {vertexColors: true, side: THREE.DoubleSide}), withFine(g)); return note(scope, 'lion', g, {}); }

 // ---- the kit object: builders bound to a temple ("scope"), plus what app.js and the 化城寺 module need ----
 const BUILDERS = {hall, gateTower, pavilion, stair, wall, terrace, plaque, couplets, lanterns, flagpole, rock, lion};
 const kit = {
  lowPower, THREE, Batch, slab, paintTex, COLORS, SERIF, material: mat, heightAt, groundAt, textures: T,
  scope(name) { const s = {name, kit}; for (const [k, f] of Object.entries(BUILDERS)) s[k] = (o) => f(name, o); Object.assign(s, {
   heightAt, groundAt, lowPower, COLORS, SERIF, Batch, slab, material: mat, textures: T, landmark: n => landmarks.get(n), roadAt: (...a) => env.roadAt?.(...a) ?? null, reserve: (id, r) => kit.reserve(id, r),
   // escape hatches for structures no builder covers: a raw Batch/material/group in this temple's bookkeeping
   group: (x, z, place) => group(x, z, place ?? name), fine: g => withFine(g), count: (builder, g) => note(name, builder, g),
   stairPlan: P => stairEngine(name, {...P, record: true}), signSheet: (w, h) => signSheet(w, h), lanternAt, lionAt, cutInset: env.cutInset ?? .13});
   Object.defineProperty(s, 'stats', {get: () => stats.get(name) || {triangles: 0, structures: []}}); return s; },
  ...Object.fromEntries(Object.entries(BUILDERS).map(([k, f]) => [k, o => f(o?.scope ?? 'map', o)])),
  // hand-built structures in app.js publish their frame here (e.g. '化城寺': the gate group, its floor, its front)
  publish(name, info) { landmarks.set(name, info); }, landmark: n => landmarks.get(n),
  // ground a temple's stonework will cover, declared before the roads are laid: road shoulders and pale path bands stay off it
  reserve(id, r) { reserved.push({id, ...r}); }, get reserved() { return reserved; },
  covers: (x, z) => reserved.some(r => r.covers(x, z)), under: (x, z) => reserved.some(r => r.under ? r.under(x, z) : r.covers(x, z)),
  // stairs (walkways) and terraces built so far: what people walk on there (street life)
  walkways, surfaces, surface(x, z) { for (const w of walkways) { const s = w.surface(x, z); if (s != null) return s; } for (const t of surfaces) { const s = t.surface(x, z); if (s != null) return s; } return null; },
  signSheet, lanternAt, lionAt,
  report() { return Object.fromEntries([...stats].map(([k, v]) => [k, {triangles: v.triangles, structures: v.structures.length}])); }, stats};
 return kit; }

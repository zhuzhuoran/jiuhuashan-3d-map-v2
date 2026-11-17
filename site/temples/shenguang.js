// 神光岭广场: the terraced plaza below 三角洲车站 (not a temple; it lives here because the corrections and the kit do).
// Evidence: build/showcase/ref/shenguang/ (the owner's eight photos and position screenshots of 2026-11-17, satellite_plain/
// _outlines.png read on their own 20 m grid lines, dossier.md). The objects standing on it (relief wall, stage, lantern towers,
// stalls, sculptures, kiosk) are props in ../showcase/shenguang.js.
//
// The place is three levels joined by stairs, not one flat polygon (the owner, 2026-11-17):
//   UPPER TERRACE  pale granite, at the foot of the station stair (owner_7, owner_8, owner_5), with the LAWN PLATFORM on it
//                  (owner_5, owner_7: about 1 m higher, carved balustrade, clipped hedge border, grass, small trees, a 6-step stair
//                  at its north-east end and a narrower one near its north corner);
//   STAGE PLAZA    pale slabs, 6.5 m (scene) below the terrace; the platform's south-east side is the relief wall over it
//                  (owner_4, owner_3); a 7 m stair with solid stepped parapets beside the wall's north-east end (owner_3, owner_5;
//                  satellite: its foot edge at (-1910.3, -93.4)..(-1906.8, -98.4), its south-west parapet reaching back to the wall
//                  plane at (-1917.3, -98.7));
//   LOWER STRIP    eight long dark steps across the plaza's whole width (owner_2, satellite: a grey band 6 m deep) down to small
//                  dark-grey setts (owner_2 foreground). Beyond the first ten metres the satellite shows pale paving like the plaza's;
//                  that part keeps the map's old plaza paving (area r4-plaza-xianglushi, re-ringed below).
// HEIGHTS (scene y; the terrain is drawn 1.6× and was flattened to 913.5 under the old plaza, the road at the station is 932.7,
// the ground at the foot of the flight 910.4..913.7): stage plaza 913.0, upper terrace 919.5, platform top 920.5 (so the relief
// wall stands 7.5 m), the setts 911.8 (eight 15 cm steps). The station stair takes the rest, 13.2 m: the scene's exaggerated
// relief makes it about twice as long as the real one (owner_7 + owner_8 show about 35-40 steps).
export const name = '神光岭广场';

// One frame for the whole place, fitted to the lawn platform on the satellite image: origin its centre, l along its long side
// (toward the south-west, the relief wall's direction), q across it (toward the north-west, away from the stage plaza).
const C = [-1937.55, -88.4], L = [-.534, .847], Q = [-.847, -.534];
const P = (l, q) => [+(C[0] + l * L[0] + q * Q[0]).toFixed(2), +(C[1] + l * L[1] + q * Q[1]).toFixed(2)];
const ring = pts => pts.map(([l, q]) => P(l, q));
export const LEVEL = {plaza: 913.0, terrace: 919.5, platform: 920.5, setts: 911.8};
export const FRAME = {C, L, Q, P};

// the flight's top edge (satellite: (-1869.5, -62)..(-1877.5, -41), read on the grid lines) and its foot 6 m out
const F5 = [-14.1, -71.7], F6 = [8, -76.2], FN = [-.2, -.98], FD = 6, SETTS = 9;
const fo = (p, d) => [p[0] + FN[0] * d, p[1] + FN[1] * d];
// the station stair: from the road's edge by 三角洲车站 to the upper terrace north-east of the platform (line inferred: canopy hides it)
const ST = {top: [-1959.23, -143.84], foot: P(-24, 14), width: 7};
const stDir = (() => { const d = [ST.foot[0] - ST.top[0], ST.foot[1] - ST.top[1]], l = Math.hypot(...d); return [d[0] / l, d[1] / l]; })();
const stFootEdge = [-1, 1].map(s => [ST.foot[0] - stDir[1] * s * 3.7, ST.foot[1] + stDir[0] * s * 3.7]);
const toFrame = ([x, z]) => { const d = [x - C[0], z - C[1]]; return [d[0] * L[0] + d[1] * L[1], d[0] * Q[0] + d[1] * Q[1]]; };
const [stA, stB] = stFootEdge.map(toFrame).sort((a, b) => b[0] - a[0]);   // south-west end first
// the stage stair (stone, between the relief wall's north-east end and the trees)
// its top lies 3 m inside the terrace, an opening with a balustrade round it (owner_5); its foot 11 m in front of the wall plane
const BIG = {l: -21.8, top: -7.5, foot: -21.5, width: 6.4};
// steps for the mapped footway (OSM) that comes over the bank from the bridges into the plaza's south-west corner: NOT in the photos.
// They are here because the path is in the map data and the bank is 8 m high in the scene; their line is the footway's.
const PATH = {top: [-1914.9, -50], foot: [-1923.2, -67.7], width: 1.6};
const inPoly = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const nearSeg = (a, b, w, x, z) => { const d = [b[0] - a[0], b[1] - a[1]], l2 = d[0] ** 2 + d[1] ** 2, t = Math.max(0, Math.min(1, ((x - a[0]) * d[0] + (z - a[1]) * d[1]) / l2)); return Math.hypot(x - a[0] - d[0] * t, z - a[1] - d[1] * t) < w; };

const POLY = {
 platform: ring([[-17, -10.5], [18.5, -10.5], [18.5, 8], [-17, 8]]),
 // the upper terrace wraps the platform's north-east end and runs on as a 5 m strip along its north-west side
 terrace: ring([[-30, -10.5], [-25.7, -10.5], [-25.7, -7.5], [-17.9, -7.5], [-17.9, -10.5], [-17, -10.5], [-17, 8], [18.5, 8], [18.5, 13], [-19, 13], [stA[0], stA[1]], [stB[0], stB[1]], [-30, 8]]),
 // the notch at the south-west edge leaves room for the steps where the mapped footway from the bridges comes down into the plaza
 plaza: ring([[19.6, -10.5], [-17, -10.5], [-31.7, -10.5], [-28.3, -30.2], F5, F6, [19.5, -49.6], [19.55, -41.63], [9.49, -25.83], [12.45, -23.95], [19.55, -35.1]]),
 setts: ring([fo(F5, FD + .5), fo(F6, FD + .5), fo(F6, FD + .5 + SETTS), fo(F5, FD + .5 + SETTS)])};
export const POLYGONS = POLY;

const SAT = 'satellite_outlines.png read on its grid lines (x -1940 at px 323.75, z -100 at py 357.5, 6.44 px/m)';
export const corrections = {
 courts: [
  {id: 'shenguang-platform', polygon: POLY.platform, y: LEVEL.platform, paving: '#86a062', wallColor: '#a7a294',   // its top is covered by plain grass in build()
   balustrade: {color: '#cfc9bb', height: .95},
   openEdges: [0, 1, 2], gaps: [{at: P(-17, -2.5), width: 5.4}, {at: P(-17, 5.6), width: 2.8}],   // balustrade along the north-east end (owner_5, owner_7); the other sides have the hedge on a kerb
   why: 'lawn platform: owner_5, owner_7 (raised about 1 m, carved balustrade, hedge, grass); outline the oval-lawn rectangle on ' + SAT},
  {id: 'shenguang-terrace', polygon: POLY.terrace, y: LEVEL.terrace, paving: '#c9c1b0', wallColor: '#a39d90', balustrade: {color: '#cfc9bb', height: .95},
   openEdges: [2, 5, 6, 8, 10],   // 8: the north-west strip's outer edge, where the photos show the garden's wall rising, not a balustrade
   why: 'upper terrace: owner_7, owner_8 (pale granite at the foot of the station stair), owner_5 (paving along the platform); pale paving NE and NW of the platform on ' + SAT},
  {id: 'shenguang-plaza', polygon: POLY.plaza, y: LEVEL.plaza, paving: '#c3bcae', wallColor: '#3f6b48', openEdges: [4],   // its banks: the scene's terrain rises 5-10 m beyond the tree lines (the real ground is a wooded slope)
  
   why: 'stage plaza: owner_2, owner_3, owner_4 (pale concrete slabs); outline from the wall line to the 8-step flight and the tree lines on ' + SAT},
  {id: 'shenguang-setts', polygon: POLY.setts, y: LEVEL.setts, paving: '#6d6b66', wallColor: '#3f6b48', openEdges: [0],
   why: 'owner_2 foreground: small dark-grey setts at the foot of the flight; depth 9 m is an estimate'}],
 ground: [{polygon: [stFootEdge[1], stFootEdge[0], [ST.top[0] + stDir[1] * 4.2, ST.top[1] - stDir[0] * 4.2], [ST.top[0] - stDir[1] * 4.2, ST.top[1] + stDir[0] * 4.2]], kind: 'paved',
   why: 'the station stair (owner_7, owner_8): stone, no trees on it'}],
 areas: {
  'r4-plaza-lawn': {drop: true, why: 'owner_5, owner_7: the lawn is on a raised platform with a balustrade, built as the court shenguang-platform'},
  'r4-plaza-xianglushi': {ring: [[-1854.77, -56.57], [-1862.76, -35.45], [-1868.3, -22.21], [-1867.74, -20.81], [-1870.32, -12.44], [-1869.2, -6.17], [-1855.29, 12.01], [-1844.03, 22.21], [-1828.5, 25.59], [-1824.1, 25.39], [-1813.29, 27.39], [-1774.35, 52.1], [-1756, 55], [-1750.1, 35.35], [-1758.06, 29.81], [-1754.81, 25.28], [-1750.48, 27.86], [-1752, 5], [-1765, -6], [-1790, -22], [-1808.86, -30.39], [-1809.38, -31.69]],
   why: 'owner 2026-11-17: the plaza is three levels; the upper two are built as courts by this module, so the drawn plaza area is only the lower part beyond the setts (pale on the satellite image)'}},
 dropLandmarks: [{key: 'sanjiaozhou-stair', why: 'owner_7, owner_8: the stair ends on the upper terrace, not 19 m down at the old flat plaza; rebuilt by build() below'}],
 modelNotes: {
  '神光岭广场': '按住在这里的用户 2026-11-17 实地拍的八张照片和卫星影像复原为三层：车站台阶下来是浅色花岗岩的上平台，平台上是高约一米、围石栏杆和绿篱的草坪台；草坪台东南边是一面长约 36 米的山水浮雕墙，墙下是舞台广场，墙东北头有一道宽约 7 米的石阶上下；广场东南边一排 8 级长台阶下到深灰小方石铺的下层。各层高差、台阶级数、广场边线为估计；地图地形高差放大了 1.6 倍，所以车站台阶画得比实际长。',
  '三角洲车站': '车站旁下到神光岭广场上平台的石台阶，按用户 2026-11-17 的照片示意复原（宽约 7 米，右侧是带栏杆的挡土墙）；走向被树冠挡住，按地图上的线估计；地图地形高差放大了 1.6 倍，所以台阶画得比实际长。'}};

// the old footway's pale band and the road shoulders stay off the stonework (they would float over the cut plaza)
export function plan(kit) { kit.reserve('shenguang', {covers: (x, z) => Object.values(POLY).some(r => inPoly(r, x, z)) || nearSeg(PATH.top, PATH.foot, 2.2, x, z)}); }

export function build(kit) {
 const lite = kit.lowPower, M = (o = {}) => kit.material('#ffffff', {vertexColors: true, side: 2, ...o});
 // 1. the station stair: from the road down to the upper terrace (owner_8 top, owner_7 middle); a flat stone at the top (owner_8),
 // granite treads, plain stone cheeks rising to the ground on both sides
 kit.stair({top: ST.top, foot: ST.foot, footY: LEVEL.terrace, width: ST.width, riser: lite ? .55 : .16, landings: 2, topLanding: 1.5, footLanding: .6,
  cheeks: 'wall', cheekHeight: .6, place: '三角洲车站',
  colors: {flag: '#c9c1b0', edge: '#b3ab9b', riser: '#a9a293', tread: ['#c6bead', '#bdb5a4', '#cbc3b2'], cheek: '#a7a294', plinth: '#8f8a7e', plinthCap: '#a39d90'}});
 // its south-west side: the dressed-stone retaining wall with a carved balustrade on top (owner_8, owner_7 right)
 const sw = [0, 1].map(s => { const t = ST.top, d = Math.hypot(ST.foot[0] - t[0], ST.foot[1] - t[1]) * (s ? .98 : .45); return [t[0] + stDir[0] * d - stDir[1] * 4.0, t[1] + stDir[1] * d + stDir[0] * 4.0]; });   // 4 m to the south-west of the axis
 if (!lite) kit.wall({path: sw, kind: 'stone', height: .9, thickness: .7, step: 4, color: '#a7a294', balustrade: {color: '#cfc9bb', height: .95}, place: '三角洲车站'});

 // 2. the stage stair (owner_3: about 7 m wide, 30+ grey granite risers, solid stepped parapets ending in a square pier at the foot;
 // owner_5: carved balustrade along the terrace either side of its top)
 const top = P(BIG.l, BIG.top + .02), foot = P(BIG.l, BIG.foot);
 kit.stair({top, foot, topY: LEVEL.terrace, footY: LEVEL.plaza, width: BIG.width, riser: lite ? .45 : .16, cheeks: 'wall', cheekHeight: 1.0, cheekWidth: .5,
  colors: {flag: '#aaa598', edge: '#9a958a', riser: '#8f8b82', tread: ['#a5a195', '#9d998e', '#aca89c'], cheek: '#b2ab9c', plinth: '#8f8a7e', plinthCap: '#a39d90'}});
 { const g = kit.group(...foot), b = new kit.Batch(), y0 = g.position.y, d = LEVEL.plaza - y0, rot = Math.atan2(-Q[0], -Q[1]); g.rotation.y = rot;
  for (const s of [-1, 1]) kit.slab(b, s * (BIG.width / 2 + .25) - .45, s * (BIG.width / 2 + .25) + .45, d - .2, d + 1.6, -.9, .1, '#b2ab9c');
  kit.slab(b, -BIG.width / 2 - .7, -BIG.width / 2 + .2, d + 1.6, d + 1.75, -1, .2, '#c3bcae'); kit.slab(b, BIG.width / 2 - .2, BIG.width / 2 + .7, d + 1.6, d + 1.75, -1, .2, '#c3bcae');
  b.mesh(M({map: kit.textures.coursed}), g); kit.count('stage-stair piers', g); }

 kit.stair({top: PATH.top, foot: PATH.foot, footY: LEVEL.plaza, width: PATH.width, riser: lite ? .9 : .3, cheeks: 'none',
  colors: {flag: '#aaa598', edge: '#9a958a', riser: '#8f8b82', tread: ['#a5a195', '#9d998e', '#aca89c'], cheek: '#a7a294'}});

 // 3. the eight-step flight across the plaza's whole width (owner_2: long dark-grey steps with deep treads)
 const t5 = P(...F5), t6 = P(...F6), mid = [(t5[0] + t6[0]) / 2, (t5[1] + t6[1]) / 2], fm = P((F5[0] + F6[0]) / 2 + FN[0] * (FD + .5), (F5[1] + F6[1]) / 2 + FN[1] * (FD + .5));   // a 0.5 m top stone over the plaza's edge coping
 kit.stair({top: mid, foot: fm, topY: LEVEL.plaza + .04, footY: LEVEL.setts, topLanding: .5, width: Math.hypot(t6[0] - t5[0], t6[1] - t5[1]), riser: .15, cheeks: 'none',
  colors: {flag: '#77746d', edge: '#6a675f', riser: '#5f5c56', tread: ['#7a776f', '#72706a', '#807d75'], cheek: '#77746d'}});

 // 4. the lawn platform's stairs (owner_5: six steps with carved balustrades and drum stones at the north-east end; a narrower one
 // near its north corner)
 for (const [q, w] of [[-2.5, 5], [5.6, 2.4]]) kit.stair({top: P(-17, q), foot: P(-19.2, q), topY: LEVEL.platform, footY: LEVEL.terrace, width: w, riser: .167,
  cheeks: w > 3 ? 'balustrade' : 'none', railColor: '#cfc9bb', colors: {flag: '#c9c1b0', edge: '#b3ab9b', riser: '#aca595', tread: ['#c6bead', '#bdb5a4', '#cbc3b2'], cheek: '#b8b1a2'}});

 // 6. the banks: where a court's edge meets ground that the photos show as trees and planted slopes (the stage plaza's south-west
 // and north-east sides, the outer sides of the upper terrace, the setts' ends), a battered green slope covers the court's vertical
 // face: up from the court where the scene's ground is higher, down from its edge where it is lower. The faces the photos show as
 // stone (the relief wall, the terrace's edge either side of the stage stair, the lawn platform) are left as they are.
 const BANK = ['#3f6b48', '#456f4b', '#3b6544'], bank = new kit.Batch(), bg = kit.group(...C), by = bg.position.y, step = lite ? 7 : 2;
 for (const [ring, y, edges] of [[POLY.plaza, LEVEL.plaza, [2, 3, 5, 6, 7, 9, 10]], [POLY.terrace, LEVEL.terrace, [7, 8, 9, 11, 12]], [POLY.setts, LEVEL.setts, [1, 2, 3]]]) {
  for (const i of edges) { const a = ring[i], b = ring[(i + 1) % ring.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], m = Math.max(1, Math.round(len / step));
   const n0 = [-u[1], u[0]], n = inPoly(ring, (a[0] + b[0]) / 2 + n0[0] * .3, (a[1] + b[1]) / 2 + n0[1] * .3) ? [-n0[0], -n0[1]] : n0;   // outward
   const side = t => { const p = [a[0] + u[0] * t, a[1] + u[1] * t], d = kit.heightAt(p[0] + n[0] * .7, p[1] + n[1] * .7) - y;
    return d > .05 ? [[p[0], y + d + .08, p[1]], [p[0] - n[0] * (.75 * d + .4), y + .03, p[1] - n[1] * (.75 * d + .4)]]                    // ground higher: a slope down into the court
     : d < -.05 ? [[p[0] + n[0] * .56, y - .03, p[1] + n[1] * .56], [p[0] + n[0] * (.56 + .8 * -d), y + d - .4, p[1] + n[1] * (.56 + .8 * -d)]] : null; };   // lower: down from the edge
   for (let k = 0; k < m; k++) { const s0 = side(len * k / m), s1 = side(len * (k + 1) / m); if (!s0 || !s1) continue;
    const L0 = [...s0, ...s1].map(([x, yy, z]) => [x - C[0], yy - by, z - C[1]]); bank.quad(L0[0], L0[2], L0[3], L0[1], BANK[(i + k) % 3]); } } }
 bank.mesh(M({flatShading: true}), bg); kit.count('green banks', bg);

 // 5. on the platform: the clipped hedge inside the balustrade and a few small trees in the grass (owner_5, owner_7). The south-east
 // strip over the relief wall is the prop's shrub line (showcase).
 { const g = kit.group(...C), y = LEVEL.platform - g.position.y, rot = Math.atan2(L[0], L[1]); g.rotation.y = rot;   // local +z along L, +x along −Q·…
  const loc = (l, q) => { const [x, z] = P(l, q), dx = x - C[0], dz = z - C[1], c = Math.cos(rot), s = Math.sin(rot); return [dx * c - dz * s, dx * s + dz * c]; };
  const hedge = new kit.Batch(), tree = new kit.Batch(), HG = '#3f6a35', HT = .85;
  const box = (b, l0, l1, q0, q1, y0, y1, co) => { const pts = [[l0, q0], [l1, q0], [l1, q1], [l0, q1]].map(p => loc(...p)), xs = pts.map(p => p[0]), zs = pts.map(p => p[1]); kit.slab(b, Math.min(...xs), Math.max(...xs), y0, y1, Math.min(...zs), Math.max(...zs), co); };
  // hedges: along the north-west side, and along the north-east end either side of the two stairs
  box(hedge, -16, 17.5, 6.2, 7.2, y, y + HT, HG);
  for (const [q0, q1] of [[-8, -5.6], [.6, 3.9], [7.2, 7.2]]) if (q1 > q0) box(hedge, -16.4, -15.4, q0, q1, y, y + HT, HG);
  box(hedge, 17.4, 18.0, -8, 6.2, y, y + HT, HG);
  // small trees (owner_7 shows three or four in the lawn and a taller one toward the far end): a trunk and two stacked crowns
  // a round broadleaf crown (owner_5): a low-poly ball, two rings between a bottom and a top point
  const crown = (b, cx, cz, y0, r, h, co) => { const n = lite ? 5 : 7, R = [[.82, .3], [1, .62]], pt = (k, j) => [cx + Math.cos(k / n * 6.283 + j * .4) * r * R[j][0], y0 + h * R[j][1], cz + Math.sin(k / n * 6.283 + j * .4) * r * R[j][0]];
   for (let k = 0; k < n; k++) { b.tri(pt(k + 1, 0), pt(k, 0), [cx, y0, cz], co); b.tri(pt(k, 0), pt(k + 1, 0), pt(k + 1, 1), co); b.tri(pt(k, 0), pt(k + 1, 1), pt(k, 1), co); b.tri(pt(k, 1), pt(k + 1, 1), [cx, y0 + h, cz], co); } };
  for (const [l, q, s] of [[-9, -1, .9], [-1, 2.5, .8], [6, -3, 1], [12, 2, .85], [15.5, -4.5, 1.25]].filter((t, i) => !lite || i % 2 === 0)) { const [x, z] = loc(l, q);
   kit.slab(tree, x - .12, x + .12, y, y + 1.6 * s, z - .12, z + .12, '#5a4636'); crown(tree, x, z, y + 1.2 * s, 1.6 * s, 2.4 * s, '#55853f'); }
  // the lawn: plain grass over the court's paving (owner_5), inside the hedge line and over the strip on the wall's top
  { const gr = new kit.Batch(), c4 = [[-16.6, -10.3], [18.1, -10.3], [18.1, 7.7], [-16.6, 7.7]].map(p => { const [x, z] = loc(...p); return [x, y + .04, z]; }); gr.quad(c4[0], c4[3], c4[2], c4[1], '#6f9a4c'); gr.mesh(M(), g); }
  hedge.mesh(M(), g); tree.mesh(M({flatShading: true}), g); kit.count('platform hedge and trees', g); }
}

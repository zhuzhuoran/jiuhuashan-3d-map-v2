// Data corrections from the temple modules, applied to the map data once, right after it is loaded and before anything
// is built or painted from it (app.js: createTemples(G)). The fields are documented at the top of ./index.js.
import * as THREE from 'three';

// Hand-built landmarks drawn inline in app.js that a temple module may switch off (dropLandmarks), to rebuild them.
export const LANDMARKS = {
 'roushen-hall': '肉身宝殿 main hall (red, 重檐) drawn on the roofprint overture-6eed6b02…, about 50 m south-east of the real hall',
 'roushen-north-gate': '肉身宝殿北门 牌楼 on osm-way-609909704 (red three-arch gate, plaque 行願無盡, couplets, lions)',
 'dizang-hall': 'the 重檐 hall behind 北门 on osm-way-609909706 (place 肉身宝殿-地藏禅寺; 弥陀殿 in the 肉身宝殿 dossier)',
 'dizang-pavilion': 'the square 香亭 pavilion at (-1807, 82) in front of that hall',
 'sanjiaozhou-stair': 'the stair drawn for road r5-sanjiaozhou-steps (model: stair) from 三角洲车站 down to 神光岭广场 (the road and its routes stay)',
 'baisui-block': '百岁宫 main block osm-way-541482372: its ring-shaped roof and floor bands (its walls are the generic house walls)',
 'wanfo-pagoda': '万佛塔 on osm-way-609561169: seven gold cylinders with cone brims and a rod (the footprint stays unextruded either way)'};
// Building fields the renderers read (app.js, street-life.js, minimap.js); restyle may set only these.
export const STYLE_FIELDS = ['wallColor', 'roofColor', 'levels', 'wallHeight', 'roofRise', 'hip', 'horseHead', 'eave', 'pentEave', 'shopfront', 'balcony', 'lattice', 'lanterns',
 'style', 'kind', 'name', 'precinct', 'templeGuess', 'front', 'frontDist', 'partyGable', 'partyEave', 'partyEdges', 'styleRule', 'styleCertainty', 'rooftopRoom', 'eaveRoom'];
const PLACE_KEYS = ['dropBuildings', 'moveBuildings', 'restyle', 'addBuildings', 'claims', 'movePlaces', 'dropPlaces', 'moveHalls', 'dropHalls', 'dropLandmarks', 'modelNotes', 'ground', 'courts', 'areas'];
export const GROUND_KINDS = ['rock', 'forest', 'paved', 'grass'];

// ---- polygon helpers ----
export const signedArea = r => { let s = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; s += p[0] * q[1] - q[0] * p[1]; }); return s / 2; };
const segX = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
// a usable ring: an open list of 3+ distinct [x, z] points (the first is not repeated at the end), finite, not crossing
// itself, at least 1 m² in area. Returns the problem as text, or '' when the ring is fine.
export function ringProblem(r) {
 if (!Array.isArray(r) || r.length < 3) return 'needs 3 or more points';
 if (!r.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite))) return 'every point must be [x, z] in metres';
 const a = r[0], z = r.at(-1); if (Math.hypot(a[0] - z[0], a[1] - z[1]) < 1e-6) return 'must not repeat the first point at the end (rings are closed implicitly)';
 for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) < .05) return `points ${i} and ${(i + 1) % r.length} coincide`; }
 for (let i = 0; i < r.length; i++) for (let j = i + 2; j < r.length; j++) { if (i === 0 && j === r.length - 1) continue; if (segX(r[i], r[(i + 1) % r.length], r[j], r[(j + 1) % r.length])) return `edges ${i} and ${j} cross`; }
 if (Math.abs(signedArea(r)) < 1) return 'encloses less than 1 m²';
 return ''; }
export const pointIn = (ring, x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const a = ring[i], b = ring[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
export function ringsOverlap(a, b) { for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) if (segX(a[i], a[(i + 1) % a.length], b[j], b[(j + 1) % b.length])) return true;
 return pointIn(b, ...a[0]) || pointIn(a, ...b[0]); }

// The fitted rectangle (minimum area over the hull's edge directions): centre, unit axis along the long side, sizes.
function fitRect(ring) { const pts = [...ring].sort((p, q) => p[0] - q[0] || p[1] - q[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
 for (const p of pts) { while (lo.length > 1 && cr(lo.at(-2), lo.at(-1), p) <= 0) lo.pop(); lo.push(p); } for (const p of [...pts].reverse()) { while (hi.length > 1 && cr(hi.at(-2), hi.at(-1), p) <= 0) hi.pop(); hi.push(p); }
 const hull = lo.slice(0, -1).concat(hi.slice(0, -1)); let best = null;
 for (let i = 0; i < hull.length; i++) { const a = hull[i], b = hull[(i + 1) % hull.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-9) continue; const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], v = [-u[1], u[0]];
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const p of hull) { const s = p[0] * u[0] + p[1] * u[1], t = p[0] * v[0] + p[1] * v[1]; u0 = Math.min(u0, s); u1 = Math.max(u1, s); v0 = Math.min(v0, t); v1 = Math.max(v1, t); }
  const A = (u1 - u0) * (v1 - v0); if (!best || A < best.A) best = {A, u, v, u0, u1, v0, v1}; }
 let {u, v, u0, u1, v0, v1} = best; const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, c = [u[0] * cu + v[0] * cv, u[1] * cu + v[1] * cv]; let w = u1 - u0, d = v1 - v0;
 if (d > w) { [w, d] = [d, w]; u = v; } return {center: c, axis: u, width: w, depth: d}; }
const r2 = n => Math.round(n * 100) / 100;
// Everything the renderers derive from a ring: centroid, fitted rectangle, area, and the roof triangles (the ring split
// along the ridge, which runs through the rectangle's centre along its long side, each half triangulated).
export function deriveGeometry(b, ring) {
 const A = signedArea(ring), cx = ring.reduce((s, p) => s + p[0], 0) / ring.length, cz = ring.reduce((s, p) => s + p[1], 0) / ring.length, R = fitRect(ring);
 b.ring = ring.map(p => [r2(p[0]), r2(p[1])]); b.holes = []; b.center = [r2(cx), r2(cz)]; b.rectCenter = [r2(R.center[0]), r2(R.center[1])]; b.axis = [r2(R.axis[0]), r2(R.axis[1])];
 b.width = r2(R.width); b.depth = r2(R.depth); b.area = r2(Math.abs(A));
 const side = p => -(p[0] - R.center[0]) * R.axis[1] + (p[1] - R.center[1]) * R.axis[0], halves = [[], []], n = b.ring.length;
 for (let i = 0; i < n; i++) { const p = b.ring[i], q = b.ring[(i + 1) % n], sp = side(p), sq = side(q); (sp >= 0 ? halves[0] : halves[1]).push(p);
  if (sp * sq < 0) { const t = sp / (sp - sq), m = [r2(p[0] + (q[0] - p[0]) * t), r2(p[1] + (q[1] - p[1]) * t)]; halves[0].push(m); halves[1].push(m); } }
 b.roofTriangles = []; for (const h of halves) if (h.length >= 3) for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(h.map(p => new THREE.Vector2(p[0], p[1])), [])) b.roofTriangles.push([h[i], h[j], h[k]]);
 return b; }
// the edge whose outward normal points closest to `facing` (compass degrees)
function frontEdge(ring, facing) { if (facing == null) return 0; const a = facing * Math.PI / 180, f = [Math.sin(a), -Math.cos(a)], s = signedArea(ring) > 0 ? 1 : -1; let best = 0, bd = -2;
 ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [s * (q[1] - p[1]) / l, -s * (q[0] - p[0]) / l], d = n[0] * f[0] + n[1] * f[1]; if (d > bd) { bd = d; best = i; } }); return best; }
const hashId = id => { let h = 2166136261; for (const c of id) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return 3e12 + (h >>> 0); };
// a whole building record from {id, ring, …style fields}: the defaults are a two-storey temple building in ochre and grey tile
export function makeBuilding(spec, precinct) {
 const b = {id: spec.id, osmId: hashId(spec.id), name: spec.name ?? '', precinct: spec.precinct ?? precinct ?? null, kind: spec.kind ?? 'temple', style: spec.style ?? 'temple',
  levels: spec.levels ?? 2, wallHeight: spec.wallHeight ?? (spec.levels ?? 2) * 3.15, roofColor: spec.roofColor ?? '#6A6F72', wallColor: spec.wallColor ?? '#D8A035',
  hip: spec.hip ?? true, horseHead: spec.horseHead ?? false, eave: spec.eave ?? .9, pentEave: spec.pentEave ?? false, shopfront: spec.shopfront ?? false, balcony: spec.balcony ?? false,
  lattice: spec.lattice ?? true, lanterns: spec.lanterns ?? false, rooftopRoom: false, partyGable: false, partyEave: false, eaveRoom: 4, frontDist: spec.frontDist ?? 6,
  heightQuality: 'estimated', positionQuality: 'hand_traced', source: spec.why, styleRule: spec.styleRule ?? spec.why, styleCertainty: spec.styleCertainty ?? 'observed', added: true};
 deriveGeometry(b, spec.ring); b.roofRise = spec.roofRise ?? r2(Math.min(5.2, Math.max(1.4, b.depth * .22))); b.front = spec.front ?? frontEdge(b.ring, spec.facing);
 b.base = 0; b._rebase = true; return b; }

const why = e => typeof e?.why === 'string' && e.why.trim().length >= 8;
const entries = v => Array.isArray(v) ? v : [];
const mapEntries = v => v && typeof v === 'object' && !Array.isArray(v) ? Object.entries(v) : [];

// Problems with one module's corrections against the map data as it stands (an empty list when all is well).
const hallKey = e => JSON.stringify([e?.place, e?.name]);
function checkModule(m, G) {
 const P = [], invalid = new Map(), C = m.corrections || {}, has = id => G.buildings.some(b => b.id === id), place = n => G.places.some(p => p.n === n), tag = (k, x) => `${m.name}: ${k} ${x}`;
 const reject = (kind, target, message) => {
  let targets = invalid.get(kind);
  if (!targets) invalid.set(kind, targets = new Set());
  targets.add(target); P.push(message);
 };
 for (const k of Object.keys(C)) if (!PLACE_KEYS.includes(k)) P.push(tag('unknown field', k));
 for (const e of entries(C.dropBuildings)) { if (!has(e?.id)) reject('dropBuildings', e?.id, tag('dropBuildings: no building', e?.id)); if (!why(e)) reject('dropBuildings', e?.id, tag('dropBuildings: needs a why for', e?.id)); }
 for (const [id, e] of mapEntries(C.moveBuildings)) { if (!has(id)) reject('moveBuildings', id, tag('moveBuildings: no building', id)); if (!why(e)) reject('moveBuildings', id, tag('moveBuildings: needs a why for', id));
  const n = ['by', 'to', 'ring'].filter(k => e?.[k] != null); if (n.length !== 1) reject('moveBuildings', id, tag('moveBuildings: give exactly one of by / to / ring for', id));
  if (e?.ring) { const r = ringProblem(e.ring); if (r) reject('moveBuildings', id, tag(`moveBuildings: ring of ${id}`, r)); } for (const k of ['by', 'to']) if (e?.[k] && !(Array.isArray(e[k]) && e[k].length === 2 && e[k].every(Number.isFinite))) reject('moveBuildings', id, tag(`moveBuildings: ${k} must be [x, z] for`, id)); }
 for (const [id, e] of mapEntries(C.restyle)) { if (!has(id) && !entries(C.addBuildings).some(a => a?.id === id)) reject('restyle', id, tag('restyle: no building', id)); if (!why(e)) reject('restyle', id, tag('restyle: needs a why for', id));
  for (const k of Object.keys(e || {})) if (k !== 'why' && !STYLE_FIELDS.includes(k)) reject('restyle', id, tag(`restyle: ${id} sets`, `${k}, which nothing draws (allowed: ${STYLE_FIELDS.join(', ')})`)); }
 for (const e of entries(C.addBuildings)) { if (!e?.id || !/^temple-/.test(e.id)) reject('addBuildings', e?.id, tag('addBuildings: ids start with "temple-", not', e?.id)); if (e?.id && has(e.id)) reject('addBuildings', e?.id, tag('addBuildings: id already used:', e.id)); if (!why(e)) reject('addBuildings', e?.id, tag('addBuildings: needs a why for', e?.id));
  const r = ringProblem(e?.ring); if (r) reject('addBuildings', e?.id, tag(`addBuildings: ring of ${e?.id}`, r)); for (const k of Object.keys(e || {})) if (!['id', 'ring', 'why', 'facing', ...STYLE_FIELDS].includes(k)) reject('addBuildings', e?.id, tag(`addBuildings: ${e.id} sets`, k)); }
 for (const e of entries(C.claims)) { if (!has(e?.id) && !entries(C.addBuildings).some(a => a?.id === e?.id)) reject('claims', e?.id, tag('claims: no building', e?.id)); if (!why(e)) reject('claims', e?.id, tag('claims: needs a why for', e?.id)); }
 for (const [n, e] of mapEntries(C.movePlaces)) { if (!place(n)) reject('movePlaces', n, tag('movePlaces: no place', n)); if (e?.note != null && typeof e.note !== 'string') reject('movePlaces', n, tag('movePlaces: note is text for', n)); if (!why(e)) reject('movePlaces', n, tag('movePlaces: needs a why for', n)); if (!(Array.isArray(e?.to) && e.to.length === 2 && e.to.every(Number.isFinite))) reject('movePlaces', n, tag('movePlaces: to must be [x, z] for', n));
  if (e?.confirmed != null && !/\d{4}-\d{2}-\d{2}/.test(e.confirmed)) reject('movePlaces', n, tag('movePlaces: confirmed names who and when (YYYY-MM-DD) for', n)); }
 for (const e of entries(C.dropPlaces)) { if (!place(e?.name)) reject('dropPlaces', e?.name, tag('dropPlaces: no place', e?.name)); if (!why(e)) reject('dropPlaces', e?.name, tag('dropPlaces: needs a why for', e?.name)); }
 const hall = (pn, hn) => G.places.find(p => p.n === pn)?.halls?.some(h => h.n === hn);
 for (const e of entries(C.moveHalls)) { if (!hall(e?.place, e?.name)) reject('moveHalls', hallKey(e), tag('moveHalls: no hall label', `${e?.place} / ${e?.name}`)); if (!why(e)) reject('moveHalls', hallKey(e), tag('moveHalls: needs a why for', e?.name)); if (!(Array.isArray(e?.to) && e.to.length === 2 && e.to.every(Number.isFinite))) reject('moveHalls', hallKey(e), tag('moveHalls: to must be [x, z] for', e?.name)); }
 for (const e of entries(C.dropHalls)) { if (!hall(e?.place, e?.name)) reject('dropHalls', hallKey(e), tag('dropHalls: no hall label', `${e?.place} / ${e?.name}`)); if (!why(e)) reject('dropHalls', hallKey(e), tag('dropHalls: needs a why for', e?.name)); }
 entries(C.ground).forEach((e, i) => { const r = ringProblem(e?.polygon); if (r) reject('ground', i, tag(`ground: #${i} polygon`, r)); if (!GROUND_KINDS.includes(e?.kind)) reject('ground', i, tag(`ground: #${i} kind must be ${GROUND_KINDS.join(' | ')}, not`, e?.kind)); if (!why(e)) reject('ground', i, tag(`ground: #${i} needs a why`, '')); });
 for (const e of entries(C.courts)) { const r = ringProblem(e?.polygon); if (r) reject('courts', e?.id, tag(`courts: polygon of ${e?.id}`, r)); if (!e?.id) reject('courts', e?.id, tag('courts: needs an id', '')); if (!why(e)) reject('courts', e?.id, tag('courts: needs a why for', e?.id)); if (e?.y != null && !Number.isFinite(e.y)) reject('courts', e?.id, tag('courts: y is a number for', e?.id)); }
 for (const [n, text] of mapEntries(C.modelNotes)) { if (!place(n)) reject('modelNotes', n, tag('modelNotes: no place', n)); if (typeof text !== 'string' || text.length < 8) reject('modelNotes', n, tag('modelNotes: a sentence in Chinese for', n)); }
 for (const e of entries(C.dropLandmarks)) { if (!(e?.key in LANDMARKS)) reject('dropLandmarks', e?.key, tag('dropLandmarks: unknown key', `${e?.key} (known: ${Object.keys(LANDMARKS).join(', ')})`)); if (!why(e)) reject('dropLandmarks', e?.key, tag('dropLandmarks: needs a why for', e?.key)); }
 for (const [id, e] of mapEntries(C.areas)) { if (!G.areas?.some(a => a.id === id)) reject('areas', id, tag('areas: no area', id)); if (!why(e)) reject('areas', id, tag('areas: needs a why for', id));
  if ((e?.ring != null) === (e?.drop === true)) reject('areas', id, tag('areas: give exactly one of ring / drop: true for', id)); if (e?.ring) { const r = ringProblem(e.ring); if (r) reject('areas', id, tag(`areas: ring of ${id}`, r)); } }
 return {problems: P, invalid}; }

export function validateModule(m, G) { return checkModule(m, G).problems; }

function shiftBuilding(b, dx, dz) { const s = p => [r2(p[0] + dx), r2(p[1] + dz)]; b.ring = b.ring.map(s); b.holes = (b.holes || []).map(h => h.map(s)); b.roofTriangles = (b.roofTriangles || []).map(t => t.map(s)); b.center = s(b.center); b.rectCenter = s(b.rectCenter); }
const lonLat = (G, x, z) => { const g = G.geo; return g?.origin ? [g.origin.lon + x / g.kx, g.origin.lat - z / g.ky] : [undefined, undefined]; };

// Applies every module's corrections in order (a module's entries that fail validation are skipped with a warning, so
// one bad entry cannot stop the map from loading). Returns what app.js needs afterwards.
export function applyCorrections(G, modules, {warn = (...a) => console.warn(...a)} = {}) {
 const claims = new Set(), skip = new Set(), applied = [], problems = [], ground = [], courts = [];
 for (const m of modules) { const C = m.corrections || {}, {problems: bad, invalid} = checkModule(m, G); for (const p of bad) { problems.push(p); warn('[temples]', p); }
  const ok = (k, x) => !invalid.get(k)?.has(x), log = (k, x, e) => applied.push({temple: m.name, kind: k, target: x, why: e.why});
  for (const e of entries(C.dropBuildings)) if (ok('dropBuildings', e?.id)) { G.buildings = G.buildings.filter(b => b.id !== e.id); log('dropBuildings', e.id, e); }
  for (const [id, e] of mapEntries(C.moveBuildings)) { const b = G.buildings.find(b => b.id === id); if (!b || !ok('moveBuildings', id)) continue;
   if (e.ring) deriveGeometry(b, e.ring); else { const [dx, dz] = e.by ?? [e.to[0] - b.rectCenter[0], e.to[1] - b.rectCenter[1]]; shiftBuilding(b, dx, dz); }
   b._rebase = true; b.userMoved = true; b.positionQuality = 'hand_traced'; b.positionNote = e.why; log('moveBuildings', id, e); }
  for (const e of entries(C.addBuildings)) if (ok('addBuildings', e?.id)) { G.buildings.push(makeBuilding(e, m.name)); log('addBuildings', e.id, e); }
  for (const [id, e] of mapEntries(C.restyle)) { const b = G.buildings.find(b => b.id === id); if (!b || !ok('restyle', id)) continue; for (const k of STYLE_FIELDS) if (k in e) b[k] = e[k]; log('restyle', id, e); }
  for (const e of entries(C.claims)) if (ok('claims', e?.id)) { claims.add(e.id); log('claims', e.id, e); }
  for (const e of entries(C.dropPlaces)) if (ok('dropPlaces', e?.name)) { G.places = G.places.filter(p => p.n !== e.name); log('dropPlaces', e.name, e); }
  for (const [n, e] of mapEntries(C.movePlaces)) { const p = G.places.find(p => p.n === n); if (!p || !ok('movePlaces', n)) continue;
   p.previousPosition ??= {x: p.x, z: p.z, lon: p.lon, lat: p.lat}; p.x = e.to[0]; p.z = e.to[1]; const [lon, lat] = lonLat(G, p.x, p.z); if (lon != null) { p.lon = +lon.toFixed(7); p.lat = +lat.toFixed(7); }
   if (e.confirmed) p.quality = 'user_confirmed'; p.positionNote = e.note ?? e.why; log('movePlaces', n, e); }
  for (const e of entries(C.moveHalls)) { const p = G.places.find(p => p.n === e?.place), h = p?.halls?.find(h => h.n === e.name); if (h && ok('moveHalls', hallKey(e))) { h.x = e.to[0]; h.z = e.to[1]; log('moveHalls', e.name, e); } }
  for (const e of entries(C.dropHalls)) { const p = G.places.find(p => p.n === e?.place); if (p?.halls && ok('dropHalls', hallKey(e))) { p.halls = p.halls.filter(h => h.n !== e.name); log('dropHalls', e.name, e); } }
  for (const e of entries(C.dropLandmarks)) if (ok('dropLandmarks', e?.key)) { skip.add(e.key); log('dropLandmarks', e.key, e); }
  for (const [id, e] of mapEntries(C.areas)) { const a = G.areas?.find(a => a.id === id); if (!a || !ok('areas', id)) continue; if (e.drop) G.areas = G.areas.filter(q => q !== a);
   else { a.ring = e.ring.map(p => [r2(p[0]), r2(p[1])]); if (a.triangles?.length) a.triangles = THREE.ShapeUtils.triangulateShape(a.ring.map(p => new THREE.Vector2(...p)), []).map(t => t.map(i => a.ring[i])); a.source = e.why; } log('areas', id, e); }
  entries(C.ground).forEach((e, i) => {
   if (!e || typeof e !== 'object' || !ok('ground', i)) return;
   ground.push({...e, temple: m.name}); log('ground', e.kind, e);
  });
  for (const e of entries(C.courts)) if (ok('courts', e?.id) && !ringProblem(e.polygon)) { courts.push({...e, temple: m.name}); log('courts', e.id, e); }
  for (const [n, text] of mapEntries(C.modelNotes)) { const p = G.places.find(p => p.n === n); if (p && ok('modelNotes', n)) { p.modelNote = text; applied.push({temple: m.name, kind: 'modelNotes', target: n}); } } }
 return {claims, skip, applied, problems, ground, courts}; }

// Moved and added buildings stand on the ground where they now are: the 70th percentile of the ground at the ring's
// points, the rule the map data uses. height(x, z): the terrain's true elevation (app.js: before the relief exaggeration).
export function rebaseBuildings(G, height) { for (const b of G.buildings) { if (!b._rebase) continue; const hs = b.ring.map(p => height(p[0], p[1])).sort((a, c) => a - c); b.base = r2(hs[Math.floor((hs.length - 1) * .7)]); delete b._rebase; } }

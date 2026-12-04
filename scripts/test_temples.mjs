// Tests for the temple modules and their kit (site/temples/). Run with sh scripts/test_temples.sh (from anywhere).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import {checkpointTerrain, createCheckpointSite} from '../site/entrance-checkpoint.js';

// a canvas that accepts every drawing call (no pixels): the kit paints plaques and textures
const ctx2d = () => { const p = new Proxy({}, {get: (t, k) => (k in t ? t[k] : (k === 'measureText' ? () => ({width: 10}) : () => p)), set: (t, k, v) => { t[k] = v; return true; }}); return p; };
globalThis.document ??= {createElement: () => ({width: 0, height: 0, getContext: ctx2d})};

const {TEMPLES, BUDGET, Batch, createTemples, createKit, validateModule, ringProblem, ringsOverlap, LANDMARKS, STYLE_FIELDS, applyCorrections} = await import('../site/temples/index.js');
const ROOT = new URL(`file://${process.cwd()}/`); // run from the repository root, as test_temples.sh does
const loadG = () => JSON.parse(fs.readFileSync(new URL('site/data/geodata.json', ROOT), 'utf8'));
const G0 = loadG();
const quiet = {warn: () => {}};

test('malformed ground entries are rejected before applying a polygon', () => {
 const polygon = [[0, 0], [3, 0], [0, 3]];
 const m = {name: '示例', corrections: {ground: [null, {kind: 'grass', polygon},
  {kind: 'grass', polygon, why: 'Confirmed from the survey'}]}};
 const G = {buildings: [], places: []};
 const expected = validateModule(m, G);
 assert.equal(expected.length, 4);
 assert.ok(expected.some(p => p.includes('#1 needs a why')));
 const result = applyCorrections(G, [m], quiet);
 assert.deepEqual(result.problems, expected);
 assert.deepEqual(result.ground, [{...m.corrections.ground[2], temple: m.name}]);
});

test('the checkpoint patch meets the surrounding DEM and shares its edge normals', () => {
 const ground = (x, z) => 100 + .2 * x - .3 * z;
 const site = createCheckpointSite({x: 0, z: 0, model: {kind: 'entrance-checkpoint', front: [1, 1]}}, ground);
 const hillside = new THREE.Vector3(-.2, 1, .3).normalize();
 const material = new THREE.MeshToonMaterial();
 const patch = checkpointTerrain(site, ground, 100, 100, material, (x, z, out) => out.copy(hillside));
 const {position, normal} = patch.geometry.attributes;
 const nx = site.outer.x * 2 + 2, row = site.outer.z + 1;
 const outer = row * (nx + 1), seam = outer + 1;
 const delta = i => position.getY(i) - ground(position.getX(i), position.getZ(i));
 assert.ok(Math.abs(delta(outer) + .22) < 1e-4);
 assert.ok(Math.abs(delta(seam) - .04) < 1e-4);
 assert.ok(new THREE.Vector3().fromBufferAttribute(normal, outer).distanceTo(hillside) < 1e-6);
 assert.ok(new THREE.Vector3().fromBufferAttribute(normal, seam).dot(hillside) > .9999);
});

test('invalid corrections skip only the exact kind and target', () => {
 const G = {buildings: [{id: '1'}, {id: '10'}], places: [{n: '化城寺放生池', x: 0, z: 0}]};
 const m = {name: '示例', corrections: {
  movePlaces: {'化城寺': {to: [1, 2]}, '化城寺放生池': {to: [3, 4], why: 'This coordinate is verified.'}},
  restyle: {'1': {roofColor: '#ffffff', why: 'This roof is verified.'}, '10': {wallColor: '#ccbb88'}},
 }};
 const expected = [
  '示例: restyle: needs a why for 10',
  '示例: movePlaces: no place 化城寺', '示例: movePlaces: needs a why for 化城寺',
 ];
 assert.deepEqual(validateModule(m, G), expected);
 assert.deepEqual(applyCorrections(G, [m], quiet).problems, expected);
 assert.deepEqual([G.places[0].x, G.places[0].z], [3, 4]);
 assert.equal(G.buildings[0].roofColor, '#ffffff');
 assert.equal(G.buildings[1].wallColor, undefined);
});

test('Batch shares planar corners while preserving the flat normals and UVs of a warped quad', () => {
 const a = [0, 0, 0], b = [1, 0, 0], c = [1, 1, 0], uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
 const plain = new Batch(), warped = new Batch(), expected = new Batch(), d = [0, 1, 1];
 plain.quad(a, b, c, [0, 1, 0], '#884422', uv, 7);
 warped.quad(a, b, c, d, '#884422', uv, 7);
 expected.tri(a, b, c, '#884422', uv.slice(0, 3), 7);
 expected.tri(a, c, d, '#884422', [uv[0], uv[2], uv[3]], 7);
 const mesh = batch => batch.mesh(new THREE.MeshToonMaterial(), new THREE.Group()).geometry;
 const planarGeometry = mesh(plain), warpedGeometry = mesh(warped), expectedGeometry = mesh(expected);
 assert.equal(planarGeometry.attributes.position.count, 4);
 assert.deepEqual(Array.from(planarGeometry.index.array), [0, 1, 2, 0, 2, 3]);
 assert.equal(warpedGeometry.attributes.position.count, 6);
 assert.deepEqual(warped.ids, [7, 7]);
 for (const name of ['position', 'color', 'normal', 'uv']) {
  assert.deepEqual(warpedGeometry.attributes[name].array, expectedGeometry.attributes[name].array);
 }
 const normals = warpedGeometry.attributes.normal.array;
 assert.notDeepEqual(normals.slice(0, 3), normals.slice(9, 12));
 // Shallow roof creases (~2.3 degrees, as on 旃檀禅林 eaves) must also keep flat un-averaged normals.
 const shallow = new Batch();
 shallow.quad(a, b, c, [0, 1, .04], '#884422', uv, 7);
 const shallowGeo = mesh(shallow);
 assert.equal(shallowGeo.attributes.position.count, 6);
 assert.notDeepEqual(shallowGeo.attributes.normal.array.slice(0, 3), shallowGeo.attributes.normal.array.slice(9, 12));
});

test('Batch keeps all triangles, IDs and normalized colors on WebGL1 without uint indices', () => {
 const batch = new Batch(), n = 16_384;
 for (let i = 0; i < n; i++) batch.quad([i, 0, 0], [i + 1, 0, 0], [i + 1, 1, 0], [i, 1, 0], '#884422', null, i);
 assert.equal(batch.p.length / 3, 65_536);
 const saved = Batch.allowUint32;
 try {
  Batch.allowUint32 = false;
  const mesh = batch.mesh(new THREE.MeshToonMaterial(), new THREE.Group()), g = mesh.geometry;
  assert.equal(g.index, null);
  assert.equal(g.attributes.position.count, n * 6);
  assert.equal(g.attributes.color.count, n * 6);
  assert.ok(g.attributes.color.normalized && g.attributes.color.array instanceof Uint8Array);
  assert.ok(g.attributes.normal.array.every(Number.isFinite));
  assert.deepEqual(Array.from(g.attributes.position.array.slice(-9)), [n - 1, 0, 0, n, 1, 0, n - 1, 1, 0]);
  assert.equal(mesh.userData.triangleIds.length, n * 2);
  assert.deepEqual(mesh.userData.triangleIds.slice(-2), [n - 1, n - 1]);
 } finally { Batch.allowUint32 = saved; }
});

// ---- the modules' data corrections ----
test('every module has a name and only known correction fields, each pointing at something that exists', () => {
 assert.ok(TEMPLES.length >= 7);
 const names = TEMPLES.map(m => m.name);
 assert.deepEqual(names.slice(0, 7), ['化城寺', '肉身宝殿', '祇园寺', '百岁宫', '东崖禅寺', '天台禅寺', '甘露寺']); assert.equal(new Set(names).size, names.length);
 for (const n of names) assert.ok(G0.places.some(p => p.n === n), `place ${n} exists`);
 // validated in order, against the data as the earlier modules leave it (as app.js applies them)
 const G = loadG();
 for (const m of TEMPLES) { const P = validateModule(m, G); assert.deepEqual(P, [], `${m.name}: ${P.join('; ')}`); applyCorrections(G, [m], quiet); }
});

test('rings of added and moved buildings are simple, open (not repeating the first point) and at least 1 m²', () => {
 for (const m of TEMPLES) { const C = m.corrections || {};
  for (const b of C.addBuildings || []) assert.equal(ringProblem(b.ring), '', `${m.name} ${b.id}`);
  for (const [id, e] of Object.entries(C.moveBuildings || {})) if (e.ring) assert.equal(ringProblem(e.ring), '', `${m.name} ${id}`); }
 // and the checker itself catches the mistakes it is there for
 assert.match(ringProblem([[0, 0], [10, 0], [10, 10], [0, 0]]), /repeat/);
 assert.match(ringProblem([[0, 0], [10, 10], [10, 0], [0, 10]]), /cross/);
 assert.match(ringProblem([[0, 0], [10, 0]]), /3 or more/);
 assert.match(ringProblem([[0, 0], [.5, 0], [.5, .5]]), /less than 1/);
 assert.equal(ringProblem([[0, 0], [10, 0], [10, 6], [0, 6]]), '');
});

test('no module adds a building over another module\'s added or moved buildings', () => {
 const rings = []; for (const m of TEMPLES) { const C = m.corrections || {};
  for (const b of C.addBuildings || []) rings.push([m.name, b.id, b.ring]);
  for (const [id, e] of Object.entries(C.moveBuildings || {})) { const b = G0.buildings.find(q => q.id === id); if (!b) continue; const r = e.ring || b.ring.map(p => e.by ? [p[0] + e.by[0], p[1] + e.by[1]] : [p[0] + e.to[0] - b.rectCenter[0], p[1] + e.to[1] - b.rectCenter[1]]); rings.push([m.name, id, r]); } }
 for (let i = 0; i < rings.length; i++) for (let j = i + 1; j < rings.length; j++) if (rings[i][0] !== rings[j][0]) assert.ok(!ringsOverlap(rings[i][2], rings[j][2]), `${rings[i][1]} (${rings[i][0]}) overlaps ${rings[j][1]} (${rings[j][0]})`);
 assert.ok(ringsOverlap([[0, 0], [4, 0], [4, 4], [0, 4]], [[2, 2], [6, 2], [6, 6], [2, 6]]) && !ringsOverlap([[0, 0], [4, 0], [4, 4], [0, 4]], [[5, 5], [6, 5], [6, 6]]));
});

test('化城寺 module reproduces the two corrections app.js made inline before', () => {
 const G = loadG(), t = createTemples(G, TEMPLES);
 assert.ok(G0.buildings.some(b => b.id === 'overture-d74ded60-e71b-455c-8780-4703e39030ff'));
 assert.ok(!G.buildings.some(b => b.id === 'overture-d74ded60-e71b-455c-8780-4703e39030ff'), 'the roofprint house on 化城广场 is dropped');
 const p = G.places.find(p => p.n === '娘娘塔');
 assert.equal(p.x, -1326.3); assert.equal(p.z, 173.2); assert.equal(p.quality, 'user_confirmed');
 assert.deepEqual([p.previousPosition.x, p.previousPosition.z], [-1349.3, 183.9], 'the listing point is kept as the previous position');
 assert.ok(Math.abs(p.lon - (G.geo.origin.lon + p.x / G.geo.kx)) < 1e-6 && Math.abs(p.lat - (G.geo.origin.lat - p.z / G.geo.ky)) < 1e-6, 'lon/lat follow the move');
 assert.equal(G.buildings.length, G0.buildings.length - TEMPLES.reduce((s, m) => s + (m.corrections?.dropBuildings?.length || 0), 0) + TEMPLES.reduce((s, m) => s + (m.corrections?.addBuildings?.length || 0), 0));
 assert.deepEqual(t.problems, []);
});

test('corrections: bad entries are reported and skipped, good ones applied; added buildings get every field the renderer reads', () => {
 const G = loadG(), id = G.buildings.find(b => b.kind === 'house').id;
 const bad = {name: 'test', corrections: {dropBuildings: [{id: 'no-such-id', why: 'testing a missing id'}], restyle: {[id]: {wallColor: '#ff0000', colour: 'x', why: 'testing an unknown field'}},
  addBuildings: [{id: 'temple-test-hall', ring: [[0, 0], [20, 0], [20, 12], [0, 12]], wallColor: '#D8A035', roofColor: '#D9A93A', facing: 180, why: 'testing an added hall'}, {id: 'temple-bad', ring: [[0, 0], [10, 10], [10, 0], [0, 10]], why: 'a ring crossing itself'}],
  movePlaces: {'化城寺': {to: [1, 2], why: 'short'}}, dropLandmarks: [{key: 'nope', why: 'unknown landmark key'}], claims: [{id, why: 'testing a claim'}]}};
 const P = validateModule(bad, G); for (const re of [/no building no-such-id/, /colour/, /temple-bad.*cross/, /movePlaces: needs a why/, /unknown key nope/]) assert.ok(P.some(p => re.test(p)), `reports ${re}: ${P.join(' | ')}`);
 const r = applyCorrections(G, [bad], quiet); assert.ok(r.problems.length >= 5);
 assert.ok(r.claims.has(id)); assert.ok(!G.buildings.some(b => b.id === 'temple-bad')); assert.equal(G.buildings.find(b => b.id === id).wallColor, G0.buildings.find(b => b.id === id).wallColor, 'a restyle with a bad field is skipped whole');
 const b = G.buildings.find(b => b.id === 'temple-test-hall'); assert.ok(b);
 for (const k of ['osmId', 'ring', 'holes', 'roofTriangles', 'center', 'rectCenter', 'axis', 'width', 'depth', 'area', 'base', 'wallHeight', 'levels', 'roofRise', 'roofColor', 'wallColor', 'front', 'frontDist', 'hip', 'style', 'kind']) assert.ok(b[k] !== undefined, k);
 assert.equal(b.width, 20); assert.equal(b.depth, 12); assert.equal(b.area, 240); assert.deepEqual(b.rectCenter, [10, 6]);
 assert.ok(Number.isInteger(b.osmId) && !G.buildings.some(q => q !== b && q.osmId === b.osmId));
 const tri = b.roofTriangles.reduce((s, t) => s + Math.abs((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0])) / 2, 0); assert.ok(Math.abs(tri - 240) < .5, 'roof triangles cover the ring');
 const e = b.ring[b.front], f = b.ring[(b.front + 1) % 4]; assert.equal(e[1], f[1]); assert.equal(e[1], 12, 'front: the edge facing south');
 const t = createTemples(G, [bad]); t.rebase((x, z) => 100 + x * .1); assert.ok(Math.abs(b.base - 102) < .01, 'base: 70th percentile of the ground at the ring');
 assert.ok(Object.keys(LANDMARKS).length === 7 && STYLE_FIELDS.includes('wallColor'));
});

test('a module that throws in build() is reported and the others still build', () => {
 const kit = makeKit(), seen = [], errors = []; const orig = console.error; console.error = (...a) => errors.push(a.join(' '));
 try { createTemples(loadG(), [{name: 'a', corrections: {}, build() { throw new Error('boom'); }}, {name: 'b', corrections: {}, build(k) { seen.push(k.hall({at: [0, 0]}).triangles); }}]).build(kit); }
 finally { console.error = orig; }
 assert.equal(seen.length, 1); assert.ok(errors.some(e => /a\.build\(\) failed/.test(e)));
});

// ---- the kit ----
const tilted = (x, z) => 100 + .06 * x - .04 * z + .3 * Math.sin(x / 7);
function makeKit(o = {}) { const near = [], mid = [], cuts = [];
 const kit = createKit({material: (c, more = {}) => new THREE.MeshLambertMaterial({color: c, ...Object.fromEntries(Object.entries(more).filter(([k]) => !['roughness', 'metalness'].includes(k)))}), heightAt: tilted, groundAt: tilted, near, mid, cutGround: r => cuts.push(r), cutInset: .13, ...o});
 kit._near = near; kit._cuts = cuts; return kit; }
const finiteGroup = g => { let ok = true, n = 0; g.traverse(m => { if (!m.isMesh) return; const a = m.geometry.attributes.position.array; n += a.length; for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i])) ok = false; const uv = m.geometry.attributes.uv?.array; if (uv) for (let i = 0; i < uv.length; i++) if (!Number.isFinite(uv[i])) ok = false; }); return ok && n > 0; };
// [builder, parameters, triangle bound (desktop)]. The bounds are the ones the contract in index.js states.
const CASES = [
 ['hall', {at: [0, 0]}, 1200], ['hall', {at: [0, 0], width: 40, depth: 30, eaves: 2, porch: 'gallery', plaques: [{text: '大雄寶殿'}, {text: '東南第一山', y: 3}], lanterns: 6, finial: 'spike', upperLattice: '#3a2a20', roofEdge: 'yellowGlaze', windows: {shape: 'round', count: 4, front: 2}}, 3600],
 ['hall', {at: [0, 0], width: 6, depth: 4, porch: 'none', roof: 'gable', columns: false, doors: {count: 1, shape: 'arch'}, podium: 3}, 600], ['hall', {at: [0, 0], width: 20, depth: 14, eaves: 2, roof: 'hip', porch: 'front', windows: {shape: 'arch'}}, 2000],
 ['gateTower', {at: [0, 0]}, 1500], ['gateTower', {at: [0, 0], width: 30, depth: 12, storeys: 5, roofs: 3, doors: 3, plaque: {text: '祇園禪寺'}}, 2000], ['gateTower', {at: [0, 0], width: 4, depth: 3, storeys: 1, roofs: 1, towerWidth: 4}, 800],
 ['pavilion', {at: [0, 0]}, 500], ['pavilion', {at: [0, 0], plan: 'hex', tiers: 2, size: 8, deck: {height: 6}, plaque: {text: '東崖禪寺'}}, 1400], ['pavilion', {at: [0, 0], plan: 'round', size: 2}, 800], ['pavilion', {at: [0, 0], plan: 'oct', tiers: 2}, 1300],
 ['stair', {top: [0, 0], foot: [0, 12]}, 900], ['stair', {top: [0, 0], foot: [0, 40], topY: 112, width: 14, flights: 3, ramp: 1.2, landings: 4, lions: 'both', cheeks: 'balustrade', railEdge: '#b8332a', topLanding: 3, footLanding: 2}, 4000],
 ['stair', {top: [0, 0], foot: [3, 4], topY: 99, footY: 99.5, width: 1.2, cheeks: 'none'}, 200],
 ['wall', {path: [[0, 0], [12, 0]]}, 200], ['wall', {path: [[0, 0], [30, 0], [30, 30], [0, 30]], closed: true, kind: 'stone', pattern: 'rubble', tiers: [{height: 3}, {height: 3, setback: 1}, {height: 2}], balustrade: {edge: '#b8332a'}, gates: [{at: 15, width: 3.4, height: 4, plaque: {text: '中天世界'}}]}, 4200],
 ['wall', {path: [[0, 0], [40, 0]], height: 4.5, windows: {every: 4}, gates: [{at: 10, width: 2.6, height: 3.4, plaque: {text: '甘露寺'}}, {at: 30}]}, 900],
 ['terrace', {polygon: [[0, 0], [10, 0], [10, 8], [0, 8]]}, 300], ['terrace', {polygon: [[0, 0], [30, 0], [30, 20], [15, 20], [15, 30], [0, 30]], height: 2, balustrade: {edge: '#b8332a'}, openEdges: [0]}, 2600],
 ['plaque', {at: [0, 0], text: '天台禅寺'}, 20], ['plaque', {at: [0, 0], text: '東南第一山', vertical: true, width: .8}, 20], ['plaque', {at: [0, 0], text: '金', shape: 'round', width: 1, height: 1}, 20],
 ['couplets', {at: [0, 0], texts: ['地獄未空誓不成佛', '眾生度盡方證菩提']}, 10], ['lanterns', {at: [0, 0], count: 8}, 1300], ['flagpole', {at: [0, 0]}, 120], ['flagpole', {at: [0, 0], pennant: true, height: 20}, 120],
 ['court', {polygon: [[0, 0], [20, 0], [20, 14], [0, 14]], balustrade: {}, gaps: [{at: [10, 0], width: 4}]}, 900], ['court', {polygon: [[0, 0], [8, 0], [8, 6], [0, 6]], y: 110}, 200],
 ['pool', {at: [0, 0], radius: 5, balustrade: {}}, 900], ['pool', {polygon: [[0, 0], [8, 0], [8, 5], [0, 5]], level: 95}, 120],
 ['block', {at: [0, 0]}, 700], ['block', {at: [0, 0], width: 70, depth: 12, storeys: [5, 5, 4], drive: 0}, 1700],
 ['wall', {path: [[0, 0], [16, 0]], kind: 'stone', height: 7, gates: [{at: 8, width: 3.4, height: 3.2, base: 2.5}]}, 300],
 ['rock', {at: [0, 0]}, 100], ['rock', {at: [0, 0], kind: 'slab', size: [12, 3, 6], inscription: {text: '非人间'}}, 100], ['lion', {at: [0, 0]}, 140]];

test('every builder runs with defaults and extremes: finite geometry, within its triangle bound, small parts in the near list', () => {
 for (const low of [false, true]) { const kit = makeKit({lowPower: low}), T = kit.scope('test');
  for (const [b, o, bound] of CASES) { const r = T[b](structuredClone(o));
   assert.ok(r.group && finiteGroup(r.group), `${b} ${JSON.stringify(o)} builds finite geometry`);
   assert.ok(r.triangles > 0 && r.triangles <= bound, `${b} ${JSON.stringify(o)}${low ? ' (lowPower)' : ''}: ${r.triangles} triangles, bound ${bound}`); }
  assert.ok(kit._near.length > 5, 'plaques, lanterns, lions and rails are registered as near detail');
  for (const g of kit._near) assert.ok(g.isObject3D); }
});

test('phone shapes are lighter than desktop ones', () => {
 const d = makeKit().scope('d'), p = makeKit({lowPower: true}).scope('p');
 for (const [b, o] of [['hall', {at: [0, 0], eaves: 2}], ['pavilion', {at: [0, 0], tiers: 2}], ['gateTower', {at: [0, 0]}]]) assert.ok(p[b](o).triangles < d[b](o).triangles, b);
});

test('placement: facing turns the front, footprint fits the mapped rectangle, frame maps local to world', () => {
 const T = makeKit({buildings: G0.buildings}).scope('t');
 for (const [facing, f] of [[0, [0, -1]], [90, [1, 0]], [180, [0, 1]], [270, [-1, 0]]]) { const h = T.hall({at: [10, 20], facing, width: 12, depth: 8}); const [x, z] = h.frame.at(0, 5); assert.ok(Math.abs(x - (10 + 5 * f[0])) < 1e-9 && Math.abs(z - (20 + 5 * f[1])) < 1e-9, `facing ${facing}`); assert.ok(Math.abs(h.frame.facing - facing) < 1e-9); }
 const b = G0.buildings.find(b => b.id === 'osm-way-609990014'), h = T.hall({footprint: b.id});
 assert.deepEqual(h.frame.centre, b.rectCenter); assert.equal(h.frame.width, b.width); assert.equal(h.group.position.y, b.base);
 const h2 = T.hall({footprint: b.id, facing: Math.atan2(b.axis[0], -b.axis[1]) * 180 / Math.PI}); assert.equal(h2.frame.width, b.depth, 'facing along the long axis: the width is the short side');
 assert.throws(() => T.hall({}), /at: \[x, z\] or footprint/); assert.throws(() => T.hall({footprint: 'nope'}), /not in the map data/);
});

test('stair: surface() follows the steps, walkers get a walkway, the ground is cut under it', () => {
 const kit = makeKit(), T = kit.scope('t'), s = T.stair({top: [0, 0], foot: [0, 14], topY: 106, footY: 100, width: 6, flights: 3, ramp: .8, landings: 1});
 assert.equal(kit.walkways.length, 1); assert.equal(kit._cuts.length, 1);
 const y = z => s.surface(0, z); assert.ok(Math.abs(y(.1) - 106) < .25 && Math.abs(y(13.9) - 100) < .25, `ends ${y(.1)} ${y(13.9)}`);
 let prev = 1e9; for (let z = .1; z < 14; z += .2) { const v = y(z); assert.ok(Number.isFinite(v) && v <= prev + 1e-9); prev = v; }
 assert.equal(s.surface(20, 5), null); assert.equal(kit.surface(0, 7), s.surface(0, 7));
 assert.ok(s.info.risers >= 36 && s.info.runs === 2);
});

test('budget: the constants the contract states', () => { assert.deepEqual(BUDGET, {desktop: 4000, phone: 2000, nearDistance: 560}); });

test('app.js knows only site/temples/index.js and applies the corrections before anything is built', () => {
 const app = fs.readFileSync(new URL('site/app.js', ROOT), 'utf8');
 assert.ok(/from '\.\/temples\/index\.js'/.test(app) && !/from '\.\/temples\/(?!index)/.test(app));
 const at = s => { const i = app.indexOf(s); assert.ok(i > 0, s); return i; };
 assert.ok(at('const temples=createTemples(G);') < at('augmentPlaces(G);') && at('augmentPlaces(G);') < at('const inTown='));
 assert.ok(at('temples.rebase(rawHeight)') < at('const EXAG=1.6'), 'rebase in true elevation, before the exaggeration');
 assert.ok(at('temples.plan(kit)') < at('function roadAt(') && at('temples.build(kit)') > at('laidRoads=[]'));
 assert.ok(!app.includes('overture-d74ded60'), 'the 化城寺 corrections live in site/temples/huacheng.js');
});

test('v2 roofs: a full roof near (mid group), the v1 roof far (far group, hidden until the map shows it, not counted)', () => {
 const far = [], mid = [], kit = makeKit({far, mid}), T = kit.scope('t');
 const triangles = geometry => (geometry.index?.count ?? geometry.attributes.position.count) / 3;
 for (const [b, o] of [['hall', {at: [0, 0], eaves: 2}], ['hall', {at: [0, 0]}], ['gateTower', {at: [0, 0]}], ['pavilion', {at: [0, 0], tiers: 2}]]) { const r = T[b](o);
  const m = r.group.children.find(c => c.userData.lod === 'mid'), f = r.group.children.find(c => c.userData.lod === 'far');
  assert.ok(m && f && mid.includes(m) && far.includes(f) && !f.visible, b);
  let nf = 0; f.traverse(q => { if (q.isMesh) nf += triangles(q.geometry); }); let all = 0; r.group.traverse(q => { if (q.isMesh) all += triangles(q.geometry); });
  assert.equal(r.triangles, all - nf, `${b}: the far stand-in is not counted`); }
 // the double-eave hall's upper roof is clearly smaller than the lower and a band of wall shows between them
 const h = T.hall({at: [0, 0], width: 20, depth: 16, eaves: 2, height: 9}), box = new THREE.Box3();
 assert.ok(h.eave - h.group.position.y >= 9 && h.ridge > h.eave, 'upper eave raised to leave a band of wall above the lower roof');
});

test('court: level inside, builders and levelAt see it; data courts are known before anything is built', () => {
 const kit = makeKit({courts: [{id: 'c1', polygon: [[100, 100], [120, 100], [120, 120], [100, 120]], y: 105}]});
 assert.equal(kit.heightAt(110, 110), 105); assert.equal(kit.levelAt(110, 110), 105); assert.notEqual(kit.heightAt(90, 90), 105);
 const T = kit.scope('t'), c = T.court({polygon: [[0, 0], [20, 0], [20, 14], [0, 14]], height: 1}); assert.ok(Math.abs(kit.heightAt(10, 7) - c.y) < 1e-9 && kit._cuts.length === 1);
 const hl = T.hall({at: [10, 7], width: 8, depth: 6}); assert.ok(Math.abs(hl.group.position.y - c.y) < 1e-9, 'a hall on a court stands on its level');
 const p = T.pool({at: [50, 50], radius: 4}); assert.ok(p.level < Math.min(...p.ring.map(q => tilted(...q))));
});

test('court surface extends over retaining coping and leaves raised cut banks at terrain height', () => {
 const heightAt = x => 100 + x, kit = makeKit({heightAt, groundAt: heightAt});
 const c = kit.scope('t').court({polygon: [[0, 0], [20, 0], [20, 14], [0, 14]], y: 110, wallThickness: .5});
 const floor = c.y + .02;
 for (const [x, z] of [[19, 7], [-.64, 7]]) {
  assert.equal(c.surface(x, z), floor);
  assert.equal(kit.surface(x, z), floor);
  assert.equal(kit.levelAt(x, z), floor);
 }
 for (const [x, z] of [[20.4, 7], [10.02, -.4], [-.66, 7]]) {
  assert.equal(c.surface(x, z), null);
  assert.equal(kit.surface(x, z), null);
  assert.equal(kit.levelAt(x, z), null);
 }
});

test('ground and courts corrections are validated and handed to app.js', () => {
 const G = loadG(), m = {name: 'g', corrections: {ground: [{polygon: [[0, 0], [10, 0], [10, 10]], kind: 'rock', why: 'testing the rock paint'}, {polygon: [[0, 0], [10, 0], [10, 10]], kind: 'lava', why: 'not a kind'}],
  courts: [{id: 'cx', polygon: [[0, 0], [10, 0], [10, 10], [0, 10]], why: 'testing a court'}]}};
 const P = validateModule(m, G); assert.ok(P.some(p => /lava/.test(p)) && P.length === 1, P.join(' | '));
 const t = createTemples(G, [m]); assert.equal(t.ground.length, 1); const c = t.resolveCourts(() => 50); assert.equal(c.list[0].y, 50); assert.equal(c.levelAt(5, 5), 50); assert.equal(c.levelAt(50, 50), null);
});

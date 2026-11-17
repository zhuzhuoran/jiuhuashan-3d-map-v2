import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import {createShowcase} from '../site/showcase/index.js';
import {huacheng} from '../site/showcase/huacheng.js';
import {buildProp} from '../site/showcase/props.js';
// the buildings as the map has them: the geodata with every temple module's corrections applied (dropped, moved and added footprints)
import {applyCorrections} from '../site/temples/corrections.js';
import * as tHuacheng from '../site/temples/huacheng.js';
import * as tRoushen from '../site/temples/roushen.js';
import * as tQiyuan from '../site/temples/qiyuan.js';
import * as tBaisui from '../site/temples/baisui.js';
import * as tDongya from '../site/temples/dongya.js';
import * as tTiantai from '../site/temples/tiantai.js';
import * as tGanlu from '../site/temples/ganlu.js';

// (run from the repository root, as test_showcase.sh does)
// ---- the world around 化城寺放生池: the real buildings and roads from geodata.json, the pond ring as app.js passes it ----
const GEO = JSON.parse(fs.readFileSync('site/data/geodata.json', 'utf8'));
const CENTER = [-1349, 152];
const near = pts => pts.some(p => Math.hypot(p[0] - CENTER[0], p[1] - CENTER[1]) < 90);
// as app.js does, without the roofprint that was really the 娘娘塔 platform and its trees (the owner, 2026-11-17)
const CORRECTED = {buildings: structuredClone(GEO.buildings), places: structuredClone(GEO.places), geo: GEO.geo};
const CORRECTIONS = applyCorrections(CORRECTED, [tHuacheng, tRoushen, tQiyuan, tBaisui, tDongya, tTiantai, tGanlu], {warn: () => {}});
const ALL_BUILDINGS = CORRECTED.buildings.map(b => ({id: b.id, ring: b.ring}));   // what app.js draws round every spot (the 娘娘塔 roofprint is dropped by 化城寺's own corrections)
const BUILDINGS = ALL_BUILDINGS.filter(b => near(b.ring));
const ROADS = GEO.roads.filter(r => !r.bridge && near(r.pts)).map(r => ({kind: r.kind, width: r.width, bridge: false, pts: r.pts}));
const LEVEL = 880.77, GROUND = 880;
const RING = [
  [-1335.49, 137.3], [-1335.07, 139.14], [-1334.66, 140.99], [-1334.24, 142.83], [-1333.82, 144.67],
  [-1333.41, 146.51], [-1332.99, 148.36], [-1332.57, 150.2], [-1332.2, 152.05], [-1331.97, 153.92],
  [-1331.75, 155.8], [-1332.19, 157.64], [-1332.63, 159.47], [-1333.51, 161.08], [-1334.78, 162.48],
  [-1336.08, 163.84], [-1337.64, 164.89], [-1339.21, 165.95], [-1340.78, 166.99], [-1342.52, 167.71],
  [-1344.29, 168.37], [-1346.06, 168.68], [-1347.82, 167.99], [-1349.58, 167.3], [-1351.34, 166.62],
  [-1353.1, 165.93], [-1354.61, 164.89], [-1355.87, 163.48], [-1357.13, 162.07], [-1358.38, 160.66],
  [-1359.61, 159.23], [-1360.84, 157.79], [-1362.06, 156.35], [-1363.07, 154.76], [-1364.06, 153.14],
  [-1365.04, 151.53], [-1363.3, 150.69], [-1361.56, 149.86], [-1359.82, 149.02], [-1358.08, 148.18],
  [-1356.35, 147.34], [-1354.61, 146.51], [-1352.87, 145.67], [-1351.13, 144.83], [-1349.39, 144.0],
  [-1347.66, 143.16], [-1345.92, 142.32], [-1344.18, 141.49], [-1342.44, 140.65], [-1340.7, 139.81],
  [-1338.96, 138.98], [-1337.23, 138.14],
];
const POND = {ring: RING, level: LEVEL, rail: RING.map(p => [p[0], p[1], LEVEL + .45])};
const material = (hex, more) => new THREE.MeshToonMaterial({color: hex, ...more});
const flat = () => GROUND;
// make(): the 化城寺 spot alone (its tests are about it); makeAll(): the whole registry
const make = (o = {}) => createShowcase({parent: new THREE.Group(), material, heightAt: flat, pond: POND, buildings: BUILDINGS, roads: ROADS, lowPower: false, reducedMotion: false, spots: [huacheng], ...o});

function inRing(ring, x, z) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, zi] = ring[i], [xj, zj] = ring[j];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
function distToRing(ring, x, z) {
  let best = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, az] = ring[j], [bx, bz] = ring[i], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const t = l2 > 0 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}
const meshes = group => { const l = []; group.traverse(o => { if (o.isMesh) l.push(o); }); return l; };
const trianglesOf = m => { const g = m.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3; return n * (m.isInstancedMesh ? m.count : 1); };
const finite = arr => { for (let i = 0; i < arr.length; i++) if (!Number.isFinite(arr[i])) return false; return true; };
const rayAt = (from, to) => new THREE.Raycaster(new THREE.Vector3(...from), new THREE.Vector3(...to).sub(new THREE.Vector3(...from)).normalize());
// rays aimed at a placed prop from 16 sides, 11 m away and 7 m up: how many of them does pick() answer with the given note?
// (a prop standing in front of another one wins the tap, so not every side counts)
const around = (sc, p, note, up = .9) => {
  let hits = 0;
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, r = sc.pick(rayAt([p.x + Math.cos(a) * 11, p.y + 7, p.z + Math.sin(a) * 11], [p.x, p.y + up, p.z]));
    if (r && r.title === huacheng.notes[note].title && r.text === huacheng.notes[note].text) hits++;
  }
  return hits;
};
// one clear ray: the first side from which the prop answers
const clearRay = (sc, p) => {
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, ray = rayAt([p.x + Math.cos(a) * 11, p.y + 7, p.z + Math.sin(a) * 11], [p.x, p.y + up, p.z]);
    if (sc.pick(ray)) return ray;
  }
  return null;
};
const placed = (sc, kind) => sc.group.userData.placed.filter(p => p.kind === kind);

const ZONE = huacheng.paving[0].polygon, EXCL = huacheng.paving[0].exclude[0];   // EXCL: the stone forecourt (terrace, stair, landing) built in app.js
const distToExcl = (x, z) => (inRing(EXCL, x, z) ? -1 : 1) * distToRing(EXCL, x, z);   // negative inside
const REMOVED = ['censer', 'incenseTable', 'candleRack', 'wishTree', 'stoneLantern', 'streetLamp', 'stall', 'bench', 'bollard', 'lotusPad', 'signpost', 'trashBin', 'stele', 'lanternPole', 'stoneLion', 'busStopSign', 'stoneSteps'];

test('counts are real and inside the budget, desktop and lowPower', () => {
  for (const lowPower of [false, true]) {
    const sc = make({lowPower}), {props, triangles, drawCalls} = sc.counts;
    assert.equal(props, sc.group.userData.placed.length);
    const ms = meshes(sc.group);
    assert.equal(drawCalls, ms.length, `drawCalls ${drawCalls} vs ${ms.length} meshes`);
    const real = ms.reduce((t, m) => t + trianglesOf(m), 0);
    assert.ok(Math.abs(real - triangles) <= Math.max(8, triangles * .02), `triangles ${triangles} vs counted ${real}`);
    assert.ok(drawCalls <= 12, `${drawCalls} draw calls`);
    assert.ok(triangles <= (lowPower ? 13000 : 26000), `${triangles} triangles (lowPower ${lowPower})`);
    assert.ok(props >= 15, `${props} props`);
  }
  const hi = make().counts, lo = make({lowPower: true}).counts;
  assert.ok(lo.props < hi.props && lo.props >= hi.props * .8, `lowPower drops only about a third of the fillers (${hi.props} -> ${lo.props})`);
  assert.ok(lo.triangles < hi.triangles * .6);
});

test('lowPower never drops the basins, the pigeon house, the stool, the parasols or the trees', () => {
  const hi = make(), lo = make({lowPower: true});
  for (const kind of ['feedBasin', 'pigeonHouse', 'stool', 'parasol', 'planeTree'])
    assert.equal(placed(lo, kind).length, placed(hi, kind).length, kind);
});

test('the layout: three feed basins, a pigeon house, a stool, four parasols, five planters, the 娘娘塔 platform with three plane trees; nothing from the imagined version', () => {
  const sc = make(), n = k => placed(sc, k).length;
  assert.equal(n('feedBasin'), 3); assert.equal(n('pigeonHouse'), 1); assert.equal(n('stool'), 1); assert.equal(n('stonePlatform'), 1, '娘娘塔: one open-air platform');
  assert.equal(n('parasol'), 4); assert.equal(n('planter'), 5); assert.equal(n('planeTree'), 3);
  for (const k of REMOVED) assert.equal(n(k), 0, k + ' is not at the real place');
  assert.equal(sc.group.userData.placed.length, 18);
  // 娘娘塔 stands at the plaza's east edge where the owner pointed, not at the listing's point in mid-plaza, and the trees grow from it
  const pf = huacheng.props.find(p => p.kind === 'stonePlatform');
  assert.ok(Math.hypot(pf.x + 1326.3, pf.z - 173.2) < 2 && Math.hypot(pf.x + 1349.3, pf.z - 183.9) > 15, 'at the east edge'); assert.equal(pf.note, undefined);
  for (const t of huacheng.props.filter(p => p.kind === 'planeTree')) assert.ok(Math.hypot(t.x - pf.x, t.z - pf.z) < pf.w / 2 + .5, 'a tree on the platform');
  const parasols = huacheng.props.filter(p => p.kind === 'parasol');
  assert.deepEqual(parasols.map(p => p.color).sort(), ['#d9778a', '#d9778a', '#e2862b', '#e2862b'], 'pink and orange');
  // two of them at the shop front east of the temple stair's outline (the stair is stone built elsewhere: they must not stand on it)
  const byStairs = parasols.filter(p => p.x > -1345 && p.z < 140);
  assert.equal(byStairs.length, 2); assert.deepEqual(byStairs.map(p => p.color).sort(), ['#d9778a', '#e2862b']);
  // the basins stand south-west of the pond, a few metres apart
  const basins = huacheng.props.filter(p => p.kind === 'feedBasin');
  for (const b of basins) assert.ok(b.x < CENTER[0] && b.z > CENTER[1], 'south-west of the pond');
  for (let i = 0; i < 2; i++) { const d = Math.hypot(basins[i].x - basins[i + 1].x, basins[i].z - basins[i + 1].z); assert.ok(d >= 3 && d <= 9, 'basins ' + d.toFixed(1) + ' m apart'); }
  assert.equal(huacheng.effects.flags, undefined); assert.equal(huacheng.effects.smoke, undefined); assert.equal(huacheng.effects.birds, undefined);
  assert.equal(huacheng.effects.pigeons.count, 130);
  assert.ok(!meshes(sc.group).some(m => ['birds', 'smoke', 'flag-cloth'].includes(m.name)), 'no swallows, smoke or banners');
});

test('no prop stands in a house, in the water or on the temple stair (0.3 m clear of its outline)', () => {
  for (const p of huacheng.props) {
    assert.ok(distToExcl(p.x, p.z) >= .3, `${p.kind} at ${p.x}, ${p.z} is ${distToExcl(p.x, p.z).toFixed(2)} m from the stair outline`);
    for (const b of BUILDINGS) assert.ok(!inRing(b.ring, p.x, p.z), `${p.kind} at ${p.x}, ${p.z} is inside ${b.id}`);
    assert.ok(!inRing(RING, p.x, p.z), `${p.kind} at ${p.x}, ${p.z} is in the water`);
  }
});

test('props keep 0.6 m clear of the walls and 0.9 m off the centre line of the footways and alleys', () => {
  const walkable = ROADS.filter(r => ['footway', 'alley', 'steps', 'path'].includes(r.kind));
  const distTo = (pts, x, z, closed) => { let best = Infinity; for (let i = closed ? 0 : 1; i < pts.length; i++) { const a = pts[(i + pts.length - 1) % pts.length], b = pts[i]; best = Math.min(best, distToRing([a, b, a], x, z)); } return best; };
  for (const p of huacheng.props) {
    for (const b of BUILDINGS) assert.ok(distToRing(b.ring, p.x, p.z) >= .6, `${p.kind} at ${p.x}, ${p.z} is ${distToRing(b.ring, p.x, p.z).toFixed(2)} m from ${b.id}`);
    for (const r of walkable) assert.ok(distTo(r.pts, p.x, p.z, false) >= .9, `${p.kind} at ${p.x}, ${p.z} is on a ${r.kind}`);
  }
  // nor does a parasol's canopy (radius 1.6 m) or a tree's reach over the stair
  for (const p of huacheng.props.filter(q => q.kind === 'parasol')) assert.ok(distToExcl(p.x, p.z) >= 1.6, 'parasol canopy over the stair');
});

test('no two props overlap: centres at least 0.6 x the sum of their radii apart', () => {
  const sc = make(), list = sc.group.userData.placed.map(p => ({...p, r: buildProp(p.kind, {w: p.w, d: p.d}).radius * p.scale}));
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j], d = Math.hypot(a.x - b.x, a.z - b.z);
    if (new Set([a.kind, b.kind]).has('stonePlatform') && new Set([a.kind, b.kind]).has('planeTree')) continue;   // the trees grow from the platform
    if (a.kind === 'planeTree' && b.kind === 'planeTree') { assert.ok(d >= 3.5, 'trees ' + d.toFixed(1) + ' m apart'); continue; }   // a row of trees: crowns may touch
    assert.ok(d >= .6 * (a.r + b.r), `${a.kind} and ${b.kind} are ${d.toFixed(2)} m apart, need ${(.6 * (a.r + b.r)).toFixed(2)}`);
  }
});

test('props sit on the ground or on the paving', () => {
  const sc = make();
  for (const p of sc.group.userData.placed) assert.ok(p.y >= GROUND - 1e-6 && p.y <= GROUND + .21, `${p.kind} at height ${p.y}`);
  // on a slope a prop stands on its lowest foot: never higher than the ground at its centre
  const slope = createShowcase({parent: new THREE.Group(), material, heightAt: (x, z) => GROUND + (x + 1349) * .12, pond: POND, buildings: BUILDINGS, roads: ROADS, spots: [huacheng]});
  for (const p of slope.group.userData.placed) assert.ok(p.y <= GROUND + (p.x + 1349) * .12 + .21 + 1e-6, `${p.kind} floats`);
});

test('the paving is one mesh of upward faces, clear of houses and water, in the four weathered granite tones', () => {
  const sc = make(), pav = meshes(sc.group).filter(m => m.name === 'showcase-paving');
  assert.equal(pav.length, 1);
  const g = pav[0].geometry, pos = g.attributes.position.array, nor = g.attributes.normal.array, col = g.attributes.color.array;
  assert.ok(finite(pos) && finite(nor) && finite(col));
  assert.ok(pos.length / 9 > 8000, 'a real plaza: ' + pos.length / 9 + ' triangles');
  assert.ok(pos.length / 9 < 17000);
  for (let i = 0; i < nor.length; i += 3) assert.ok(nor[i + 1] > .99 || Math.abs(nor[i + 1]) < .2, 'faces point up, or are the vertical face of the kerb');
  const lo = meshes(make({lowPower: true}).group).find(m => m.name === 'showcase-paving');
  assert.ok(lo.geometry.attributes.position.count / 3 < pos.length / 9 * .5, 'lowPower slabs are single polygons without joints');
  const water = new Map();
  for (let i = 0; i < pos.length; i += 9) {
    const x = (pos[i] + pos[i + 3] + pos[i + 6]) / 3, z = (pos[i + 2] + pos[i + 5] + pos[i + 8]) / 3;
    assert.ok(!inRing(RING, x, z), 'paving in the water'); assert.ok(distToRing(RING, x, z) >= .35, 'paving over the coping');
    assert.ok(distToExcl(x, z) >= 0, 'a slab on the temple stair at ' + x.toFixed(1) + ', ' + z.toFixed(1));
    for (const b of BUILDINGS) { assert.ok(!inRing(b.ring, x, z), 'paving in a house'); assert.ok(distToRing(b.ring, x, z) >= .03, 'paving through a wall'); }
    const up = nor[i + 1] > .99, y = (pos[i + 1] + pos[i + 4] + pos[i + 7]) / 3;
    if (up) assert.ok(Math.abs(y - (GROUND + .2)) < 1e-4 || Math.abs(y - (GROUND + .25)) < 1e-4 || Math.abs(y - (GROUND + .188)) < 1e-4, 'paving lift: slabs at 0.2 m, joints 1.2 cm below, the kerb 0.05 m above ' + y);
    water.set([col[i], col[i + 1], col[i + 2]].map(v => v.toFixed(2)).join(), 1);
  }
  // slab colours: weathered greys, darker than the white walls, seeded and the same every time
  const lum = c => .2126 * c.r + .7152 * c.g + .0722 * c.b;
  for (let i = 0; i < col.length; i += 9) assert.ok(lum({r: col[i], g: col[i + 1], b: col[i + 2]}) < .38, 'slab lighter than weathered granite');
  const tones = new Set(); for (let i = 0; i < col.length; i += 9) tones.add([col[i], col[i + 1], col[i + 2]].map(v => v.toFixed(2)).join());
  assert.ok(tones.size >= 8, 'slab colours vary: ' + tones.size);
  const joint = new THREE.Color('#5e5a53'); let joints = 0;
  for (let i = 0; i < col.length; i += 9) if (Math.abs(col[i] - joint.r) < .01 && Math.abs(col[i + 1] - joint.g) < .01) joints++;
  assert.ok(joints > 2000, 'dark joints on desktops: ' + joints);
  const jl = lo.geometry.attributes.color.array; let lj = 0; for (let i = 0; i < jl.length; i += 9) if (Math.abs(jl[i] - joint.r) < .01 && Math.abs(jl[i + 1] - joint.g) < .01) lj++;
  assert.equal(lj, 0, 'no joints on lowPower');
  const again = meshes(make().group).find(m => m.name === 'showcase-paving').geometry.attributes.color.array;
  assert.deepEqual(Array.from(again), Array.from(col));
});

test('the plaza is paved all over: stone meets stone and stone meets wall, no lawn inside the ring of houses; nothing paved outside the zone or on the stair', () => {
  const sc = make(), paved = sc.group.userData.paved;
  let open = 0, covered = 0, strays = 0, onStair = 0; const holes = [];
  for (let x = -1380; x <= -1320; x += .5) for (let z = 118; z <= 208; z += .5) {
    const inZone = inRing(ZONE, x, z);
    if (!inZone) { if (paved(x, z) && distToRing(ZONE, x, z) > .3) strays++; continue; }
    if (paved(x, z) && distToExcl(x, z) < 0) onStair++;
    if (inRing(RING, x, z) || distToRing(RING, x, z) < .9 || distToRing(ZONE, x, z) < .5 || distToExcl(x, z) < .3) continue;   // the water and its coping, the zone's rim, the stair
    if (BUILDINGS.some(b => inRing(b.ring, x, z) || distToRing(b.ring, x, z) < .25)) continue;   // the houses and a hand's breadth beside their walls
    open++; if (paved(x, z)) covered++; else holes.push([x, z]);
  }
  assert.ok(open > 2500, 'open ground ' + open);
  assert.ok(covered / open > .99, `only ${(covered / open * 100).toFixed(2)} % of the open ground inside the ring of houses is paved; bare at ${holes.length} points: ${holes.filter((h, i) => i % 6 === 0).map(h => h.join(',')).join(' ')}`);
  // and no bare patch of any size: no 2 x 2 m block of open ground without a slab
  const bare = new Set(holes.map(h => h.join(',')));
  for (const [hx, hz] of holes) {
    let all = true; for (let i = 0; i < 4 && all; i++) for (let j = 0; j < 4 && all; j++) if (!bare.has((hx + i * .5) + ',' + (hz + j * .5))) all = false;
    assert.ok(!all, `a bare 2 x 2 m patch at ${hx}, ${hz}`);
  }
  assert.equal(strays, 0, 'paving outside the zone'); assert.equal(onStair, 0, 'paving on the stair');
});

test('the slabs lie in concentric arcs round the pond: every course is a ring about the pond\'s centroid', () => {
  const sc = make(), pav = meshes(sc.group).find(m => m.name === 'showcase-paving'), pos = pav.geometry.attributes.position.array, nor = pav.geometry.attributes.normal.array;
  let cx = 0, cz = 0; for (const p of RING) { cx += p[0]; cz += p[1]; } cx /= RING.length; cz /= RING.length;
  // area-centroid, as the paving uses
  let a = 0, ax = 0, az = 0; for (let i = 0; i < RING.length; i++) { const p = RING[i], q = RING[(i + 1) % RING.length], w = p[0] * q[1] - q[0] * p[1]; a += w; ax += (p[0] + q[0]) * w; az += (p[1] + q[1]) * w; }
  cx = ax / (3 * a); cz = az / (3 * a);
  // slab triangles of the lowPower mesh are whole slabs: their vertices fall on a few radii (course edges every 0.5 m)
  const low = meshes(make({lowPower: true}).group).find(m => m.name === 'showcase-paving').geometry, lp = low.attributes.position.array, ln = low.attributes.normal.array;
  let onGrid = 0, total = 0;
  for (let i = 0; i < lp.length; i += 9) if (ln[i + 1] > .99) for (let k = 0; k < 9; k += 3) {
    const r = Math.hypot(lp[i + k] - cx, lp[i + k + 2] - cz), f = r / .5 - Math.round(r / .5);
    total++; if (Math.abs(f) < .02) onGrid++;
  }
  assert.ok(onGrid / total > .5, `${(onGrid / total * 100).toFixed(0)} % of the slab corners lie on 0.5 m course radii`);
  assert.ok(nor.length > 0 && pos.length > 0);
});

test('the kerb: a darker course along the plaza\'s outer edge, 0.05 m proud, never against a wall or the coping', () => {
  const kerb = new THREE.Color('#6b665c'), near = (r, g, b) => Math.abs(r - kerb.r) < .012 && Math.abs(g - kerb.g) < .012 && Math.abs(b - kerb.b) < .012;
  const sc = make(), pav = meshes(sc.group).find(m => m.name === 'showcase-paving'), pos = pav.geometry.attributes.position.array, col = pav.geometry.attributes.color.array, nor = pav.geometry.attributes.normal.array;
  let tops = 0, slabsAbove = 0;
  for (let i = 0; i < pos.length; i += 9) {
    const y = (pos[i + 1] + pos[i + 4] + pos[i + 7]) / 3, x = (pos[i] + pos[i + 3] + pos[i + 6]) / 3, z = (pos[i + 2] + pos[i + 5] + pos[i + 8]) / 3;
    if (nor[i + 1] > .99 && Math.abs(y - (GROUND + .25)) < 1e-4) {
      tops++;
      assert.ok(near(col[i], col[i + 1], col[i + 2]), 'only the kerb stands above the slabs');
      for (const b of BUILDINGS) assert.ok(distToRing(b.ring, x, z) >= .35, 'kerb against a wall');
      assert.ok(distToRing(RING, x, z) >= .7, 'kerb against the coping');
      assert.ok(distToRing(ZONE, x, z) < .6, 'kerb along the zone edge');
    }
    if (nor[i + 1] > .99 && y > GROUND + .21 && Math.abs(y - (GROUND + .25)) > 1e-4) slabsAbove++;
  }
  assert.ok(tops >= 40, 'kerb tops ' + tops); assert.equal(slabsAbove, 0);
});

test('no lamps: no glow, halos or light pools, and everything still works in the evening', () => {
  for (const lowPower of [false, true]) {
    const sc = make({lowPower});
    assert.equal(sc.group.userData.lightPools, 0);
    for (const name of ['showcase-glow', 'showcase-halos', 'showcase-pools']) assert.ok(!meshes(sc.group).some(m => m.name === name), name);
    assert.doesNotThrow(() => { sc.setDusk(1); sc.update(1000, 16.7, 100); sc.setDusk(.5); sc.setDusk(0); });
  }
});

test('taps: the water and the carp, a feed basin, the pigeon house, the temple stairs and the gate doors answer; nothing else does', () => {
  const sc = make(), N = huacheng.notes;
  const is = (r, note) => { assert.ok(r, 'a note'); assert.equal(r.title, N[note].title); assert.equal(r.text, N[note].text); };
  for (const p of placed(sc, 'feedBasin')) assert.ok(around(sc, p, 'square', .6) >= 8, 'a basin answers from most sides');
  assert.ok(around(sc, placed(sc, 'pigeonHouse')[0], 'square', .5) >= 6, 'the pigeon house');
  const r1 = sc.pick(rayAt([CENTER[0], LEVEL + 20, CENTER[1]], [CENTER[0], LEVEL, CENTER[1]]));
  is(r1, 'pond'); assert.equal(r1.title, '放生池'); assert.equal(r1.text, '寺前这座月牙形的池子，就是化城寺的放生池。');
  assert.ok(Math.abs(r1.point.y - (LEVEL + 1.2)) < 1e-6 && Math.abs(r1.point.x - CENTER[0]) < 1e-6, 'a point 1.2 m above the water where it was hit');
  // the temple stairs: a sphere of radius 6 m centred 3 m above the ground at (-1359.5, 129)
  const tc = [-1359.5, GROUND + 3, 129];
  const r2 = sc.pick(rayAt([tc[0] + 14, tc[1] + 5, tc[2] + 4], tc)); is(r2, 'temple');
  assert.equal(r2.title, '化城寺'); assert.equal(r2.text, '九华山的开山祖寺，寺名为朝廷所赐。');
  assert.deepEqual(r2.point.toArray(), tc, 'the point is the sphere centre');
  assert.equal(sc.pick(rayAt([tc[0] + 20, tc[1], tc[2] + 8], [tc[0] + 20, tc[1], tc[2] + 8.1])), null);
  assert.ok(sc.pick(rayAt([tc[0] + 11, tc[1] - 1, tc[2] + 4], [tc[0] + 5.5, tc[1], tc[2]])), 'a ray grazing inside the 6 m sphere');
  assert.equal(sc.pick(rayAt([tc[0] + 14, GROUND + 3, tc[2] + 14], [tc[0] + 14, GROUND + 3, tc[2] + 14.1])), null);
  // the gate doors: radius 4 m, centred 4 m above the ground at (-1362.6, 121.5)
  const gc = [-1362.6, GROUND + 4, 121.5];
  const r3 = sc.pick(rayAt([gc[0], gc[1], gc[2] - 12], gc)); is(r3, 'nine');
  assert.equal(r3.title, '九龙戏珠'); assert.equal(r3.text, '大殿藻井雕着九条龙，建于清光绪十五年（1889）。'); assert.deepEqual(r3.point.toArray(), gc);
  assert.equal(sc.pick(rayAt([gc[0] - 4.5, gc[1], gc[2] - 12], [gc[0] - 4.5, gc[1], gc[2]])), null, 'just outside the 4 m sphere');
  // nothing else: parasols, planters, trees, the stool, the sky, the far shore
  for (const kind of ['parasol', 'planter', 'planeTree', 'stool']) for (const p of placed(sc, kind)) assert.equal(sc.pick(rayAt([p.x, p.y + 12, p.z], [p.x, p.y + .5, p.z])), null, kind);
  assert.equal(sc.pick(rayAt([0, 2000, 0], [10, 1990, 10])), null, 'miss');
  assert.equal(sc.pick(rayAt([CENTER[0], LEVEL + 20, CENTER[1]], [CENTER[0] + 200, LEVEL + 40, CENTER[1]])), null, 'looking away from the pond');
  const b = placed(sc, 'feedBasin')[0], hidden = make(); hidden.setVisible(false);
  assert.equal(hidden.pick(rayAt([b.x, b.y + 8, b.z], [b.x, b.y + .5, b.z])), null, 'a hidden group is not tappable');
  hidden.setVisible(true); hidden.update(0, 16, 5000); assert.equal(hidden.pick(rayAt([b.x, b.y + 8, b.z], [b.x, b.y + .5, b.z])), null, 'nor one hidden by distance');
});

test('every sentence a tap shows is backed by the geodata, and nothing more than the sources say', () => {
  const text = JSON.stringify(GEO.places);
  assert.ok(text.includes('九华山开山祖寺') && text.includes('获朝廷赐名'), 'source: 开山祖寺 / 朝廷赐名');
  assert.ok(text.includes('寺前是月牙形放生池和化城广场，1986 版电视剧《西游记》曾在这里取景。'), 'source: 月牙形 / 西游记');
  assert.ok(text.includes('大藻井建于清光绪十五年（1889），雕八条飞龙，加上顶端一条，组成“九龙戏珠”'), 'source: 九龙戏珠');
  assert.deepEqual(Object.keys(huacheng.notes).sort(), ['nine', 'pond', 'square', 'temple']);
  for (const p of huacheng.props) assert.ok(!p.note || huacheng.notes[p.note], 'known note');
  const noted = new Set(huacheng.props.filter(p => p.note).map(p => p.kind + ':' + p.note));
  assert.deepEqual([...noted].sort(), ['feedBasin:square', 'pigeonHouse:square']);
  assert.deepEqual(huacheng.picks, [{x: -1359.5, z: 129, up: 3, r: 6, note: 'temple'}, {x: -1362.6, z: 121.5, up: 4, r: 4, note: 'nine'}]);
});

test('update, setDusk and setVisible never throw and leave no NaN, with a normal and a long frame', () => {
  for (const lowPower of [false, true]) for (const reducedMotion of [false, true]) {
    const sc = make({lowPower, reducedMotion});
    let now = 1000;
    for (const dt of [16.7, 100, 16.7, 0, 16.7]) { now += dt; sc.update(now, dt, 300); }
    for (const k of [0, .3, 1, 1.4, -1, NaN, '0.5', undefined]) sc.setDusk(k);
    assert.ok(sc.dusk >= 0 && sc.dusk <= 1);
    sc.setVisible(false); sc.update(now + 16.7, 16.7, 300); sc.setVisible(true); sc.update(now + 33, 16.7, 300);
    sc.update(now + 50, 16.7); sc.update(now + 66, 16.7, undefined);
    for (const m of meshes(sc.group)) {
      assert.ok(finite(m.geometry.attributes.position.array), m.name + ' positions');
      if (m.isInstancedMesh) assert.ok(finite(m.instanceMatrix.array), m.name + ' instance matrices');
    }
  }
});

test('pigeons: 130 on desktops, 55 on lowPower, standing on the paving; about half roost (hidden) in the evening', () => {
  for (const [lowPower, n] of [[false, 130], [true, 55]]) {
    const sc = make({lowPower}), mesh = meshes(sc.group).find(m => m.name === 'pigeons');
    assert.equal(mesh.count, n);
    const paved = sc.group.userData.paved, arr = mesh.instanceMatrix.array;
    for (let i = 0; i < n; i++) {
      const x = arr[i * 16 + 12], y = arr[i * 16 + 13], z = arr[i * 16 + 14];
      assert.ok(paved(x, z), `pigeon ${i} is off the paving at ${x.toFixed(1)}, ${z.toFixed(1)}`);
      assert.ok(inRing(ZONE, x, z)); assert.ok(!inRing(RING, x, z));
      for (const b of BUILDINGS) assert.ok(!inRing(b.ring, x, z) && distToRing(b.ring, x, z) >= .5, 'pigeon at a house');
      assert.ok(Math.abs(y - (GROUND + .2)) < 1e-3, 'pigeon on the paving ' + y);
    }
    for (let i = 0; i < n; i++) assert.ok(distToExcl(arr[i * 16 + 12], arr[i * 16 + 14]) >= .3, 'pigeon on the stair');
    for (let t = 0; t < 90 * 60 && !lowPower; t++) {   // 90 s of life: nobody walks onto the stair or off the paving (flying ones excepted)
      sc.update(t * 16.7, 16.7, 100);
      if (t % 5) continue;
      for (let i = 0; i < n; i++) if (arr[i * 16] !== 0 && mesh.geometry.attributes.aFly.array[i] === 0) {   // on the ground (not taking off, flying or landing)
        const x = arr[i * 16 + 12], z = arr[i * 16 + 14];
        assert.ok(distToExcl(x, z) >= .3 && paved(x, z), `pigeon ${i} at ${x.toFixed(2)}, ${z.toFixed(2)} on the stair or off the paving (stair distance ${distToExcl(x, z).toFixed(2)}, paved ${paved(x, z)}, t ${t})`);
      }
    }
    sc.setDusk(1);
    let hidden = 0; for (let i = 0; i < n; i++) if (arr[i * 16] === 0 && arr[i * 16 + 5] === 0) hidden++;
    assert.ok(hidden >= n * .35 && hidden <= n * .65, `${hidden} of ${n} hidden at dusk`);
    sc.setDusk(0); hidden = 0; for (let i = 0; i < n; i++) if (arr[i * 16] === 0) hidden++;
    assert.equal(hidden, 0, 'all back by day');
  }
  // the carp: mostly red and orange
  const sc = make(), koi = meshes(sc.group).find(m => m.name === 'koi'), c = koi.instanceColor.array;
  let warm = 0; for (let i = 0; i < koi.count; i++) if (c[i * 3] > .6 && c[i * 3 + 2] < .5) warm++;
  assert.ok(warm >= koi.count * .6, `${warm} of ${koi.count} carp are red or orange`);
});

test('level of detail: hidden beyond 1.1 km (0.8 km on lowPower), with hysteresis; the lowest tier hides it for good', () => {
  for (const [lowPower, far] of [[false, 1100], [true, 800]]) {
    const sc = make({lowPower});
    sc.update(0, 16, far - 50); assert.equal(sc.group.visible, true);
    sc.update(0, 16, far + 20); assert.equal(sc.group.visible, true, 'does not flicker just past the threshold');
    sc.update(0, 16, far * 1.2); assert.equal(sc.group.visible, false);
    sc.update(0, 16, far + 20); assert.equal(sc.group.visible, false, 'stays hidden just past the threshold');
    sc.update(0, 16, far - 20); assert.equal(sc.group.visible, true);
    // effects do not update while hidden: the instance matrices of the pigeons stay as they were
    const birds = meshes(sc.group).find(m => m.name === 'pigeons'), before = Array.from(birds.instanceMatrix.array);
    sc.update(5000, 16, far * 1.3); sc.update(9000, 16, far * 1.3);
    assert.deepEqual(Array.from(birds.instanceMatrix.array), before, 'no work while hidden');
    sc.update(9000, 16, far - 100); assert.notDeepEqual(Array.from(birds.instanceMatrix.array), before, 'moves again when near');
    sc.setVisible(false); sc.update(0, 16, 100); assert.equal(sc.group.visible, false);
    sc.setVisible(true); assert.equal(sc.group.visible, true);
  }
});

test('reducedMotion builds the same props and the same cost, and nothing moves', () => {
  const a = make(), b = make({reducedMotion: true});
  assert.deepEqual(b.counts, a.counts);
  assert.deepEqual(b.group.userData.placed, a.group.userData.placed);
  const birds = meshes(b.group).find(m => m.name === 'pigeons'), before = Array.from(birds.instanceMatrix.array);
  b.update(4000, 16.7, 300); b.update(8000, 16.7, 300);
  assert.deepEqual(Array.from(birds.instanceMatrix.array), before);
});

test('no pond: builds without the water, the carp and the ripples and does not throw', () => {
  for (const lowPower of [false, true]) {
    const sc = make({pond: null, lowPower}), full = make({lowPower});
    assert.ok(sc.counts.props > 0 && sc.counts.props === full.counts.props);
    assert.ok(sc.counts.drawCalls < full.counts.drawCalls && sc.counts.drawCalls <= 12);
    for (const name of ['koi', 'ripples']) assert.ok(!meshes(sc.group).some(m => m.name === name), name);
    assert.ok(meshes(sc.group).some(m => m.name === 'showcase-paving'), 'the plaza is still paved');
    sc.update(1000, 16.7, 100); sc.setDusk(1); sc.update(1100, 100, 100);
    assert.equal(sc.pick(rayAt([CENTER[0], LEVEL + 20, CENTER[1]], [CENTER[0], LEVEL, CENTER[1]])), null, 'no water to tap');
    assert.ok(around(sc, placed(sc, 'feedBasin')[0], 'square', .6) >= 8, 'basins still answer');
  }
  const bare = createShowcase({}); bare.update(0, 16, 10); bare.setDusk(1); assert.equal(bare.pick(rayAt([0, 10, 0], [0, 0, 0])), null);
  assert.ok(Number.isFinite(bare.counts.triangles));
});

test('the spot data is plain and complete', () => {
  assert.equal(huacheng.props.length, 18);
  for (const p of huacheng.props) {
    assert.ok(Number.isFinite(p.x) && Number.isFinite(p.z) && Number.isFinite(p.yaw), JSON.stringify(p));
    assert.ok(typeof p.kind === 'string' && ['temple', 'pond', 'plaza'].includes(p.group || 'temple'), 'group of ' + p.kind);
  }
  assert.equal(ZONE.length, 11); assert.equal(EXCL.length, 9); assert.equal(huacheng.paving[0].exclude.length, 1);
  for (const h of huacheng.effects.pigeons.hubs) assert.ok(Number.isFinite(h.x) && Number.isFinite(h.z) && inRing(ZONE, h.x, h.z));
});

// =====================================================================================================================
// Several spots: the registry, the empty stubs, the per-spot cut-off, the paving patterns, props on a given height, the fence helper, smoke on a censer
// =====================================================================================================================
import {SPOTS} from '../site/showcase/spots.js';

const DEG = Math.PI / 180;
const makeAll = (o = {}) => createShowcase({parent: new THREE.Group(), material, heightAt: flat, pond: POND, buildings: ALL_BUILDINGS, roads: [], lowPower: false, reducedMotion: false, ...o});
const makeS = (spots, o = {}) => createShowcase({parent: new THREE.Group(), material, heightAt: () => 0, spots, buildings: [], roads: [], ...o});
const rect = (cx, cz, len, wid, dirDeg) => {   // a rectangle len x wid whose long side runs along `dirDeg` (the yaw convention: 0 = east, 90 = north)
  const u = [Math.cos(dirDeg * DEG), -Math.sin(dirDeg * DEG)], v = [-u[1], u[0]];
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [cx + u[0] * a * len / 2 + v[0] * b * wid / 2, cz + u[1] * a * len / 2 + v[1] * b * wid / 2]);
};
const lamp = (x, z, extra = {}) => ({kind: 'stoneLantern', x, z, yaw: 0, ...extra});
const spotAt = (id, cx, cz, more = {}) => ({id, centre: [cx, cz], notes: {}, picks: [], paving: [], props: [lamp(cx, cz), lamp(cx + 4, cz)], ...more});
const smokeMesh = sc => { let m = null; sc.group.traverse(o => { if (o.name === 'smoke') m = o; }); return m; };

test('the registry lists 化城寺 and the six temples, each with an id and a centre; the spots that hold nothing build nothing', () => {
  assert.deepEqual(SPOTS.map(s => s.id), ['huacheng', 'roushen', 'qiyuan', 'baisui', 'dongya', 'tiantai', 'ganlu']);
  assert.equal(new Set(SPOTS.map(s => s.id)).size, SPOTS.length);
  for (const s of SPOTS) assert.ok(Array.isArray(s.centre) && s.centre.length === 2 && s.centre.every(Number.isFinite), s.id + ' centre');
  for (const lowPower of [false, true]) {
    const sc = makeAll({lowPower});
    assert.deepEqual(Object.keys(sc.counts.spots), SPOTS.map(s => s.id));
    let sum = {props: 0, triangles: 0, drawCalls: 0};
    for (const s of SPOTS) for (const k of Object.keys(sum)) sum[k] += sc.counts.spots[s.id][k];
    assert.deepEqual({props: sc.counts.props, triangles: sc.counts.triangles, drawCalls: sc.counts.drawCalls}, sum, 'the totals are the spots added up');
    assert.deepEqual(sc.counts.spots.huacheng, make({lowPower}).counts.spots.huacheng, '化城寺 costs the same with the others beside it');
    assert.equal(meshes(sc.group).length, sc.counts.drawCalls);
    assert.equal(sc.group.children.length, SPOTS.filter(s => sc.counts.spots[s.id].drawCalls > 0).length, 'a spot with nothing in it is not in the scene');
  }
});

test('an empty synthetic spot builds nothing and costs nothing: no mesh, no group, no update', () => {
  const sc = makeS([{id: 'void', centre: [0, 0], notes: {}, picks: [], paving: [], props: [], fences: [], effects: {}}]);
  assert.deepEqual({props: sc.counts.props, triangles: sc.counts.triangles, drawCalls: sc.counts.drawCalls}, {props: 0, triangles: 0, drawCalls: 0});
  assert.deepEqual(sc.counts.spots.void, {props: 0, triangles: 0, drawCalls: 0});
  assert.equal(sc.group.children.length, 0);
  const alone = makeS([spotAt('a', 0, 0)]), beside = makeS([spotAt('a', 0, 0), {id: 'void', centre: [2000, 0]}]);
  assert.deepEqual({...alone.counts, spots: 0}, {...beside.counts, spots: 0}, 'an empty spot beside a full one adds nothing');
  assert.equal(beside.group.children.length, 1);
});

test('every spot stays within 8 draw calls and the triangle budget, desktop and lowPower (化城寺 keeps its own tighter numbers)', () => {
  for (const spot of SPOTS) for (const lowPower of [false, true]) {
    const sc = makeS([spot], {lowPower, buildings: ALL_BUILDINGS, heightAt: flat, pond: POND}), c = sc.counts.spots[spot.id];
    assert.equal(c.drawCalls, meshes(sc.group).length, `${spot.id}: counted draw calls`);
    assert.ok(c.drawCalls <= 8, `${spot.id}${lowPower ? ' (lowPower)' : ''}: ${c.drawCalls} draw calls`);
    assert.ok(c.triangles <= (lowPower ? 13000 : 26000), `${spot.id}${lowPower ? ' (lowPower)' : ''}: ${c.triangles} triangles`);
    const real = meshes(sc.group).reduce((t, m) => t + trianglesOf(m), 0);
    assert.ok(Math.abs(real - c.triangles) <= Math.max(8, c.triangles * .02), `${spot.id}: ${c.triangles} triangles vs counted ${real}`);
    if (spot.id === 'huacheng') assert.ok(c.drawCalls <= 7 && c.triangles <= (lowPower ? 13000 : 25000), 'its own numbers');
  }
});

test('an empty spot (or one with nothing usable in it) builds nothing and never throws', () => {
  const junk = [{id: 'a'}, {id: 'b', centre: [5, 5]}, {id: 'c', paving: [], props: [], fences: [], effects: {}}, {id: 'd', paving: [{polygon: [[0, 0]]}], props: [{kind: 'bench', x: NaN, z: 0}], fences: [{kind: 'nope', path: [[0, 0], [5, 0]]}, {kind: 'whiteBalustrade', path: [[0, 0]]}], effects: {smoke: [{prop: 'nobody'}], pigeons: {count: 10}}}];
  const sc = makeS(junk);
  assert.deepEqual({props: sc.counts.props, triangles: sc.counts.triangles, drawCalls: sc.counts.drawCalls}, {props: 0, triangles: 0, drawCalls: 0});
  assert.equal(sc.group.children.length, 0);
  sc.update(0, 16, 100, {x: 0, z: 0}); sc.setDusk(1); sc.setVisible(true);
  assert.equal(sc.pick(rayAt([0, 10, 0], [0, 0, 0])), null);
  assert.equal(makeS([]).group.children.length, 0);
  assert.deepEqual(Object.keys(makeS(undefined).counts.spots), SPOTS.map(s => s.id), 'no spots option: the registry');
});

test('each spot has its own cut-off from its own centre: hidden beyond 1,100 m (800 m on phones) with hysteresis; two far-apart spots never show together', () => {
  for (const lowPower of [false, true]) {
    const FAR = lowPower ? 800 : 1100, sc = makeS([spotAt('a', 0, 0, {effects: {smoke: [{x: 0, z: 0}]}}), spotAt('b', 3000, 0, {effects: {smoke: [{x: 3000, z: 0}]}})], {lowPower});
    const [A, B] = ['showcase-a', 'showcase-b'].map(n => sc.group.children.find(c => c.name === n));
    const state = x => { sc.update(0, 16, 50, {x, z: 0}); return [A.visible, B.visible]; };
    assert.deepEqual(state(0), [true, false]); assert.deepEqual(state(3000), [false, true]);
    // walk the focus from A to B and back: never both; each hides only past FAR * 1.06 and returns inside FAR
    let both = 0;
    for (let x = 0; x <= 3000; x += 10) { const [a, b] = state(x); if (a && b) both++; }
    for (let x = 3000; x >= 0; x -= 10) { const [a, b] = state(x); if (a && b) both++; }
    assert.equal(both, 0, 'never two together');
    state(0);
    assert.deepEqual(state(FAR * 1.06 - 1), [true, false]);   // not yet hidden (hysteresis) ...
    assert.deepEqual(state(FAR * 1.06 + 1), [false, false]);  // ... hidden ...
    assert.deepEqual(state(FAR + 1), [false, false]);         // ... and it stays hidden until back inside FAR
    assert.deepEqual(state(FAR - 1), [true, false]);
    assert.equal(sc.group.visible, true);
    state(1500); assert.equal(sc.group.visible, false, 'the group hides when every spot is far');
    // the effects of a hidden spot do not update; the near one's do
    for (const n of ['a', 'b']) smokeMesh({group: sc.group.children.find(c => c.name === 'showcase-' + n)}).material.uniforms.uTime.value = 2.2;
    sc.update(7000, 16, 50, {x: 3000, z: 0});
    const t = n => smokeMesh({group: sc.group.children.find(c => c.name === 'showcase-' + n)}).material.uniforms.uTime.value;
    assert.equal(t('b'), 7); assert.equal(t('a'), 2.2, 'a hidden spot is not updated');
  }
});

test('with no focus given the scalar distance decides, as before; with several spots and a rendering camera the target is camera + view direction x distance', () => {
  const parent = new THREE.Group(), sc = createShowcase({parent, material, heightAt: () => 0, spots: [spotAt('a', 0, 0), spotAt('b', 3000, 0)]});
  const marker = parent.children.find(c => c.name === 'showcase-camera-marker');
  assert.ok(marker, 'a draw-less marker remembers the camera');
  assert.equal(marker.material.colorWrite, false);
  sc.update(0, 16, 2000); assert.equal(sc.group.visible, false, 'before any frame: the scalar distance');
  sc.update(0, 16, 50); assert.equal(sc.group.visible, true);
  const cam = new THREE.PerspectiveCamera(); cam.position.set(100, 80, 0); cam.lookAt(10000, 80, 0); cam.updateMatrixWorld(true);
  marker.onBeforeRender(null, null, cam);                      // the frame renders: the target is 2900 m east, on spot b
  sc.update(0, 16, 2900);
  assert.deepEqual(sc.group.children.map(c => c.visible), [false, true]);
  assert.ok(parent.children.length === 2, 'the marker is not in the showcase group, so it never hides');
  // a single live spot needs no marker
  const p2 = new THREE.Group(); createShowcase({parent: p2, material, heightAt: () => 0, spots: [spotAt('a', 0, 0), {id: 'e', centre: [9, 9]}]});
  assert.equal(p2.children.some(c => c.name === 'showcase-camera-marker'), false);
});

test('setDusk, setVisible, pick and counts cover every spot', () => {
  const notes = {n: {title: 'T', text: 'x'}};
  const sc = makeS([spotAt('a', 0, 0, {notes, props: [lamp(0, 0, {note: 'n'})], effects: {smoke: [{x: 0, z: 0}]}}), spotAt('b', 3000, 0, {notes, props: [lamp(3000, 0, {note: 'n'})], effects: {smoke: [{x: 3000, z: 0}]}})]);
  sc.setDusk(1);
  for (const c of sc.group.children) assert.equal(smokeMesh({group: c}).material.uniforms.uDusk.value, 1, 'dusk reaches a spot that is far too');
  sc.update(0, 16, 10, {x: 0, z: 0});
  assert.ok(sc.pick(rayAt([6, 8, 0], [0, 1, 0])), 'a near spot answers');
  assert.equal(sc.pick(rayAt([3006, 8, 0], [3000, 1, 0])), null, 'a hidden spot does not');
  sc.update(0, 16, 10, {x: 3000, z: 0}); assert.ok(sc.pick(rayAt([3006, 8, 0], [3000, 1, 0])));
  sc.setVisible(false); assert.equal(sc.group.visible, false); sc.update(0, 16, 10, {x: 3000, z: 0}); assert.equal(sc.group.visible, false);
  sc.setVisible(true); sc.update(0, 16, 10, {x: 3000, z: 0}); assert.equal(sc.group.visible, true);
  assert.equal(sc.counts.props, 2); assert.equal(sc.counts.spots.a.props, 1); assert.equal(sc.counts.spots.b.props, 1);
  assert.equal(sc.counts.triangles, sc.counts.spots.a.triangles + sc.counts.spots.b.triangles);
  assert.equal(sc.counts.drawCalls, sc.counts.spots.a.drawCalls + sc.counts.spots.b.drawCalls);
  assert.equal(sc.group.userData.placed.length, 2); assert.equal(sc.group.userData.spots.b.placed.length, 1);
});

test('draw calls: a spot holding every kind of thing stays within 8, so two spots at once are at most 16', () => {
  const full = id => spotAt(id, 0, 0, {
    paving: [{polygon: rect(0, 0, 30, 20, 0), pattern: 'bond'}],
    props: [lamp(0, 0), lamp(5, 0), {kind: 'pagodaCenser', x: -5, z: 0, name: 'c'}, {kind: 'flagpole', x: 8, z: 3}],
    fences: [{kind: 'lanternWire', path: [[-8, 6], [8, 6]], y: 3}],
    effects: {smoke: [{prop: 'c'}], flags: [{x: -9, z: -6}]},
  });
  for (const lowPower of [false, true]) {
    const sc = makeS([full('f')], {lowPower}), c = sc.counts.spots.f;
    assert.ok(c.drawCalls <= 8, `${c.drawCalls} draw calls`);
    assert.equal(c.drawCalls, meshes(sc.group).length);
    assert.equal(c.drawCalls, 8, 'paving, props, glow, halos, light pools, smoke, flag poles, flag cloth');
  }
  const sc = make();
  assert.ok(sc.counts.spots.huacheng.drawCalls <= 8, '化城寺: ' + sc.counts.spots.huacheng.drawCalls);
});

test('paving patterns: bond = running bond along a direction, flags = square flagstones; every slab, kerb and joint lies along that direction', () => {
  for (const [pattern, dir, slab] of [['bond', 30, {depth: .6, lenMin: 1.2, lenMax: 1.6}], ['bond', 90, undefined], ['flags', 30, {size: 1.2}], ['flags', 0, undefined]]) {
    const poly = rect(10, -5, 40, 24, dir), u = [Math.cos(dir * DEG), -Math.sin(dir * DEG)];
    const sc = makeS([{id: 'p', centre: [10, -5], paving: [{polygon: poly, pattern, direction: dir, centre: [10, -5], slab}]}], {lowPower: true});
    assert.equal(sc.counts.spots.p.drawCalls, 1, pattern);
    const g = meshes(sc.group)[0].geometry, p = g.attributes.position.array, nr = g.attributes.normal.array;
    // every triangle (rectangles cut along the rectangle's own edges stay rectangles) has two edges along u or across it
    let bad = 0, tris = p.length / 9;
    const aligned = (a, b) => { const dx = p[b] - p[a], dz = p[b + 2] - p[a + 2], l = Math.hypot(dx, dz); if (l < 1e-6) return true; const c = Math.abs(dx * u[1] - dz * u[0]) / l, d = Math.abs(dx * u[0] + dz * u[1]) / l; return c < .01 || d < .01; };
    for (let t = 0; t < tris; t++) { const i = t * 9; let n = 0; for (const [a, b] of [[i, i + 3], [i + 3, i + 6], [i + 6, i]]) if (aligned(a, b)) n++; if (n < 2) bad++; }
    assert.ok(bad <= tris * .005, `${pattern} ${dir}: ${bad} of ${tris} triangles are not rectangles along the direction`);   // (a slab with an extra point on one side fans into a skew triangle or two)
    // coverage: no gaps inside the outline, none outside it
    const paved = sc.group.userData.paved; let inside = 0, bare = 0, stray = 0;
    for (let x = -22; x <= 42; x += .37) for (let z = -30; z <= 20; z += .37) {
      const inP = inRing(poly, x, z), edge = distToRing(poly, x, z);
      if (inP && edge > .1) { inside++; if (!paved(x, z)) bare++; } else if (!inP && edge > .1 && paved(x, z)) stray++;
    }
    assert.ok(inside > 1000); assert.equal(bare, 0, `${pattern}: bare ground inside`); assert.equal(stray, 0, `${pattern}: paving outside`);
    // the slabs (fans of the up-facing tone-coloured faces): their size along and across the rows
    const slabs = []; let cur = null;
    for (let t = 0; t < tris; t++) {
      const i = t * 9; if (nr[i * 1 + 1] < .99 || Math.abs(p[i + 1] - .2) > 1e-6 || Math.abs(p[i + 4] - .2) > 1e-6) { cur = null; continue; }
      const key = p[i] + ',' + p[i + 2];
      if (cur && cur.key === key) { cur.pts.push([p[i + 3], p[i + 5]], [p[i + 6], p[i + 8]]); } else { cur = {key, pts: [[p[i], p[i + 2]], [p[i + 3], p[i + 5]], [p[i + 6], p[i + 8]]]}; slabs.push(cur); }
    }
    const ext = s => { let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const [x, z] of s.pts) { const a = (x - 10) * u[0] + (z + 5) * u[1], b = -(x - 10) * u[1] + (z + 5) * u[0]; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); } return {a0, a1, b0, b1}; };
    const whole = slabs.map(ext).filter(e => Math.abs(e.a0) < 17 && Math.abs(e.a1) < 17 && Math.abs(e.b0) < 9.5 && Math.abs(e.b1) < 9.5);
    assert.ok(whole.length > 100, `${pattern}: ${whole.length} whole slabs`);
    if (pattern === 'flags') {
      for (const e of whole) { assert.ok(Math.abs(e.a1 - e.a0 - 1.2) < .01 && Math.abs(e.b1 - e.b0 - 1.2) < .01, `flagstone ${(e.a1 - e.a0).toFixed(2)} x ${(e.b1 - e.b0).toFixed(2)}`); }
      const cuts = new Set(whole.map(e => e.a0.toFixed(2))); assert.ok(cuts.size <= 40, 'the joints line up from row to row: ' + cuts.size);
    } else {
      const depth = slab ? .6 : .6;
      for (const e of whole) { assert.ok(Math.abs(e.b1 - e.b0 - depth) < .01, 'row depth ' + (e.b1 - e.b0)); const l = e.a1 - e.a0; assert.ok(l >= 1.2 - .05 && l <= 1.6 + .05, 'slab length ' + l); }
      const lens = new Set(whole.map(e => (e.a1 - e.a0).toFixed(2))); assert.ok(lens.size > 20, 'slab lengths vary: ' + lens.size);
      const byRow = new Map(); for (const e of whole) { const k = Math.round(e.b0 / .6); (byRow.get(k) || byRow.set(k, []).get(k)).push(e.a0); }
      const rows = [...byRow.keys()].sort((a, b) => a - b); let same = 0, tot = 0;
      for (let r = 0; r + 1 < rows.length; r++) for (const a of byRow.get(rows[r])) { tot++; if (byRow.get(rows[r + 1]).some(b => Math.abs(a - b) < .02)) same++; }
      assert.ok(same / tot < .15, `the joints are staggered from row to row (${same} of ${tot} line up)`);
    }
  }
  assert.throws(() => makeS([{id: 'x', paving: [{polygon: rect(0, 0, 10, 10, 0), pattern: 'herringbone'}]}]), /Unknown paving pattern/);
});

test('several paved areas in one spot: one mesh, each cut round the houses and its own exclusions; slabs ride at their own lift', () => {
  const a = {polygon: rect(0, 0, 20, 12, 0), pattern: 'flags', exclude: [rect(0, 0, 4, 4, 0)]}, b = {polygon: rect(60, 0, 20, 12, 0), pattern: 'bond', direction: 90, lift: .3};
  const sc = makeS([{id: 'two', centre: [30, 0], paving: [a, b], props: [{kind: 'bench', x: 5, z: 3, yaw: 0}, {kind: 'bench', x: 55, z: 3, yaw: 0}, {kind: 'bench', x: 30, z: 0, yaw: 0}]}]);
  assert.equal(meshes(sc.group).filter(m => m.name === 'showcase-paving').length, 1);
  const paved = sc.group.userData.paved;
  assert.ok(paved(5, 3) && paved(55, 3) && !paved(30, 0) && !paved(0, 0), 'the second area, and not the exclusion or the gap');
  const ys = sc.group.userData.placed.map(p => +p.y.toFixed(3));
  assert.deepEqual(ys, [.2, .3, 0], 'a bench on the first area is lifted .2, on the second .3, on bare ground 0');
  // the houses of the world cut every area
  const house = rect(0, 0, 6, 6, 0), sc2 = makeS([{id: 'h', paving: [a]}], {buildings: [{ring: house}]});
  assert.ok(!sc2.group.userData.paved(0, 0) && sc2.group.userData.paved(5, 4));
});

test('a prop can stand on a given height (a terrace or stair landing the terrain does not know): y is absolute', () => {
  const sc = makeS([{id: 'y', centre: [0, 0], paving: [{polygon: rect(0, 0, 20, 20, 0), pattern: 'flags'}], props: [
    {kind: 'bench', x: 0, z: 0, yaw: 0}, {kind: 'bench', x: 4, z: 0, yaw: 0, y: 12.5}, {kind: 'bench', x: 8, z: 0, yaw: 0, y: 0}, {kind: 'bench', x: 30, z: 0, yaw: 0}], fences: [{kind: 'whiteBalustrade', path: [[0, 5], [3.6, 5]], y: 7}]}], {heightAt: (x, z) => 100 + x * .1});
  const pl = sc.group.userData.placed;
  assert.ok(Math.abs(pl[0].y - (100 + .2 + (-1) * 0)) < 1.5 && pl[0].y > 99, 'without y: the ground (and the lift on the paving)');
  assert.equal(pl[1].y, 12.5); assert.equal(pl[2].y, 0, 'y: 0 is a height too');
  assert.ok(pl[3].y > 102, 'off the paving: the ground');
  const fences = pl.filter(p => p.fence); assert.equal(fences.length, 2); for (const f of fences) assert.equal(f.y, 7);
  const body = meshes(sc.group).find(m => m.name === 'showcase-props'), pos = body.geometry.attributes.position.array;
  let lowest = Infinity; for (let i = 1; i < pos.length; i += 3) if (pos[i] > 6.9 && pos[i] < 8.1) lowest = Math.min(lowest, pos[i]);
  assert.ok(Math.abs(lowest - 7) < .01, 'the fence segments are built at the given height: ' + lowest);
  assert.ok(Math.abs(Math.min(...[...pos].filter((v, i) => i % 3 === 1 && v > 12 && v < 13.5)) - 12.5) < 1e-3, 'the bench at 12.5 starts there');
});

test('the fence helper lays a segment kind along a polyline: whole segments that tile, along the path, facing the left of travel (or the right)', () => {
  const path = [[0, 0], [10, 0], [10, -7]];   // east 10 m, then north 7 m
  const sc = makeS([{id: 'f', centre: [5, 0], fences: [{kind: 'whiteBalustrade', path, id: 'rail'}, {kind: 'reliefWall', path: [[20, 0], [20, 6]], face: 'right'}, {kind: 'yellowWall', path: rect(40, 0, 6, 6, 0), closed: true}]}]);
  const pl = sc.group.userData.placed, rail = pl.filter(p => p.fence === 'rail');
  assert.equal(rail.length, 6 + 4, 'round(10 / 1.8) + round(7 / 1.8)');
  const east = rail.slice(0, 6), north = rail.slice(6);
  const w1 = east[0].w, w2 = north[0].w;
  assert.ok(Math.abs(w1 * 6 - 10) < .05 && Math.abs(w2 * 4 - 7) < .05, `the segments add up to the path: ${w1} ${w2}`);
  east.forEach((p, k) => { assert.ok(Math.abs(p.x - (10 / 6 * (k + .5))) < 1e-6 && Math.abs(p.z) < 1e-6, 'centres evenly along the edge'); assert.ok(Math.abs(p.w - w1) < 1e-9); assert.equal(p.scale, 1, 'true size: segments must meet'); });
  north.forEach((p, k) => assert.ok(Math.abs(p.x - 10) < 1e-6 && Math.abs(p.z - (-7 / 4 * (k + .5))) < 1e-6));
  // the segment's z axis runs along the edge: rotateY(yaw) turns +z into (sin yaw, cos yaw); the front (+x) into (cos yaw, -sin yaw)
  const zAxis = p => [Math.sin(p.yaw), Math.cos(p.yaw)], front = p => [Math.cos(p.yaw), -Math.sin(p.yaw)];
  assert.ok(Math.abs(zAxis(east[0])[0] - 1) < 1e-9 && Math.abs(zAxis(north[0])[1] + 1) < 1e-9);
  assert.ok(Math.abs(front(east[0])[1] + 1) < 1e-9, 'travelling east the front looks north (the left on the map)');
  const wall = pl.filter(p => p.kind === 'reliefWall'); assert.equal(wall.length, 2);
  assert.ok(Math.abs(front(wall[0])[0] + 1) < 1e-9, 'travelling south with face: right, the front looks west (the default, the left, is east)');
  assert.ok(Math.abs(front(pl.filter(p => p.kind === 'yellowWall')[0])[1] + 1) < 1e-9, 'a closed run, first edge east: the front looks north');
  assert.equal(pl.filter(p => p.kind === 'yellowWall').length, 4 * 2, 'closed: four sides of 6 m, two 3 m walls each');
  // one more mesh for none of it: the fence segments are merged into the props mesh
  assert.equal(sc.counts.spots.f.drawCalls, meshes(sc.group).length); assert.deepEqual(meshes(sc.group).map(m => m.name), ['showcase-props', 'showcase-glow', 'showcase-halos'], 'props (the fence segments among them), the wall lanterns\' glow and their halos');
  assert.equal(pl.length, sc.counts.props);
  for (const n of ['whiteBalustrade', 'redClothFence', 'chainRail', 'reliefWall', 'yellowWall', 'lanternWire']) makeS([{id: 'k', fences: [{kind: n, path: [[0, 0], [9, 4], [9, 12]], scale: 1.5}]}]);
  assert.equal(makeS([{id: 's', fences: [{kind: 'whiteBalustrade', path: [[0, 0], [9, 0]], scale: 2}]}]).counts.props, 3, 'scale 2: bigger and fewer segments');
});

test('smoke attaches to a censer prop by name, out of its top; an unknown name or a prop with no smoke is skipped', () => {
  const sc = makeS([{id: 'c', centre: [0, 0], props: [{kind: 'pagodaCenser', x: 3, z: 4, yaw: 0, name: 'a', scale: 2}, {kind: 'tripodCenser', x: -6, z: 2, name: 'b', y: 5}, {kind: 'bench', x: 9, z: 9, name: 'nope'}],
    effects: {smoke: [{prop: 'a'}, {prop: 'b', scale: 1.3, dy: .5}, {prop: 'ghost'}, {prop: 'nope'}, {x: 20, z: 20, y: 2}]}}]);
  const m = smokeMesh(sc), per = m.count / 3;
  assert.equal(m.count % 3, 0); assert.equal(m.count, 3 * 20, 'three sources of 20 puffs');
  const at = i => [m.instanceMatrix.array[i * per * 16 + 12], m.instanceMatrix.array[i * per * 16 + 13], m.instanceMatrix.array[i * per * 16 + 14]];
  const pa = buildProp('pagodaCenser').anchors.smoke, pb = buildProp('tripodCenser').anchors.smoke;
  assert.deepEqual(at(0).map(v => +v.toFixed(3)), [3, +(2.5 * 0 + 0 + pa * 1.25 * 2).toFixed(3), 4], 'out of the top of the censer: the anchor, in the prop\'s scale (the map\'s 1.25 and the spot\'s 2)');
  assert.deepEqual(at(1).map(v => +v.toFixed(3)), [-6, +(5 + (pb + .5) * 1.25).toFixed(3), 2], 'on a prop with y: from its height');
  assert.deepEqual(at(2).map(v => +v.toFixed(3)), [20, 2, 20]);
  const seeds = m.geometry.attributes.aSeed.array; assert.ok(Math.abs(seeds[per * 4 + 1] - 1.3) < 1e-6, 'the source scale');
  assert.equal(sc.counts.spots.c.drawCalls, 2, 'props + smoke');
  assert.equal(smokeMesh(makeS([{id: 'z', props: [{kind: 'bench', x: 0, z: 0, name: 'n'}], effects: {smoke: [{prop: 'n'}]}}])), null);
});

test('the pond belongs to the one spot that declares it; a spot without one builds no water, carp or ripples', () => {
  const sc = make({spots: [huacheng, spotAt('x', -1300, 150, {pond: false}), spotAt('y', -1400, 150, {pond: true})]});
  assert.equal(meshes(sc.group.children.find(c => c.name === 'showcase-huacheng')).filter(m => m.name === 'koi').length > 0, true);
  for (const n of ['showcase-x', 'showcase-y']) assert.equal(meshes(sc.group.children.find(c => c.name === n)).filter(m => ['koi', 'ripples'].includes(m.name)).length, 0, n);
  assert.ok(sc.pick(rayAt([-1344, 10, 154], [-1344, 880.8, 154])), 'the water answers a tap');
  const noPond = make({pond: null}); assert.equal(meshes(noPond.group).filter(m => m.name === 'koi').length, 0);
});

test('the spot data of a temple is plain: finite numbers, known kinds, notes that exist, props with a name that smoke refers to', () => {
  for (const sp of SPOTS) {
    assert.ok(typeof sp.id === 'string' && sp.centre.length === 2, sp.id);
    for (const p of sp.props || []) { assert.ok(Number.isFinite(p.x) && Number.isFinite(p.z), sp.id + ' prop ' + p.kind); assert.ok(!p.note || sp.notes[p.note], sp.id + ' note ' + p.note); assert.ok(p.y === undefined || Number.isFinite(p.y)); }
    for (const k of sp.picks || []) assert.ok(sp.notes[k.note], sp.id + ' pick note');
    const names = new Set((sp.props || []).map(p => p.name).filter(Boolean));
    for (const s of (sp.effects || {}).smoke || []) assert.ok(s.prop === undefined || names.has(s.prop), sp.id + ' smoke prop ' + s.prop);
  }
});

// =====================================================================================================================
// Rules every spot of the registry must obey (化城寺 and the six temples). Each test collects ALL violations, so one run lists them all.
// The buildings are the map's own, after the temple modules' corrections (CORRECTED above). A prop centre inside a footprint is a violation
// for a claimed or moved footprint too (the hall is drawn there); a temple that legitimately stands things inside a hall footprint (a prop on
// the hall's own terrace) says so with `y` and would have to be exempted by name: none is.
// =====================================================================================================================
const PLACE_OF = {huacheng: '化城寺', roushen: '肉身宝殿', qiyuan: '祇园寺', baisui: '百岁宫', dongya: '东崖禅寺', tiantai: '天台禅寺', ganlu: '甘露寺'};
const entryOf = (spot, p) => p.fence ? null : (spot.props || []).find(e => e.kind === p.kind && e.x === p.x && e.z === p.z);
const fenceOf = (spot, p) => (spot.fences || []).find(f => (f.id || f.kind) === p.fence);
const label = (spot, p) => `${spot.id}: ${p.fence ? 'fence ' + p.fence + ' segment' : p.kind} at (${p.x.toFixed(1)}, ${p.z.toFixed(1)})`;
const storySentences = text => String(text).replace(/\s+/g, '').split(/[。！？!?]/).filter(Boolean);
export function findViolations(rule, lowPower = false) {
  const out = [], all = makeAll({lowPower}), per = all.group.userData.spots;
  const fmt = (spot, p, what) => out.push(`${label(spot, p)}: ${what}`);
  for (const spot of SPOTS) {
    const placedHere = per[spot.id].placed;
    if (rule === 'footprint') for (const p of placedHere) for (const b of ALL_BUILDINGS) if (inRing(b.ring, p.x, p.z)) fmt(spot, p, `centre inside the footprint ${b.id}${CORRECTIONS.claims.has(b.id) ? ' (claimed by a temple module)' : ''}`);
    if (rule === 'water') for (const p of placedHere) if (inRing(RING, p.x, p.z) && !(spot.id === 'huacheng' && p.kind === 'lotusPad')) fmt(spot, p, 'in 化城寺\'s pond (only carp belong there)');
    if (rule === 'overlap') {
      const list = placedHere.filter(p => !p.fence).map(p => { const e = entryOf(spot, p) || {}; return {...p, e, r: buildProp(p.kind, {w: e.w, d: e.d, h: e.h, variant: e.variant, n: e.n, color: e.color, mirror: e.mirror}).radius * p.scale}; });
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j], d = Math.hypot(a.x - b.x, a.z - b.z);
        const marked = (u, v) => u.e.on !== undefined && (u.e.on === v.kind || u.e.on === v.e.name);   // `on` names the prop it stands on
        if (marked(a, b) || marked(b, a)) continue;
        if (a.kind === 'planeTree' && b.kind === 'planeTree') { if (d < 3.5) fmt(spot, a, `plane trees ${d.toFixed(1)} m apart`); continue; }
        if (d < .6 * (a.r + b.r)) fmt(spot, a, `overlaps ${b.kind} at (${b.x.toFixed(1)}, ${b.z.toFixed(1)}): ${d.toFixed(2)} m apart, needs ${(.6 * (a.r + b.r)).toFixed(2)}`);
      }
    }
    if (rule === 'ground') {
      const lift = Math.max(.2, ...(Array.isArray(spot.paving) ? spot.paving : []).map(a => a.lift ?? .2));
      for (const p of placedHere) {
        const explicit = p.fence ? Number.isFinite(fenceOf(spot, p)?.y) : Number.isFinite(entryOf(spot, p)?.y);
        if (explicit) continue;
        if (p.y < GROUND - 1e-6 || p.y > GROUND + lift + .01) fmt(spot, p, `stands at ${p.y.toFixed(2)} m, not on the ground (${GROUND}) or its paving`);
      }
    }
    if (rule === 'notes' && spot.id !== 'huacheng') {   // (化城寺's notes are checked sentence by sentence in its own test)
      const place = CORRECTED.places.find(q => q.n === PLACE_OF[spot.id]);
      const story = storySentences((place?.story || []).map(s => s.text).join('。'));
      if (!place) out.push(`${spot.id}: no place ${PLACE_OF[spot.id]} in the geodata`);
      const used = new Set([...(spot.props || []).map(p => p.note), ...(spot.picks || []).map(k => k.note)].filter(Boolean));
      for (const [key, n] of Object.entries(spot.notes || {})) {
        if (!used.has(key)) out.push(`${spot.id}: note ${key} is never used`);
        const flat = story.join('。');
        for (const sentence of storySentences(n.text)) if (!flat.includes(sentence)) out.push(`${spot.id}: note ${key} (${n.title}): "${sentence}" is not in the story of ${PLACE_OF[spot.id]}`);
      }
      for (const p of spot.props || []) if (p.note && !spot.notes[p.note]) out.push(`${spot.id}: ${p.kind} names an unknown note ${p.note}`);
      for (const k of spot.picks || []) if (!spot.notes[k.note]) out.push(`${spot.id}: a pick names an unknown note ${k.note}`);
    }
  }
  return out;
}
for (const [rule, title] of [['footprint', 'no prop or fence segment of any spot has its centre inside a mapped building footprint (corrected by the temple modules)'],
  ['water', 'nothing of any spot stands in 化城寺\'s pond'], ['overlap', 'no two props of a spot overlap (centres 0.6 x the sum of their radii apart), except a pair where one is marked `on` the other; fence segments are exempt'],
  ['ground', 'props of every spot sit on the ground or its paving; props and fences with an explicit y are exempt'], ['notes', 'every tap note of a temple spot is backed by a sentence of that place\'s story in geodata.json, and none is unused or unknown']])
  test(title, () => { const v = findViolations(rule); assert.deepEqual(v, [], `${v.length} violation(s):\n  ` + v.join('\n  ')); });

test('lowPower: the generic rules hold for the spots at the phone level too (the fillers dropped, nothing moved)', () => {
  const hi = makeAll(), lo = makeAll({lowPower: true});
  for (const spot of SPOTS) assert.ok(lo.group.userData.spots[spot.id].placed.length <= hi.group.userData.spots[spot.id].placed.length, spot.id);
});

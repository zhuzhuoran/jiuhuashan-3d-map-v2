import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import {createShowcase} from '../site/showcase/index.js';
import {huacheng} from '../site/showcase/huacheng.js';
import {buildProp} from '../site/showcase/props.js';

// (run from the repository root, as test_showcase.sh does)
// ---- the world around 化城寺放生池: the real buildings and roads from geodata.json, the pond ring as app.js passes it ----
const GEO = JSON.parse(fs.readFileSync('site/data/geodata.json', 'utf8'));
const CENTER = [-1349, 152];
const near = pts => pts.some(p => Math.hypot(p[0] - CENTER[0], p[1] - CENTER[1]) < 90);
const BUILDINGS = GEO.buildings.filter(b => near(b.ring)).map(b => ({id: b.id, ring: b.ring}));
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
const make = (o = {}) => createShowcase({parent: new THREE.Group(), material, heightAt: flat, pond: POND, buildings: BUILDINGS, roads: ROADS, lowPower: false, reducedMotion: false, ...o});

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

const ZONE = huacheng.paving.zone, EXCL = huacheng.paving.exclude[0];   // EXCL: the stone forecourt (terrace, stair, landing) built in app.js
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

test('lowPower never drops the basins, the pigeon house, the stool, the platform, the parasols or the trees', () => {
  const hi = make(), lo = make({lowPower: true});
  for (const kind of ['feedBasin', 'pigeonHouse', 'stool', 'stonePlatform', 'parasol', 'planeTree'])
    assert.equal(placed(lo, kind).length, placed(hi, kind).length, kind);
});

test('the layout: three feed basins, a pigeon house, a stool, the platform, four parasols, five planters, three plane trees; nothing from the imagined version', () => {
  const sc = make(), n = k => placed(sc, k).length;
  assert.equal(n('feedBasin'), 3); assert.equal(n('pigeonHouse'), 1); assert.equal(n('stool'), 1); assert.equal(n('stonePlatform'), 1);
  assert.equal(n('parasol'), 4); assert.equal(n('planter'), 5); assert.equal(n('planeTree'), 3);
  for (const k of REMOVED) assert.equal(n(k), 0, k + ' is not at the real place');
  assert.equal(sc.group.userData.placed.length, 18);
  const parasols = huacheng.props.filter(p => p.kind === 'parasol');
  assert.deepEqual(parasols.map(p => p.color).sort(), ['#d9778a', '#d9778a', '#e2862b', '#e2862b'], 'pink and orange');
  // two of them at the shop front east of the temple stair's outline (the stair is stone built elsewhere: they must not stand on it)
  const byStairs = parasols.filter(p => p.x > -1345 && p.z < 140);
  assert.equal(byStairs.length, 2); assert.deepEqual(byStairs.map(p => p.color).sort(), ['#d9778a', '#e2862b']);
  // the basins stand south-west of the pond, a few metres apart
  const basins = huacheng.props.filter(p => p.kind === 'feedBasin');
  for (const b of basins) assert.ok(b.x < CENTER[0] && b.z > CENTER[1], 'south-west of the pond');
  for (let i = 0; i < 2; i++) { const d = Math.hypot(basins[i].x - basins[i + 1].x, basins[i].z - basins[i + 1].z); assert.ok(d >= 3 && d <= 9, 'basins ' + d.toFixed(1) + ' m apart'); }
  // the platform at the mapped 娘娘塔 point, its long side facing the pond
  const pf = huacheng.props.find(p => p.kind === 'stonePlatform');
  assert.ok(Math.hypot(pf.x + 1349.3, pf.z - 183.9) < 3, 'at the 娘娘塔 point'); assert.equal(pf.w, 12); assert.equal(pf.d, 7); assert.equal(pf.yaw, 90);
  assert.equal(huacheng.flags, undefined); assert.equal(huacheng.smoke, undefined); assert.equal(huacheng.birds, undefined);
  assert.equal(huacheng.pigeons.count, 130);
  assert.ok(!meshes(sc.group).some(m => ['birds', 'smoke', 'flag-cloth'].includes(m.name)), 'no swallows, smoke or banners');
});

test('no prop stands in a house, in the water or on the temple stair (0.3 m clear of its outline)', () => {
  for (const p of huacheng.props) {
    assert.ok(distToExcl(p.x, p.z) >= .3, `${p.kind} at ${p.x}, ${p.z} is ${distToExcl(p.x, p.z).toFixed(2)} m from the stair outline`);
    for (const b of BUILDINGS) assert.ok(!inRing(b.ring, p.x, p.z), `${p.kind} at ${p.x}, ${p.z} is inside ${b.id}`);
    assert.ok(!inRing(RING, p.x, p.z), `${p.kind} at ${p.x}, ${p.z} is in the water`);
  }
});

test('props keep 0.6 m clear of the walls and 0.9 m off the centre line of the footways and alleys; the platform clear of all', () => {
  const walkable = ROADS.filter(r => ['footway', 'alley', 'steps', 'path'].includes(r.kind));
  const distTo = (pts, x, z, closed) => { let best = Infinity; for (let i = closed ? 0 : 1; i < pts.length; i++) { const a = pts[(i + pts.length - 1) % pts.length], b = pts[i]; best = Math.min(best, distToRing([a, b, a], x, z)); } return best; };
  for (const p of huacheng.props) {
    for (const b of BUILDINGS) assert.ok(distToRing(b.ring, p.x, p.z) >= .6, `${p.kind} at ${p.x}, ${p.z} is ${distToRing(b.ring, p.x, p.z).toFixed(2)} m from ${b.id}`);
    for (const r of walkable) assert.ok(distTo(r.pts, p.x, p.z, false) >= .9, `${p.kind} at ${p.x}, ${p.z} is on a ${r.kind}`);
  }
  // nor does a parasol's canopy (radius 1.6 m) or a tree's reach over the stair
  for (const p of huacheng.props.filter(q => q.kind === 'parasol')) assert.ok(distToExcl(p.x, p.z) >= 1.6, 'parasol canopy over the stair');
  // the platform's whole footprint (12 x 7 m, long side along x) is clear of houses and water
  const pf = huacheng.props.find(p => p.kind === 'stonePlatform');
  for (let a = -1; a <= 1; a += .25) for (let b = -1; b <= 1; b += .25) {
    const x = pf.x + a * pf.w / 2, z = pf.z + b * pf.d / 2;
    for (const h of BUILDINGS) assert.ok(!inRing(h.ring, x, z) && distToRing(h.ring, x, z) >= .5, 'platform footprint against a house');
    assert.ok(!inRing(RING, x, z), 'platform footprint in the water');
  }
});

test('no two props overlap: centres at least 0.6 x the sum of their radii apart', () => {
  const sc = make(), list = sc.group.userData.placed.map(p => ({...p, r: buildProp(p.kind, {w: p.w, d: p.d}).radius * p.scale}));
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j], d = Math.hypot(a.x - b.x, a.z - b.z);
    assert.ok(d >= .6 * (a.r + b.r), `${a.kind} and ${b.kind} are ${d.toFixed(2)} m apart, need ${(.6 * (a.r + b.r)).toFixed(2)}`);
  }
});

test('props sit on the ground or on the paving', () => {
  const sc = make();
  for (const p of sc.group.userData.placed) assert.ok(p.y >= GROUND - 1e-6 && p.y <= GROUND + .21, `${p.kind} at height ${p.y}`);
  // on a slope a prop stands on its lowest foot: never higher than the ground at its centre
  const slope = createShowcase({parent: new THREE.Group(), material, heightAt: (x, z) => GROUND + (x + 1349) * .12, pond: POND, buildings: BUILDINGS, roads: ROADS});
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

test('taps: the water and the carp, a feed basin, the pigeon house, the platform, the temple stairs and the gate doors answer; nothing else does', () => {
  const sc = make(), N = huacheng.notes;
  const is = (r, note) => { assert.ok(r, 'a note'); assert.equal(r.title, N[note].title); assert.equal(r.text, N[note].text); };
  for (const p of placed(sc, 'feedBasin')) assert.ok(around(sc, p, 'square', .6) >= 8, 'a basin answers from most sides');
  assert.ok(around(sc, placed(sc, 'pigeonHouse')[0], 'square', .5) >= 6, 'the pigeon house');
  const pf = placed(sc, 'stonePlatform')[0];
  is(sc.pick(rayAt([pf.x + 3, pf.y + 12, pf.z + 2], [pf.x + 3, pf.y + .9, pf.z + 2])), 'square');
  is(sc.pick(rayAt([pf.x - 5.5, pf.y + 6, pf.z + 3], [pf.x - 5.5, pf.y + .3, pf.z + 3])), 'square');
  assert.equal(sc.pick(rayAt([pf.x + 9, pf.y + 6, pf.z], [pf.x + 9, pf.y, pf.z])), null, 'beside the platform');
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
  assert.deepEqual([...noted].sort(), ['feedBasin:square', 'pigeonHouse:square', 'stonePlatform:square']);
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
  assert.equal(ZONE.length, 11); assert.equal(EXCL.length, 9); assert.equal(huacheng.paving.exclude.length, 1);
  for (const h of huacheng.pigeons.hubs) assert.ok(Number.isFinite(h.x) && Number.isFinite(h.z) && inRing(ZONE, h.x, h.z));
});

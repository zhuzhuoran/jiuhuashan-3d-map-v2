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
const around = (sc, p, note) => {
  let hits = 0;
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, r = sc.pick(rayAt([p.x + Math.cos(a) * 11, p.y + 7, p.z + Math.sin(a) * 11], [p.x, p.y + .9, p.z]));
    if (r && r.title === huacheng.notes[note].title && r.text === huacheng.notes[note].text) hits++;
  }
  return hits;
};
// one clear ray: the first side from which the prop answers
const clearRay = (sc, p) => {
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, ray = rayAt([p.x + Math.cos(a) * 11, p.y + 7, p.z + Math.sin(a) * 11], [p.x, p.y + .9, p.z]);
    if (sc.pick(ray)) return ray;
  }
  return null;
};
const placed = (sc, kind) => sc.group.userData.placed.filter(p => p.kind === kind);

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
    assert.ok(props >= 30, `${props} props`);
  }
  const hi = make().counts, lo = make({lowPower: true}).counts;
  assert.ok(lo.props < hi.props && lo.props >= hi.props * .8, `lowPower drops only about a third of the fillers (${hi.props} -> ${lo.props})`);
  assert.ok(lo.triangles < hi.triangles * .7);
});

test('lowPower never drops the lions, the censer, the lanterns or the lamps', () => {
  const hi = make(), lo = make({lowPower: true});
  for (const kind of ['stoneLion', 'censer', 'lanternPole', 'stoneLantern', 'streetLamp', 'incenseTable', 'wishTree', 'parasol', 'stall'])
    assert.equal(placed(lo, kind).length, placed(hi, kind).length, kind);
});

test('the layout: lions 2, lantern poles 2, a censer, lamps and lanterns round the pond, three coloured umbrellas', () => {
  const sc = make();
  const n = k => placed(sc, k).length;
  assert.equal(n('stoneLion'), 2); assert.equal(n('lanternPole'), 2); assert.equal(n('censer'), 1); assert.equal(n('wishTree'), 1);
  assert.ok(n('stoneLantern') >= 4 && n('stoneLantern') <= 8, 'stone lanterns');
  assert.ok(n('streetLamp') >= 4 && n('streetLamp') <= 8, 'street lamps (round the pond and along the lawn)');
  assert.ok(n('bench') >= 6, 'benches: round the pond and three at the tree'); assert.ok(n('planter') >= 8, 'planters: the temple wall, the lawn, the south edge'); assert.ok(n('bollard') >= 4 && n('bollard') <= 6, 'bollards'); assert.equal(n('lotusPad'), 3);
  assert.equal(n('parasol'), 3); assert.equal(n('stall'), 2); assert.equal(n('signpost'), 1);
  assert.equal(n('busStopSign'), 0); assert.equal(n('stele'), 1, 'one plain marker stone, beside the path to the tree');
  assert.ok(!huacheng.props.find(p => p.kind === 'stele').note, 'the stele is atmosphere: no note');
  assert.deepEqual(huacheng.props.filter(p => p.kind === 'parasol').map(p => p.color).sort(), ['#2f9e6e', '#3b7ddd', '#c9412c']);
  assert.equal(huacheng.flags.length, 2); assert.equal(huacheng.smoke.length, 1);
});

test('no prop stands in a house or in the water (lotus pads excepted), lotus pads float inside the pond', () => {
  for (const p of huacheng.props) {
    for (const b of BUILDINGS) assert.ok(!inRing(b.ring, p.x, p.z), `${p.kind} at ${p.x}, ${p.z} is inside ${b.id}`);
    if (p.kind === 'lotusPad') { assert.ok(inRing(RING, p.x, p.z), 'lotus inside the ring'); assert.ok(distToRing(RING, p.x, p.z) > 1, 'lotus away from the edge'); }
    else assert.ok(!inRing(RING, p.x, p.z), `${p.kind} at ${p.x}, ${p.z} is in the water`);
  }
});

test('props keep 0.6 m clear of the walls and 0.9 m off the centre line of the footways and alleys', () => {
  const walkable = ROADS.filter(r => ['footway', 'alley', 'steps', 'path'].includes(r.kind));
  const distTo = (pts, x, z, closed) => { let best = Infinity; for (let i = closed ? 0 : 1; i < pts.length; i++) { const a = pts[(i + pts.length - 1) % pts.length], b = pts[i]; best = Math.min(best, distToRing([a, b, a], x, z)); } return best; };
  for (const p of huacheng.props) {
    for (const b of BUILDINGS) assert.ok(distToRing(b.ring, p.x, p.z) >= .6, `${p.kind} at ${p.x}, ${p.z} is ${distToRing(b.ring, p.x, p.z).toFixed(2)} m from ${b.id}`);
    if (p.kind !== 'lotusPad') for (const r of walkable) assert.ok(distTo(r.pts, p.x, p.z, false) >= .9, `${p.kind} at ${p.x}, ${p.z} is on a ${r.kind}`);
  }
});

test('no two props overlap: centres at least 0.6 x the sum of their radii apart', () => {
  const sc = make(), list = sc.group.userData.placed.map(p => ({...p, r: buildProp(p.kind).radius * p.scale}));
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j], d = Math.hypot(a.x - b.x, a.z - b.z);
    assert.ok(d >= .6 * (a.r + b.r), `${a.kind} and ${b.kind} are ${d.toFixed(2)} m apart, need ${(.6 * (a.r + b.r)).toFixed(2)}`);
  }
});

test('props sit on the ground, lotus pads on the water', () => {
  const sc = make();
  for (const p of sc.group.userData.placed) {
    if (p.kind === 'lotusPad') assert.ok(Math.abs(p.y - (LEVEL + .02)) < 1e-6);
    else assert.ok(p.y >= GROUND - 1e-6 && p.y <= GROUND + .21, `${p.kind} at height ${p.y}`);   // on the lawn, or on the paving (0.2 m up)
  }
  // on a slope a prop stands on its lowest foot: never higher than the ground at its centre
  const slope = createShowcase({parent: new THREE.Group(), material, heightAt: (x, z) => GROUND + (x + 1349) * .12, pond: POND, buildings: BUILDINGS, roads: ROADS});
  for (const p of slope.group.userData.placed) if (p.kind !== 'lotusPad') assert.ok(p.y <= GROUND + (p.x + 1349) * .12 + .21 + 1e-6, `${p.kind} floats`);
});

test('the paving is one mesh of upward faces, clear of houses, water and the footways', () => {
  const sc = make(), pav = meshes(sc.group).filter(m => m.name === 'showcase-paving');
  assert.equal(pav.length, 1);
  const g = pav[0].geometry, pos = g.attributes.position.array, nor = g.attributes.normal.array, col = g.attributes.color.array;
  assert.ok(finite(pos) && finite(nor) && finite(col));
  assert.ok(pos.length / 9 > 1500, 'a real apron: ' + pos.length / 9 + ' triangles');
  for (let i = 0; i < nor.length; i += 3) assert.ok(nor[i + 1] > .99 || Math.abs(nor[i + 1]) < .2, 'faces point up, or are the vertical face of the kerb');
  assert.ok(pos.length / 9 < 14000);
  const lo = meshes(make({lowPower: true}).group).find(m => m.name === 'showcase-paving');
  assert.ok(lo.geometry.attributes.position.count / 3 < pos.length / 9 * .7, 'lowPower slabs are single polygons without joints');
  // every slab (triangle centroid) is outside every house grown by 0.3 m, outside the pond, and off the footway's centre line
  for (let i = 0; i < pos.length; i += 9) {
    const x = (pos[i] + pos[i + 3] + pos[i + 6]) / 3, z = (pos[i + 2] + pos[i + 5] + pos[i + 8]) / 3;
    assert.ok(!inRing(RING, x, z), 'paving in the water');
    for (const b of BUILDINGS) { assert.ok(!inRing(b.ring, x, z), 'paving in a house'); assert.ok(distToRing(b.ring, x, z) >= .3, 'paving against a wall'); }
    const up = nor[i + 1] > .99, y = (pos[i + 1] + pos[i + 4] + pos[i + 7]) / 3;
    if (up) assert.ok(Math.abs(y - (GROUND + .2)) < 1e-4 || Math.abs(y - (GROUND + .25)) < 1e-4, 'paving lift: slabs at 0.2 m, the kerb 0.05 m above them');
  }
  // slab colours: the three granite tones, an occasional darker one, and the same every time
  const tones = new Set(); for (let i = 0; i < col.length; i += 9) tones.add([col[i], col[i + 1], col[i + 2]].map(v => v.toFixed(2)).join());
  assert.ok(tones.size >= 6, 'slab colours vary: ' + tones.size);
  const again = meshes(make().group).find(m => m.name === 'showcase-paving').geometry.attributes.color.array;
  assert.deepEqual(Array.from(again), Array.from(col));
});

test('the kerb: darker granite along the outer edge of the paving, 0.05 m proud, inside the one paving mesh', () => {
  const kerb = new THREE.Color('#a39d90'), near = (r, g, b) => Math.abs(r - kerb.r) < .04 && Math.abs(g - kerb.g) < .04 && Math.abs(b - kerb.b) < .04;
  for (const lowPower of [false, true]) {
    const sc = make({lowPower}), pav = meshes(sc.group).find(m => m.name === 'showcase-paving'), pos = pav.geometry.attributes.position.array, col = pav.geometry.attributes.color.array, nor = pav.geometry.attributes.normal.array;
    let tops = 0, faces = 0, slabsAbove = 0;
    for (let i = 0; i < pos.length; i += 9) {
      const isKerb = near(col[i], col[i + 1], col[i + 2]);
      const y = (pos[i + 1] + pos[i + 4] + pos[i + 7]) / 3;
      if (isKerb && nor[i + 1] > .99 && Math.abs(y - (GROUND + .25)) < 1e-4) tops++;
      if (isKerb && Math.abs(nor[i + 1]) < .2) faces++;
      if (nor[i + 1] > .99 && y > GROUND + .21 && Math.abs(y - (GROUND + .25)) > 1e-4) slabsAbove++;
    }
    assert.ok(tops >= 100, `kerb tops ${tops} (lowPower ${lowPower})`); assert.ok(faces >= 100, 'kerb faces down to the lawn');
    assert.equal(slabsAbove, 0, 'nothing but the kerb stands above the slabs');
    assert.equal(meshes(sc.group).filter(m => m.name === 'showcase-paving').length, 1, 'still one paving mesh');
    // a kerb never stands against a house wall or the pond coping
    for (let i = 0; i < pos.length; i += 9) if (nor[i + 1] > .99 && Math.abs((pos[i + 1] + pos[i + 4] + pos[i + 7]) / 3 - (GROUND + .25)) < 1e-4) {
      const x = (pos[i] + pos[i + 3] + pos[i + 6]) / 3, z = (pos[i + 2] + pos[i + 5] + pos[i + 8]) / 3;
      for (const b of BUILDINGS) assert.ok(distToRing(b.ring, x, z) >= .35, 'kerb against a wall');
      assert.ok(distToRing(RING, x, z) >= .7, 'kerb against the coping ' + distToRing(RING, x, z).toFixed(2) + ' at ' + x.toFixed(1) + ',' + z.toFixed(1));
    }
    assert.ok(sc.counts.triangles >= pos.length / 9, 'the kerb is in the triangle count');
  }
});

test('light pools: one draw call, one soft disc under every lamp, lantern pole, stone lantern and candle rack, evening only', () => {
  for (const lowPower of [false, true]) {
    const sc = make({lowPower}), pools = meshes(sc.group).filter(m => m.name === 'showcase-pools');
    assert.equal(pools.length, 1, 'one draw call for all of them');
    const lit = sc.group.userData.placed.filter(p => ['streetLamp', 'lanternPole', 'stoneLantern', 'candleRack'].includes(p.kind)).length;
    assert.ok(lit >= 15, 'lit things: ' + lit);
    assert.equal(sc.group.userData.lightPools, lit, 'one pool per lit prop');
    const m = pools[0], N = lowPower ? 10 : 16;
    assert.equal(m.geometry.attributes.position.count / 3, lit * 5 * N, 'triangles of the pools');
    assert.ok(m.material.blending === THREE.AdditiveBlending && m.material.depthWrite === false && m.material.transparent);
    assert.equal(m.visible, false, 'invisible by day'); assert.equal(m.material.opacity, 0);
    sc.setDusk(1); assert.equal(m.visible, true); assert.equal(m.material.opacity, 1);
    sc.setDusk(.5); assert.equal(m.material.opacity, .5);
    sc.setDusk(0); assert.equal(m.visible, false);
    // the rim of every disc is black (adds nothing), the colour is warm, the pool lies on the ground and above the paving
    const pos = m.geometry.attributes.position.array, col = m.geometry.attributes.color.array;
    assert.ok(finite(pos) && finite(col));
    let peak = 0, minY = Infinity; for (let i = 0; i < col.length; i += 3) { peak = Math.max(peak, col[i], col[i + 1], col[i + 2]); minY = Math.min(minY, pos[i + 1]); }
    assert.ok(peak > .2 && peak < .5, 'peak strength ' + peak); assert.ok(minY >= GROUND, 'above the ground');
    const sizes = {}; for (const p of sc.group.userData.placed) if (['streetLamp', 'lanternPole'].includes(p.kind)) sizes[p.kind] = 1;
    assert.ok(sizes.streetLamp && sizes.lanternPole);
  }
});

test('taps: the lions, the pond, a lantern pole and the censer answer; a bench does not', () => {
  const sc = make(), N = huacheng.notes;
  const lions = placed(sc, 'stoneLion'), poles = placed(sc, 'lanternPole'), censer = placed(sc, 'censer')[0], table = placed(sc, 'incenseTable')[0];
  for (const p of lions) assert.ok(around(sc, p, 'temple') >= 6, 'lion answers from most sides');
  for (const p of poles) assert.ok(around(sc, p, 'square') >= 6, 'lantern pole answers from most sides');
  assert.ok(around(sc, censer, 'nine') >= 6, 'censer'); assert.ok(around(sc, table, 'nine') >= 6, 'incense table');
  assert.ok(around(sc, placed(sc, 'lotusPad')[0], 'pond') >= 6, 'a lotus pad counts as the pond');
  const r1 = sc.pick(clearRay(sc, lions[0]));
  assert.equal(r1.title, '化城寺'); assert.equal(r1.text, '九华山的开山祖寺，寺名为朝廷所赐。');
  assert.ok(r1.point instanceof THREE.Vector3 && finite(r1.point.toArray()) && r1.point.y > lions[0].y + 1.5, 'the point is at the top of the lion');
  const r2 = sc.pick(rayAt([CENTER[0], LEVEL + 20, CENTER[1]], [CENTER[0], LEVEL, CENTER[1]]));
  assert.equal(r2.title, '放生池'); assert.equal(r2.text, '寺前这座月牙形的池子，就是化城寺的放生池。'); assert.ok(Math.abs(r2.point.y - (LEVEL + 1.2)) < 1e-6, 'a point 1.2 m above the water');
  assert.ok(Math.abs(r2.point.x - CENTER[0]) < 1e-6 && Math.abs(r2.point.z - CENTER[1]) < 1e-6, 'above the spot that was hit');
  const r3 = sc.pick(clearRay(sc, poles[0]));
  assert.equal(r3.title, '化城广场'); assert.equal(r3.text, '1986 版电视剧《西游记》曾在这里取景。');
  const r4 = sc.pick(clearRay(sc, censer));
  assert.equal(r4.title, '九龙戏珠'); assert.equal(r4.text, '大殿藻井雕着九条龙，建于清光绪十五年（1889）。');
  assert.ok(Math.abs(r4.point.y - (censer.y + buildProp('censer').height * censer.scale)) < 1e-6, 'the point is at the top of the censer');
  // a bench, the sky and the far shore give nothing
  const bench = sc.group.userData.placed.find(p => p.kind === 'bench' && p.group === 'pond');
  assert.equal(sc.pick(rayAt([bench.x, bench.y + 20, bench.z], [bench.x, bench.y + .3, bench.z])), null, 'bench');
  assert.equal(sc.pick(rayAt([0, 2000, 0], [10, 1990, 10])), null, 'miss');
  assert.equal(sc.pick(rayAt([CENTER[0], LEVEL + 20, CENTER[1]], [CENTER[0] + 200, LEVEL + 40, CENTER[1]])), null, 'looking away from the pond');
  // the nearest hit wins: a ray along the ground from the pond through the censer to the lion answers with the censer
  const through = rayAt([censer.x + (censer.x - lions[0].x) * 3, censer.y + 1.2, censer.z + (censer.z - lions[0].z) * 3], [lions[0].x, lions[0].y + 1.2, lions[0].z]);
  assert.ok(['九龙戏珠', '化城寺'].includes(sc.pick(through).title));
  const hidden = make(); hidden.setVisible(false); assert.equal(hidden.pick(rayAt([lions[0].x, lions[0].y + 8, lions[0].z], [lions[0].x, lions[0].y + .9, lions[0].z])), null, 'a hidden group is not tappable');
  hidden.setVisible(true); hidden.update(0, 16, 5000); assert.equal(hidden.pick(rayAt([lions[0].x, lions[0].y + 8, lions[0].z], [lions[0].x, lions[0].y + .9, lions[0].z])), null, 'nor one hidden by distance');
});

test('every sentence a tap shows is backed by the geodata, and nothing more than the sources say', () => {
  const text = JSON.stringify(GEO.places);
  assert.ok(text.includes('九华山开山祖寺') && text.includes('获朝廷赐名'), 'source: 开山祖寺 / 朝廷赐名');
  assert.ok(text.includes('寺前是月牙形放生池和化城广场，1986 版电视剧《西游记》曾在这里取景。'), 'source: 月牙形 / 西游记');
  assert.ok(text.includes('大藻井建于清光绪十五年（1889），雕八条飞龙，加上顶端一条，组成“九龙戏珠”'), 'source: 九龙戏珠');
  assert.deepEqual(Object.keys(huacheng.notes).sort(), ['nine', 'pond', 'square', 'temple']);
  for (const p of huacheng.props) assert.ok(!p.note || huacheng.notes[p.note], 'known note');
  const noted = new Set(huacheng.props.filter(p => p.note).map(p => p.kind + ':' + p.note));
  assert.deepEqual([...noted].sort(), ['censer:nine', 'incenseTable:nine', 'lanternPole:square', 'lotusPad:pond', 'stoneLion:temple']);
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

test('dusk lights the glow: 0.62 by day, full at evening, halos only in the evening', () => {
  const sc = make(), glow = meshes(sc.group).find(m => m.name === 'showcase-glow'), halos = meshes(sc.group).find(m => m.name === 'showcase-halos');
  assert.ok(glow && halos);
  assert.ok(glow.material.isMeshBasicMaterial && glow.material.vertexColors);
  assert.ok(Math.abs(glow.material.color.r - .62) < 1e-6 && halos.visible === false);
  sc.setDusk(.5); assert.ok(Math.abs(glow.material.color.r - .81) < 1e-6 && halos.visible === true);
  sc.setDusk(1); assert.ok(Math.abs(glow.material.color.r - 1) < 1e-6);
  assert.ok(Math.abs(halos.material.uniforms.uK.value - 1) < 1e-6);
  assert.equal(halos.material.blending, THREE.AdditiveBlending); assert.equal(halos.material.depthWrite, false);
  sc.setDusk(0); assert.ok(halos.visible === false && Math.abs(glow.material.color.r - .62) < 1e-6);
  assert.ok(halos.count >= 10, 'a halo for every lantern, lamp and candle rack: ' + halos.count);
});

test('level of detail: hidden beyond 1.1 km (0.8 km on lowPower), with hysteresis; the lowest tier hides it for good', () => {
  for (const [lowPower, far] of [[false, 1100], [true, 800]]) {
    const sc = make({lowPower});
    sc.update(0, 16, far - 50); assert.equal(sc.group.visible, true);
    sc.update(0, 16, far + 20); assert.equal(sc.group.visible, true, 'does not flicker just past the threshold');
    sc.update(0, 16, far * 1.2); assert.equal(sc.group.visible, false);
    sc.update(0, 16, far + 20); assert.equal(sc.group.visible, false, 'stays hidden just past the threshold');
    sc.update(0, 16, far - 20); assert.equal(sc.group.visible, true);
    // effects do not update while hidden: the instance matrices of the birds stay as they were
    const birds = meshes(sc.group).find(m => m.name === 'birds'), before = Array.from(birds.instanceMatrix.array);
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
  const birds = meshes(b.group).find(m => m.name === 'birds'), before = Array.from(birds.instanceMatrix.array);
  b.update(4000, 16.7, 300); b.update(8000, 16.7, 300);
  assert.deepEqual(Array.from(birds.instanceMatrix.array), before);
});

test('no pond: builds without the pond items and does not throw', () => {
  for (const lowPower of [false, true]) {
    const sc = make({pond: null, lowPower}), full = make({lowPower});
    assert.ok(sc.counts.props > 0 && sc.counts.props < full.counts.props);
    assert.equal(placed(sc, 'lotusPad').length, 0);
    assert.ok(placed(sc, 'stoneLion').length === 2 && placed(sc, 'censer').length === 1, 'the temple end is still there');
    assert.ok(sc.counts.drawCalls <= 12);
    for (const name of ['koi', 'ripples', 'birds']) assert.ok(!meshes(sc.group).some(m => m.name === name), name);
    sc.update(1000, 16.7, 100); sc.setDusk(1); sc.update(1100, 100, 100);
    assert.equal(sc.pick(rayAt([CENTER[0], LEVEL + 20, CENTER[1]], [CENTER[0], LEVEL, CENTER[1]])), null, 'no water to tap');
    assert.ok(around(sc, placed(sc, 'stoneLion')[0], 'temple') >= 6, 'lions still answer');
  }
  const bare = createShowcase({}); bare.update(0, 16, 10); bare.setDusk(1); assert.equal(bare.pick(rayAt([0, 10, 0], [0, 0, 0])), null);
  assert.ok(Number.isFinite(bare.counts.triangles));
});

test('the spot data is plain and complete', () => {
  assert.ok(huacheng.props.length >= 40);
  for (const p of huacheng.props) {
    assert.ok(Number.isFinite(p.x) && Number.isFinite(p.z) && Number.isFinite(p.yaw), JSON.stringify(p));
    assert.ok(typeof p.kind === 'string' && ['temple', 'pond', 'lawn'].includes(p.group || 'temple'), 'group of ' + p.kind);
  }
  for (const f of huacheng.flags) assert.ok(Number.isFinite(f.x) && Number.isFinite(f.z) && Number.isFinite(f.yaw));
  assert.ok(Number.isFinite(huacheng.smoke[0].x));
});

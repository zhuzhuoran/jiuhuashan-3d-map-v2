import test from 'node:test';
import assert from 'node:assert/strict';
import {createWalks, WALK_LIMIT, walkMinutes} from '../site/walk.js';

const height = () => 0;
const lower = {kind: 'footway', pts: [[-48, 0], [0, 0]], h: [0, 0]};
const upper = {kind: 'footway', pts: [[.6, 0], [20, 0]], h: [3, 3]};

test('neighboring roads over 2.5 m apart remain separate in a shared cell', () => {
  const from = {x: -48, z: 0}, there = {x: 20, z: 0};
  assert.equal(createWalks({roads: [lower, upper], from, height}).to(there).gap, 20);
  const sameGrade = {...upper, h: [2.4, 2.4]};
  assert.equal(createWalks({roads: [lower, sameGrade], from, height}).to(there).gap, 0);
});

test('shared ground junctions merge across cell edges despite independent grades', () => {
  const a = {...lower, pts: [[-48, 0], [1.4, 0]]};
  const b = {...upper, pts: [[1.6, 0], [20, 0]]};
  const from = {x: -48, z: 0}, there = {x: 20, z: 0};
  const gap = road => createWalks({roads: [a, road], from, height}).to(there).gap;
  assert.equal(gap(b), 0);
  assert.equal(gap({...b, h: [1, 1], layer: 1}), 19);
  assert.equal(gap({...b, pts: [[1.4, 0], [20, 0]], bridge: true}), 19);
});

test('coincident endpoints on the same explicit bridge layer still require compatible elevations', () => {
  const a = {...lower, bridge: true, layer: 1};
  const b = {...upper, bridge: true, layer: 1, pts: [[0, 0], [20, 0]]};
  const from = {x: -48, z: 0}, there = {x: 20, z: 0};
  assert.equal(createWalks({roads: [a, {...b, h: [10, 10]}], from, height}).to(there).gap, 20);
  assert.equal(createWalks({roads: [a, {...b, h: [2, 2]}], from, height}).to(there).gap, 0);
});

test('the actual surveyed junction survives an earlier merge elsewhere in the same cell', () => {
  const stub = {kind: 'footway', pts: [[-48, 0], [0, 0]], h: [0, 0]};
  const approach = {kind: 'footway', pts: [[.8, 0], [0, 15]], h: [0, 0]};
  const continuation = {kind: 'footway', pts: [[.8, 0], [20, 0]], h: [3.5, 3.5]};
  assert.equal(createWalks({roads: [stub, approach, continuation], from: {x: -48, z: 0}, height}).to({x:20,z:0}).gap,0);
});

test('empty network is safe on repeated calls', () => {
  const from = {x: 0, z: 0}, walks = createWalks({roads: [], from, height});
  assert.equal(walks.to(from), null);
  assert.equal(walks.route(from, '空路网'), null);
});

test('every walk entry point rejects invalid coordinates, even with a precomputed walk', () => {
  const walks = createWalks({from: {x: -48, z: 0}, roads: [lower], height});
  const valid = {x: 0, z: 0, n: '路口'}, walk = walks.to(valid);
  assert.ok(walk);
  for (const bad of [null, undefined, {x: null, z: 0}, {x: '0', z: '0'}, {x: NaN, z: 0}, {x: 0, z: Infinity}]) {
    assert.equal(walks.to(bad), null);
    assert.equal(walks.route(bad, '无效地点', walk), null);
    assert.equal(walks.between(bad, valid), null);
    assert.equal(walks.between(valid, bad), null);
    assert.equal(walks.toHome(bad), null);
    assert.equal(walks.returnRoute(bad, '无效地点', walk), null);
    assert.equal(walks.tripRoute([valid, bad]), null);
  }
  for (const bad of [null, {}, [, valid]]) assert.equal(walks.tripRoute(bad), null);
  const invalidHome = createWalks({from: null, roads: [lower], height});
  assert.equal(invalidHome.to(valid), null);
  assert.equal(invalidHome.route(valid, '路口', walk), null);
  assert.equal(invalidHome.returnRoute(valid, '路口', walk), null);
  assert.equal(invalidHome.tripRoute([valid]), null);
});

test('a closed road with duplicate points reconstructs a finite walk', {timeout: 1000}, () => {
  const road = {kind: 'footway', pts: [[0, 0], [16, 0], [16, 0], [16, 24], [0, 24], [0, 0]]};
  const walks = createWalks({roads: [road], from: {x: 0, z: 0}, height});
  const walk = walks.to({x: 16, z: 24});
  assert.equal(walk.m, 40);
  assert.ok(walk.pts.length < 10);
});

const start = {n: '三角洲车站', x: 0, z: 0};
const climb = {n: '山门', x: 480, z: 0};
const terrace = {n: '平台', displayName: '观景平台', x: 720, z: 0};
const far = {n: '远峰', x: 1700, z: 1000};
const slope = x => x / 5;
const gradedWalks = () => createWalks({from: start, height: slope, roads: [
  {kind: 'footway', pts: [[0, 0], [480, 0]]},
  {kind: 'steps', pts: [[480, 0], [720, 0]]},
]});

test('between walks routed legs with connectors and handles one snapped node', () => {
  const walks = gradedWalks();
  const a = {...climb, z: 3}, b = {...terrace, z: 4};
  const walk = walks.between(a, b);
  assert.equal(walk.gap, 4);
  assert.equal(walk.m, 247);
  assert.equal(walk.up, 48);
  assert.equal(walk.minutes, Math.round(walkMinutes(240, 48, 'steps') + walkMinutes(7, 0)));
  assert.deepEqual(walk.segments.map(s => s.kind), ['connector', 'mapped', 'connector']);
  assert.deepEqual(walk.pts[0], [480, 3]);
  assert.deepEqual(walk.pts.at(-1), [720, 4]);
  assert.equal(walks.between(a, {...a, z: -4}).m, 7);
  assert.equal(walks.between(a, {...a, z: -4}).minutes, 1);
  assert.equal(walks.between(far, b), null);
  assert.equal(walks.between(a, far), null);
});

test('reverse tree agrees with independent forward searches and swaps ascent and descent', () => {
  const walks = gradedWalks();
  for (const point of [climb, terrace, {x: 652, z: -8}]) {
    const outward = walks.to(point), back = walks.toHome(point);
    const fromHere = walks.between(point, start);
    assert.deepEqual({...back, gap: fromHere.gap}, fromHere);
    assert.deepEqual([back.up, back.down], [outward.down, outward.up]);
    assert.ok(back.minutes < outward.minutes);
  }
  assert.equal(walks.toHome(far), null);
  const route = walks.returnRoute(climb, '山门');
  assert.equal(route.id, 'walk-back:山门');
  assert.equal(route.name, '山门 · 步行回三角洲车站');
  assert.deepEqual(route.stops.map(s => s.n), ['山门', '三角洲车站']);
  assert.deepEqual(route.legs[0].parts[0].pts, walks.toHome(climb).pts);
  assert.equal(walks.returnRoute({x: 480, z: 0}, '我的位置').id, 'walk-back:gps');
});

test('reverse routing finds a different shortcut when directional edge costs change the optimum', () => {
  const from = {x: 0, z: 0}, end = {x: 240, z: 0};
  const roads = [
    {kind: 'steps', pts: [[0, 0], [240, 0]], h: [0, 40]},
    {kind: 'footway', pts: [[0, 0], [120, 20], [240, 0]], h: [0, 42, 40]},
  ];
  const walks = createWalks({roads, from, height: x => x / 6});
  assert.ok(walks.to(end).pts.some(([, z]) => z > 0));
  assert.ok(walks.toHome(end).pts.every(([, z]) => z === 0));
  assert.deepEqual(walks.toHome(end), walks.between(end, from));
});

test('trip skips repeated stops, tallies only walks, and keeps transfers geometry-free', () => {
  const walks = gradedWalks(), route = walks.tripRoute([start, climb, {...climb}, far, terrace, start]);
  assert.deepEqual(route.stops.map(s => s.n), ['三角洲车站', '山门', '远峰', '观景平台', '三角洲车站']);
  assert.equal(route.transferCount, 2);
  assert.deepEqual(route.legs.slice(1, 3), [
    {from: 1, to: 2, transfer: true, parts: [], note: '步行较远，建议坐景交车或索道'},
    {from: 2, to: 3, transfer: true, parts: [], note: '步行较远，建议坐景交车或索道'},
  ]);
  assert.equal(route.walkMinutes, walks.to(climb).minutes + walks.toHome(terrace).minutes);
  assert.equal(route.walkM, 1200);
  assert.equal(route.climb, 96);
  assert.equal(route.descent, 144);
  assert.match(route.duration, /另有 2 段需乘车（未计时）/);
  assert.deepEqual(walks.tripRoute([climb]).stops.map(s => s.n), ['三角洲车站', '山门']);
  assert.equal(walks.tripRoute([start, {...start}]), null);
  assert.equal(walks.tripRoute([]), null);
  assert.equal(walks.tripRoute([far]).allTransfer, true);
  const distant = {n: '远处', x: 12000, z: 0};
  const long = createWalks({from: start, height, roads: [{kind: 'footway', pts: [[0, 0], [12000, 0]]}]});
  assert.ok(long.to(distant).minutes > WALK_LIMIT);
  assert.equal(long.tripRoute([distant]).allTransfer, true);
});

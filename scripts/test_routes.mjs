import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {EventDispatcher, Group, PerspectiveCamera, Vector3} from 'three';
import {at, buildRoutePath, sampleRoutePart, setupRoutes} from '../site/routes.js';

const hAt = () => 20, surfaceAt = () => 30;
const route = {
  id: 'bus', name: 'Bus', short: 'Bus', duration: '5 min', walkM: 0,
  walkMinutes: 0, climb: 0, tips: [], sources: [],
  stops: [{place: 'A', n: 'A', x: 0, z: 0}, {place: 'B', n: 'B', x: 12, z: 0}],
  legs: [{parts: [{mode: 'bus', pts: [[0, 0], [12, 0]], m: 12, minutes: 5}]}],
};

test('zero-length and empty cable samples and legs are finite', () => {
  const points = sampleRoutePart({mode: 'cable', pts: [[0, 0], [0, 0]]}, hAt);
  assert.deepEqual(points.map(p => p.toArray()), [[0, 42, 0]]);
  assert.deepEqual(sampleRoutePart({mode: 'cable', pts: []}, hAt), []);
  const empty = buildRoutePath(route, []);
  assert.deepEqual(empty.stopAt, [0, 0]);
  assert.deepEqual(empty.legEnd, [0]);
  assert.equal(empty.total, 0);
});

test('walking samples follow a cut-in stair below the discarded DEM and hug step edges', () => {
  const tread = (x, z) => x < 8 ? 13 : 14;
  const points = sampleRoutePart({mode: 'walk', pts: [[0, 0], [12, 0]]}, hAt, tread);
  assert.ok(points.length > 7, 'step edge is subdivided');
  // Every segment's interior midpoint must stay at or above the visible tread beneath it (zero wall/terrace slicing).
  for (let i = 0; i + 1 < points.length; i++) {
    const a = points[i], b = points[i + 1];
    const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, my = (a.y + b.y) / 2;
    assert.ok(my >= tread(mx, mz) + .89, `seg ${i} midpoint (${mx.toFixed(4)}, ${my.toFixed(3)}) below tread ${tread(mx, mz)}`);
  }
  // When a court wall extends 0.5 m outside its inner polygon (outer face at x = 7.5, surface footprint to 7.35),
  // the vertical riser sits strictly outside the outer wall face (x < 7.5) so close-up rays never hit the wall first.
  const wallOuter = 7.5, wallSurface = x => x >= wallOuter - .15 ? 20 : 12;
  const climb = sampleRoutePart({mode: 'walk', pts: [[5, 0], [10, 0]]}, hAt, wallSurface);
  const riserIdx = climb.findIndex((p, i) => i + 1 < climb.length && Math.abs(climb[i + 1].y - p.y) > 1);
  assert.ok(riserIdx >= 0, 'vertical riser is emitted');
  const r0 = climb[riserIdx], r1 = climb[riserIdx + 1];
  for (const frac of [.25, .5, .75]) {
    const rx = r0.x + (r1.x - r0.x) * frac;
    assert.ok(rx < wallOuter, `riser at ${frac} (${rx.toFixed(3)}) must stay outside wall face ${wallOuter}`);
  }
});

function setup(t) {
  const dom = new JSDOM(fs.readFileSync('site/index.html', 'utf8')), win = dom.window;
  const globals = {document: win.document, Element: win.Element, innerWidth: 390, innerHeight: 844,
    addEventListener: win.addEventListener.bind(win), removeEventListener: win.removeEventListener.bind(win),
    matchMedia: () => ({matches: true})};
  const before = Object.fromEntries(Object.keys(globals).map(k => [k, globalThis[k]]));
  Object.assign(globalThis, globals);
  let routes;
  t.after(() => { routes?.dispose(); win.close(); Object.assign(globalThis, before); });
  const world = new Group(), camera = new PerspectiveCamera();
  const pose = (x, z, d) => ({target: new Vector3(x, 20, z), pos: new Vector3(x, 20 + d / 2, z + d)});
  const routeSurface = (x, z) => z < 0 ? 10 : x >= 2000 ? 80 : x >= 1000 ? 60 : surfaceAt(x, z);
  const controls = Object.assign(new EventDispatcher(), {target: new Vector3()});
  let frame;
  routes = setupRoutes({routes: [], world, camera, controls, hAt, surfaceAt: routeSurface, pose,
    fly: to => assert.ok(to.pos.toArray().every(Number.isFinite)), onFrame: f => { frame = f; }, openPanel() {},
    closeSheetsForRoute() {}, cancelFlight() {},
    visibleRect: () => ({left: 0, right: 390, top: 75, bottom: 420, shiftX: 0, shiftY: 175}),
  });
  return {routes, world, doc: win.document, controls, camera, frame,
    traveller: world.children.find(child => child.renderOrder === 1e6)};
}

test('all-bus detail omits its profile and lines follow the active road or stair height', t => {
  const {routes, world, doc} = setup(t);
  routes.open(route);
  assert.equal(doc.querySelector('.route-profile'), null);
  const line = world.children[0].children.find(o => o.isLine2);
  assert.ok(Math.abs(line.geometry.attributes.instanceStart.getY(0) - 30.9) < 1e-5);
  routes.setExaggeration(y => y * .625);
  assert.ok(Math.abs(line.geometry.attributes.instanceStart.getY(0) - 19.65) < 1e-5);
  assert.equal(routes.labelObjects[0].position.y, 27.75);
  assert.doesNotMatch(doc.querySelector('#route-detail').textContent, /NaN|Infinity/);

  const stairs = {...route, id: 'stairs', legs: [{parts: [{mode: 'walk', pts: [[0, -3], [12, -3]]}]}]};
  routes.open(stairs);
  const stairLine = world.children[0].children.find(o => o.isLine2);
  for (const exaggeration of [1, 1.6, 1.8]) {
    const transform = y => y * exaggeration / 1.6;
    routes.setExaggeration(transform);
    assert.ok(Math.abs(stairLine.geometry.attributes.instanceStart.getY(0) - (transform(10) + .9)) < 1e-5);
  }
});

const trail = (a, b) => ({minutes: 2, parts: [{mode: 'walk', pts: [[a, 0], [b, 0]], m: b - a, up: 0, down: 0, minutes: 2}]});
const mixed = {
  ...route, id: 'trip:custom', adhoc: true, transferCount: 2, walkMinutes: 4, walkM: 28,
  stops: [0, 12, 2000, 2016, 3000].map((x, i) => ({n: String(i + 1), place: String(i + 1), x, z: 0})),
  legs: [trail(0, 12), {transfer: true, parts: [], note: '按现场班次换乘'}, trail(2000, 2016), {transfer: true, parts: []}],
};

test('a transfer uses zero paced distance and sampling jumps past the gap', () => {
  const path = buildRoutePath(mixed, [0, 12, 2000, 2016].map((x, i) => ({
    p: new Vector3(x, 20, 0), mode: 'walk', leg: i < 2 ? 0 : 2, discontinuous: i === 2,
  })));
  assert.deepEqual(path.cum, [0, 12, 12, 28]);
  assert.deepEqual(path.legEnd, [12, 12, 28, 28]);
  assert.deepEqual(path.stopAt, [0, 12, 12, 28, 28]);
  assert.deepEqual(path.breaks, [{s: 12, i: 2, leg: 2}]);
  assert.equal(at(path, 11.99).x, 11.99);
  assert.equal(at(path, 12).x, 2000);
  assert.equal(at(path, 13).x, 2001);
});

test('transfer detail keeps the profile dots attached to their own stops', t => {
  const {routes, doc} = setup(t);
  routes.open(mixed);
  assert.match(doc.querySelector('.route-stats').textContent, /另有 2 段需乘车接驳提示.*步行约 4 分钟/);
  assert.deepEqual([...doc.querySelectorAll('.rh-leg')].map(el => el.textContent), ['步行 2 分钟', '需乘车', '步行 2 分钟', '需乘车']);
  assert.equal(doc.querySelectorAll('.rs-leg-text')[1].textContent, '按现场班次换乘');
  const profile = doc.querySelector('.pf-line').getAttribute('d');
  assert.equal(profile.match(/M/g).length, 2);
  assert.doesNotMatch(profile, /NaN|Infinity/);
  const dots = [...doc.querySelectorAll('.route-profile circle')];
  assert.equal(dots.length, 5);
  assert.equal(dots[1].getAttribute('cx'), dots[2].getAttribute('cx'));
  assert.equal(dots[1].getAttribute('cy'), dots[0].getAttribute('cy'));
  assert.equal(dots[2].getAttribute('cy'), dots[3].getAttribute('cy'));
  assert.ok(+dots[2].getAttribute('cy') < +dots[1].getAttribute('cy'));
});

test('leading, middle, consecutive and trailing transfers snap both camera and traveller to each arrival', t => {
  const {routes, doc, controls, camera, traveller, frame} = setup(t);
  const transfer = {transfer: true, parts: []}, x = [0, 1000, 1012, 2000, 3000, 3016, 4000];
  const stops = x.map((x, i) => ({n: String(i), place: String(i), x, z: i === 6 ? 14 : 0}));
  const legs = [transfer, trail(1000, 1012), transfer, transfer, trail(3000, 3016), transfer];
  routes.open({...mixed, stops, legs, transferCount: 4});
  routes.startPreview();
  let now = 0, previous = -1;
  const arrivals = [];
  const supported = x => [0, 2000, 4000].includes(x) || (x >= 1000 && x <= 1012) || (x >= 3000 && x <= 3016);
  while (routes.previewing && now < 40000) {
    frame(now += 64, 64);
    assert.ok(supported(controls.target.x), `camera crossed unsupported terrain at ${controls.target.x}`);
    assert.ok(supported(traveller.position.x), `traveller crossed unsupported terrain at ${traveller.position.x}`);
    const i = Number(doc.querySelector('.rh-stop.current')?.dataset.i);
    if (i !== previous && legs[i - 1]?.transfer) {
      const stop = stops[i];
      arrivals.push(i);
      assert.deepEqual([controls.target.x, controls.target.z], [stop.x, stop.z]);
      assert.deepEqual([traveller.position.x, traveller.position.z], [stop.x, stop.z]);
      assert.ok(Math.abs(camera.position.distanceTo(controls.target) - 250) < 1e-6);
      assert.match(doc.querySelector('.rh-tip').textContent, /此段步行较远/);
    }
    previous = i;
  }
  assert.deepEqual(arrivals, [1, 3, 4, 6]);
  assert.equal(routes.previewing, false);
  routes.close();
});

test('live distances are quantized, focusable by stop, and isolated from the announcement', t => {
  const {routes, doc} = setup(t);
  routes.open(mixed);
  const live = doc.querySelector('.rh-live'), announcement = doc.querySelector('.rh-text small'), original = announcement.firstChild;
  assert.equal(live.hidden, true);
  routes.setLocation({x: -25, z: 0});
  assert.equal(live.textContent, '离「1」约 30 米（直线）');
  assert.equal(announcement.firstChild, original);
  routes.setLocation({x: 11, z: 0});
  assert.equal(live.textContent, '离「2」约 10 米（直线）');
  doc.querySelector('.rh-stop[data-i="2"] button').click();
  assert.equal(live.textContent, '离「3」约 1.99 公里（直线）');
  routes.setLocation(null);
  assert.equal(live.hidden, true);
  routes.setLocation({x: 25, z: 0});
  routes.startPreview();
  assert.equal(live.hidden, true);
  routes.stopPreview();
  assert.equal(live.hidden, true);
  routes.close();
  assert.equal(live.hidden, true);
});

test('GPS return targets the guesthouse and retains each 10 m increment above one kilometre', t => {
  const {routes, doc} = setup(t);
  routes.open({...route, stops: [
    {place: 'gps', n: '我的位置', x: 0, z: 0}, {place: 'home', n: '居之林民宿', x: 1060, z: 0},
  ], legs: [trail(0, 1060)]});
  for (const metres of [1000, 1010, 1020, 1060]) {
    routes.setLocation({x: 1060 - metres, z: 0});
    assert.equal(doc.querySelector('.rh-live').textContent, '离「居之林民宿」约 ' + (metres / 1000).toFixed(2) + ' 公里（直线）');
  }
});

import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import {createSpatialBatch, AdaptiveResolution, frameSummary, isThrottledFrame} from '../site/render-performance.js';

function fixture(indexed, packVisible = false) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([
    0,0,0, 2,0,0, 0,2,0, 1000,0,0, 1002,0,0, 1000,2,0
  ], 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0,0,1,0,0,1,0,0,1,0,0,1], 2));
  if (indexed) geometry.setIndex([0,1,2,3,4,5]);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({side: THREE.DoubleSide}));
  mesh.userData.triangleIds = [17, 83];
  mesh.position.set(3, 2, -1);
  const world = new THREE.Group(); world.add(mesh);
  mesh.castShadow = true;
  const batch = createSpatialBatch(mesh, {cellSize: 100, packVisible});
  const hits = x => {
    world.updateMatrixWorld(true);
    const p = mesh.localToWorld(new THREE.Vector3(x, .25, 0));
    return new THREE.Raycaster(p.clone().add(new THREE.Vector3(0,0,10)), new THREE.Vector3(0,0,-1)).intersectObjects([mesh], true);
  };
  return {geometry, mesh, world, batch, hits};
}

for (const indexed of [false, true]) {
  test(`spatial ${indexed ? 'indexed' : 'non-indexed'} batch shares attributes and preserves every triangle`, () => {
    const {geometry, batch} = fixture(indexed);
    assert.equal(batch.chunks.length, 2);
    assert.equal(batch.chunks.reduce((n, c) => n + c.geometry.index.count, 0), 6);
    for (const c of batch.chunks) {
      for (const name of ['position', 'normal', 'uv']) assert.equal(c.geometry.attributes[name], geometry.attributes[name]);
      assert.ok(c.geometry.boundingSphere.radius < 2, 'bounds must ignore the other tile despite shared vertex attributes');
    }
  });
  test(`picking IDs survive near/far switches and height changes (${indexed})`, () => {
    const {mesh, world, batch, hits, geometry} = fixture(indexed);
    for (const scale of [1, 1.8]) for (const distance of [8000, 200, 8000, 200]) {
      world.scale.y = scale; batch.update(distance);
      for (const [x, id] of [[.25,17],[1000.25,83]]) {
        const found = hits(x);
        assert.equal(found.length, 1, 'hidden or visible tile children must not create duplicate hits');
        assert.equal(found[0].object, mesh);
        assert.equal(mesh.userData.triangleIds[found[0].faceIndex], id);
      }
      assert.equal(geometry.drawRange.count, batch.near ? 0 : Infinity, 'raycast must restore rendering range');
    }
  });
}

test('near/far hysteresis avoids toggling around a single boundary', () => {
  const {batch} = fixture(false);
  batch.update(2050); assert.equal(batch.near, true);
  batch.update(2400); assert.equal(batch.near, true);
  batch.update(2550); assert.equal(batch.near, false);
  batch.update(2200); assert.equal(batch.near, false);
  batch.update(2000); assert.equal(batch.near, true);
});

test('picking restores range even if the delegated raycast throws', () => {
  const geometry = new THREE.PlaneGeometry(2, 2);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial());
  mesh.raycast = () => { throw new Error('probe'); };
  const batch = createSpatialBatch(mesh); batch.update(100);
  assert.throws(() => mesh.raycast(null, []), /probe/);
  assert.equal(geometry.drawRange.count, 0);
});

test('packed tiles keep shared vertices, off-screen shadow casters and original picking IDs', () => {
  const {mesh, geometry, batch, hits} = fixture(true, true);
  const [packed] = mesh.children;
  const view = {intersectsSphere: sphere => sphere.center.x < 100};
  const shadow = {intersectsSphere: sphere => sphere.center.x > 900};
  batch.update(100);
  batch.updateVisibility(view, shadow);
  assert.deepEqual(Array.from(packed.geometry.index.array), [0, 1, 2, 3, 4, 5]);
  assert.equal(packed.geometry.drawRange.count, 6);
  assert.equal(packed.geometry.attributes.position, geometry.attributes.position);
  batch.updateVisibility(view);
  assert.equal(packed.geometry.drawRange.count, 3);
  const previous = packed.geometry.index.version;
  batch.updateVisibility(view);
  assert.equal(packed.geometry.index.version, previous, 'unchanged selection reuses the index upload');
  assert.equal(mesh.userData.triangleIds[hits(1000.25)[0].faceIndex], 83);
  assert.equal(geometry.drawRange.count, 0);
  batch.update(8000);
  assert.equal(packed.visible, false);
  assert.equal(geometry.drawRange.count, Infinity);
});

const slow = Array(60).fill(42), fast = Array(60).fill(16.7);
test('jittery 30 Hz frames are not slow', () => {
  const samples = Array.from({length: 60}, (_, i) => 33 + i % 6 / 2);
  assert.equal(frameSummary(samples).slow, false);
});

test('focused slow GPU-bound frames still count towards adaptive quality', () => {
  assert.equal(isThrottledFrame(150, 8, true), false);
  assert.equal(isThrottledFrame(250, 8), false);
});

test('only long unfocused gaps with little work are throttled frames', () => {
  assert.equal(isThrottledFrame(250, 8, false), true);
  assert.equal(isThrottledFrame(250, 90, false), false);
  assert.equal(isThrottledFrame(150, 8, false), false);
  assert.equal(isThrottledFrame(50, 5, false), false);
});
test('resolution steps down before allowing a quality downgrade', () => {
  const r = new AdaptiveResolution(1.5);
  assert.equal(r.observe(slow, 3000).action, 'resolution-down'); assert.equal(r.limit, 1.25);
  assert.equal(r.observe(slow, 4000).action, 'hold'); assert.equal(r.limit, 1.25);
  assert.equal(r.observe(slow, 6000).action, 'resolution-down'); assert.equal(r.limit, 1);
  assert.equal(r.observe(slow, 9000).action, 'tier-down');
});

test('idle clarity preserves the active budget and sustained headroom recovers it slowly', () => {
  const r = new AdaptiveResolution(1.5);
  r.observe(slow, 3000);
  assert.equal(r.pixelRatio(true), 1.5); assert.equal(r.pixelRatio(false), 1.25);
  assert.equal(r.observe(fast, 10000).action, 'hold');
  assert.equal(r.observe(fast, 19000).action, 'resolution-up'); assert.equal(r.limit, 1.5);
});

test('device caps, tier changes and emergency resolution never exceed their ceiling', () => {
  const r = new AdaptiveResolution(1.2); r.observe(slow, 3000);
  assert.equal(r.limit, 1); assert.equal(r.pixelRatio(true), 1.2);
  r.setCeiling(.8, true); assert.equal(r.limit, .8); assert.equal(r.floor, .8);
  assert.equal(r.observe(slow, 6000).action, 'tier-down');
  r.setCeiling(2, true); assert.equal(r.limit, 2);
});

test('frame pressure retains frequent long frames rather than trimming them out', () => {
  const s = frameSummary([...Array(50).fill(16.7), ...Array(10).fill(80)]);
  assert.ok(s.mean < 34); assert.equal(s.slow, true); assert.equal(s.fast, false);
  assert.equal(frameSummary(Array(60).fill(33.333)).slow, false, 'stable 30 fps should not continually downgrade');
  assert.equal(frameSummary([]).action, undefined); assert.equal(frameSummary([]).slow, false);
});

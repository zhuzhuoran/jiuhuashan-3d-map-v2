import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createShowcase} from '../site/showcase/index.js';

test('rotated platform hits its finite top before a more distant hit in a different spot', () => {
 const ray = y => new THREE.Raycaster(new THREE.Vector3(1, y, 0), new THREE.Vector3(0, -1, 0));
 const notes = {platform: {title: '石台', text: '台面'}, sphere: {title: '球形区域', text: '范围'}};
 const platform = {id: 'platform', notes, props: [
  {kind: 'stonePlatform', x: 0, z: 0, y: 100, h: 2, w: 12, d: 7, yaw: 35, mirror: true, scale: 1.2, note: 'platform'},
 ]};
 const spot = {id: 'other', notes, props: [{kind: 'stool', x: 10, z: 10}],
  picks: [{x: 1, z: 0, up: .5, r: .2, note: 'sphere'}]};
 const s = createShowcase({heightAt: () => 100, spots: [spot, platform], useCameraMarker: false});
 const hit = s.pick(ray(115));
 assert.equal(hit.title, '石台');
 assert.ok(Number.isFinite(hit.distance));
 assert.ok(hit.distance < 14.3);
 const step = new THREE.Vector3(4.34 * 1.2, 115, -4.2 * 1.2)
   .applyAxisAngle(new THREE.Vector3(0, 1, 0), 35 * Math.PI / 180);
 const down = new THREE.Vector3(0, -1, 0);
 const stepHit = s.pick(new THREE.Raycaster(step, down));
 assert.equal(stepHit.title, '石台');
 assert.ok(Math.abs(stepHit.distance - (15 - .225 * 1.2)) < 1e-6);
 const clear = new THREE.Vector3(4.34 * 1.2, 115, 4.2 * 1.2)
   .applyAxisAngle(new THREE.Vector3(0, 1, 0), 35 * Math.PI / 180);
 assert.equal(s.pick(new THREE.Raycaster(clear, down)), null);
 const transform = h => 50 + (h - 50) * .625;
 s.setExaggeration(transform);
 const moved = s.pick(ray(115 + transform(100) - 100));
 assert.ok(Math.abs(moved.distance - hit.distance) < 1e-8);
 assert.ok(Math.abs(moved.point.y - hit.point.y - (transform(100) - 100)) < 1e-8);
 s.setExaggeration(h => h);
 assert.equal(s.pick(ray(115)).distance, hit.distance);
});

test('ranks overlapping spots by the ray entry rather than the note anchor', () => {
 const props = [{kind: 'stool', x: 15, z: 15}];
 const a = {id: 'a', props, notes: {n: {title: 'near surface'}}, picks: [{x: 4, z: 0, up: 4, r: 8, note: 'n'}]};
 const b = {id: 'b', props, notes: {n: {title: 'near anchor'}}, picks: [{x: 0, z: 0, up: 8, r: .5, note: 'n'}]};
 const s = createShowcase({heightAt: () => 0, spots: [b, a]});
 const hit = s.pick(new THREE.Raycaster(new THREE.Vector3(0, 20, 0), new THREE.Vector3(0, -1, 0)));
 assert.equal(hit.title, 'near surface');
 assert.ok(hit.distance < 11.5);
});

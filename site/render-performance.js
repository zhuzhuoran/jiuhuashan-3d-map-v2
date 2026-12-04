import * as THREE from 'three';

// Keep the original heights so repeated slider changes cannot accumulate drift.
// Slices share a ground anchor while retaining all model offsets above it.
export function bindHeightSlices(geometry, slices, vertexY) {
  const position = geometry.attributes.position, array = position.array;
  const initial = Float32Array.from({length: position.count}, (_, i) => array[i * 3 + 1]);
  return groundY => {
    for (const [start, end, base] of slices) {
      const dy = groundY(base) - base;
      if (vertexY) {
        for (let i = start; i < end; i++) array[i * 3 + 1] = vertexY(i, groundY, base) ?? initial[i] + dy;
      } else {
        for (let i = start; i < end; i++) array[i * 3 + 1] = initial[i] + dy;
      }
    }
    position.needsUpdate = true;
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
  };
}

// Share vertex attributes with the existing batch. Only the tile indices and bounds
// are new: the original mesh remains the owner of its vertices and picking IDs.
// These geometries live for the scene's lifetime. Do not dispose a tile on a LOD
// switch: r160 does not reference-count GPU buffers shared between geometries.
export function createSpatialBatch(mesh, {cellSize = 400, enterDistance = 2100, exitDistance = 2500, packVisible = false} = {}) {
  const source = mesh.geometry, position = source.attributes.position, index = source.index;
  if (Array.isArray(mesh.material) || source.groups.length || !position) return null;
  const count = index ? index.count : position.count, buckets = new Map();
  const point = new THREE.Vector3();
  for (let i = 0; i < count; i += 3) {
    const a = index ? index.getX(i) : i, b = index ? index.getX(i + 1) : i + 1, c = index ? index.getX(i + 2) : i + 2;
    const x = (position.getX(a) + position.getX(b) + position.getX(c)) / 3;
    const z = (position.getZ(a) + position.getZ(b) + position.getZ(c)) / 3;
    const key = Math.floor(x / cellSize) + ',' + Math.floor(z / cellSize);
    let tile = buckets.get(key);
    if (!tile) { tile = {indices: [], box: new THREE.Box3()}; buckets.set(key, tile); }
    tile.indices.push(a, b, c);
    for (const id of [a, b, c]) tile.box.expandByPoint(point.fromBufferAttribute(position, id));
  }
  const chunks = [], tiles = [], tileBounds = [];
  for (const {indices, box} of buckets.values()) {
    // computeBoundingSphere() would inspect ALL shared vertices, defeating culling.
    const center = box.getCenter(new THREE.Vector3()); let radiusSq = 0;
    for (const id of indices) radiusSq = Math.max(radiusSq, point.fromBufferAttribute(position, id).distanceToSquared(center));
    const sphere = new THREE.Sphere(center, Math.sqrt(radiusSq));
    if (packVisible) {
      const IndexArray = position.count <= 65535 ? Uint16Array : Uint32Array;
      const tile = {indices: new IndexArray(indices), box, sphere, visible: false};
      tiles.push(tile); tileBounds.push(tile);
      continue;
    }
    const geometry = new THREE.BufferGeometry();
    for (const [name, attribute] of Object.entries(source.attributes)) geometry.setAttribute(name, attribute);
    geometry.setIndex(indices);
    tileBounds.push({indices: geometry.index.array, box, sphere});
    geometry.boundingBox = box;
    geometry.boundingSphere = sphere;
    const chunk = new THREE.Mesh(geometry, mesh.material);
    chunk.castShadow = mesh.castShadow; chunk.receiveShadow = mesh.receiveShadow;
    chunk.renderOrder = mesh.renderOrder; chunk.layers.mask = mesh.layers.mask;
    chunk.matrixAutoUpdate = false; chunk.visible = false;
    // Raycaster visits hidden children too. Pick through the original mesh only.
    chunk.raycast = () => {};
    mesh.add(chunk); chunks.push(chunk);
  }
  const packed = packVisible ? createPackedTiles(mesh, tiles, count) : null;
  const fullRange = {...source.drawRange}, raycast = mesh.raycast;
  mesh.raycast = function (raycaster, hits) {
    if (!this.visible) return;
    const {start, count} = source.drawRange;
    source.setDrawRange(fullRange.start, fullRange.count);
    try { raycast.call(this, raycaster, hits); }
    finally { source.setDrawRange(start, count); }
  };
  let near = false;
  return {
    mesh, chunks,
    syncBounds() {
      for (const {indices, box, sphere} of tileBounds) {
        box.makeEmpty();
        for (const i of indices) box.expandByPoint(point.fromBufferAttribute(position, i));
        box.getBoundingSphere(sphere);
      }
    },
    updateVisibility: packed?.update,
    get near() { return near; },
    update(distance) {
      const next = near ? distance < exitDistance : distance < enterDistance;
      if (next === near) return false;
      near = next;
      source.setDrawRange(fullRange.start, near ? 0 : fullRange.count);
      for (const chunk of chunks) chunk.visible = near;
      if (packed) packed.mesh.visible = near;
      return true;
    }
  };
}

function createPackedTiles(source, tiles, count) {
  // Keep the original vertex attributes and picking geometry. Only the visible
  // tiles' indices are packed into one draw range, when the tile set changes.
  const geometry = new THREE.BufferGeometry(), IndexArray = source.geometry.attributes.position.count <= 65535 ? Uint16Array : Uint32Array;
  for (const [name, attribute] of Object.entries(source.geometry.attributes)) geometry.setAttribute(name, attribute);
  const index = new THREE.BufferAttribute(new IndexArray(count), 1).setUsage(THREE.DynamicDrawUsage);
  geometry.setIndex(index);
  geometry.setDrawRange(0, 0);
  const mesh = new THREE.Mesh(geometry, source.material);
  mesh.castShadow = source.castShadow;
  mesh.receiveShadow = source.receiveShadow;
  mesh.renderOrder = source.renderOrder;
  mesh.layers.mask = source.layers.mask;
  mesh.frustumCulled = false;
  mesh.matrixAutoUpdate = false;
  mesh.visible = false;
  mesh.raycast = () => {};
  source.add(mesh);

  const sphere = new THREE.Sphere();
  return {mesh, update(view, shadow) {
    if (!mesh.visible) return;
    source.updateWorldMatrix(true, false);
    let changed = false;
    for (const tile of tiles) {
      sphere.copy(tile.sphere).applyMatrix4(source.matrixWorld);
      const visible = view.intersectsSphere(sphere) || !!(mesh.castShadow && shadow?.intersectsSphere(sphere));
      if (tile.visible !== visible) { tile.visible = visible; changed = true; }
    }
    if (!changed) return;
    let cursor = 0;
    for (const tile of tiles) if (tile.visible) {
      index.array.set(tile.indices, cursor);
      cursor += tile.indices.length;
    }
    geometry.setDrawRange(0, cursor);
    if (cursor > 0) {
      index.clearUpdateRanges();
      index.addUpdateRange(0, cursor);
      index.needsUpdate = true;
    }
  }};
}

export function frameSummary(samples) {
  const sorted = samples.filter(v => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
  if (!sorted.length) return {mean: 0, p90: 0, slow: false, fast: false};
  const mean = sorted.reduce((sum, v) => sum + v, 0) / sorted.length;
  const p90 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * .9))];
  return {mean, p90, slow: mean > 37 || p90 > 55, fast: mean < 19.5 && p90 < 24};
}

export function isThrottledFrame(dt, workMs, focused = true) {
  return !focused && Number.isFinite(dt) && dt >= 180 && Number.isFinite(workMs) && workMs < 25;
}

// Resolution is a separate budget from geometry/material quality. A sustained
// slow window first lowers DPR in small steps; only its floor permits tier-down.
export class AdaptiveResolution {
  constructor(ceiling) { this.setCeiling(ceiling, true); }
  setCeiling(ceiling, reset = false) {
    this.ceiling = ceiling; this.floor = Math.min(1, ceiling);
    this.limit = reset ? ceiling : Math.max(this.floor, Math.min(this.limit, ceiling));
    if (reset) { this.holdUntil = 0; this.recoverAfter = 0; }
  }
  pixelRatio(idle = false) { return idle ? this.ceiling : this.limit; }
  observe(samples, now) {
    const summary = frameSummary(samples);
    if (!summary.mean || now < this.holdUntil) return {...summary, action: 'hold'};
    let action = 'hold';
    if (summary.slow) {
      this.recoverAfter = now + 15000;
      if (this.limit > this.floor + .01) {
        this.limit = Math.max(this.floor, Math.round((this.limit - .25) * 100) / 100);
        this.holdUntil = now + 2500; action = 'resolution-down';
      } else action = 'tier-down';
    } else if (summary.fast && now >= this.recoverAfter && this.limit < this.ceiling - .01) {
      this.limit = Math.min(this.ceiling, Math.round((this.limit + .25) * 100) / 100);
      this.holdUntil = now + 4000; this.recoverAfter = now + 15000; action = 'resolution-up';
    }
    return {...summary, action};
  }
}

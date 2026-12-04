import * as THREE from 'three';

export const STATIC_PICK_LAYER = 1;

function layoutKey(geometry) {
  return Object.keys(geometry.attributes).sort().map(name => {
    const a = geometry.attributes[name];
    return [name, a.array.constructor.name, a.itemSize, a.normalized].join(':');
  }).join(',');
}

function tintGeometry(geometry, material) {
  const g = new THREE.BufferGeometry();
  for (const name of ['position', 'normal']) g.setAttribute(name, geometry.attributes[name]);
  g.index = geometry.index;
  g.boundingBox = geometry.boundingBox;
  g.boundingSphere = geometry.boundingSphere;
  const {r, g: green, b} = material.color, source = geometry.attributes.color;
  const colors = new Float32Array(g.attributes.position.count * 3);
  for (let i = 0; i < colors.length / 3; i++) {
    colors[i * 3] = r * (material.vertexColors && source ? source.getX(i) : 1);
    colors[i * 3 + 1] = green * (material.vertexColors && source ? source.getY(i) : 1);
    colors[i * 3 + 2] = b * (material.vertexColors && source ? source.getZ(i) : 1);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

function withIndex(geometry) {
  if (geometry.index) return geometry;
  const g = new THREE.BufferGeometry();
  for (const [name, attr] of Object.entries(geometry.attributes)) g.setAttribute(name, attr);
  const count = geometry.attributes.position.count;
  const indices = count <= 65535 ? new Uint16Array(count) : new Uint32Array(count);
  for (let i = 0; i < count; i++) indices[i] = i;
  g.setIndex(new THREE.BufferAttribute(indices, 1));
  g.boundingBox = geometry.boundingBox;
  g.boundingSphere = geometry.boundingSphere;
  return g;
}

function pickingGeometry(source, shared, start) {
  const geometry = new THREE.BufferGeometry(), count = source.attributes.position.count;
  for (const name of ['position', 'normal', 'uv', 'uv1']) {
    const original = source.attributes[name], attribute = shared.attributes[name];
    if (!original) continue;
    if (!attribute) {
      geometry.setAttribute(name, original);
      continue;
    }
    const {array, itemSize, normalized} = attribute;
    const view = array.subarray(start * itemSize, (start + count) * itemSize);
    geometry.setAttribute(name, new THREE.BufferAttribute(view, itemSize, normalized));
  }
  geometry.setIndex(source.index);
  geometry.boundingBox = source.boundingBox;
  geometry.boundingSphere = source.boundingSphere;
  return geometry;
}

// Keep the source objects for landmark picking and visibility. Multi-draw
// batches use their own transforms and retain per-object frustum culling.
export function createStaticBatches(parent, roots, materialKey) {
  const buckets = new Map(), inverse = parent.matrixWorld.clone().invert();
  const defaultCompile = THREE.Material.prototype.onBeforeCompile;
  for (const root of roots) root.traverse(mesh => {
    if (!mesh.isMesh || mesh.isInstancedMesh || mesh.isSkinnedMesh || mesh.children.length ||
        mesh.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender || !mesh.frustumCulled) return;
    const {material, geometry} = mesh;
    if (Array.isArray(material) || material.transparent || !material.visible ||
        !geometry.attributes.normal || geometry.drawRange.count !== Infinity ||
        Object.keys(geometry.morphAttributes).length) return;
    const matrix = inverse.clone().multiply(mesh.matrixWorld);
    if (matrix.determinant() <= 0) return;
    const tinted = material.isMeshToonMaterial && material.onBeforeCompile === defaultCompile &&
      !material.map && !material.emissiveMap && !material.emissive.getHex();
    const key = [
      materialKey(material, tinted),
      tinted ? 'tinted' : layoutKey(geometry),
      mesh.castShadow, mesh.receiveShadow, mesh.renderOrder,
    ].join('|');
    let bucket = buckets.get(key);
    if (!bucket) buckets.set(key, bucket = []);
    bucket.push({mesh, matrix, tinted});
  });

  const batches = [];
  for (const entries of buckets.values()) {
    if (entries.length < 2) continue;
    let vertices = 0, indices = 0;
    const geometries = entries.map(({mesh, tinted}) => {
      let geometry = mesh.geometry;
      if (tinted) geometry = tintGeometry(geometry, mesh.material);
      geometry = withIndex(geometry);
      vertices += geometry.attributes.position.count;
      indices += geometry.index.count;
      return geometry;
    });
    const {mesh: source, tinted} = entries[0];
    const material = tinted ? source.material.clone() : source.material;
    if (tinted) {
      material.color.setHex(0xffffff);
      material.vertexColors = true;
    }
    const batch = new THREE.BatchedMesh(entries.length, vertices === 65536 ? 65537 : vertices, indices, material);
    batch.name = 'static-batch';
    batch.frustumCulled = false;
    batch.sortObjects = false;
    batch.castShadow = source.castShadow;
    batch.receiveShadow = source.receiveShadow;
    batch.renderOrder = source.renderOrder;
    batch.raycast = () => {};
    let start = 0;
    for (let i = 0; i < entries.length; i++) {
      const {mesh, matrix} = entries[i], geometry = geometries[i];
      if (!geometry.boundingSphere) geometry.computeBoundingSphere();
      const id = batch.addGeometry(geometry);
      batch.setMatrixAt(id, matrix);
      mesh.geometry = pickingGeometry(mesh.geometry, batch.geometry, start);
      start += geometry.attributes.position.count;
      mesh.layers.disable(0);
      mesh.layers.enable(STATIC_PICK_LAYER);
    }
    parent.add(batch);
    batches.push({batch, meshes: entries.map(entry => entry.mesh)});
  }

  const syncVisibility = () => {
    let shadowChanged = false;
    for (const {batch, meshes} of batches) {
      for (let i = 0; i < meshes.length; i++) {
        let visible = true;
        for (let o = meshes[i]; o !== parent; o = o.parent) {
          if (!o.visible) { visible = false; break; }
        }
        if (batch.getVisibleAt(i) !== visible) {
          batch.setVisibleAt(i, visible);
          shadowChanged ||= batch.castShadow;
        }
      }
    }
    return shadowChanged;
  };
  const transform = new THREE.Matrix4();
  syncVisibility.syncTransforms = () => {
    parent.updateWorldMatrix(true, true);
    inverse.copy(parent.matrixWorld).invert();
    for (const {batch, meshes} of batches) {
      for (let i = 0; i < meshes.length; i++) batch.setMatrixAt(i, transform.multiplyMatrices(inverse, meshes[i].matrixWorld));
    }
  };
  return syncVisibility;
}

// Forest tiles already hold instance matrices and tints. Submit one draw per
// visible shape and copy the instances only when the set of tiles changes.
export function createForestBatches(parent, tiles) {
  const frustum = new THREE.Frustum(), viewProjection = new THREE.Matrix4(), bounds = new THREE.Sphere();
  const groups = [];
  for (const kind of ['trunk', 'crown', 'cone', 'bam']) {
    const sources = tiles.map(tile => tile[kind]).filter(Boolean);
    if (!sources.length) continue;
    const first = sources[0], capacity = sources.reduce((sum, mesh) => sum + mesh.count, 0);
    const outputs = (kind === 'crown' ? [0, 1] : [0]).map(() => {
      const mesh = new THREE.InstancedMesh(first.geometry, first.material, capacity);
      mesh.name = 'forest-' + kind;
      mesh.count = 0;
      mesh.frustumCulled = false;
      mesh.receiveShadow = first.receiveShadow;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      if (first.instanceColor) {
        mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 3), 3);
        mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      }
      parent.add(mesh);
      return {mesh, previous: []};
    });
    for (const source of sources) source.layers.disable(0);
    groups.push({kind, sources, outputs});
  }

  const update = (camera, nearShape) => {
    parent.updateWorldMatrix(true, false);
    viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(viewProjection);
    for (const {kind, sources, outputs} of groups) {
      const visible = sources.filter(source => source.visible && source.count &&
        frustum.intersectsSphere(bounds.copy(source.boundingSphere).applyMatrix4(parent.matrixWorld)));
      for (let i = 0; i < outputs.length; i++) {
        const {mesh, previous} = outputs[i];
        const selected = kind === 'crown' ? visible.filter(source => (source.geometry === nearShape) === Boolean(i)) : visible;
        if (previous.length === selected.length && selected.every((source, j) =>
          previous[j].source === source && previous[j].count === source.count &&
          previous[j].version === source.instanceMatrix.version && mesh.geometry === source.geometry)) continue;
        previous.length = 0;
        let offset = 0;
        for (const source of selected) {
          mesh.instanceMatrix.array.set(source.instanceMatrix.array.subarray(0, source.count * 16), offset * 16);
          if (mesh.instanceColor) mesh.instanceColor.array.set(source.instanceColor.array.subarray(0, source.count * 3), offset * 3);
          previous.push({source, count: source.count, version: source.instanceMatrix.version});
          offset += source.count;
        }
        if (selected.length) mesh.geometry = selected[0].geometry;
        mesh.count = offset;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
    }
  };
  return update;
}

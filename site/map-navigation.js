import {Vector3, Spherical} from 'three';

export const MAP_FOV = 43;
export function setMapViewOffset(camera, width, height, x, y) {
  const fullWidth = width + 2 * Math.abs(x), fullHeight = height + 2 * Math.abs(y);
  camera.aspect = fullWidth / fullHeight;
  camera.fov = Math.atan(Math.tan(MAP_FOV * Math.PI / 360) * fullHeight / height) * 360 / Math.PI;
  if (fullWidth > width + 1 || fullHeight > height + 1) {
    camera.setViewOffset(fullWidth, fullHeight, Math.max(0, 2 * x), Math.max(0, 2 * y), width, height);
  } else camera.clearViewOffset();
  camera.updateProjectionMatrix();
}

// Match PlaneGeometry's Float32 vertices and its northwest–southwest–northeast
// / southwest–southeast–northeast triangle winding after rotation onto XZ.
function createGridIntersector(width, depth, {cols, rows}, heightAt, gridHeightAt) {
  const axis = (size, cells) => Float32Array.from({length: cells + 1}, (_, i) => i * (size / cells) - size / 2);
  const xs = axis(width, cols), zs = axis(depth, rows);
  const height = gridHeightAt ?? ((i, j) => heightAt(xs[i], zs[j]));
  const a = new Vector3(), b = new Vector3(), c = new Vector3(), d = new Vector3();
  const edge1 = new Vector3(), edge2 = new Vector3(), cross = new Vector3(), fromVertex = new Vector3();
  const intervalEpsilon = 1e-8, edgeEpsilon = 1e-12;

  // Right-hand cell at an interior edge. Traversing in the opposite direction
  // visits that cell at the boundary, then advances to its neighbor.
  function cellAt(coordinates, value) {
    let lo = 0, hi = coordinates.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >>> 1;
      if (value < coordinates[mid]) hi = mid;
      else lo = mid;
    }
    return lo;
  }

  // Möller–Trumbore, with back-face culling like the terrain material.
  function triangle(origin, ray, first, second, third, lo, hi) {
    edge1.subVectors(second, first); edge2.subVectors(third, first);
    cross.crossVectors(ray, edge2);
    const det = edge1.dot(cross);
    if (det <= 0) return Infinity;
    fromVertex.subVectors(origin, first);
    const u = fromVertex.dot(cross) / det;
    if (u < -edgeEpsilon || u > 1 + edgeEpsilon) return Infinity;
    cross.crossVectors(fromVertex, edge1);
    const v = ray.dot(cross) / det;
    if (v < -edgeEpsilon || u + v > 1 + edgeEpsilon) return Infinity;
    const t = edge2.dot(cross) / det;
    return t >= 0 && t >= lo - intervalEpsilon && t <= hi + intervalEpsilon ? t : Infinity;
  }

  function intersect(origin, ray, lo, hi) {
    let i = cellAt(xs, origin.x + ray.x * lo), j = cellAt(zs, origin.z + ray.z * lo);
    const stepX = Math.sign(ray.x), stepZ = Math.sign(ray.z);
    // Amanatides–Woo traversal. Use the actual stored grid boundaries for
    // crossing times, since their Float32 rounding can vary by column or row.
    while (i >= 0 && i < cols && j >= 0 && j < rows) {
      const x0 = xs[i], x1 = xs[i + 1], z0 = zs[j], z1 = zs[j + 1];
      const nextX = stepX ? ((stepX > 0 ? x1 : x0) - origin.x) / ray.x : Infinity;
      const nextZ = stepZ ? ((stepZ > 0 ? z1 : z0) - origin.z) / ray.z : Infinity;
      const exit = Math.min(hi, nextX, nextZ);
      a.set(x0, height(i, j), z0);       b.set(x0, height(i, j + 1), z1);
      c.set(x1, height(i + 1, j + 1), z1); d.set(x1, height(i + 1, j), z0);
      const t = Math.min(triangle(origin, ray, a, b, d, lo, exit),
        triangle(origin, ray, b, c, d, lo, exit));
      if (t !== Infinity) return origin.clone().addScaledVector(ray, t);
      if (exit >= hi) break;
      if (nextX <= nextZ) i += stepX;
      if (nextZ <= nextX) j += stepZ;
      lo = Math.max(lo, exit);
    }
    return null;
  }
  return {xs, zs, intersect};
}

// OrbitControls pans/zooms on a horizontal plane. A mountain map must instead
// keep its orbit pivot on the terrain; otherwise minDistance stops in mid-air.
export function createTerrainNavigation(camera, controls, {
  width, depth, heightAt, grid, gridHeightAt, cellSize = 20, clearance = 8,
  isCut = () => false, automatic = () => false,
}) {
  const originalUpdate = controls.update.bind(controls);
  const direction = new Vector3(), offset = new Vector3();
  const beforePosition = new Vector3(), beforeTarget = new Vector3();
  const fingers = new Map(), surface = controls.domElement;
  const view = surface.ownerDocument.defaultView;
  const viewport = view.visualViewport;
  let rect = surface.getBoundingClientRect();
  const refreshRect = () => { rect = surface.getBoundingClientRect(); };
  const invalidateRect = () => { rect = null; };
  const viewportRect = () => rect ??= surface.getBoundingClientRect();
  controls.viewportRect = viewportRect;
  view.addEventListener('resize', refreshRect);
  view.addEventListener('scroll', invalidateRect, {capture: true, passive: true});
  viewport?.addEventListener('resize', invalidateRect);
  viewport?.addEventListener('scroll', invalidateRect);
  const observer = view.ResizeObserver ? new view.ResizeObserver(invalidateRect) : null;
  observer?.observe(surface);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  controls.minDistance = 10; controls.maxDistance = 12500;
  controls.minPolarAngle = Math.PI / 180;
  controls.maxPolarAngle = Math.PI * .482;
  controls.screenSpacePanning = false;
  controls.zoomToCursor = true;
  const gridRay = grid ? createGridIntersector(width, depth, grid, heightAt, gridHeightAt) : null;
  const xBounds = gridRay ? [gridRay.xs[0], gridRay.xs.at(-1)] : [-width / 2, width / 2];
  const zBounds = gridRay ? [gridRay.zs[0], gridRay.zs.at(-1)] : [-depth / 2, depth / 2];
  const slab = [['x', xBounds], ['z', zBounds]];

  // First intersection with the height field, clipped to the map rectangle.
  // Only a changed pan/zoom pivot needs this search, never every idle frame.
  function groundPoint(origin, ray) {
    if (!gridRay && ray.y >= -1e-5) return null;
    let lo = 0, hi = controls.maxDistance;
    for (const [axis, [min, max]] of slab) {
      if (ray[axis] === 0) {
        if (origin[axis] < min || origin[axis] > max) return null;
      } else {
        const a = (min - origin[axis]) / ray[axis], b = (max - origin[axis]) / ray[axis];
        lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b));
      }
    }
    if (hi < lo) return null;
    if (gridRay) return gridRay.intersect(origin, ray, lo, hi);
    const gap = t => origin.y + ray.y * t - heightAt(origin.x + ray.x * t, origin.z + ray.z * t);
    if (gap(lo) <= 0) return null;
    const steps = Math.max(1, Math.ceil((hi - lo) * Math.hypot(ray.x, ray.z) / (cellSize / 4)));
    let a = lo;
    for (let i = 1; i <= steps; i++) {
      let b = lo + (hi - lo) * i / steps;
      if (gap(b) <= 0) {
        for (let j = 0; j < 14; j++) { const m = (a + b) / 2; if (gap(m) > 0) a = m; else b = m; }
        return origin.clone().addScaledVector(ray, (a + b) / 2);
      }
      a = b;
    }
    return null;
  }

  function constrain(anchor = true) {
    const target = controls.target, position = camera.position;
    beforePosition.copy(position); beforeTarget.copy(target);
    // Move the pair together at map edges; clamping only target bends the view.
    const dx = clamp(target.x, -width / 2, width / 2) - target.x;
    const dz = clamp(target.z, -depth / 2, depth / 2) - target.z;
    target.x += dx; target.z += dz; position.x += dx; position.z += dz;
    if (anchor && Math.abs(target.y - heightAt(target.x, target.z)) > .03) {
      direction.copy(target).sub(position).normalize();
      const hit = groundPoint(position, direction);
      if (hit && hit.distanceTo(position) >= controls.minDistance) {
        // Rebase along the SAME sight line: no visual jump or camera movement.
        target.copy(hit);
      } else {
        // Looking beyond the map/at the sky: look down at a valid pivot without
        // teleporting the camera towards the ground.
        target.y = heightAt(target.x, target.z);
      }
    }
    offset.copy(position).sub(target);
    const distance = offset.length();
    if (distance < controls.minDistance || distance > controls.maxDistance) {
      if (distance < 1e-8) offset.set(0, 1, 0);
      position.copy(target).add(offset.setLength(clamp(distance, controls.minDistance, controls.maxDistance)));
    }
    const x = clamp(position.x, -width / 2, width / 2), z = clamp(position.z, -depth / 2, depth / 2);
    if (!isCut(x, z)) position.y = Math.max(position.y, heightAt(x, z) + clearance);
    const adjusted = !beforePosition.equals(position) || !beforeTarget.equals(target);
    if (adjusted) { camera.lookAt(target); camera.updateMatrixWorld(); }
    return adjusted;
  }

  controls.update = (...args) => {
    const moved = originalUpdate(...args);
    return constrain(!automatic()) || moved;
  };

  // A cursor over the sky/outside the map must not dolly upwards or away from
  // the subject. Such gestures use the grounded centre instead.
  function zoomAt(x, y) {
    const rect = viewportRect();
    if (!rect.width || !rect.height) return;
    camera.updateMatrixWorld();
    direction.set((x - rect.left) / rect.width * 2 - 1, 1 - (y - rect.top) / rect.height * 2, 1)
      .unproject(camera).sub(camera.position).normalize();
    controls.zoomToCursor = !!groundPoint(camera.position, direction);
  }
  const wheel = e => zoomAt(e.clientX, e.clientY);
  const pointer = e => {
    if (e.type === 'pointerdown' && e.pointerType === 'mouse' && e.button === 1) zoomAt(e.clientX, e.clientY);
    if (e.pointerType !== 'touch') return;
    if (e.type === 'pointermove' && !fingers.has(e.pointerId)) return;
    fingers.set(e.pointerId, {x: e.clientX, y: e.clientY});
    if (fingers.size === 2) { const [a, b] = [...fingers.values()]; zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2); }
  };
  const forget = e => fingers.delete(e.pointerId);
  const endEvents = ['pointerup', 'pointercancel', 'lostpointercapture'];
  surface.addEventListener('wheel', wheel, {capture: true, passive: true});
  for (const type of ['pointerdown', 'pointermove']) surface.addEventListener(type, pointer, {capture: true, passive: true});
  for (const type of endEvents) surface.addEventListener(type, forget, true);
  const dispose = controls.dispose.bind(controls);
  controls.dispose = () => {
    observer?.disconnect();
    view.removeEventListener('resize', refreshRect);
    view.removeEventListener('scroll', invalidateRect, true);
    viewport?.removeEventListener('resize', invalidateRect);
    viewport?.removeEventListener('scroll', invalidateRect);
    surface.removeEventListener('wheel', wheel, true);
    for (const type of ['pointerdown', 'pointermove']) surface.removeEventListener(type, pointer, true);
    for (const type of endEvents) surface.removeEventListener(type, forget, true);
    delete controls.viewportRect;
    fingers.clear(); dispose();
  };

  function pose({base, scale = 1, heading, polar} = {}) {
    if (!base) constrain();
    const target = (base?.target || controls.target).clone();
    offset.copy(base?.pos || camera.position).sub(target);
    const sphere = new Spherical().setFromVector3(offset);
    sphere.radius = clamp(sphere.radius * scale, controls.minDistance, controls.maxDistance);
    if (heading !== undefined) sphere.theta = -heading;
    if (polar !== undefined) sphere.phi = clamp(polar, controls.minPolarAngle, controls.maxPolarAngle);
    return {target, pos: new Vector3().setFromSpherical(sphere).add(target), orbit: true};
  }
  return {pose, constrain, groundPoint, invalidateRect};
}

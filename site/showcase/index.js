// 精品点 (showcase spots): small areas of the map dressed as densely as a diorama, with street furniture, a few looping
// animations and things that light up in the evening. The first one is the 化城寺 forecourt and its 放生池.
// Everything here is atmosphere, like the people in street-life.js: typical of a temple forecourt, not surveyed.
//
// app.js calls createShowcase() once after the roads, the pond and street life exist, then update() every frame,
// setDusk() while the evening toggle fades, and pick() for a tap that hit no label, place or building.
//
//   createShowcase({parent, material, heightAt, pond, lowPower, reducedMotion})
//     parent         THREE.Object3D the showcase group is added to (world space: x east, z south, y up, metres)
//     material       (hex, more) => THREE.Material, the scene's own factory (toon ramp on desktops, Lambert on phones)
//     heightAt       (x, z) => ground height in metres
//     pond           {ring, level, rail} of 化城寺放生池 as built, or null:
//                      ring   [[x, z], …] the water's edge (the basin outline, a vertex about every 1.9 m)
//                      level  the water surface height in metres
//                      rail   [[x, z, y], …] one per ring vertex: where the marble balustrade stands, 0.33 m out from
//                             the water's edge on the coping, y the coping top; the posts are 1.42 m tall from there.
//                             Where the outline runs under a house the coping and rail are left out (posts may too).
//     lowPower       phones and touch tablets: lighter shapes, fewer of them
//     reducedMotion  everything is placed but nothing moves
//   returns
//     group                        the THREE.Group holding everything
//     update(now, dt, distance)    now and dt in ms; distance from the camera to its target in metres
//     setDusk(k)                   0 = day … 1 = evening: lanterns, lamps and candle flames light up
//     pick(raycaster)              {title, text, point: THREE.Vector3} for the prop under the ray, or null
//     setVisible(on)
//     counts                       {props, triangles, drawCalls}
import * as THREE from 'three';

export function createShowcase(options = {}) {
  const {parent} = options;
  const group = new THREE.Group(); group.name = 'showcase';
  if (parent) parent.add(group);
  let dusk = 0;
  return {
    group,
    update(now, dt, distance) {},
    setDusk(k) { dusk = Math.min(1, Math.max(0, +k || 0)); },
    pick(raycaster) { return null; },
    setVisible(on) { group.visible = !!on; },
    counts: {props: 0, triangles: 0, drawCalls: 0},
    get dusk() { return dusk; },
  };
}

import {Spherical, Vector3} from 'three';

// Flight easing: smootherstep. Speed and acceleration both start and end at zero, so the camera leaves rest and lands
// without a jolt, and its top speed is 1.9× the average instead of the old cubic in-out's 3× burst mid-way.
const ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * t * (t * (6 * t - 15) + 10); };
const _off = new Vector3();

// One flight owns both camera movement and its delayed arrival callback. A new
// navigation or a real map gesture cancels both, so an old card cannot reopen.
export function createCameraFlight(camera, controls, {now = () => performance.now(), reducedMotion = false} = {}) {
  let flight = null;
  const cancel = () => { flight = null; };
  function move(to, duration = 1200, onDone = null, arrivalDelay = 0) {
    cancel(); controls.stopMotion?.();
    flight = {from: camera.position.clone(), targetFrom: controls.target.clone(),
      pos: to.pos.clone(), target: to.target.clone(), start: now(), duration: reducedMotion ? 0 : duration,
      onDone, arrivalDelay: reducedMotion ? 0 : arrivalDelay, orbit: !!to.orbit};
    if (flight.orbit) {
      flight.fromOrbit = new Spherical().setFromVector3(flight.from.clone().sub(flight.targetFrom));
      flight.toOrbit = new Spherical().setFromVector3(flight.pos.clone().sub(flight.target));
      const angle = flight.toOrbit.theta - flight.fromOrbit.theta;
      flight.toOrbit.theta = flight.fromOrbit.theta + Math.atan2(Math.sin(angle), Math.cos(angle));
    }
    if (!flight.duration) update(flight.start);
  }
  function update(time) {
    if (!flight) return false;
    const f = flight, t = f.duration ? Math.max(0, Math.min(1, (time - f.start) / f.duration)) : 1;
    const eased = ease(t);
    controls.target.lerpVectors(f.targetFrom, f.target, eased);
    if (f.orbit) {
      const a = f.fromOrbit, b = f.toOrbit, mix = (x,y) => x + (y-x)*eased;
      camera.position.copy(new Vector3().setFromSpherical(new Spherical(mix(a.radius,b.radius),mix(a.phi,b.phi),mix(a.theta,b.theta)))).add(controls.target);
    } else {
      // The camera keeps its aim: its offset from the look-at point blends on its own, so the view turns once, smoothly,
      // instead of swinging while two straight lines cross. A long hop pulls back a little mid-way (like a map app's
      // fly-to), scaled by how far the look-at point travels and gone again on arrival.
      // The offset blends as distance, tilt and heading (shortest way round), never through the look-at point.
      if (f.hop === undefined) {
        f.offFrom = new Spherical().setFromVector3(f.from.clone().sub(f.targetFrom));
        f.offTo = new Spherical().setFromVector3(f.pos.clone().sub(f.target));
        const turn = f.offTo.theta - f.offFrom.theta;
        f.offTo.theta = f.offFrom.theta + Math.atan2(Math.sin(turn), Math.cos(turn));
        const reach = f.offFrom.radius + f.offTo.radius || 1;
        f.hop = Math.min(.45, f.targetFrom.distanceTo(f.target) / reach * .5);
      }
      const a = f.offFrom, b = f.offTo, mix = (x, y) => x + (y - x) * eased;
      _off.setFromSpherical(new Spherical(mix(a.radius, b.radius) * (1 + f.hop * Math.sin(eased * Math.PI)), mix(a.phi, b.phi), mix(a.theta, b.theta)));
      if (t === 1) _off.copy(f.pos).sub(f.target); // land exactly
      camera.position.copy(controls.target).add(_off);
    }
    if (t === 1 && time >= f.start + f.duration + f.arrivalDelay) {
      flight = null; f.onDone?.();
    }
    return true;
  }
  return {move, update, cancel, get active() { return !!flight; }, get destination() { return flight; }};
}

// Owns only the optional opening. Reuses camera-flight's smootherstep/hop and
// never supplies an onDone callback (the app treats those as place-card flights).
export function createCloudSeaOpening({camera, controls, flight, start, destination, reducedMotion, stage, onFinish = () => {}}) {
  const duration = reducedMotion ? 0 : 3600;
  let state = reducedMotion ? 'reduced-motion' : 'ready', ownFlight = null, startedAt = null, elapsed = 0;
  const active = () => state === 'ready' || state === 'flying';
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'proto-a-skip';
  button.textContent = '云海日出 · 轻触跳过';
  button.setAttribute('aria-label', '跳过云海开场，直达九华街');
  function cleanup() {
    document.removeEventListener('pointerdown', pointer, true);
    document.removeEventListener('wheel', skip, true);
    document.removeEventListener('keydown', key, true);
    button.remove();
  }
  function finish(next, land = false) {
    if (!active()) return;
    state = next; elapsed = startedAt === null ? 0 : performance.now() - startedAt;
    cleanup();
    if (land) { flight.move(destination, 0); controls.update(); }
    onFinish();
  }
  function skip() { finish('skipped', true); }
  function pointer(event) {
    if (!active()) return;
    // The first map touch skips without picking something behind the clouds.
    // Controls outside the map still receive their original click/drag.
    if (stage.contains(event.target)) { event.preventDefault(); event.stopImmediatePropagation(); }
    skip();
  }
  function key(event) { if (event.key === 'Escape') { event.preventDefault(); skip(); } }
  if (reducedMotion) {
    flight.move(destination, 0); controls.update();
  } else {
    camera.position.copy(start.pos); controls.target.copy(start.target); controls.update();
    stage.parentElement.append(button); button.onclick = skip;
    document.addEventListener('pointerdown', pointer, true);
    document.addEventListener('wheel', skip, {capture: true, passive: true});
    document.addEventListener('keydown', key, true);
  }
  return {
    get active() { return active(); },
    get diagnostics() { return {state, duration, elapsed: Math.round(elapsed), cameraY: camera.position.y}; },
    // Start AFTER the first actual render, so shader compilation cannot consume
    // the opening while the loading screen is still covering the first frame.
    afterRender() {
      if (state === 'ready') {
        state = 'flying'; startedAt = performance.now();
        flight.move(destination, duration); ownFlight = flight.destination;
      } else if (state === 'flying' && flight.destination !== ownFlight) {
        finish(flight.active ? 'interrupted' : 'complete');
      }
    },
  };
}

// 海拔尺: the four places on the mountain set out by their real height. Dragging the knob scrubs the camera through the
// stops continuously (onScrub gets a fractional stop index every move); letting go settles on the nearest stop. When the
// map moves by any other means the knob follows the altitude of the point being looked at, like an altimeter.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function setupRuler(el, {onScrubStart, onScrub, onCommit, onCancel, onSelect, reducedMotion = false} = {}) {
  const scale = el.querySelector('.ruler-scale'), knob = el.querySelector('.ruler-knob'), read = el.querySelector('.ruler-read');
  const altOut = el.querySelector('.ruler-alt b');
  const buttons = [...el.querySelectorAll('.ruler-stop')];
  let stops = [], pos = [], drag = null, shownAlt = null, active = '';

  // Stop positions on the track (0 = top, 1 = bottom), by altitude, with a minimum gap so two close stops stay
  // tappable. The knob only travels between the highest and the lowest stop.
  function layout() {
    const n = stops.length; if (!n) return;
    const hi = stops[n - 1].alt, lo = stops[0].alt, span = Math.max(1, hi - lo), gap = Math.min(.2, .9 / Math.max(1, n - 1));
    pos = stops.map(s => .05 + (1 - (s.alt - lo) / span) * .9); // index 0 (lowest) near the bottom
    for (let i = n - 2; i >= 0; i--) pos[i] = Math.max(pos[i], pos[i + 1] + gap);
    const over = pos[0] - .95; if (over > 0) { const k = .9 / (pos[0] - pos[n - 1]); pos = pos.map(p => .05 + (p - pos[n - 1]) * k); }
    stops.forEach((s, i) => { s.button.style.top = (pos[i] * 100).toFixed(2) + '%'; });
    scale.innerHTML = '';
    // One tick per 100 m keeps the ruler quiet; the stops carry the names.
    for (let a = Math.ceil(lo / 100) * 100; a <= hi; a += 100) {
      const t = document.createElement('i'); t.className = 'major';
      t.style.top = (yOfU(uOfAlt(a)) * 100).toFixed(2) + '%'; scale.append(t);
    }
    knob.setAttribute('aria-valuemin', Math.round(lo)); knob.setAttribute('aria-valuemax', Math.round(hi));
  }
  const yOfU = u => { const i = clamp(Math.floor(u), 0, pos.length - 2), t = u - i; return pos[i] + (pos[i + 1] - pos[i]) * t; };
  function uOfY(y) {
    y = clamp(y, pos[pos.length - 1], pos[0]);
    for (let i = 0; i < pos.length - 1; i++) if (y <= pos[i] && y >= pos[i + 1]) return i + (pos[i] - y) / (pos[i] - pos[i + 1] || 1);
    return 0;
  }
  function uOfAlt(a) {
    a = clamp(a, stops[0].alt, stops[stops.length - 1].alt);
    for (let i = 0; i < stops.length - 1; i++) if (a <= stops[i + 1].alt) return i + (a - stops[i].alt) / ((stops[i + 1].alt - stops[i].alt) || 1);
    return stops.length - 1;
  }
  const altOfU = u => { const i = clamp(Math.floor(u), 0, stops.length - 2), t = u - i; return stops[i].alt + (stops[i + 1].alt - stops[i].alt) * t; };
  const nearest = u => clamp(Math.round(u), 0, stops.length - 1);

  function paint(u, alt, label) {
    const y = yOfU(u);
    el.style.setProperty('--ky', (y * 100).toFixed(3) + '%');
    const a = Math.round(alt);
    if (a !== shownAlt) { shownAlt = a; altOut.textContent = `${a} m`; read.querySelector('b').textContent = `${a} m`; knob.setAttribute('aria-valuenow', Math.round(clamp(a, stops[0].alt, stops.at(-1).alt))); knob.setAttribute('aria-valuetext', `海拔约 ${a} 米`); }
    read.querySelector('small').textContent = label;
  }

  function setStops(list) {
    stops = list.map(s => ({...s, button: buttons.find(b => b.dataset.view === s.view)})).filter(s => s.button).sort((a, b) => a.alt - b.alt);
    layout(); if (!drag) setFromMap(stops[0].alt);
  }
  function setFromMap(alt) {
    if (drag || !stops.length) return;
    const u = uOfAlt(alt), n = nearest(u), near = Math.abs(u - n) < .12 && Math.abs(alt - stops[n].alt) < 40;
    paint(u, alt, near ? stops[n].name : '');
  }
  function setActive(view) { active = view || ''; for (const b of buttons) b.classList.toggle('active', b.dataset.view === active); }

  function fromEvent(e) { const r = el.getBoundingClientRect(); return uOfY((e.clientY - r.top) / r.height); }
  function start(e) {
    if (!stops.length || drag || e.button > 0) return;
    e.preventDefault(); knob.setPointerCapture(e.pointerId);
    drag = {id: e.pointerId, u: uOfY(parseFloat(el.style.getPropertyValue('--ky')) / 100 || pos[0])};
    el.classList.add('dragging'); onScrubStart?.(stops);
    move(e);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const u = fromEvent(e); drag.u = u;
    const n = nearest(u), alt = altOfU(u);
    paint(u, alt, stops[n].name);
    for (const s of stops) s.button.classList.toggle('near', s === stops[n]);
    onScrub?.(u, stops);
  }
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const n = nearest(drag.u); drag = null; el.classList.remove('dragging');
    for (const s of stops) s.button.classList.remove('near');
    paint(n, stops[n].alt, stops[n].name);
    onCommit?.(stops[n].view);
  }
  function cancel() {
    if (!drag) return;
    const id=drag.id; drag=null; el.classList.remove('dragging');
    for (const s of stops) s.button.classList.remove('near');
    if (knob.hasPointerCapture?.(id)) knob.releasePointerCapture(id);
    onCancel?.();
  }
  knob.addEventListener('pointerdown', start);
  knob.addEventListener('lostpointercapture', cancel);
  // The whole track is a scrub surface too: press anywhere on it and drag.
  el.addEventListener('pointerdown', e => { if (e.target === el || e.target === scale || e.target.parentNode === scale) start(e); });
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', cancel);
  knob.addEventListener('keydown', e => {
    if(e.key==='Home'||e.key==='End'){e.preventDefault();onSelect?.(stops[e.key==='Home'?0:stops.length-1]?.view);return;}
    const step = {ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1}[e.key]; if (!step || !stops.length) return;
    e.preventDefault();
    const cur = Math.round(uOfAlt(shownAlt ?? stops[0].alt)), next = clamp(cur + step, 0, stops.length - 1);
    onSelect?.(stops[next].view);
  });
  buttons.forEach(b => b.addEventListener('click', () => onSelect?.(b.dataset.view)));
  if (reducedMotion) el.classList.add('reduced');
  return {setStops, setFromMap, setActive, cancel, get dragging() { return !!drag; }};
}

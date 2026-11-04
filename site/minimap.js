// 小方位图: once the camera is down among the streets, a small sticker map of the whole mountain in a corner shows where
// the view is — the patch of ground on screen drawn as an ink outline, its centre a sun-yellow dot — with 居之林 and the
// big temples marked. A tap on it flies the view there, keeping the current height and heading.
// The base (shaded relief, the main roads, the marks) is drawn once; only the view outline is redrawn as the camera moves.
export function createMinimap({el, W, D, height, roads, marks, onPick}) {
  const canvas = document.createElement('canvas'), base = document.createElement('canvas');
  el.append(canvas);
  let size = 0, tall = 0, ratio = 1, last = '', measured = false;  // size: CSS px wide; tall: CSS px high (the model is not quite square)
  const X = x => (x / W + .5) * size, Z = z => (z / D + .5) * tall;
  el.style.aspectRatio = `${W} / ${D}`;

  function drawBase() {
    const pw = Math.round(size * ratio), ph = Math.round(tall * ratio), ctx = base.getContext('2d');
    base.width = pw; base.height = ph;
    // shaded relief: the cartoon terrain's greens, lit from the north-west, sampled on a coarse grid then smoothed by scaling
    const n = 96, img = new ImageData(n, n), hs = new Float32Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) hs[j * n + i] = height((i / (n - 1) - .5) * W, (j / (n - 1) - .5) * D);
    let lo = Infinity, hi = -Infinity; for (const h of hs) { lo = Math.min(lo, h); hi = Math.max(hi, h); }
    const cell = W / (n - 1);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const h = hs[j * n + i], t = (h - lo) / Math.max(1, hi - lo);
      const dx = (hs[j * n + Math.min(n - 1, i + 1)] - hs[j * n + Math.max(0, i - 1)]) / (2 * cell), dz = (hs[Math.min(n - 1, j + 1) * n + i] - hs[Math.max(0, j - 1) * n + i]) / (2 * cell);
      const shade = Math.max(-.35, Math.min(.3, (-dx - dz) * .8));  // facing north-west: lighter
      const base = [[196, 226, 146], [150, 204, 116], [108, 170, 96], [176, 184, 146]];  // valley, slope, forest, summit rock (the cartoon terrain's light greens)
      const k = Math.min(2.999, t * 3), a = base[Math.floor(k)], b = base[Math.floor(k) + 1], f = k % 1;
      const o = (j * n + i) * 4;
      for (let c = 0; c < 3; c++) img.data[o + c] = Math.max(0, Math.min(255, (a[c] + (b[c] - a[c]) * f) * (1 + shade)));
      img.data[o + 3] = 255;
    }
    const tmp = document.createElement('canvas'); tmp.width = tmp.height = n; tmp.getContext('2d').putImageData(img, 0, 0);
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(tmp, 0, 0, pw, ph);
    ctx.save(); ctx.scale(ratio, ratio);
    // roads: the drivable ones as cream lines with an ink edge, footways faint
    ctx.lineJoin = ctx.lineCap = 'round';
    const draw = (filter, width, color) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); for (const r of roads) { if (!filter(r) || r.pts.length < 2) continue; r.pts.forEach(([x, z], i) => i ? ctx.lineTo(X(x), Z(z)) : ctx.moveTo(X(x), Z(z))); } ctx.stroke(); };
    const big = r => ['primary', 'secondary', 'tertiary'].includes(r.kind);
    draw(r => ['footway', 'path', 'steps'].includes(r.kind), .7, 'rgba(255,252,242,.55)');
    draw(big, 2.6, 'rgba(37,51,31,.65)'); draw(big, 1.3, '#fffcf2');
    for (const m of marks) {
      ctx.beginPath(); ctx.arc(X(m.x), Z(m.z), m.featured ? 4 : 2.6, 0, Math.PI * 2);
      ctx.fillStyle = m.featured ? '#f5be32' : '#c9412c'; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = '#25331f'; ctx.stroke();
    }
    ctx.restore();
  }

  // The width is read only after a resize (ResizeObserver, or the first use): reading it on every camera move would force
  // a layout in the middle of the frame.
  function resize() {
    if (measured && size) return true;
    const s = el.clientWidth; measured = true; if (!s) return false;
    const r = Math.min(2, devicePixelRatio || 1);
    if (s === size && r === ratio) return true;
    size = s; tall = s * D / W; ratio = r; canvas.width = Math.round(s * r); canvas.height = Math.round(tall * r); drawBase(); last = ''; return true;
  }

  // view: {ground: [[x, z] ×4] the screen's corners on the ground (or null where a corner sees sky), target: [x, z]}
  function update(view) {
    if (!el.classList.contains('show') || !resize()) return;
    const key = view.ground.map(p => p ? p[0].toFixed(0) + ',' + p[1].toFixed(0) : '-').join(';') + view.target.map(v => v.toFixed(0)).join();
    if (key === last) return; last = key;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(base, 0, 0);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const pts = view.ground.filter(Boolean);
    if (pts.length >= 3) {
      ctx.beginPath(); pts.forEach(([x, z], i) => i ? ctx.lineTo(X(x), Z(z)) : ctx.moveTo(X(x), Z(z))); ctx.closePath();
      ctx.fillStyle = 'rgba(245,190,50,.28)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#25331f'; ctx.lineJoin = 'round'; ctx.stroke();
    }
    const [tx, tz] = view.target;
    ctx.beginPath(); ctx.arc(X(tx), Z(tz), 4.5, 0, Math.PI * 2); ctx.fillStyle = '#f5be32'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#25331f'; ctx.stroke();
  }

  el.addEventListener('click', e => {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    onPick(((e.clientX - r.left) / r.width - .5) * W, ((e.clientY - r.top) / r.height - .5) * D);
  });
  window.ResizeObserver ? new ResizeObserver(() => { measured = false; last = ''; }).observe(el) : addEventListener('resize', () => { measured = false; last = ''; });
  return {update, resize, invalidate() { last = ''; }};
}

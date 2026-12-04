// 小方位图: once the camera is close in among the houses, a small sticker map in a corner shows where the view is. It follows
// the view's own scale, the way a car's map does: a few times the ground on screen, with the houses, the roads and the
// names near by, so the patch of ground on screen (a pale patch
// with an ink edge) always fills a good part of it, and an ink arrow at its centre points the way the camera looks. A few
// landmark names (天台, 百岁宫, the temples near by) say where that is; 居之林 is a small yellow house as on the big map.
// A tap flies the view there, keeping the current height and heading.
// Crop the cached relief when the camera moves. Nearby streets and houses are drawn at the display resolution.
// It only shows once the camera is close (app.js), and then covers a few times the ground on screen: enough to see
// which street, which temple is near, not the whole mountain.
const MIN_HALF = 150, MAX_HALF = 900;  // metres from the centre to the edge: about 0.3 to 1.8 km across
const DETAIL_HALF = 700, CELL_SIZE = 160;
const PER_NEAR = 3;  // the half width follows how far the screen's bottom corners are from what it looks at

export function createMinimap({el, W, D, height, roads, buildings = [], labels = [], marks = [], onPick}) {
  const canvas = document.createElement('canvas'), relief = document.createElement('canvas');
  el.append(canvas);
  let size = 0, tall = 0, ratio = 1, last = '', measured = false, baked = false;
  let win = {cx: 0, cz: 0, hx: W / 2, hz: D / 2};  // the window on the ground: centre and half sizes in metres
  const X = x => (x - win.cx + win.hx) / (2 * win.hx) * size, Z = z => (z - win.cz + win.hz) / (2 * win.hz) * tall;
  el.style.aspectRatio = `${W} / ${D}`;

  const BIG = ['primary', 'secondary', 'tertiary'], FOOT = ['footway', 'path', 'steps', 'pedestrian'];

  const grid = new Map(), features = [];
  let overview;
  const cell = v => Math.floor(v / CELL_SIZE);
  function addFeature(points, style) {
    let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
    for (const [x, z] of points) {
      minX = Math.min(minX, x); minZ = Math.min(minZ, z);
      maxX = Math.max(maxX, x); maxZ = Math.max(maxZ, z);
    }
    const feature = {points, style, minX, minZ, maxX, maxZ};
    features.push(feature);
    for (let x = cell(minX); x <= cell(maxX); x++) for (let z = cell(minZ); z <= cell(maxZ); z++) {
      const key = x + ',' + z;
      let bucket = grid.get(key);
      if (!bucket) grid.set(key, bucket = []);
      bucket.push(feature);
    }
  }
  function visibleFeatures() {
    const minX = win.cx - win.hx, minZ = win.cz - win.hz, maxX = win.cx + win.hx, maxZ = win.cz + win.hz;
    // Include strokes whose centreline is just outside the canvas.
    const pad = win.hx / size * 5, result = new Set();
    for (let x = cell(minX - pad); x <= cell(maxX + pad); x++) for (let z = cell(minZ - pad); z <= cell(maxZ + pad); z++)
      for (const f of grid.get(x + ',' + z) ?? []) {
        if (f.minX <= maxX + pad && f.maxX >= minX - pad && f.minZ <= maxZ + pad && f.maxZ >= minZ - pad) result.add(f);
      }
    return result;
  }
  function paintFeatures(ctx, visible, X, Z, width) {
    const path = points => {
      const [x, z] = points[0]; ctx.moveTo(X(x), Z(z));
      for (let i = 1; i < points.length; i++) ctx.lineTo(X(points[i][0]), Z(points[i][1]));
    };
    const foot = [], main = [], other = [];
    for (const {points, style} of visible) {
      if (style === 'foot') foot.push(points);
      else if (style === 'main') main.push(points);
      else if (style === 'other') other.push(points);
      else {
        ctx.beginPath(); path(points); ctx.closePath();
        ctx.fillStyle = style === 'temple' ? 'rgba(201,65,44,.75)' : 'rgba(255,252,242,.92)';
        ctx.fill();
        ctx.lineWidth = .6 * width; ctx.strokeStyle = 'rgba(37,51,31,.55)'; ctx.stroke();
      }
    }
    ctx.lineJoin = ctx.lineCap = 'round';
    const stroke = (ways, w, color) => {
      if (!ways.length) return;
      ctx.strokeStyle = color; ctx.lineWidth = w * width; ctx.beginPath();
      for (const way of ways) path(way);
      ctx.stroke();
    };
    stroke(foot, 1, 'rgba(255,252,242,.85)');
    stroke(main, 3.6, 'rgba(37,51,31,.7)');
    stroke(main, 2.2, '#fffcf2');
    stroke(other, 1.4, 'rgba(255,252,242,.95)');
  }

  // Shaded relief of the whole mountain in the cartoon terrain's greens, lit from the north-west, softly.
  function bake() {
    const n = 200, img = new ImageData(n, n), hs = new Float32Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) hs[j * n + i] = height((i / (n - 1) - .5) * W, (j / (n - 1) - .5) * D);
    let lo = Infinity, hi = -Infinity; for (const h of hs) { lo = Math.min(lo, h); hi = Math.max(hi, h); }
    const cellX = W / (n - 1), cellZ = D / (n - 1), ramp = [[206, 232, 160], [176, 216, 138], [146, 196, 120], [190, 196, 162]];  // valley, slope, forest, summit rock
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const t = (hs[j * n + i] - lo) / Math.max(1, hi - lo);
      const dx = (hs[j * n + Math.min(n - 1, i + 1)] - hs[j * n + Math.max(0, i - 1)]) / (2 * cellX), dz = (hs[Math.min(n - 1, j + 1) * n + i] - hs[Math.max(0, j - 1) * n + i]) / (2 * cellZ);
      const shade = Math.max(-.16, Math.min(.12, (-dx - dz) * .45));
      const k = Math.min(2.999, t * 3), a = ramp[Math.floor(k)], b = ramp[Math.floor(k) + 1], f = k % 1, o = (j * n + i) * 4;
      for (let c = 0; c < 3; c++) img.data[o + c] = Math.max(0, Math.min(255, (a[c] + (b[c] - a[c]) * f) * (1 + shade)));
      img.data[o + 3] = 255;
    }
    const tmp = document.createElement('canvas'); tmp.width = tmp.height = n; tmp.getContext('2d').putImageData(img, 0, 0);
    relief.width = 1200; relief.height = Math.max(1, Math.round(1200 * D / W));
    const ctx = relief.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(tmp, 0, 0, relief.width, relief.height);
    for (const b of buildings) if (b.ring?.length >= 3)
      addFeature(b.ring, b.kind === 'temple' || b.style === 'temple' ? 'temple' : 'house');
    for (const r of roads) if (r.pts?.length > 1) {
      const style = FOOT.includes(r.kind) ? 'foot' : BIG.includes(r.kind) ? 'main' : 'other';
      for (let i = 1; i < r.pts.length; i++) addFeature([r.pts[i - 1], r.pts[i]], style);
    }
    baked = true;
  }

  function getOverview() {
    if (!overview) {
      overview = document.createElement('canvas'); overview.width = relief.width; overview.height = relief.height;
      const ctx = overview.getContext('2d'); ctx.drawImage(relief, 0, 0);
      paintFeatures(ctx, features, x => (x / W + .5) * relief.width, z => (z / D + .5) * relief.height, .5);
    }
    return overview;
  }

  // The width is read only after a resize (ResizeObserver, or the first use): reading it on every camera move would force
  // a layout in the middle of the frame.
  function resize() {
    if (measured && size) return true;
    const s = el.clientWidth; measured = true; if (!s) return false;
    const r = Math.min(2, devicePixelRatio || 1);
    if (s === size && r === ratio) return true;
    size = s; tall = s * D / W; ratio = r; canvas.width = Math.round(s * r); canvas.height = Math.round(tall * r); last = ''; return true;
  }

  // The window: centred on what the camera looks at, as wide as the ground near the bottom of the screen asks (the
  // camera looks down at a slant, so the far edge runs off towards the horizon and says little), kept inside the map.
  function frame(target, ground) {
    const reach = Math.max(...[ground[0], ground[1]].map(g => g ? Math.hypot(g[0] - target[0], g[1] - target[1]) : W));
    const hx = Math.min(W / 2, MAX_HALF, Math.max(MIN_HALF, reach * PER_NEAR)), hz = hx * D / W;
    const keep = (v, h, full) => h >= full / 2 ? 0 : Math.max(-full / 2 + h, Math.min(full / 2 - h, v));
    win = {cx: keep(target[0], hx, W), cz: keep(target[1], hz, D), hx, hz};
  }

  // A name with a cream halo beside its point, if it does not cover one already written; returns whether it was written.
  function label(ctx, taken, text, x, y, font, dot) {
    ctx.font = font; const w = ctx.measureText(text).width, h = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]);
    for (const [lx, align] of [[x + (dot ? 5 : -w / 2), 'left'], [x - (dot ? 5 + w : w / 2), 'left']]) {
      const box = [lx - 2, y - h / 2 - 2, lx + w + 2, y + h / 2 + 2];
      if (box[0] < 2 || box[2] > size - 2 || box[1] < 2 || box[3] > tall - 2) continue;
      if (taken.some(t => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1])) continue;
      taken.push(box); ctx.textAlign = align; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,252,242,.95)'; ctx.strokeText(text, lx, y);
      ctx.fillStyle = '#25331f'; ctx.fillText(text, lx, y);
      return true;
    }
    return false;
  }

  // view: {ground: [[x, z] ×4] the screen's corners on the ground (bottom left, bottom right, top right, top left),
  // target: [x, z], look: [dx, dz] the way the camera faces}
  function update(view) {
    if (!el.classList.contains('show') || !resize()) return;
    frame(view.target, view.ground);
    const key = [win.cx, win.cz, win.hx, ...view.ground.flat(), ...view.look.map(v => v * 50)].map(v => Math.round(v)).join();
    if (key === last) return; last = key;
    if (!baked) bake();
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingQuality = 'high';
    const sx = (win.cx - win.hx + W / 2) / W * relief.width, sz = (win.cz - win.hz + D / 2) / D * relief.height;
    const detail = win.hx < DETAIL_HALF;
    ctx.drawImage(detail ? relief : getOverview(), sx, sz, win.hx * 2 / W * relief.width, win.hz * 2 / D * relief.height, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (detail) paintFeatures(ctx, visibleFeatures(), X, Z, 1);
    const scale = size / (2 * win.hx);  // CSS px per metre
    // the patch of ground on screen
    const pts = view.ground.filter(Boolean);
    if (pts.length >= 3) {
      ctx.beginPath(); pts.forEach(([x, z], i) => i ? ctx.lineTo(X(x), Z(z)) : ctx.moveTo(X(x), Z(z))); ctx.closePath();
      ctx.fillStyle = 'rgba(255,252,242,.38)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#25331f'; ctx.stroke();
    }

    // marks and names: the arrow's spot is kept clear first, then the names go in order of rank
    const [tx, tz] = view.target, ax = X(tx), az = Z(tz), taken = [[ax - 9, az - 9, ax + 9, az + 9]];
    const small = size < 130, font = w => `${w} ${small ? 10 : 11}px system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif`;
    // the scale bar's corner is kept clear too: it is drawn last, over everything
    const nice = [50, 100, 200, 250, 500, 1000, 2000], want = size * .32 / scale, sm = nice.reduce((a, b) => Math.abs(b - want) < Math.abs(a - want) ? b : a);
    const bw = sm * scale, bx = 6, by = tall - 7;
    taken.push([0, by - 16, bx + Math.max(bw, 34) + 4, tall]);
    let written = 0;
    const room = small ? 4 : 7;
    for (const m of marks) {
      if (m.rank > 1 || m.area) continue;  // the temples near by get a dot only with their name, below
      const x = X(m.x), y = Z(m.z); if (x < -4 || x > size + 4 || y < -4 || y > tall + 4) continue;
      ctx.beginPath();
      if (m.home) { ctx.moveTo(x, y - 6); ctx.lineTo(x + 5.5, y - 1); ctx.lineTo(x + 4, y - 1); ctx.lineTo(x + 4, y + 4.5); ctx.lineTo(x - 4, y + 4.5); ctx.lineTo(x - 4, y - 1); ctx.lineTo(x - 5.5, y - 1); ctx.closePath(); ctx.fillStyle = '#f5be32'; }
      else { ctx.arc(x, y, m.rank > 1 ? 2.2 : 3, 0, Math.PI * 2); ctx.fillStyle = m.temple ? '#c9412c' : '#3f8a55'; }
      ctx.fill(); ctx.lineWidth = 1.3; ctx.strokeStyle = '#25331f'; ctx.stroke();
    }
    for (const m of labels) {
      if (written >= room) break;
      const x = X(m.x), y = Z(m.z); if (x < 0 || x > size || y < 0 || y > tall) continue;
      if (m.rank > 1 && taken.some(t => x > t[0] - 4 && x < t[2] + 4 && y > t[1] - 4 && y < t[3] + 4)) continue;
      if (!label(ctx, taken, m.name, x, y, font(m.area ? 600 : m.rank > 1 ? 400 : 600), !m.area)) continue;
      written++;
      if (m.rank > 1) { ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fillStyle = '#c9412c'; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = '#25331f'; ctx.stroke(); }
    }

    // the arrow: where the view is and which way it looks
    const [lx, lz] = view.look, len = Math.hypot(lx, lz) || 1, ux = lx / len, uz = lz / len, px = -uz, pz = ux;
    ctx.beginPath(); ctx.moveTo(ax + ux * 8, az + uz * 8); ctx.lineTo(ax - ux * 5 + px * 6, az - uz * 5 + pz * 6); ctx.lineTo(ax - ux * 2, az - uz * 2); ctx.lineTo(ax - ux * 5 - px * 6, az - uz * 5 - pz * 6); ctx.closePath();
    ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#fffcf2'; ctx.stroke(); ctx.fillStyle = '#25331f'; ctx.fill();

    // the scale, as a short bar with its length, so a glance tells how much ground the little map covers
    ctx.lineCap = 'butt'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,252,242,.95)'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + bw, by); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = '#25331f'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + bw, by); ctx.stroke();
    label(ctx, [], sm >= 1000 ? `${sm / 1000} km` : `${sm} m`, bx + bw / 2, by - 8, font(600), false);
  }

  el.addEventListener('click', e => {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    onPick(win.cx - win.hx + (e.clientX - r.left) / r.width * 2 * win.hx, win.cz - win.hz + (e.clientY - r.top) / r.height * 2 * win.hz);
  });
  window.ResizeObserver ? new ResizeObserver(() => { measured = false; last = ''; }).observe(el) : addEventListener('resize', () => { measured = false; last = ''; });
  return {update, resize, invalidate() { last = ''; }, get window() { return {...win}; }};
}

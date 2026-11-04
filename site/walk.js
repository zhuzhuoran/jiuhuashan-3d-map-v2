// Walking from 居之林: the quickest walk over the map's footways, steps and streets to any place, measured the way
// scripts/r3/routes.py measures the recommended routes (Tobler's hiking function on true elevation, steps three tenths
// slower). One search from the guesthouse reaches every place, so each card can say how far it is on foot, and the walk
// is handed to routes.js as a two-stop route: the drawing, the preview, the height profile and the route bar come free.
const KINDS = new Set(['footway', 'path', 'steps', 'pedestrian', 'primary', 'secondary', 'tertiary', 'residential', 'service', 'unclassified', 'living_street', 'alley']);
const STEP = 8, CELL = 3;  // subdivide every 8 m, merge points within the same 3 m cell (as routes.py does)
const SNAP_MAX = 250;      // a place further than this from any path is not given a walk
export const WALK_LIMIT = 100;  // minutes; beyond this a card suggests a ride or a recommended route instead

export function walkMinutes(d, dh, kind) {
  const s = d ? dh / d : 0, kmh = 6 * Math.exp(-3.5 * Math.abs(s + 0.05));
  return d / 1000 / Math.max(kmh, 0.4) * 60 * (kind === 'steps' ? 1.3 : 1);
}

export function createWalks({roads, from, height}) {
  let net = null;
  function build() {
    const index = new Map(), xs = [], zs = [], adj = [];
    const id = (x, z) => { const k = Math.round(x / CELL) + ',' + Math.round(z / CELL); let i = index.get(k); if (i === undefined) { i = xs.length; index.set(k, i); xs.push(x); zs.push(z); adj.push([]); } return i; };
    for (const r of roads) {
      if (!KINDS.has(r.kind)) continue;
      for (let s = 1; s < r.pts.length; s++) {
        const [ax, az] = r.pts[s - 1], [bx, bz] = r.pts[s], n = Math.max(1, Math.floor(Math.hypot(bx - ax, bz - az) / STEP));
        let prev = id(ax, az);
        for (let k = 1; k <= n; k++) { const q = id(ax + (bx - ax) * k / n, az + (bz - az) * k / n); if (q !== prev) { adj[prev].push(q, r.kind); adj[q].push(prev, r.kind); } prev = q; }
      }
    }
    // keep the largest connected piece; a walk snapped onto an island would strand
    const comp = new Int32Array(xs.length).fill(-1), sizes = [];
    for (let v = 0; v < xs.length; v++) {
      if (comp[v] >= 0) continue;
      const c = sizes.length, stack = [v]; comp[v] = c; let size = 0;
      while (stack.length) { const u = stack.pop(); size++; for (let e = 0; e < adj[u].length; e += 2) { const w = adj[u][e]; if (comp[w] < 0) { comp[w] = c; stack.push(w); } } }
      sizes.push(size);
    }
    const main = sizes.indexOf(Math.max(...sizes)), h = xs.map((x, i) => height(x, zs[i]));
    const keep = i => comp[i] === main;
    const snap = (x, z) => { let best = -1, bd = Infinity; for (let i = 0; i < xs.length; i++) { if (!keep(i)) continue; const d = (xs[i] - x) ** 2 + (zs[i] - z) ** 2; if (d < bd) { bd = d; best = i; } } return [best, Math.sqrt(bd)]; };
    // Dijkstra from the guesthouse over walking minutes, with a binary heap of [cost, node]
    const [start, startGap] = snap(from.x, from.z), cost = new Float64Array(xs.length).fill(Infinity), prev = new Int32Array(xs.length).fill(-1), via = new Array(xs.length);
    const heap = [[0, start]]; cost[start] = 0;
    const push = item => { heap.push(item); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
    while (heap.length) {
      const [c, u] = pop(); if (c > cost[u]) continue;
      for (let e = 0; e < adj[u].length; e += 2) {
        const v = adj[u][e], kind = adj[u][e + 1], d = Math.hypot(xs[v] - xs[u], zs[v] - zs[u]), w = c + walkMinutes(d, h[v] - h[u], kind);
        if (w < cost[v]) { cost[v] = w; prev[v] = u; via[v] = kind; push([w, v]); }
      }
    }
    net = {xs, zs, h, cost, prev, via, snap, start, startGap};
  }

  // The walk to place p, or null when it is off the path network. pts run guesthouse → place in [x, z] metres; the two
  // ends (guesthouse to its nearest path, path to the place) are straight schematic links, as in the recommended routes.
  function to(p) {
    if (!net) build();
    const {xs, zs, h, cost, prev, via, snap, start, startGap} = net, [end, endGap] = snap(p.x, p.z);
    if (end < 0 || !Number.isFinite(cost[end]) || endGap > SNAP_MAX) return null;
    const chain = [end]; while (chain.at(-1) !== start) chain.push(prev[chain.at(-1)]); chain.reverse();
    const mapped = chain.map(i => [xs[i], zs[i]]), kinds = chain.slice(1).map(i => via[i]);
    let m = 0, up = 0, down = 0, minutes = 0;
    const add = (a, b, ha, hb, kind) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), dh = hb - ha; m += d; up += Math.max(dh, 0); down += Math.max(-dh, 0); minutes += walkMinutes(d, dh, kind); };
    const home = [from.x, from.z], there = [p.x, p.z];
    add(home, mapped[0], height(...home), h[chain[0]], 'connector');
    for (let i = 1; i < chain.length; i++) add(mapped[i - 1], mapped[i], h[chain[i - 1]], h[chain[i]], kinds[i - 1]);
    add(mapped.at(-1), there, h[end], height(...there), 'connector');
    const segments = [];
    if (startGap >= 1) segments.push({kind: 'connector', estimated: true, pts: [home, mapped[0]], m: startGap});
    segments.push({kind: 'mapped', estimated: false, pts: mapped.length > 1 ? mapped : [mapped[0], mapped[0]]});
    if (endGap >= 1) segments.push({kind: 'connector', estimated: true, pts: [mapped.at(-1), there], m: endGap});
    return {pts: [home, ...mapped, there], segments, m: Math.round(m), up: Math.round(up), down: Math.round(down), minutes: Math.max(1, Math.round(minutes)), gap: Math.round(endGap)};
  }

  // A route for routes.js: the guesthouse, the place, and one walking leg between them.
  function route(p, name, walk = to(p)) {
    if (!walk) return null;
    const part = {mode: 'walk', pts: walk.pts, m: walk.m, up: walk.up, down: walk.down, minutes: walk.minutes, segments: walk.segments};
    return {
      id: 'walk:' + p.n, adhoc: true, name: `居之林出发 · 步行到${name}`, short: `步行到${name}`, by: '居之林出发',
      duration: `步行约 ${walk.minutes} 分钟`, walkM: walk.m, walkMinutes: walk.minutes, climb: walk.up, descent: walk.down,
      summary: `从居之林民宿门口出发，沿地图上的步道、台阶和街道走最快的一条路到${name}。`,
      tips: ['步行时间按距离和坡度估算，每个人快慢不同；台阶多的路段用时多三成。', '路线只用地图上记录的道路；两端到路边的短直线是示意，请以现场道路为准。'],
      sources: [{name: '路网：OpenStreetMap 与业主补充的小巷', url: 'https://www.openstreetmap.org/copyright'}],
      stops: [{n: '居之林民宿', place: from.n, x: from.x, z: from.z, note: '出发。'}, {n: name, place: p.n, x: p.x, z: p.z, note: p.highlight || '到达。'}],
      legs: [{from: 0, to: 1, minutes: walk.minutes, minutesBy: '估算', m: walk.m, walkM: walk.m, up: walk.up, down: walk.down, parts: [part]}],
    };
  }
  return {to, route};
}

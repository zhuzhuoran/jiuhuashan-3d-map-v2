// Walking from the start (START_PLACE in app.js): the quickest walk over the map's footways, steps and streets to any place, measured the way
// scripts/r3/routes.py measures the recommended routes (Tobler's hiking function on true elevation, steps three tenths
// slower). One search from the start reaches every place, so each card can say how far it is on foot, and the walk
// is handed to routes.js as a two-stop route: the drawing, the preview, the height profile and the route bar come free.
const KINDS = new Set(['footway', 'path', 'steps', 'pedestrian', 'primary', 'secondary', 'tertiary', 'residential', 'service', 'unclassified', 'living_street', 'alley']);
const STEP = 8, CELL = 3;  // subdivide every 8 m, merge points within the same 3 m cell (as routes.py does)
const SNAP_MAX = 250;      // a place further than this from any path is not given a walk
export const WALK_LIMIT = 100;  // minutes; beyond this a card suggests a ride or a recommended route instead
const validPoint = p => p && typeof p === 'object' && Number.isFinite(p.x) && Number.isFinite(p.z);

export function walkMinutes(d, dh, kind) {
  const s = d ? dh / d : 0, kmh = 6 * Math.exp(-3.5 * Math.abs(s + 0.05));
  return d / 1000 / Math.max(kmh, 0.4) * 60 * (kind === 'steps' ? 1.3 : 1);
}

export function createWalks({roads, from, height, roadHeight = (_, x, z) => height(x, z)}) {
  let net;
  const forward = new Map();
  let reverseTree;
  function buildGraph() {
    const index = new Map(), aliases = new Map(), xs = [], zs = [], h = [], levels = [], adj = [];
    const id = (x, z, y, level) => {
      const gx = Math.round(x / CELL), gz = Math.round(z / CELL);
      const k = gx + ',' + gz;
      let bucket = index.get(k);
      const remember = i => {
        if (level === levels[i] && (x !== xs[i] || z !== zs[i])) {
          let points = aliases.get(k);
          if (!points) aliases.set(k, points = []);
          if (!points.some(p => p.i === i && p.x === x && p.z === z)) points.push({i, x, z});
        }
        return i;
      };
      // Surveyed vertices at the same junction can acquire different heights when
      // their roads are graded independently. Retain original junction coordinates
      // even if their graph node has already snapped elsewhere in its cell.
      if (!level.startsWith('bridge')) {
        const junction = key => index.get(key)?.find(i => levels[i] === level &&
          (x - xs[i]) ** 2 + (z - zs[i]) ** 2 <= .25) ??
          aliases.get(key)?.find(p => levels[p.i] === level && (x - p.x) ** 2 + (z - p.z) ** 2 <= .25)?.i;
        const same = junction(k);
        if (same !== undefined) return remember(same);
        const dx = x - gx * CELL, dz = z - gz * CELL;
        const ix = Math.abs(dx) >= CELL / 2 - .5 ? Math.sign(dx) : 0;
        const iz = Math.abs(dz) >= CELL / 2 - .5 ? Math.sign(dz) : 0;
        if (ix) { const i = junction((gx + ix) + ',' + gz); if (i !== undefined) return remember(i); }
        if (iz) { const i = junction(gx + ',' + (gz + iz)); if (i !== undefined) return remember(i); }
        if (ix && iz) { const i = junction((gx + ix) + ',' + (gz + iz)); if (i !== undefined) return remember(i); }
      }
      if (!bucket) index.set(k, bucket = []);
      for (const i of bucket) if (Math.abs(y - h[i]) < 2.5 &&
        (levels[i] === level || (levels[i].startsWith('bridge') && level === 'ground') ||
          (levels[i] === 'ground' && level.startsWith('bridge')))) return remember(i);
      const i = xs.length;
      bucket.push(i); xs.push(x); zs.push(z); h.push(y); levels.push(level); adj.push([]);
      return i;
    };
    for (const r of roads) {
      if (!KINDS.has(r.kind)) continue;
      const layer = Number(r.layer ?? 0);
      const level = r.bridge ? (layer ? `bridge:${layer}` : 'bridge') : (layer ? `layer:${layer}` : 'ground');
      for (let s = 1; s < r.pts.length; s++) {
        const [ax, az] = r.pts[s - 1], [bx, bz] = r.pts[s], n = Math.max(1, Math.floor(Math.hypot(bx - ax, bz - az) / STEP));
        const ay = r.h?.[s - 1], by = r.h?.[s];
        let prev = id(ax, az, Number.isFinite(ay) ? ay : roadHeight(r, ax, az), level);
        for (let k = 1; k <= n; k++) {
          const t = k / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
          const y = Number.isFinite(ay) && Number.isFinite(by) ? ay + (by - ay) * t :
            k === n && Number.isFinite(by) ? by : roadHeight(r, x, z);
          const q = id(x, z, y, level);
          if (q !== prev) { adj[prev].push(q, r.kind); adj[q].push(prev, r.kind); }
          prev = q;
        }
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
    if (!xs.length) return null;
    let main = 0;
    for (let i = 1; i < sizes.length; i++) if (sizes[i] > sizes[main]) main = i;
    const keep = i => comp[i] === main;
    const snap = (x, z) => { let best = -1, bd = Infinity; for (let i = 0; i < xs.length; i++) { if (!keep(i)) continue; const d = (xs[i] - x) ** 2 + (zs[i] - z) ** 2; if (d < bd) { bd = d; best = i; } } return [best, Math.sqrt(bd)]; };
    return {xs, zs, h, adj, snap, home: snap(from.x, from.z)};
  }

  // Dijkstra over walking minutes, with edge weights reversed for walks back to the start.
  function runTree(start, reverse = false) {
    if (reverse && reverseTree) return reverseTree;
    if (!reverse && forward.has(start)) return forward.get(start);
    const {xs, zs, h, adj} = net;
    const cost = new Float64Array(xs.length).fill(Infinity), prev = new Int32Array(xs.length).fill(-1), via = new Array(xs.length);
    const heap = [[0, start]]; cost[start] = 0;
    const push = item => { heap.push(item); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
    while (heap.length) {
      const [c, u] = pop(); if (c > cost[u]) continue;
      for (let e = 0; e < adj[u].length; e += 2) {
        const v = adj[u][e], kind = adj[u][e + 1], d = Math.hypot(xs[v] - xs[u], zs[v] - zs[u]);
        const w = c + walkMinutes(d, reverse ? h[u] - h[v] : h[v] - h[u], kind);
        if (w < cost[v]) { cost[v] = w; prev[v] = u; via[v] = kind; push([w, v]); }
      }
    }
    const tree = {cost, prev, via};
    if (reverse) reverseTree = tree;
    else {
      if (forward.size >= 12) forward.delete(forward.keys().next().value);
      forward.set(start, tree);
    }
    return tree;
  }

  // The walk to place p, or null when it is off the path network. pts run guesthouse → place in [x, z] metres; the two
  // ends (guesthouse to its nearest path, path to the place) are straight schematic links, as in the recommended routes.
  function measure(a, b, [start, startGap], [end, endGap], reverse = false) {
    const {xs, zs, h} = net;
    const root = reverse ? end : start, leaf = reverse ? start : end;
    const {cost, prev, via} = runTree(root, reverse);
    if (!Number.isFinite(cost[leaf])) return null;
    const chain = [leaf];
    while (chain.at(-1) !== root) {
      const before = prev[chain.at(-1)];
      if (before < 0 || chain.length >= xs.length) return null;
      chain.push(before);
    }
    if (!reverse) chain.reverse();
    const mapped = chain.map(i => [xs[i], zs[i]]);
    let m = 0, up = 0, down = 0, minutes = 0;
    const add = (a, b, ha, hb, kind) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), dh = hb - ha; m += d; up += Math.max(dh, 0); down += Math.max(-dh, 0); minutes += walkMinutes(d, dh, kind); };
    const origin = [a.x, a.z], destination = [b.x, b.z];
    add(origin, mapped[0], height(...origin), h[start], 'connector');
    for (let i = 1; i < chain.length; i++) add(mapped[i - 1], mapped[i], h[chain[i - 1]], h[chain[i]], via[chain[reverse ? i - 1 : i]]);
    add(mapped.at(-1), destination, h[end], height(...destination), 'connector');
    const segments = [];
    if (startGap >= 1) segments.push({kind: 'connector', estimated: true, pts: [origin, mapped[0]], m: startGap});
    segments.push({kind: 'mapped', estimated: false, pts: mapped.length > 1 ? mapped : [mapped[0], mapped[0]]});
    if (endGap >= 1) segments.push({kind: 'connector', estimated: true, pts: [mapped.at(-1), destination], m: endGap});
    return {pts: [origin, ...mapped, destination], segments, m: Math.round(m), up: Math.round(up), down: Math.round(down), minutes: Math.max(1, Math.round(minutes)), gap: Math.round(reverse ? startGap : endGap)};
  }

  function graph() { if (net === undefined) net = validPoint(from) ? buildGraph() : null; return net; }
  function to(p) {
    if (!validPoint(p) || !graph()) return null;
    const end = net.snap(p.x, p.z);
    return end[1] <= SNAP_MAX ? measure(from, p, net.home, end) : null;
  }
  function between(a, b) {
    if (!validPoint(a) || !validPoint(b) || !graph()) return null;
    const start = net.snap(a.x, a.z), end = net.snap(b.x, b.z);
    return start[1] <= SNAP_MAX && end[1] <= SNAP_MAX ? measure(a, b, start, end) : null;
  }
  function toHome(origin) {
    if (!validPoint(origin) || !graph()) return null;
    const start = net.snap(origin.x, origin.z);
    return start[1] <= SNAP_MAX ? measure(origin, from, start, net.home, true) : null;
  }

  const walkLeg = (walk, i) => ({
    from: i, to: i + 1, minutes: walk.minutes, minutesBy: '估算', m: walk.m, walkM: walk.m, up: walk.up, down: walk.down,
    parts: [{mode: 'walk', pts: walk.pts, m: walk.m, up: walk.up, down: walk.down, minutes: walk.minutes, segments: walk.segments}],
  });
  const sources = [{name: '路网：OpenStreetMap 与手工补充的小巷', url: 'https://www.openstreetmap.org/copyright'}];
  const tips = ['步行时间按距离和坡度估算，每个人快慢不同；台阶多的路段用时多三成。', '路线只用地图上记录的道路；两端到路边的短直线是示意，请以现场道路为准。'];
  const home = from?.displayName || from?.n || '起点';  // the start's name in the texts below
  const stop = (p, n, note) => ({n, place: p.n, x: p.x, z: p.z, note});

  // A route for routes.js: the start, the place, and one walking leg between them.
  function route(p, name, walk = to(p)) {
    if (!validPoint(p) || !validPoint(from) || !walk) return null;
    return {
      id: 'walk:' + p.n, adhoc: true, name: `${home}出发 · 步行到${name}`, short: `步行到${name}`, by: home + '出发',
      duration: `步行约 ${walk.minutes} 分钟`, walkM: walk.m, walkMinutes: walk.minutes, climb: walk.up, descent: walk.down,
      summary: `从${home}出发，沿地图上的步道、台阶和街道走最快的一条路到${name}。`,
      tips: [...tips], sources: sources.map(s => ({...s})),
      stops: [{n: home, place: from.n, x: from.x, z: from.z, note: '出发。'}, {n: name, place: p.n, x: p.x, z: p.z, note: p.highlight || '到达。'}],
      legs: [walkLeg(walk, 0)],
    };
  }
  function returnRoute(origin, originName, walk = toHome(origin)) {
    if (!validPoint(origin) || !validPoint(from) || !walk) return null;
    return {
      id: 'walk-back:' + (origin.n || 'gps'), adhoc: true, short: '回' + home, name: originName + ' · 步行回' + home, by: '步行返程',
      duration: `步行约 ${walk.minutes} 分钟`, walkM: walk.m, walkMinutes: walk.minutes, climb: walk.up, descent: walk.down,
      summary: `从${originName}沿地图上的步道、台阶和街道步行回${home}。`,
      tips, sources, stops: [stop({n: origin.n || 'gps', x: origin.x, z: origin.z}, originName, '出发。'), stop(from, home, '到达。')],
      legs: [walkLeg(walk, 0)],
    };
  }

  const samePlace = (a, b) => a === b || (!!a.n && a.n === b.n);
  function tripRoute(stops, {nameOf = p => p.displayName || p.n} = {}) {
    if (!validPoint(from) || !Array.isArray(stops) || !Array.from(stops).every(validPoint)) return null;
    const points = [];
    for (const p of [from, ...stops]) if (!points.length || !samePlace(points.at(-1), p)) points.push(p);
    if (points.length < 2) return null;
    const itinerary = points.map(p => stop(p, samePlace(p, from) ? home : nameOf(p), p.highlight));
    let walkM = 0, walkTime = 0, climb = 0, descent = 0, transferCount = 0;
    const legs = points.slice(1).map((b, i) => {
      const a = points[i];
      const w = samePlace(a, from) ? to(b) : samePlace(b, from) ? toHome(a) : between(a, b);
      if (!w || w.minutes > WALK_LIMIT) {
        transferCount++;
        return {from: i, to: i + 1, transfer: true, parts: [], note: '步行较远，建议坐景交车或索道'};
      }
      walkM += w.m; walkTime += w.minutes; climb += w.up; descent += w.down;
      return walkLeg(w, i);
    });
    if (transferCount === legs.length) return {allTransfer: true, transferCount, stops: itinerary};
    return {
      id: 'trip:custom', adhoc: true, trip: true, by: '自选行程', short: '我的行程', name: home + '出发 · 我的行程',
      transferCount, walkM, walkMinutes: walkTime, climb, descent, stops: itinerary, legs, tips, sources,
      duration: `步行约 ${walkTime} 分钟` + (transferCount ? ` · 另有 ${transferCount} 段需乘车（未计时）` : ''),
    };
  }
  return {to, route, between, toHome, returnRoute, tripRoute};
}

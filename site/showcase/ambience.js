import {bindHeightSlices} from '../render-performance.js';
// Small looping animations for the showcase spots: incense smoke, temple banners (幡), koi, pond ripples, a flock of birds and
// the plaza's pigeons.
// House style follows street-life.js: one or two draw calls per effect, typed arrays, nothing allocated per frame, and under
// reducedMotion every effect is built in a still pose and update() does nothing. Time-driven motion (smoke, cloth, tail
// wag, wing flap) lives in the vertex shader and is fed by a single uniform; only the things that travel (koi, ripples,
// birds) write their instance matrices on the CPU.
// World space: x east, z south, y up, metres. update(now, dt) take milliseconds; setDusk(k) takes 0 (day) .. 1 (evening).
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const AMBIENCE_KINDS = ['smoke', 'flags', 'koi', 'ripples', 'birds', 'pigeons'];

// ---------- helpers ----------
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const wrap = a => a - Math.round(a / (Math.PI * 2)) * Math.PI * 2;
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const empty = name => { const object = new THREE.Group(); object.name = name; return {object, update() {}, setDusk() {}, triangles: 0, drawCalls: 0}; };
const fallbackMaterial = (hex, more) => new THREE.MeshLambertMaterial({color: hex, ...more});

function inRing(ring, x, z) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], zi = ring[i][1], xj = ring[j][0], zj = ring[j][1];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
// Distance from (x, z) to the polygon outline, with the unit vector pointing from the nearest outline point to the inside.
// Results are left in module scratch variables so that nothing is allocated per call.
let eD = 0, eNx = 0, eNz = 0, eIn = false;
function edge(ring, x, z) {
  let best = Infinity, cx = x, cz = z;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const ax = ring[j][0], az = ring[j][1], bx = ring[i][0], bz = ring[i][1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const t = l2 > 1e-12 ? clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1) : 0, px = ax + dx * t, pz = az + dz * t;
    const d = (x - px) ** 2 + (z - pz) ** 2;
    if (d < best) { best = d; cx = px; cz = pz; }
  }
  eIn = inRing(ring, x, z); eD = Math.sqrt(best);
  let nx = eIn ? x - cx : cx - x, nz = eIn ? z - cz : cz - z; const l = Math.hypot(nx, nz);
  if (l > 1e-9) { eNx = nx / l; eNz = nz / l; } else { eNx = 1; eNz = 0; }
  return eD;
}
const validRing = ring => Array.isArray(ring) && ring.length >= 3 && ring.every(p => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]));
function ringInfo(ring) {
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const p of ring) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
  // the point deepest inside the pond: a fallback for anything that ever ends up somewhere it should not
  let bx = (x0 + x1) / 2, bz = (z0 + z1) / 2, bd = -1;
  for (let i = 0; i <= 24; i++) for (let j = 0; j <= 24; j++) {
    const x = x0 + (x1 - x0) * i / 24, z = z0 + (z1 - z0) * j / 24;
    if (!inRing(ring, x, z)) continue;
    const d = edge(ring, x, z); if (d > bd) { bd = d; bx = x; bz = z; }
  }
  return {x0, x1, z0, z1, safeX: bx, safeZ: bz, safeD: bd};
}

// ---------- 1. incense smoke ----------
const SMOKE_VERT = `
uniform float uTime;
attribute vec4 aSeed; // phase, source scale, size variation, wobble seed
varying vec2 vUv; varying float vA;
void main() {
  const float LIFE = 4.0;
  float age = fract(uTime / LIFE + aSeed.x), sc = aSeed.y;
  vec3 org = vec3(instanceMatrix[3]);
  // a slow breeze shared by all puffs; each slice of the plume keeps the breeze of the moment it left the burner, so it bends
  float tb = uTime - age * LIFE;
  vec2 breeze = vec2(sin(tb * 0.31) * 0.55 + 0.45, cos(tb * 0.23 + 1.3) * 0.4);
  // one shared, gently S-curved path that sways slowly: every puff sits on it, so neighbours overlap into a ribbon
  vec2 sway = vec2(sin(age * 4.2 - uTime * 0.45) * 0.22 + sin(age * 2.1 + uTime * 0.2) * 0.18,
                   cos(age * 3.6 - uTime * 0.38 + 1.0) * 0.14) * age * sc;
  vec2 drift = breeze * age * age * 0.7 * sc + sway;
  org += vec3(drift.x, age * 3.0 * sc, drift.y);
  float size = (0.18 + 0.72 * pow(age, 0.8)) * sc * aSeed.z;
  vec4 mv = modelViewMatrix * vec4(org, 1.0);
  mv.xy += position.xy * size * vec2(1.0, 1.55);
  gl_Position = projectionMatrix * mv;
  vUv = position.xy * 2.0;
  vA = smoothstep(0.0, 0.1, age) * pow(1.0 - age, 1.2);
}`;
const SMOKE_FRAG = `
uniform vec3 uDay; uniform vec3 uDuskCol; uniform float uDusk;
varying vec2 vUv; varying float vA;
void main() {
  float d = length(vUv);
  if (d > 1.0) discard;
  float a = exp(-d * d * 2.6) * (1.0 - smoothstep(0.7, 1.0, d)) * vA * 0.42 * (1.0 + 0.3 * uDusk);
  gl_FragColor = vec4(mix(uDay, uDuskCol, uDusk), a);
  #include <colorspace_fragment>
}`;

export function createSmoke(options = {}) {
  const {sources = [], lowPower = false, reducedMotion = false, seed = 71} = options;
  if (!sources.length) return empty('ambience-smoke');
  const per = lowPower ? 11 : 20, n = sources.length * per, rand = rng(seed);
  const geo = new THREE.PlaneGeometry(1, 1), seeds = new Float32Array(n * 4);
  const mesh = new THREE.InstancedMesh(geo, null, n);
  const m4 = new THREE.Matrix4();
  sources.forEach((s, i) => {
    const phase0 = rand();
    for (let k = 0; k < per; k++) {
      const id = i * per + k;
      m4.makeTranslation(s.x, s.y, s.z); mesh.setMatrixAt(id, m4);
      seeds.set([(phase0 + k / per) % 1, s.scale ?? 1, .95 + rand() * .1, rand()], id * 4);
    }
  });
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4));
  const uTime = {value: 2.2}, uDusk = {value: 0};
  mesh.material = new THREE.ShaderMaterial({
    uniforms: {uTime, uDusk, uDay: {value: new THREE.Color('#c9cdd2')}, uDuskCol: {value: new THREE.Color('#ffe2bd')}},
    vertexShader: SMOKE_VERT, fragmentShader: SMOKE_FRAG, transparent: true, depthWrite: false, fog: false,
  });
  mesh.frustumCulled = false; mesh.raycast = () => {}; mesh.renderOrder = 3; mesh.name = 'smoke';
  const object = new THREE.Group(); object.name = 'ambience-smoke'; object.add(mesh);
  return {
    object, triangles: n * 2, drawCalls: 1,
    update(now) { if (!reducedMotion) uTime.value = now / 1000; },
    setExaggeration(groundY) {
      const attr = mesh.instanceMatrix;
      sources.forEach((s, i) => {
        const base = s.base ?? s.y, y = s.y + groundY(base) - base;
        for (let k = 0; k < per; k++) attr.array[(i * per + k) * 16 + 13] = y;
      });
      attr.needsUpdate = true;
    },
    setDusk(k) { uDusk.value = clamp(+k || 0, 0, 1); },
  };
}

// ---------- 2. temple banners ----------
const FIVE = ['#3b7ddd', '#f5be32', '#c9412c', '#fffcf2', '#e2862b'];
const FLAG_FN = `
uniform float uTime;
attribute vec4 aCloth; // s across, t down from the pinned top edge, cloth length, phase
attribute vec3 aTan;   // world direction of s
float flagF(float s, float t, float L, float ph) {
  float v = clamp(t / L, 0.0, 1.0), amp = 0.42 * pow(v, 1.3);
  float w = 0.55 * sin(v * 7.0 - uTime * 2.4 + ph) + 0.3 * sin(v * 9.0 + s * 3.0 - uTime * 3.4 + ph * 1.7);
  float billow = 0.45 + 0.4 * sin(uTime * 0.45 + ph * 0.6);
  return amp * (w + billow);
}
`;
function polesGeometry(poles, slices) {
  const parts = [];
  let end = 0;
  const add = (g, hex) => {
    g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); g.computeVertexNormals();
    const c = new THREE.Color(hex), n = g.attributes.position.count, col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
  };
  for (const p of poles) {
    const H = p.height ?? 6, yaw = p.yaw ?? 0, local = [
      add(new THREE.CylinderGeometry(.05, .08, H, 6).translate(0, H / 2, 0), '#5a3f2b'),
      add(new THREE.BoxGeometry(.9, .05, .05).translate(.45, H - .45, 0), '#5a3f2b'),
      add(new THREE.IcosahedronGeometry(.1, 0).translate(0, H + .06, 0), '#e0b030'),
      add(new THREE.ConeGeometry(.04, .22, 5).translate(0, H + .26, 0), '#e0b030'),
    ];
    const start = end;
    for (const g of local) { g.rotateY(yaw); g.translate(p.x, p.y, p.z); parts.push(g); end += g.attributes.position.count; }
    slices.push([start, end, p.y]);
  }
  return mergeGeometries(parts);
}
function clothGeometry(poles, lowPower, slices) {
  const pos = [], nor = [], col = [], cl = [], tan = [], idx = [], c = new THREE.Color();
  poles.forEach((p, pi) => {
    const H = p.height ?? 6, yaw = p.yaw ?? 0, L = .45 * H, bands = p.colors?.length ? p.colors : FIVE, nb = bands.length;
    const R = lowPower ? 2 : 3, C = lowPower ? 3 : 4, W = .7, s0 = .14, notch = Math.min(.4, L * .1);
    const Tx = Math.cos(yaw), Tz = -Math.sin(yaw); // T x D with D = (0,-1,0)
    const nx = Tz, nz = -Tx; // N = T x D
    const ph = pi * 2.1 + 0.7, y0 = p.y + H - .5, start = pos.length / 3;
    for (let b = 0; b < nb; b++) {
      c.set(bands[b]); const base = pos.length / 3;
      for (let r = 0; r <= R; r++) for (let k = 0; k <= C; k++) {
        const u = k / C, s = s0 + W * u;
        let t = L * (b + r / R) / nb;
        if (b === nb - 1 && r === R) t -= notch * (1 - Math.abs(2 * u - 1));
        pos.push(p.x + Tx * s, y0 - t, p.z + Tz * s); nor.push(nx, 0, nz); col.push(c.r, c.g, c.b);
        cl.push(s, t, L, ph); tan.push(Tx, 0, Tz);
      }
      for (let r = 0; r < R; r++) for (let k = 0; k < C; k++) {
        const a = base + r * (C + 1) + k, d = a + C + 1;
        idx.push(a, d, a + 1, a + 1, d, d + 1);
      }
    }
    slices.push([start, pos.length / 3, p.y]);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aCloth', new THREE.Float32BufferAttribute(cl, 4));
  g.setAttribute('aTan', new THREE.Float32BufferAttribute(tan, 3)); g.setIndex(idx);
  return g;
}

export function createFlags(options = {}) {
  const {poles = [], material, lowPower = false, reducedMotion = false} = options;
  if (!poles.length) return empty('ambience-flags');
  const make = material || fallbackMaterial;
  const object = new THREE.Group(); object.name = 'ambience-flags';
  const poleSlices = [], clothSlices = [];
  const poleMesh = new THREE.Mesh(polesGeometry(poles, poleSlices), make('#ffffff', {vertexColors: true}));
  poleMesh.castShadow = true; poleMesh.raycast = () => {}; poleMesh.name = 'flag-poles';
  const cloth = clothGeometry(poles, lowPower, clothSlices), uTime = {value: 1.3};
  const mat = make('#ffffff', {vertexColors: true, side: THREE.DoubleSide});
  mat.onBeforeCompile = shader => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = FLAG_FN + shader.vertexShader
      .replace('#include <beginnormal_vertex>', `
        float fd = flagF(aCloth.x, aCloth.y, aCloth.z, aCloth.w), e = 0.06;
        float dS = (flagF(aCloth.x + e, aCloth.y, aCloth.z, aCloth.w) - fd) / e;
        float dT = (flagF(aCloth.x, aCloth.y + e, aCloth.z, aCloth.w) - fd) / e;
        vec3 objectNormal = normalize(normal - dS * aTan + vec3(0.0, dT, 0.0));`)
      .replace('#include <begin_vertex>', `
        vec3 transformed = position + normal * fd;
        transformed.y -= fd * fd * 0.5 / aCloth.z;
        transformed += aTan * 0.16 * pow(aCloth.y / aCloth.z, 1.3) * sin(uTime * 1.3 + aCloth.w + aCloth.y * 0.6);`);
  };
  mat.customProgramCacheKey = () => 'ambience-flag-cloth';
  const clothMesh = new THREE.Mesh(cloth, mat);
  clothMesh.frustumCulled = false; clothMesh.raycast = () => {}; clothMesh.name = 'flag-cloth';
  object.add(poleMesh, clothMesh);
  const movePoles = bindHeightSlices(poleMesh.geometry, poleSlices), moveCloth = bindHeightSlices(cloth, clothSlices);
  const tris = g => (g.index ? g.index.count : g.attributes.position.count) / 3;
  return {
    object, triangles: tris(poleMesh.geometry) + tris(cloth), drawCalls: 2,
    setExaggeration(groundY) { movePoles(groundY); moveCloth(groundY); },
    update(now) { if (!reducedMotion) uTime.value = now / 1000; },
    setDusk() {},
  };
}

// ---------- 3. koi ----------
// Toy-map koi: drawn on the (opaque) water surface, flat and oversized (~0.8 m), unlit saturated colours, each with a darker
// water-coloured blob under it so it reads as a fish in water. Two instanced meshes (fish, blobs).
function koiGeometry(fins) {
  const P = [], W = [];
  const tri = (a, b, c, w = 0) => { P.push(...a, ...b, ...c); W.push(w, w, w); };
  // body: stations from the nose to the tail root as (x, half width)
  const st = [[.4, 0], [.31, .1], [.15, .165], [-.02, .15], [-.17, .085], [-.28, .035]];
  tri([st[0][0], 0, 0], [st[1][0], 0, st[1][1]], [st[1][0], 0, -st[1][1]], 1); // head patch
  for (let i = 1; i < st.length - 1; i++) {
    const [x0, w0] = st[i], [x1, w1] = st[i + 1], pw = i === 1 ? 1 : 0;
    tri([x0, 0, w0], [x1, 0, w1], [x1, 0, -w1], pw); tri([x0, 0, w0], [x1, 0, -w1], [x0, 0, -w0], pw);
  }
  // fan tail with a notch
  tri([-.26, 0, .035], [-.48, 0, .17], [-.4, 0, 0]); tri([-.26, 0, -.035], [-.4, 0, 0], [-.48, 0, -.17]); tri([-.26, 0, .035], [-.4, 0, 0], [-.26, 0, -.035]);
  if (fins) { tri([.2, 0, .105], [.08, 0, .16], [.02, 0, .27]); tri([.2, 0, -.105], [.02, 0, -.27], [.08, 0, -.16]); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aPatchW', new THREE.Float32BufferAttribute(W, 1));
  return g;
}
function blobGeometry() {
  const P = [], N = 10;
  for (let k = 0; k < N; k++) {
    const a = k / N * Math.PI * 2, b = (k + 1) / N * Math.PI * 2;
    P.push(-.02, 0, 0, Math.cos(a) * .52 - .02, 0, Math.sin(a) * .3, Math.cos(b) * .52 - .02, 0, Math.sin(b) * .3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g;
}
// [base, patch, weight]: mostly red and orange, a few white (the scenic area's photo of the pond)
const KOI = [['#e0381f', null, .34], ['#f2701c', null, .26], ['#d9432f', null, .12], ['#f58a1f', null, .08], ['#fffcf2', '#e0381f', .08], ['#fffcf2', null, .07], ['#f5be32', null, .05]];

export function createKoi(options = {}) {
  const {ring, level = 0, lowPower = false, reducedMotion = false, seed = 5} = options;
  const count = Math.round((options.count ?? 14) * (lowPower ? .6 : 1));
  if (!validRing(ring) || count <= 0) return empty('ambience-koi');
  const info = ringInfo(ring), rand = rng(seed), y = level + .03, yBlob = level + .015, MARGIN = .6;
  const geo = koiGeometry(!lowPower), bgeo = blobGeometry();
  const phase = new Float32Array(count), patch = new Float32Array(count * 3);
  geo.setAttribute('aPh', new THREE.InstancedBufferAttribute(phase, 1));
  geo.setAttribute('aPatch', new THREE.InstancedBufferAttribute(patch, 3));
  const mat = new THREE.MeshBasicMaterial({color: '#ffffff', side: THREE.DoubleSide});
  const uTime = {value: .3};
  mat.onBeforeCompile = shader => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = 'uniform float uTime; attribute float aPh; attribute float aPatchW; attribute vec3 aPatch;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', `
        vec3 transformed = vec3(position);
        float wt = smoothstep(0.0, -0.48, position.x);
        transformed.z += sin(uTime * 7.0 + aPh) * 0.12 * wt * wt + sin(uTime * 3.5 + aPh) * 0.02 * smoothstep(0.3, -0.2, position.x);`)
      .replace('#include <color_vertex>', '#include <color_vertex>\n vColor.rgb = mix(vColor.rgb, aPatch, aPatchW);');
  };
  mat.customProgramCacheKey = () => 'ambience-koi-basic';
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const blobMat = new THREE.MeshBasicMaterial({color: '#2f7590', transparent: true, opacity: .5, depthWrite: false, side: THREE.DoubleSide});
  const blobs = new THREE.InstancedMesh(bgeo, blobMat, count);
  for (const m of [mesh, blobs]) { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.raycast = () => {}; }
  mesh.name = 'koi'; blobs.name = 'koi-blobs'; blobs.renderOrder = 1; mesh.renderOrder = 2;
  const c = new THREE.Color(), cp = new THREE.Color();
  const fx = new Float64Array(count), fz = new Float64Array(count), th = new Float64Array(count), sp = new Float64Array(count);
  const leader = new Int32Array(count), off = new Float64Array(count), wph = new Float64Array(count), wph2 = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    let a = rand(), kind = KOI[0]; for (const k of KOI) { if ((a -= k[2]) < 0) { kind = k; break; } }
    c.set(kind[0]); cp.set(kind[1] || kind[0]); mesh.setColorAt(i, c); patch.set([cp.r, cp.g, cp.b], i * 3);
    phase[i] = rand() * 6.28; wph[i] = rand() * 6.28; wph2[i] = rand() * 6.28; sp[i] = .4 + rand() * .3;
  }
  // groups of 3, 2, 3, 2 ...: the first of a group leads, the rest follow it loosely
  for (let i = 0, g = 0; i < count; g++) { const size = g % 2 ? 2 : 3; for (let j = 0; j < size && i < count; j++, i++) { leader[i] = i - j; off[i] = j ? (j % 2 ? 1 : -1) * (.5 + .12 * j) : 0; } }
  for (let i = 0; i < count; i++) {
    for (let t = 0; t < 80; t++) {
      let x, z;
      if (leader[i] === i) { x = info.x0 + rand() * (info.x1 - info.x0); z = info.z0 + rand() * (info.z1 - info.z0); }
      else { const l = leader[i]; x = fx[l] + (rand() - .5) * 2.4; z = fz[l] + (rand() - .5) * 2.4; }
      if (!inRing(ring, x, z) || edge(ring, x, z) < MARGIN + .8 && t < 70) continue;
      let ok = true; for (let j = 0; j < i; j++) if ((fx[j] - x) ** 2 + (fz[j] - z) ** 2 < 1) ok = false;
      if (!ok && t < 70) continue;
      fx[i] = x; fz[i] = z; break;
    }
    if (!fx[i] && !fz[i]) { fx[i] = info.safeX; fz[i] = info.safeZ; }
    th[i] = leader[i] === i ? rand() * 6.28 : th[leader[i]] + (rand() - .5) * .6;
  }
  geo.attributes.aPatch.needsUpdate = true;
  const m4 = new THREE.Matrix4(), arr = mesh.instanceMatrix.array, barr = blobs.instanceMatrix.array;
  const write = i => {
    m4.makeRotationY(-th[i]); m4.setPosition(fx[i], y, fz[i]); m4.toArray(arr, i * 16);
    m4.setPosition(fx[i] + .2, yBlob, fz[i] + .16); m4.toArray(barr, i * 16);
  };
  for (let i = 0; i < count; i++) write(i);
  mesh.instanceMatrix.needsUpdate = blobs.instanceMatrix.needsUpdate = true;
  const object = new THREE.Group(); object.name = 'ambience-koi'; object.add(blobs, mesh);
  let simT = 0;

  function step(dt) {
    simT += dt;
    // leaders have lower indices than their followers, so followers see this frame's leader state
    for (let i = 0; i < count; i++) {
      const l = leader[i];
      if (l === i) {
        th[i] += (Math.sin(simT * .31 + wph[i]) * .45 + Math.sin(simT * .73 + wph2[i]) * .3) * dt;
      } else {
        const lx = fx[l] - Math.cos(th[l]) * 1.0 - Math.sin(th[l]) * off[i], lz = fz[l] - Math.sin(th[l]) * 1.0 + Math.cos(th[l]) * off[i];
        const dx = lx - fx[i], dz = lz - fz[i], d = Math.hypot(dx, dz);
        th[i] += clamp(wrap(Math.atan2(dz, dx) - th[i]), -1.4, 1.4) * Math.min(1, d * .8) * 1.6 * dt + Math.sin(simT * .5 + wph[i]) * .25 * dt;
        sp[i] = clamp(sp[l] * (d > 1.5 ? 1.5 : d < .4 ? .6 : 1), .25, .95);
      }
      const d0 = edge(ring, fx[i], fz[i]);
      if (!eIn || d0 < 3) { // turn away from the bank, harder the closer it is
        const want = Math.atan2(eNz, eNx), wgt = eIn ? Math.pow(clamp(1 - (d0 - MARGIN) / 2.4, 0, 1), 1.5) : 1;
        th[i] += clamp(wrap(want - th[i]), -2.2, 2.2) * wgt * 2.6 * dt;
      }
      const v = sp[i] * (eIn && d0 < 1.4 ? .7 : 1);
      fx[i] += Math.cos(th[i]) * v * dt; fz[i] += Math.sin(th[i]) * v * dt;
      const d1 = edge(ring, fx[i], fz[i]);
      if (!eIn || d1 < MARGIN) { // hard guard: never closer than the margin
        if (eIn) { fx[i] += eNx * (MARGIN - d1); fz[i] += eNz * (MARGIN - d1); } else { fx[i] += eNx * (d1 + MARGIN); fz[i] += eNz * (d1 + MARGIN); }
        const d2 = edge(ring, fx[i], fz[i]);
        if (!eIn || d2 < MARGIN - 1e-6) { fx[i] = info.safeX; fz[i] = info.safeZ; }
        th[i] += clamp(wrap(Math.atan2(eNz, eNx) - th[i]), -.5, .5);
      }
      write(i);
    }
    mesh.instanceMatrix.needsUpdate = blobs.instanceMatrix.needsUpdate = true;
  }
  return {
    object, triangles: count * (geo.attributes.position.count + bgeo.attributes.position.count) / 3, drawCalls: 2,
    update(now, dt) {
      if (reducedMotion) return;
      uTime.value = now / 1000; step(clamp(dt || 0, 0, 100) / 1000);
    },
    setDusk(k) { mat.color.setScalar(1 - .3 * clamp(+k || 0, 0, 1)); }, // stay visible, dim to ~70 %
  };
}

// ---------- 4. ripples ----------
const RIPPLE_LIFE = 2.5, RIPPLE_MAX = 1.2;
function ripplesGeometry(seg) {
  const P = [], W = [];
  const ringAt = (r0, r1, w) => {
    for (let k = 0; k < seg; k++) {
      const a = k / seg * Math.PI * 2, b = (k + 1) / seg * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      P.push(ca * r0, 0, sa * r0, ca * r1, 0, sa * r1, cb * r1, 0, sb * r1, ca * r0, 0, sa * r0, cb * r1, 0, sb * r1, cb * r0, 0, sb * r0);
      for (let j = 0; j < 6; j++) W.push(w);
    }
  };
  ringAt(.88, 1, 1); ringAt(.5, .58, .45);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aW', new THREE.Float32BufferAttribute(W, 1));
  return g;
}
export function createRipples(options = {}) {
  const {ring, level = 0, count = 5, lowPower = false, reducedMotion = false, seed = 9} = options;
  if (!validRing(ring) || count <= 0) return empty('ambience-ripples');
  const info = ringInfo(ring), rand = rng(seed), y = level + .02;
  const geo = ripplesGeometry(lowPower ? 14 : 22), alpha = new Float32Array(count);
  geo.setAttribute('aAlpha', new THREE.InstancedBufferAttribute(alpha, 1));
  geo.attributes.aAlpha.setUsage(THREE.DynamicDrawUsage);
  const mat = new THREE.ShaderMaterial({
    vertexShader: 'attribute float aAlpha; attribute float aW; varying float vA;\nvoid main(){ vA = aAlpha * aW; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float vA;\nvoid main(){ gl_FragColor = vec4(1.0, 1.0, 1.0, vA); }',
    transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false; mesh.raycast = () => {}; mesh.renderOrder = 2; mesh.name = 'ripples';
  const age = new Float64Array(count), wait = new Float64Array(count), px = new Float64Array(count), pz = new Float64Array(count);
  const m4 = new THREE.Matrix4(), arr = mesh.instanceMatrix.array, hidden = new THREE.Matrix4().makeScale(0, 0, 0);
  const pick = i => { // somewhere the whole final ring still fits inside the pond, if the pond is big enough
    let bx = info.safeX, bz = info.safeZ, bd = info.safeD;
    for (let t = 0; t < 40; t++) {
      const x = info.x0 + rand() * (info.x1 - info.x0), z = info.z0 + rand() * (info.z1 - info.z0);
      if (!inRing(ring, x, z)) continue;
      const d = edge(ring, x, z); if (d >= RIPPLE_MAX + .05) { bx = x; bz = z; bd = d; break; } if (d > bd) { bd = d; bx = x; bz = z; }
    }
    px[i] = bx; pz[i] = bz;
  };
  const write = i => {
    const a = age[i];
    if (a < 0 || a >= RIPPLE_LIFE) { hidden.toArray(arr, i * 16); alpha[i] = 0; return; }
    const f = a / RIPPLE_LIFE, r = .1 + (RIPPLE_MAX - .1) * (1 - (1 - f) * (1 - f));
    m4.makeScale(r, 1, r); m4.setPosition(px[i], y, pz[i]); m4.toArray(arr, i * 16);
    alpha[i] = .5 * Math.pow(1 - f, 1.3);
  };
  for (let i = 0; i < count; i++) {
    pick(i);
    if (reducedMotion) age[i] = i < 2 ? RIPPLE_LIFE * (.3 + .3 * i) : -1; // a couple of rings caught mid-spread
    else { age[i] = -1; wait[i] = rand() * 4; }
    write(i);
  }
  mesh.instanceMatrix.needsUpdate = true; geo.attributes.aAlpha.needsUpdate = true;
  const object = new THREE.Group(); object.name = 'ambience-ripples'; object.add(mesh);
  return {
    object, triangles: count * geo.attributes.position.count / 3, drawCalls: 1,
    update(now, dt) {
      if (reducedMotion) return;
      dt = clamp(dt || 0, 0, 100) / 1000;
      for (let i = 0; i < count; i++) {
        if (age[i] < 0) { wait[i] -= dt; if (wait[i] <= 0) { age[i] = 0; pick(i); } }
        else { age[i] += dt; if (age[i] >= RIPPLE_LIFE) { age[i] = -1; wait[i] = .6 + rand() * 4.5; } }
        write(i);
      }
      mesh.instanceMatrix.needsUpdate = true; geo.attributes.aAlpha.needsUpdate = true;
    },
    setDusk() {},
  };
}

// ---------- 5. birds ----------
function birdGeometry() {
  const P = [];
  const tri = (...v) => P.push(...v);
  const N = [.2, 0, 0], A = [0, .045, 0], B = [0, -.03, .045], C = [0, -.03, -.045], R = [-.14, 0, 0];
  tri(...N, ...A, ...B, ...N, ...B, ...C, ...N, ...C, ...A, ...R, ...B, ...A, ...R, ...C, ...B, ...R, ...A, ...C);
  tri(.07, 0, .03, -.09, 0, .03, -.1, 0, .45); tri(.07, 0, -.03, -.1, 0, -.45, -.09, 0, -.03); // wings
  tri(-.1, 0, 0, -.3, 0, .07, -.18, 0, 0); tri(-.1, 0, 0, -.18, 0, 0, -.3, 0, -.07);            // forked tail
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
}
export function createBirds(options = {}) {
  const {center = {x: 0, y: 0, z: 0}, radius = 60, count = 7, lowPower = false, reducedMotion = false, material, seed = 33} = options;
  const n = Math.round(count * (lowPower ? .75 : 1));
  if (n <= 0) return empty('ambience-birds');
  const rand = rng(seed), geo = birdGeometry(), phase = new Float32Array(n);
  for (let i = 0; i < n; i++) phase[i] = rand() * 6.28;
  geo.setAttribute('aPh', new THREE.InstancedBufferAttribute(phase, 1));
  const mat = (material || fallbackMaterial)('#2e2a26', {side: THREE.DoubleSide, transparent: true});
  const uTime = {value: .8};
  mat.onBeforeCompile = shader => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = 'uniform float uTime; attribute float aPh;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      vec3 transformed = vec3(position);
      float az = abs(position.z);
      transformed.y += sin(uTime * 11.0 + aPh - az * 3.0) * az * 0.8;`);
  };
  mat.customProgramCacheKey = () => 'ambience-bird';
  const mesh = new THREE.InstancedMesh(geo, mat, n);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false; mesh.raycast = () => {}; mesh.name = 'birds';
  const off = new Float64Array(n), rad = new Float64Array(n), alt = new Float64Array(n), omega = new Float64Array(n);
  for (let i = 0; i < n; i++) { off[i] = (rand() - .5) * 1.1; rad[i] = radius * (.92 + rand() * .16); alt[i] = 25 + rand() * 15; omega[i] = .14 * (.94 + rand() * .12); }
  const TILT = .5, ct = Math.cos(TILT), st = Math.sin(TILT);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), p3 = new THREE.Vector3(), s3 = new THREE.Vector3(1.6, 1.6, 1.6);
  const arr = mesh.instanceMatrix.array;
  function place(t) {
    for (let i = 0; i < n; i++) {
      const a = off[i] + t * omega[i], A = rad[i], B = rad[i] * .6;
      const ex = A * Math.cos(a), ez = B * Math.sin(a), dx0 = -A * Math.sin(a), dz0 = B * Math.cos(a);
      const x = center.x + ex * ct - ez * st, z = center.z + ex * st + ez * ct, dx = dx0 * ct - dz0 * st, dz = dx0 * st + dz0 * ct;
      e.set(-.35 * Math.sign(omega[i]), -Math.atan2(dz, dx), 0, 'YXZ'); q.setFromEuler(e);
      m4.compose(p3.set(x, center.y + alt[i] + Math.sin(t * .5 + off[i] * 5) * 2, z), q, s3).toArray(arr, i * 16);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  place(reducedMotion ? 3 : 0);
  const object = new THREE.Group(); object.name = 'ambience-birds'; object.add(mesh);
  return {
    object, triangles: n * geo.attributes.position.count / 3, drawCalls: 1,
    update(now) { if (reducedMotion) return; uTime.value = now / 1000; place(now / 1000); },
    setDusk(k) { const f = 1 - smooth(.6, .85, +k || 0); mat.opacity = f; mesh.visible = f > .01; },
  };
}

// ---------- 6. pigeons ----------
// The plaza in front of 化城寺 is known for its pigeons. A pigeon is a small plump faceted shape (body, head, short tail, two
// wings; 0.3 m long) drawn 2.4 times larger so that it reads from the usual viewing height. Two instanced meshes, both with
// the same instance matrices: the body (one colour per bird) and the marks (head, a wing bar: a second colour per bird, the
// same as the body on a white or black bird). The wings fold flat on the ground and open and flap in flight in the vertex
// shader. Most birds stand and peck (a quick dip of the head about every second or two, each on its own phase) and now and
// then walk a few steps or turn. Every 20-40 s a group of 15-25 lifts off together, circles low over the plaza once or
// twice and lands back where it started. At dusk (k > 0.7) nobody flies and half of them are hidden (roosting). Under
// reducedMotion they stand still.
//   createPigeons({area, ok, groundY, hubs, count, lowPower, reducedMotion, material, seed})
//     area      [[x, z], …] the paved ground (only used for its bounds)
//     ok        (x, z) => true where a pigeon may stand (paved, clear of houses, the pond and the props)
//     groundY   (x, z) => height of the paving there
//     hubs      [{x, z, s, w}] where the crowd gathers: centre, spread in metres, weight
//     count     birds on desktops (lowPower: 42 % of that, 130 -> 55)
const PIGEON_SCALE = 2.4, PIGEON_SPOTS = 3;
const PIGEON_MIX = [   // share, body colour, mark colour
  [.45, '#f4f2ec', '#f4f2ec'], [.35, '#9aa1a8', '#4b525a'], [.15, '#2b2c30', '#2b2c30'], [.05, '#f1eee6', '#7b4b33']];
function pigeonGeometry(lo) {
  const tri = (P, a, b, c, open) => { P.p.push(...a, ...b, ...c); P.o.push(...(open || [0, 0, 0]), ...(open || [0, 0, 0]), ...(open || [0, 0, 0])); };
  const fromIco = (g, P) => { g = g.toNonIndexed(); const a = g.attributes.position.array; for (let i = 0; i < a.length; i += 9) tri(P, [a[i], a[i + 1], a[i + 2]], [a[i + 3], a[i + 4], a[i + 5]], [a[i + 6], a[i + 7], a[i + 8]]); };
  const make = P => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P.p, 3)); g.setAttribute('aOpen', new THREE.Float32BufferAttribute(P.o, 3));
    g.computeVertexNormals(); return g;
  };
  const body = {p: [], o: []}, marks = {p: [], o: []};
  fromIco(new THREE.IcosahedronGeometry(1, 0).scale(.115, .09, .08).translate(0, .12, 0), body);
  tri(body, [-.08, .13, -.035], [-.08, .13, .035], [-.2, .1, .05]); tri(body, [-.08, .13, -.035], [-.2, .1, .05], [-.2, .1, -.05]);   // tail
  for (const s of [-1, 1]) {   // wings, folded along the flanks; `open` is where the outer vertices go in flight
    const rf = [.06, .16, s * .075], rb = [-.1, .15, s * .07], tip = [-.13, .13, s * .08], lead = [.08, .15, s * .078];
    tri(body, rf, rb, tip, [0, .03, s * .29]); tri(body, rf, tip, lead, [.01, .02, s * .2]);
  }
  fromIco(new THREE.OctahedronGeometry(1, 0).scale(.045, .04, .04).translate(.105, .205, 0), marks);   // head
  if (!lo) {   // a wing bar across the back, hugging the shoulders
    for (const [x, hw] of [[-.02, .012]]) {
      const c = (z, y, dx) => [x + dx, y, z];
      tri(marks, c(-.062, .185, -hw), c(0, .214, -hw), c(0, .214, hw)); tri(marks, c(-.062, .185, -hw), c(0, .214, hw), c(-.062, .185, hw));
      tri(marks, c(0, .214, -hw), c(.062, .185, -hw), c(.062, .185, hw)); tri(marks, c(0, .214, -hw), c(.062, .185, hw), c(0, .214, hw));
    }
  }
  return {body: make(body), marks: make(marks)};
}
export function createPigeons(options = {}) {
  const {area, ok, groundY = () => 0, hubs = [], lowPower = false, reducedMotion = false, material, seed = 17} = options;
  const n = Math.round((options.count ?? 130) * (lowPower ? 55 / 130 : 1));
  if (!validRing(area) || typeof ok !== 'function' || n <= 0) return empty('ambience-pigeons');
  const rand = rng(seed), K = PIGEON_SPOTS + 1;   // spot 0 is the bird's own place, 1..3 are nearby spots it walks to and back from
  let bx0 = Infinity, bx1 = -Infinity, bz0 = Infinity, bz1 = -Infinity;
  for (const p of area) { bx0 = Math.min(bx0, p[0]); bx1 = Math.max(bx1, p[0]); bz0 = Math.min(bz0, p[1]); bz1 = Math.max(bz1, p[1]); }
  const gauss = () => { let t = 0; for (let k = 0; k < 4; k++) t += rand(); return (t - 2) * 1.73; };
  // where they stand: a loose crowd round the hubs, thinning outwards, plus a few strays over the rest of the plaza
  const hubTotal = hubs.reduce((t, h) => t + (h.w ?? 1), 0);
  const sx = new Float64Array(n * K), sz = new Float64Array(n * K), sy = new Float64Array(n * K);
  for (let i = 0; i < n; i++) {
    let placed = false;
    for (let t = 0; t < 400 && !placed; t++) {
      let x, z;
      if (hubTotal > 0 && rand() < .72) { let a = rand() * hubTotal, h = hubs[0]; for (const q of hubs) { if ((a -= q.w ?? 1) < 0) { h = q; break; } } x = h.x + gauss() * (h.s ?? 4.5); z = h.z + gauss() * (h.s ?? 4.5); }
      else { x = bx0 + rand() * (bx1 - bx0); z = bz0 + rand() * (bz1 - bz0); }
      if (!ok(x, z)) continue;
      let crowded = false; for (let j = 0; j < i; j++) if ((sx[j * K] - x) ** 2 + (sz[j * K] - z) ** 2 < .5 * .5) { crowded = true; break; }
      if (crowded && t < 380) continue;
      sx[i * K] = x; sz[i * K] = z; placed = true;
    }
    if (!placed) { let x = 0, z = 0; for (let t = 0; t < 4000; t++) { x = bx0 + rand() * (bx1 - bx0); z = bz0 + rand() * (bz1 - bz0); if (ok(x, z)) break; } sx[i * K] = x; sz[i * K] = z; }
    sy[i * K] = groundY(sx[i * K], sz[i * K]);
    // the walk spots: 0.9-1.9 m from home, the spot and the way to it both on the paving
    for (let s = 1; s < K; s++) {
      let x = sx[i * K], z = sz[i * K];
      for (let t = 0; t < 30; t++) {
        const a = rand() * Math.PI * 2, d = .9 + rand() * 1, qx = sx[i * K] + Math.cos(a) * d, qz = sz[i * K] + Math.sin(a) * d;
        let way = ok(qx, qz);
        for (let k = 1; k < 24 && way; k++) way = ok(sx[i * K] + (qx - sx[i * K]) * k / 24, sz[i * K] + (qz - sz[i * K]) * k / 24);   // the whole way there stays on the paving
        if (way) { x = qx; z = qz; break; }
      }
      sx[i * K + s] = x; sz[i * K + s] = z; sy[i * K + s] = groundY(x, z);
    }
  }
  // varieties, in the stated shares, dealt out at random
  const variety = new Uint8Array(n); { let k = 0; PIGEON_MIX.forEach((m, v) => { const c = v === PIGEON_MIX.length - 1 ? n - k : Math.round(m[0] * n); for (let j = 0; j < c && k < n; j++) variety[k++] = v; }); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)), t = variety[i]; variety[i] = variety[j]; variety[j] = t; } }
  const geos = pigeonGeometry(lowPower), phase = new Float32Array(n), fly = new Float32Array(n);
  for (let i = 0; i < n; i++) phase[i] = rand() * 6.28;
  const aPh = new THREE.InstancedBufferAttribute(phase, 1), aFly = new THREE.InstancedBufferAttribute(fly, 1); aFly.setUsage(THREE.DynamicDrawUsage);
  geos.body.setAttribute('aPh', aPh); geos.body.setAttribute('aFly', aFly);
  const make = material || fallbackMaterial, uTime = {value: .5};
  const bodyMat = make('#ffffff', {side: THREE.DoubleSide}), markMat = make('#ffffff', {side: THREE.DoubleSide});
  bodyMat.onBeforeCompile = shader => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = 'uniform float uTime; attribute float aFly; attribute float aPh; attribute vec3 aOpen;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      vec3 transformed = vec3(position) + aOpen * aFly;
      transformed.y += aFly * sin(uTime * 17.0 + aPh) * abs(aOpen.z) * 1.1;`);
  };
  bodyMat.customProgramCacheKey = () => 'ambience-pigeon-body';
  const bodyMesh = new THREE.InstancedMesh(geos.body, bodyMat, n), markMesh = new THREE.InstancedMesh(geos.marks, markMat, n);
  const ca = new THREE.Color(), cb = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const m = PIGEON_MIX[variety[i]], j = 1 + (rand() - .5) * .12;
    ca.set(m[1]).multiplyScalar(j); cb.set(m[2]).multiplyScalar(j); bodyMesh.setColorAt(i, ca); markMesh.setColorAt(i, cb);
  }
  for (const m of [bodyMesh, markMesh]) { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.raycast = () => {}; }
  bodyMesh.name = 'pigeons'; markMesh.name = 'pigeon-marks';
  // ---- state ----
  const x = new Float64Array(n), y = new Float64Array(n), z = new Float64Array(n), yaw = new Float64Array(n), yawT = new Float64Array(n);
  const mode = new Uint8Array(n);                       // 0 standing, 1 walking, 2 flying
  const wait = new Float64Array(n), spot = new Uint8Array(n), goal = new Uint8Array(n), rate = new Float64Array(n);
  const ft = new Float64Array(n), fT = new Float64Array(n), fcx = new Float64Array(n), fcz = new Float64Array(n), fR = new Float64Array(n), fA = new Float64Array(n), fW = new Float64Array(n), fT0 = new Float64Array(n);
  const roost = new Uint8Array(n), hidden = new Uint8Array(n), dist = new Float64Array(n), picked = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    x[i] = sx[i * K]; z[i] = sz[i * K]; y[i] = sy[i * K]; yaw[i] = yawT[i] = rand() * Math.PI * 2; rate[i] = 1 / (1 + rand() * 1.3);
    wait[i] = rand() * 4; roost[i] = rand() < .5 ? 1 : 0;
  }
  const arr = bodyMesh.instanceMatrix.array, arr2 = markMesh.instanceMatrix.array;
  const groundBase = new Float64Array(n), relativeY = new Float64Array(n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YZX'), p3 = new THREE.Vector3(), s3 = new THREE.Vector3(PIGEON_SCALE, PIGEON_SCALE, PIGEON_SCALE), s0 = new THREE.Vector3(0, 0, 0);
  let activeGround = h => h;
  const put = (i, px, py, pz, yw, pitch, roll) => {
    groundBase[i] = y[i];
    relativeY[i] = py - groundBase[i];
    e.set(roll, yw, pitch, 'YZX'); q.setFromEuler(e); m4.compose(p3.set(px, activeGround(groundBase[i]) + relativeY[i], pz), q, hidden[i] ? s0 : s3).toArray(arr, i * 16);
    for (let k = 0; k < 16; k++) arr2[i * 16 + k] = arr[i * 16 + k];
  };
  const peckPitch = (i, t) => { const u = ((t * rate[i] + phase[i] / 6.28) % 1 + 1) % 1; return u < .2 ? -.75 * Math.sin(Math.PI * u / .2) : 0; };
  const smoothS = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  // the flight path: from home out to a circle round the flock's centre and back, climbing and descending with it
  let fxp = 0, fyp = 0, fzp = 0;
  const flightAt = (i, t) => {
    const u = clamp(t / fT[i], 0, 1), env = smoothS(0, .22, u) * (1 - smoothS(.78, 1, u)), th = fT0[i] + fW[i] * t;
    fxp = x[i] + (fcx[i] + Math.cos(th) * fR[i] - x[i]) * env; fzp = z[i] + (fcz[i] + Math.sin(th) * fR[i] - z[i]) * env;
    fyp = y[i] + env * fA[i] * (.9 + .1 * Math.sin(t * 1.3 + phase[i]));
    return env;
  };
  let simT = 0, nextFlock = 6 + rand() * 8, dusk = 0, flying = 0, flightsOn = true;
  const layout = still => {
    for (let i = 0; i < n; i++) {
      if (mode[i] === 2) continue;
      put(i, x[i], y[i], z[i], yaw[i], still && i % 3 === 0 ? -.5 : 0, 0);
    }
    bodyMesh.instanceMatrix.needsUpdate = markMesh.instanceMatrix.needsUpdate = true;
  };
  layout(true);
  function lift() {   // a group of 15-25 birds rises together
    let c = -1; for (let t = 0; t < 40 && c < 0; t++) { const i = Math.floor(rand() * n); if (mode[i] !== 2 && !hidden[i]) c = i; }
    if (c < 0) return;
    const want = Math.min(n, lowPower ? 8 + Math.floor(rand() * 7) : 15 + Math.floor(rand() * 11));
    for (let i = 0; i < n; i++) { dist[i] = (x[i] - x[c]) ** 2 + (z[i] - z[c]) ** 2 + (mode[i] === 2 || hidden[i] ? 1e9 : 0); picked[i] = 0; }
    let mx = 0, mz = 0, got = 0;
    for (let k = 0; k < want; k++) { let b = -1, bd = 1e8; for (let i = 0; i < n; i++) if (!picked[i] && dist[i] < bd) { bd = dist[i]; b = i; } if (b < 0) break; picked[b] = 1; mx += x[b]; mz += z[b]; got++; }
    if (!got) return;
    mx /= got; mz /= got;
    const T = 9 + rand() * 4, laps = 1 + rand(), dir = rand() < .5 ? -1 : 1;
    for (let i = 0; i < n; i++) if (picked[i]) {
      if (mode[i] === 1) { x[i] = sx[i * K + spot[i]]; z[i] = sz[i * K + spot[i]]; y[i] = sy[i * K + spot[i]]; }   // a bird caught mid-walk takes off from the spot it left
      mode[i] = 2; ft[i] = -rand() * .7; fT[i] = T + (rand() - .5) * 1.4; fcx[i] = mx; fcz[i] = mz; fR[i] = 6 + rand() * 6; fA[i] = 6 + rand() * 6;
      fW[i] = dir * 2 * Math.PI * laps / fT[i]; fT0[i] = Math.atan2(z[i] - mz, x[i] - mx); fly[i] = 1; flying++;
    }
    aFly.needsUpdate = true;
  }
  function idle(i) {
    const r = rand();
    if (r < .24 && K > 1) { goal[i] = spot[i] ? 0 : 1 + Math.floor(rand() * PIGEON_SPOTS); mode[i] = 1; yawT[i] = Math.atan2(-(sz[i * K + goal[i]] - z[i]), sx[i * K + goal[i]] - x[i]); wait[i] = 0; }
    else if (r < .4) { yawT[i] = yaw[i] + (rand() < .5 ? -1 : 1) * (.8 + rand() * 2); wait[i] = 1 + rand() * 2.5; }
    else wait[i] = 1.5 + rand() * 5;
  }
  const angDiff = a => a - Math.round(a / (Math.PI * 2)) * Math.PI * 2;
  function step(dt) {
    simT += dt;
    if (flightsOn && dusk <= .7 && (nextFlock -= dt) <= 0) { lift(); nextFlock = 20 + rand() * 20; }
    for (let i = 0; i < n; i++) {
      if (mode[i] === 2) {
        ft[i] += dt;
        if (ft[i] < 0) { put(i, x[i], y[i], z[i], yaw[i], peckPitch(i, simT), 0); continue; }
        if (ft[i] >= fT[i]) { mode[i] = 0; fly[i] = 0; flying--; aFly.needsUpdate = true; hidden[i] = dusk > .7 && roost[i] ? 1 : 0; wait[i] = 1 + rand() * 3; put(i, x[i], y[i], z[i], yaw[i], 0, 0); continue; }
        const env = flightAt(i, ft[i]), px = fxp, pz = fzp, py = fyp;
        flightAt(i, Math.min(fT[i], ft[i] + .08));
        const vx = fxp - px, vz = fzp - pz;
        if (vx * vx + vz * vz > 1e-8) yawT[i] = Math.atan2(-vz, vx);
        yaw[i] += clamp(angDiff(yawT[i] - yaw[i]), -.25, .25);
        put(i, px, py, pz, yaw[i], .12 * env, -Math.sign(fW[i]) * .35 * env);
        continue;
      }
      let pitch = 0, py = y[i];
      if (mode[i] === 0) {
        yaw[i] += clamp(angDiff(yawT[i] - yaw[i]), -2.2 * dt, 2.2 * dt);
        pitch = peckPitch(i, simT);
        if ((wait[i] -= dt) <= 0) idle(i);
      } else {
        const gx = sx[i * K + goal[i]], gz = sz[i * K + goal[i]], dx = gx - x[i], dz = gz - z[i], d = Math.hypot(dx, dz);
        yaw[i] += clamp(angDiff(yawT[i] - yaw[i]), -4 * dt, 4 * dt);
        if (d < .06) { x[i] = gx; z[i] = gz; y[i] = sy[i * K + goal[i]]; spot[i] = goal[i]; mode[i] = 0; wait[i] = .4 + rand() * 2.5; }
        else {
          const v = Math.min(d, .55 * dt); x[i] += dx / d * v; z[i] += dz / d * v;
          const f = 1 - d / Math.max(.01, Math.hypot(gx - sx[i * K + spot[i]], gz - sz[i * K + spot[i]])); y[i] = sy[i * K + spot[i]] + (sy[i * K + goal[i]] - sy[i * K + spot[i]]) * clamp(f, 0, 1);
          pitch = .12 * Math.sin(simT * 9 + phase[i]); py = y[i] + Math.abs(Math.sin(simT * 9 + phase[i])) * .01;
        }
      }
      put(i, x[i], py, z[i], yaw[i], pitch, 0);
    }
    bodyMesh.instanceMatrix.needsUpdate = markMesh.instanceMatrix.needsUpdate = true;
  }
  const object = new THREE.Group(); object.name = 'ambience-pigeons'; object.add(bodyMesh, markMesh);
  return {
    object, drawCalls: 2, count: n,
    triangles: n * (geos.body.attributes.position.count + geos.marks.attributes.position.count) / 3,
    flying: () => flying,
    setExaggeration(groundY) {
      for (let i = 0; i < n; i++) {
        const j = i * 16 + 13;
        arr[j] = groundY(groundBase[i]) + relativeY[i]; arr2[j] = arr[j];
      }
      activeGround = groundY;
      bodyMesh.instanceMatrix.needsUpdate = markMesh.instanceMatrix.needsUpdate = true;
    },
    update(now, dt) {
      if (reducedMotion) return;
      uTime.value = now / 1000; step(clamp(dt || 0, 0, 100) / 1000);
    },
    setDusk(k) {
      dusk = clamp(+k || 0, 0, 1);
      const night = dusk > .7;
      for (let i = 0; i < n; i++) if (mode[i] !== 2) hidden[i] = night && roost[i] ? 1 : 0;
      if (reducedMotion) layout(true);
      else { for (let i = 0; i < n; i++) if (mode[i] !== 2) put(i, x[i], y[i], z[i], yaw[i], 0, 0); bodyMesh.instanceMatrix.needsUpdate = markMesh.instanceMatrix.needsUpdate = true; }
    },
  };
}

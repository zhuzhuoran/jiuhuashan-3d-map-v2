import {BackSide, BufferGeometry, Color, Float32BufferAttribute, Mesh, ShaderMaterial, Vector2, Vector3} from 'three';

// Direction B is a local, opt-in prototype. No resources or DOM work on the default path.
// Original GLSL below; no third-party shader/postprocessing code is used.
export function setupPrototype() {
  const query = new URLSearchParams(location.search);
  if (query.get('proto') !== 'B') return null;
  const root = document.documentElement, classic = query.get('ui') === 'classic';
  const motion = matchMedia('(prefers-reduced-motion:reduce)');
  root.classList.add('proto-b');
  root.classList.toggle('proto-b-classic', classic);
  const css = document.createElement('link');
  const cssReady = new Promise(resolve => { css.onload = () => resolve(true); css.onerror = () => resolve(false); });
  css.rel = 'stylesheet'; css.href = 'proto.css'; document.head.append(css);
  const $ = s => document.querySelector(s);
  const state = {ui: classic ? 'classic' : 'scroll', openingMs: 0, openingSkipped: false,
    outlineWidthCSS: 1.25, outlineBatches: 0, fullscreenPasses: 0, palette: 'jade / ochre / ink'};
  window.protoBDiagnostics = state;
  // Two frame boundaries plus a task: a paint occurs before requesting the font/script.
  const afterPaint = fn => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(fn, 0)));
  let split = null;
  function splitTitles() {
    if (!split) return;
    for (const title of document.querySelectorAll('.ink-title,.card-head h2,.panel-head h2,.route-title')) {
      if (title.dataset.inkSplit) continue;
      title.dataset.inkSplit = '1';
      const label = title.textContent;
      title.setAttribute('aria-label', label);
      split({target: title, by: 'chars'});
      for (const span of title.children) span.setAttribute('aria-hidden', 'true');
    }
  }
  afterPaint(() => {
    // @font-face has font-display:swap; enabling the family only now keeps the first paint independent.
    root.classList.add('ink-font');
    const sc = document.createElement('link'); sc.rel = 'stylesheet'; sc.href = 'vendor/splitting/splitting.css'; document.head.append(sc);
    const script = document.createElement('script'); script.src = 'vendor/splitting/splitting.min.js'; script.async = true;
    script.onload = () => { split = window.Splitting; splitTitles(); };
    document.head.append(script);
  });
  // These regions create headings on demand. Do not observe the constantly moving map labels.
  const observer = new MutationObserver(splitTitles);
  for (const selector of ['#card', '#route-detail']) observer.observe($(selector), {childList: true, subtree: true});
  if (!classic) {
    $('.seal-face').textContent = '九华导览';
    $('.seal-hint').textContent = '轻点卷签，打开导览';
  }
  const choices = document.createElement('div'); choices.className = 'ink-ui-choices';
  choices.innerHTML = '<p>卷签与山形尺</p><span>印章菜单改为竖排卷签；海拔尺改为山形刻度。</span>';
  for (const [value, label] of [['scroll', '卷签 · 山形尺'], ['classic', '原印章 · 线性尺']]) {
    const a = document.createElement('a'), url = new URL(location.href);
    if (value === 'classic') url.searchParams.set('ui', 'classic'); else url.searchParams.delete('ui');
    a.href = url.pathname + url.search + url.hash; a.textContent = label;
    a.setAttribute('aria-current', state.ui === value ? 'true' : 'false'); choices.append(a);
  }
  $('#settings-body').append(choices);

  let opening = null, openingTimer, openingStart = 0;
  function finishOpening(skipped = false) {
    if (!opening) return;
    state.openingMs = Math.round(performance.now() - openingStart); state.openingSkipped = skipped;
    clearTimeout(openingTimer);
    const focused = opening.contains(document.activeElement);
    opening.remove(); opening = null;
    if (focused) $('#seal').focus({preventScroll: true});
  }
  function open() {
    if (motion.matches) return;
    opening = document.createElement('button'); opening.type = 'button'; opening.className = 'ink-opening';
    opening.setAttribute('aria-label', '九华山水展卷，轻点跳过');
    opening.innerHTML = '<span class="ink-leaf ink-leaf-top"><span></span></span><span class="ink-leaf ink-leaf-bottom"><span></span></span><span class="ink-front"><span class="ink-colophon">青绿山水</span><strong class="ink-title">九华</strong><span class="ink-subtitle">一卷山色 · 随手漫游</span></span><span class="ink-skip">轻点任意处，进入山水</span>';
    document.body.append(opening); splitTitles(); openingStart = performance.now();
    opening.onclick = () => finishOpening(true);
    openingTimer = setTimeout(() => finishOpening(), 2550);
  }
  document.addEventListener('keydown', e => { if (opening && e.key === 'Escape') { e.stopImmediatePropagation(); finishOpening(true); } }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) finishOpening(true); });
  motion.addEventListener('change', () => { if (motion.matches) finishOpening(true); });

  function terrainShader(shader, hMin, exaggeration) {
    shader.uniforms.inkHeight = {value: new Vector2(hMin, exaggeration)};
    shader.uniforms.inkLow = {value: new Color('#b4b387')};
    shader.uniforms.inkJade = {value: new Color('#719b87')};
    shader.uniforms.inkHigh = {value: new Color('#365d59')};
    shader.uniforms.inkPaper = {value: new Color('#e5dfc9')};
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vInkAltitude;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvInkAltitude=position.y;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying float vInkAltitude; uniform vec2 inkHeight;
      uniform vec3 inkLow, inkJade, inkHigh, inkPaper;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      // Use model elevation before the user's relief-scale transform; retain road/site cutouts.
      float inkH=inkHeight.x+(vInkAltitude-inkHeight.x)/inkHeight.y;
      float inkBand=clamp((inkH-360.0)/1000.0,0.0,1.0);
      vec3 inkRamp=mix(inkLow,inkJade,smoothstep(0.0,0.46,inkBand));
      inkRamp=mix(inkRamp,inkHigh,smoothstep(0.46,0.92,inkBand));
      float inkWash=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));
      float inkFold=smoothstep(0.07,0.48,inkWash);
      diffuseColor.rgb=mix(inkRamp*0.58,mix(inkRamp,inkPaper,0.3),inkFold);
      // Original terrain luminance preserves ridges/groves without its saturated green hue.
      diffuseColor.rgb*=0.92+0.08*sin(vDetailPos.x*0.014+vDetailPos.z*0.009);
      `);
  }

  function styleScene({scene, terrain, built, forest, decor, sun, ramp, featuredPin, spatialBatches, detailedGroups}) {
    scene.fog.color.set('#e9e3d2'); sun.color.set('#f6f0df'); sun.intensity = 1.65;
    for (const light of scene.children) if (light.isHemisphereLight) { light.color.set('#faf4e5'); light.groundColor.set('#6c8075'); light.intensity = 1.35; }
    ramp.image.data.set([110,110,110,255,190,190,190,255,255,255,255,255]); ramp.needsUpdate = true;
    const styled = new WeakSet();
    // Recolour after texture + vertex-colour multiplication: red roofs/lanterns cannot leak through.
    // Materials in the guesthouse have distinct copies so shared temple paint stays neutral.
    const grade = (mat, warm) => {
      if (styled.has(mat)) return; styled.add(mat);
      const previous = mat.onBeforeCompile;
      mat.onBeforeCompile = shader => {
        previous.call(mat, shader);
        shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
          float inkL=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));
          vec3 inkC=mix(vec3(0.035,0.063,0.057),vec3(0.77,0.74,0.64),clamp(inkL*1.18,0.0,1.0));
          ${warm ? 'float inkRed=smoothstep(0.035,0.18,diffuseColor.r-max(diffuseColor.g,diffuseColor.b)); inkC=mix(inkC,vec3(0.49,0.057,0.035)*(0.7+inkL),inkRed);' : ''}
          diffuseColor.rgb=inkC;`);
      };
      mat.customProgramCacheKey = () => 'proto-b-wash-' + warm;
      if (mat.emissive) { mat.emissive.set('#000000'); mat.emissiveIntensity = 0; }
      mat.needsUpdate = true;
    };
    const guestMaterials = new Map();
    for (const group of detailedGroups) if (group.userData.landmark?.includes('居之林')) group.traverse(o => {
      if (!o.material) return;
      const copy = m => { if (!guestMaterials.has(m)) guestMaterials.set(m, m.clone()); return guestMaterials.get(m); };
      o.material = Array.isArray(o.material) ? o.material.map(copy) : copy(o.material);
    });
    const warmMaterials = new Set(guestMaterials.values());
    for (const group of [built, forest, decor]) group.traverse(o => {
      if (o.material && !(featuredPin && (o.parent === featuredPin))) for (const m of [].concat(o.material)) grade(m, warmMaterials.has(m));
    });
    // Forest receives a jade wash rather than the building's neutral stone/ochre wash.
    const forestMaterials = new WeakSet();
    forest.traverse(o => { if (o.material?.isMeshToonMaterial && !forestMaterials.has(o.material)) {
      const m = o.material, prior = m.onBeforeCompile;
      forestMaterials.add(m);
      m.onBeforeCompile = s => { prior(s); s.fragmentShader = s.fragmentShader.replace('diffuseColor.rgb=inkC;', 'diffuseColor.rgb=mix(vec3(0.025,0.075,0.06),vec3(0.30,0.46,0.33),clamp(inkL*1.4,0.0,1.0));'); };
      m.customProgramCacheKey = () => 'proto-b-forest';
    }});
    if (featuredPin) featuredPin.traverse(o => { if (o.material) { o.material.toneMapped = false; o.material.fog = false; o.material.depthTest = false; o.renderOrder = 20; } });

    // No composer or full-screen pass at any tier. One shared back-face shader, one draw per chosen batch.
    const viewport = new Vector2(innerWidth, innerHeight);
    const outline = new ShaderMaterial({name: 'B / building ink hull', side: BackSide, depthWrite: false,
      uniforms: {cssViewport: {value: viewport}, inkWidth: {value: state.outlineWidthCSS}, ink: {value: new Color('#263d36')}},
      vertexShader: `attribute vec3 inkNormal; uniform vec2 cssViewport; uniform float inkWidth;
        void main(){
          vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.0);
          vec2 n=(projectionMatrix*vec4(normalMatrix*inkNormal,0.0)).xy*cssViewport;
          n/=max(length(n),0.0001);
          p.xy+=n*(2.0*inkWidth/cssViewport)*p.w;
          p.z+=0.00001*p.w; gl_Position=p;
        }`,
      fragmentShader: `uniform vec3 ink; void main(){gl_FragColor=vec4(ink,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
    outline.toneMapped = false;
    const candidates = [], smooth = new WeakMap(), point = new Vector3();
    function add(source, batch) {
      const geo = source.geometry;
      if (!geo?.attributes.normal || source.isInstancedMesh || source.material?.transparent || Array.isArray(source.material)) return;
      if (!geo.boundingSphere) geo.computeBoundingSphere();
      if (geo.boundingSphere.radius < 2 || geo.attributes.position.count < 30) return;
      candidates.push({source, batch, hull: null, center: geo.boundingSphere.center, distance: Infinity});
    }
    for (const batch of spatialBatches) if (batch.mesh !== terrain && batch.mesh.parent === built) for (const chunk of batch.chunks) add(chunk, batch);
    for (const group of detailedGroups) group.traverse(o => { if (o.isMesh) add(o, null); });
    // Weld only normals, retaining source positions/indices/picking and existing spatial bounds.
    function hullFor(item) {
      const g = item.source.geometry, p = g.attributes.position, n = g.attributes.normal;
      let normal = smooth.get(p);
      if (!normal) {
        const sums = new Map(), keys = new Array(p.count);
        for (let i = 0; i < p.count; i++) {
          const key = `${Math.round(p.getX(i)*100)},${Math.round(p.getY(i)*100)},${Math.round(p.getZ(i)*100)}`;
          keys[i] = key; let v = sums.get(key); if (!v) sums.set(key, v = new Vector3());
          v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i);
        }
        normal = new Float32BufferAttribute(new Float32Array(p.count*3), 3);
        for (let i = 0; i < p.count; i++) { const v = sums.get(keys[i]); normal.setXYZ(i, v.x, v.y, v.z); }
        smooth.set(p, normal);
      }
      const geo = new BufferGeometry();
      geo.setAttribute('position', p); geo.setAttribute('normal', n); geo.setAttribute('inkNormal', normal); geo.setIndex(g.index);
      geo.boundingSphere = g.boundingSphere; geo.boundingBox = g.boundingBox;
      const hull = new Mesh(geo, outline); hull.name = 'B near ink hull'; hull.renderOrder = -1;
      hull.raycast = () => {}; hull.matrixAutoUpdate = false; item.source.add(hull); item.hull = hull;
      return hull;
    }
    let active = [], last = -Infinity, lastTier = -1, lastVisible = true;
    function update(distance, target, tier, now) {
      viewport.set(innerWidth, innerHeight);
      // Always retire immediately on a far LOD/tier change; rank local batches at most every 160 ms.
      if (now-last < 160 && tier === lastTier && distance < 2100 && built.visible === lastVisible) return;
      last = now; lastTier = tier; lastVisible = built.visible;
      for (const item of active) item.hull.visible = false;
      active = []; state.outlineBatches = 0;
      if (distance >= 2100 || !built.visible) return;
      const radius = [650,1000,1400,1600][tier], cap = [24,36,48,60][tier];
      for (const item of candidates) {
        item.distance = Infinity;
        if (item.batch && !item.batch.near) continue;
        let visible = true; for (let o = item.source; o; o = o.parent) if (!o.visible) { visible = false; break; }
        if (!visible) continue;
        point.copy(item.center).applyMatrix4(item.source.matrixWorld);
        const d = point.distanceTo(target); if (d < radius) item.distance = d;
      }
      candidates.sort((a,b) => a.distance-b.distance);
      for (const item of candidates) {
        if (!Number.isFinite(item.distance) || active.length >= cap) break;
        (item.hull || hullFor(item)).visible = true; active.push(item);
      }
      state.outlineBatches = active.length;
    }
    return {update};
  }
  return {terrainShader, styleScene, ready: () => afterPaint(async () => { if (await cssReady) open(); })};
}

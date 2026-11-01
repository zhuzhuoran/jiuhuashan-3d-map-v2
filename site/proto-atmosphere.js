import * as THREE from 'three';

// Original shaders, written for this prototype. No shader library, textures,
// render targets, extra lights or post-processing passes are required.
const noise = /* glsl */`
float cloudHash(vec2 p) {
  vec2 q = fract(p * vec2(0.137, 0.173));
  q += dot(q, q.yx + 19.19);
  return fract((q.x + q.y) * (q.x + 0.37));
}
float cloudNoise(vec2 p) {
  vec2 cell = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cloudHash(cell), cloudHash(cell + vec2(1.0, 0.0)), f.x),
             mix(cloudHash(cell + vec2(0.0, 1.0)), cloudHash(cell + vec2(1.0)), f.x), f.y);
}
float cloudBillow(vec2 p) {
  return cloudNoise(p) * 0.72 + cloudNoise(p * 2.07 + vec2(13.2, 7.1)) * 0.28;
}
`;

const atmosphereUniforms = /* glsl */`
uniform float cloudDrift;
uniform float cloudTop;
uniform float terrainScale;
uniform vec3 dawnFocus;
`;

const fogPars = /* glsl */`
${atmosphereUniforms}
varying vec3 vDawnWorld;
${noise}
// Integral of clamp(x, 0, 1). The analytic average along a sight line avoids
// ray marching and stays finite when the camera looks along the cloud surface.
float cloudIntegral(float x) {
  float ramp = clamp(x, 0.0, 1.0);
  return ramp * ramp * 0.5 + max(x - 1.0, 0.0);
}
`;

const fogFragment = /* glsl */`
#ifdef USE_FOG
  vec3 ray = vDawnWorld - cameraPosition;
  float distanceToEye = length(ray);
  vec2 drift = vec2(cloudDrift, cloudDrift * 0.31);
  float billow = cloudBillow(vDawnWorld.xz * 0.0018 + drift);
  float ceiling = cloudTop + (billow - 0.5) * 170.0;
  float a = (ceiling - cameraPosition.y / terrainScale) / 190.0;
  float b = (ceiling - vDawnWorld.y / terrainScale) / 190.0;
  float meanDensity = abs(b - a) < 0.001 ? clamp(a, 0.0, 1.0)
    : (cloudIntegral(b) - cloudIntegral(a)) / (b - a);
  // A clearing over the town keeps roads and labels useful. The surrounding
  // valleys fill with cloud; the guesthouse has its own smaller break in it.
  float townClear = 1.0 - smoothstep(260.0, 1000.0, length(vDawnWorld.xz - vec2(-1390.0, 50.0)));
  float lodgeClear = 1.0 - smoothstep(45.0, 200.0, length(vDawnWorld.xz - dawnFocus.xz));
  float clearing = max(townClear * 0.91, lodgeClear * 0.97);
  float opticalDepth = max(0.0, meanDensity) * distanceToEye * 0.0028
    * (0.65 + billow * 0.7) * (1.0 - clearing);
  float cloudAmount = (1.0 - exp(-opticalDepth)) * smoothstep(65.0, 350.0, distanceToEye);
  float airAmount = (1.0 - exp(-distanceToEye * 0.000045)) * (1.0 - lodgeClear * 0.65);
  // Fog is applied after Three's output conversion, just like its stock fog.
  // fogColor is supplied in that same output space by r160.
  vec3 cloudColor = mix(fogColor, vec3(0.83, 0.86, 0.91), 0.38 + clamp(b * 0.23, 0.0, 0.36));
  cloudColor = mix(cloudColor, vec3(0.96, 0.91, 0.84), billow * 0.25);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, airAmount);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudColor, cloudAmount);
#endif
`;

const palettes = {
  dawn: {zenith: '#34486b', upper: '#a9b1c7', horizon: '#f2c6a6', cloud: '#d9dce5', sun: '#fff5dc', elevation: .085, light: '#ffc68a', intensity: 1.65},
  noon: {zenith: '#4c88b7', upper: '#a2c5df', horizon: '#e4e7e3', cloud: '#e3e8ed', sun: '#ffffff', elevation: .85, light: '#fff4df', intensity: 2.1},
  dusk: {zenith: '#343e60', upper: '#a593b0', horizon: '#e7a081', cloud: '#c2c4d6', sun: '#ffe3a7', elevation: .055, light: '#ffb277', intensity: 1.3},
};

export function createDawnAtmosphere({scene, camera, world, sun, hMin, focus, reducedMotion = false, timeOfDay = 'dawn'}) {
  // The model exaggerates relief by 1.6 around hMin. This is a visual cloud
  // level (820 m in the existing DEM), not a measured weather/altitude claim.
  const uniforms = {
    cloudDrift: {value: 0}, cloudTop: {value: hMin + (820 - hMin) * 1.6},
    terrainScale: {value: world.scale.y}, dawnFocus: {value: new THREE.Vector3(focus.x, focus.y, focus.z)},
    skyZenith: {value: new THREE.Color()}, skyUpper: {value: new THREE.Color()},
    skyHorizon: {value: new THREE.Color()}, skyCloud: {value: new THREE.Color()},
    skySun: {value: new THREE.Color()}, sunDirection: {value: new THREE.Vector3()},
  };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(16000, 32, 16), new THREE.ShaderMaterial({
    name: 'proto-a-dawn-sky', uniforms, side: THREE.BackSide, depthWrite: false,
    fog: false, toneMapped: false,
    vertexShader: /* glsl */`
      varying vec3 vSkyDirection;
      void main() {
        vSkyDirection = position;
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = clip.xyww;
      }
    `,
    fragmentShader: /* glsl */`
      ${atmosphereUniforms}
      uniform vec3 skyZenith, skyUpper, skyHorizon, skyCloud, skySun, sunDirection;
      varying vec3 vSkyDirection;
      ${noise}
      void main() {
        vec3 ray = normalize(vSkyDirection);
        float height = max(ray.y, 0.0);
        vec3 skyColor = mix(skyHorizon, skyUpper, smoothstep(0.0, 0.20, height));
        skyColor = mix(skyColor, skyZenith, smoothstep(0.10, 0.70, height));
        float angleToSun = length(ray - sunDirection);
        float halo = exp(-angleToSun * 17.0) * 0.32 + exp(-angleToSun * 70.0) * 0.36;
        skyColor = mix(skyColor, skySun, clamp(halo, 0.0, 1.0));
        skyColor = mix(skyColor, skySun, 1.0 - smoothstep(0.012, 0.016, angleToSun));
        // Continue the cloud sea into the sky's lower hemisphere, in this SAME
        // draw call. A single plane intersection, no mesh sheet or ray march.
        float below = 1.0 - smoothstep(-0.10, 0.015, ray.y);
        float reach = clamp((cameraPosition.y - cloudTop * terrainScale) / max(-ray.y, 0.025), 0.0, 24000.0);
        vec2 p = cameraPosition.xz + ray.xz * reach;
        float cloud = cloudBillow(p * 0.0018 + vec2(cloudDrift, cloudDrift * 0.31));
        vec3 seaColor = mix(skyCloud * 0.96, skyHorizon, cloud * 0.35 + 0.08);
        skyColor = mix(skyColor, seaColor, below);
        gl_FragColor = vec4(skyColor, 1.0);
        #include <colorspace_fragment>
      }
    `,
  }));
  sky.name = 'proto-a-sky'; sky.frustumCulled = false; sky.renderOrder = -1000;
  sky.raycast = () => {}; scene.add(sky);
  // Keep USE_FOG enabled for existing materials, but replace the stock fragment
  // entirely. Late-created route materials retain only a very faint linear fog.
  scene.fog = new THREE.Fog('#f2c6a6', 10000, 32000);
  const hemisphere = scene.children.find(o => o.isHemisphereLight);
  if (hemisphere) { hemisphere.color.set('#d9e2f5'); hemisphere.groundColor.set('#636e79'); hemisphere.intensity = 1.05; }

  const patched = new WeakSet(); let materialCount = 0, warmMaterialCount = 0;
  function patch(material) {
    if (!material || !material.fog || material.isShaderMaterial || patched.has(material)) return;
    patched.add(material); materialCount++;
    const before = material.onBeforeCompile, cacheKey = material.customProgramCacheKey();
    material.onBeforeCompile = function (shader, renderer) {
      before.call(this, shader, renderer); // preserve terrain cuts, detail map, road mask
      for (const key of ['cloudDrift', 'cloudTop', 'terrainScale', 'dawnFocus']) shader.uniforms[key] = uniforms[key];
      shader.vertexShader = shader.vertexShader
        .replace('#include <fog_pars_vertex>', '#include <fog_pars_vertex>\nvarying vec3 vDawnWorld;')
        .replace('#include <fog_vertex>', /* glsl */`
          #include <fog_vertex>
          vec4 dawnPosition = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            dawnPosition = batchingMatrix * dawnPosition;
          #endif
          #ifdef USE_INSTANCING
            dawnPosition = instanceMatrix * dawnPosition;
          #endif
          vDawnWorld = (modelMatrix * dawnPosition).xyz;
        `);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>\n' + fogPars)
        .replace('#include <fog_fragment>', fogFragment)
        .replace('#include <emissivemap_fragment>', /* glsl */`
          #include <emissivemap_fragment>
          // A soft, local pool of morning light on existing surfaces. This
          // stays visible on the terrain even when distant building LODs hide.
          float dawnPool = 1.0 - smoothstep(30.0, 145.0, length((vDawnWorld.xz - dawnFocus.xz) * vec2(1.0, 1.25)));
          totalEmissiveRadiance += vec3(0.34, 0.15, 0.035) * dawnPool * dawnPool;
        `);
    };
    material.customProgramCacheKey = () => cacheKey + '/proto-a-height-cloud-v1';
    material.needsUpdate = true;
  }
  function applyTo(root) {
    root.traverse(o => { if (o.material) for (const material of [].concat(o.material)) patch(material); });
  }
  function warmHomestay(materials) {
    // These materials belong only to r4-juzhilin-site. Preserve each texture
    // and the existing window/LED lighting; do not brighten every hotel.
    for (const material of materials) {
      material.emissive.set('#ffc16e'); material.emissiveIntensity = .46;
      material.emissiveMap = material.map || null;
      warmMaterialCount++;
    }
  }
  let currentTime;
  function setTimeOfDay(name) {
    const p = palettes[name]; if (!p) return false;
    currentTime = name;
    for (const [key, color] of Object.entries({skyZenith: p.zenith, skyUpper: p.upper, skyHorizon: p.horizon, skyCloud: p.cloud, skySun: p.sun})) uniforms[key].value.set(color);
    uniforms.sunDirection.value.set(.82, p.elevation, .574).normalize();
    scene.fog.color.set(p.horizon); sun.color.set(p.light); sun.intensity = p.intensity;
    return true;
  }
  setTimeOfDay(timeOfDay);
  const diagnostics = {
    skyDrawCalls: 1, extraRenderPasses: 0, noiseTextureBytes: 0,
    get materials() { return materialCount; }, get warmMaterials() { return warmMaterialCount; },
    get cloudDrift() { return uniforms.cloudDrift.value; }, get cloudTop() { return uniforms.cloudTop.value * uniforms.terrainScale.value; },
    get timeOfDay() { return currentTime; },
  };
  return {
    applyTo, warmHomestay, setTimeOfDay, diagnostics,
    update(now, target) {
      uniforms.cloudDrift.value = reducedMotion ? 0 : now * 0.000003;
      uniforms.terrainScale.value = world.scale.y;
      sky.position.copy(camera.position);
      sun.target.position.copy(target);
      sun.position.copy(target).addScaledVector(uniforms.sunDirection.value, 3800);
    },
  };
}

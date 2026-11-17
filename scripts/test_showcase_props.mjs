import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import {PROP_KINDS, FENCE_KINDS, buildProp} from '../site/showcase/props.js';

// nominal heights from the brief (metres); the built props must come out near them
const NOMINAL = {stoneLion: 1.9, censer: 2.6, candleRack: 1.5, stoneLantern: 1.7, lanternPole: 3.2, streetLamp: 4, wishTree: 9,
  bench: .45, signpost: 2.5, stall: 2.2, busStopSign: 2.6, lotusPad: .25, stele: 2.2, trashBin: 1.05, planter: 1.1, bollard: .65,
  incenseTable: 1.1, stoneSteps: .6, parasol: 2.5, feedBasin: 1, pigeonHouse: .8, stool: .55, stonePlatform: .9, planeTree: 10,
  // the kinds drawn from the temple dossiers
  pagodaCenser: 4.2, tripodCenser: 3.2, blackCenser: 4, kioskCenser: 1.5, dragonPillar: 6, flagpole: 10, reliefWall: 2.6, yellowWall: 2.5, bonsai: 1.5, redStele: 2.4,
  whiteBalustrade: 1, redClothFence: 1.05, chainRail: 1.05, conifer: 12, mountainPine: 5.6, boulder: 1.4, lotusSculpture: 1.35, lanternWire: 1.2, glazedJar: 1.2,
  // the kinds drawn from the owner's photos of the Shenguang plaza
  lanternTower: 12, ringSculpture: 10.5, heartSculpture: 2, eventStage: 4.5, containerStall: 3.8, timberKiosk: 3.5};
const NEW_KINDS = ['pagodaCenser', 'tripodCenser', 'blackCenser', 'kioskCenser', 'dragonPillar', 'flagpole', 'reliefWall', 'yellowWall', 'bonsai', 'redStele', 'whiteBalustrade',
  'redClothFence', 'chainRail', 'conifer', 'mountainPine', 'boulder', 'lotusSculpture', 'lanternWire', 'glazedJar'];
const BUDGETS = {wishTree: [560, 280], stoneLion: [420, 220], parasol: [200, 110], planeTree: [440, 220], stonePlatform: [440, 230], feedBasin: [320, 220], dragonPillar: [320, 200],
  lanternTower: [700, 350], ringSculpture: [450, 220], heartSculpture: [160, 90], eventStage: [300, 170], containerStall: [260, 150], timberKiosk: [200, 120]};   // the 6 m dragon pillar is a big object
const budget = (kind, low) => (BUDGETS[kind] || [320, 160])[low ? 1 : 0];

function checkGeometry(g, label) {
  assert.deepEqual(Object.keys(g.attributes).sort(), ['color', 'normal', 'position'], `${label}: attributes`);
  assert.equal(g.index, null, `${label}: must not be indexed`);
  const n = g.attributes.position.count;
  assert.ok(n > 0 && n % 3 === 0, `${label}: whole triangles`);
  assert.equal(g.attributes.normal.count, n, `${label}: normal count`);
  assert.equal(g.attributes.color.count, n, `${label}: color count`);
  assert.equal(g.attributes.position.itemSize, 3);
  assert.equal(g.attributes.normal.itemSize, 3);
  assert.equal(g.attributes.color.itemSize, 3);
  for (const name of ['position', 'normal', 'color']) for (const v of g.attributes[name].array) assert.ok(Number.isFinite(v), `${label}: NaN in ${name}`);
  const nr = g.attributes.normal.array;
  for (let i = 0; i < nr.length; i += 3) assert.ok(Math.abs(Math.hypot(nr[i], nr[i + 1], nr[i + 2]) - 1) < 1e-3, `${label}: normal not unit length`);
  g.computeBoundingBox();
  return g.boundingBox;
}

test('the library lists the 49 kinds (24 from before, 19 drawn from the temple dossiers and 6 from the Shenguang plaza photos)', () => {
  assert.equal(PROP_KINDS.length, 49);
  assert.deepEqual([...PROP_KINDS].sort(), Object.keys(NOMINAL).sort());
});

test('unknown kind throws a clear error', () => {
  assert.throws(() => buildProp('nope'), /Unknown prop kind "nope"/);
  assert.throws(() => buildProp('toString'), /Unknown prop kind/);
});

for (const kind of PROP_KINDS) for (const lowPower of [false, true]) {
  test(`${kind}${lowPower ? ' (lowPower)' : ''}`, () => {
    const p = buildProp(kind, {lowPower}), label = `${kind}/${lowPower ? 'low' : 'normal'}`;
    assert.ok(p.body instanceof THREE.BufferGeometry);
    const box = checkGeometry(p.body, label + ' body'), all = box.clone();
    let tris = p.body.attributes.position.count / 3;
    if (p.glow !== null) {
      assert.ok(p.glow instanceof THREE.BufferGeometry, `${label}: glow`);
      all.union(checkGeometry(p.glow, label + ' glow'));
      tris += p.glow.attributes.position.count / 3;
    }
    assert.ok(all.min.y >= -.01, `${label}: below ground (${all.min.y})`);
    assert.ok(Math.abs(all.max.y - p.height) <= .05 * p.height, `${label}: height ${p.height} vs bbox ${all.max.y}`);
    assert.ok(Math.abs(p.height - NOMINAL[kind]) <= .15 * NOMINAL[kind], `${label}: height ${p.height} far from brief ${NOMINAL[kind]}`);
    assert.ok(p.radius > .1 && p.radius < (kind === 'stonePlatform' ? 8 : kind === 'eventStage' ? 7.5 : 6), `${label}: radius ${p.radius}`);   // the 12 x 7 m platform is the one big prop
    assert.equal(p.triangles, tris, `${label}: triangle count field`);
    assert.ok(p.triangles <= budget(kind, lowPower), `${label}: ${p.triangles} triangles over budget ${budget(kind, lowPower)}`);
  });
}

test('lowPower props keep the silhouette height of the normal ones', () => {
  for (const kind of PROP_KINDS) {
    const a = buildProp(kind), b = buildProp(kind, {lowPower: true});
    assert.ok(Math.abs(a.height - b.height) <= .06 * a.height, `${kind}: ${a.height} vs ${b.height}`);
    assert.ok(b.triangles <= a.triangles, `${kind}: lowPower is not lighter`);
  }
});

test('props with lights return glow in the lit colours, the rest null', () => {
  const glowing = new Set(['candleRack', 'stoneLantern', 'lanternPole', 'streetLamp', 'blackCenser', 'dragonPillar', 'yellowWall', 'lanternWire', 'lanternTower']);
  for (const kind of PROP_KINDS) for (const lowPower of [false, true]) {
    const p = buildProp(kind, {lowPower});
    assert.equal(p.glow !== null, glowing.has(kind), `${kind}: glow presence`);
  }
});

test('buildProp is deterministic', () => {
  for (const kind of PROP_KINDS) for (const lowPower of [false, true]) {
    const a = buildProp(kind, {lowPower}), b = buildProp(kind, {lowPower});
    for (const name of ['position', 'normal', 'color']) assert.deepEqual(a.body.attributes[name].array, b.body.attributes[name].array, `${kind}.${name}`);
    assert.equal(a.glow === null, b.glow === null);
    if (a.glow) for (const name of ['position', 'normal', 'color']) assert.deepEqual(a.glow.attributes[name].array, b.glow.attributes[name].array);
    assert.equal(a.height, b.height); assert.equal(a.radius, b.radius); assert.equal(a.triangles, b.triangles);
  }
});

test('faces are wound outwards: no prop is mostly inside out', () => {
  // a rough guard (the preview page is the real check): most side faces point away from the vertical axis, most flat faces up.
  // Props whose parts sit off the axis (a lion's haunch, a rack's back shelf) legitimately score lower than a lamp post.
  for (const kind of PROP_KINDS) {
    const g = buildProp(kind).body, p = g.attributes.position.array, nr = g.attributes.normal.array;
    g.computeBoundingBox();
    const cy = (g.boundingBox.min.y + g.boundingBox.max.y) / 2;
    let good = 0, n = 0;
    for (let i = 0; i < p.length; i += 3) {
      if (Math.abs(nr[i + 1]) > .9) { good += nr[i + 1] > 0 ? 1 : 0; n++; continue; }
      good += (p[i] * nr[i] + p[i + 2] * nr[i + 2]) >= -1e-6 ? 1 : 0; n++;
    }
    assert.ok(good / n > .6, `${kind}: only ${(good / n * 100).toFixed(0)}% of normals point outwards (cy ${cy})`);
  }
});

test('the stone lion has a short broad muzzle (reads as a lion, not a dog)', () => {
  const g = buildProp('stoneLion').body, p = g.attributes.position.array;
  // the head cube ends at x = .33; the muzzle and nose stick out in front of it
  let front = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let i = 0; i < p.length; i += 3) if (p[i + 1] > 1.4 && p[i + 1] < 1.7 && p[i] > .34) {
    front = Math.max(front, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); z0 = Math.min(z0, p[i + 2]); z1 = Math.max(z1, p[i + 2]);
  }
  assert.ok(front - .33 <= .16, `muzzle sticks out ${(front - .33).toFixed(2)} m`);
  assert.ok(z1 - z0 >= .48, `muzzle width ${(z1 - z0).toFixed(2)} m`);
  assert.ok(y0 >= 1.44, `muzzle bottom ${y0}`);
});

test('parasol: 2.6 m canopy, takes a colour, default red', () => {
  const p = buildProp('parasol'), box = new THREE.Box3().setFromBufferAttribute(p.body.attributes.position);
  assert.ok(Math.abs(box.max.x - box.min.x - 2.6) < .05 && Math.abs(box.max.z - box.min.z - 2.6) < .05, 'canopy 2.6 m across');
  const colours = g => { const c = g.attributes.color.array, set = new Set(); for (let i = 0; i < c.length; i += 3) set.add([c[i], c[i + 1], c[i + 2]].map(v => v.toFixed(3)).join()); return set; };
  const red = colours(p.body), blue = colours(buildProp('parasol', {color: '#3b7ddd'}).body), green = colours(buildProp('parasol', {color: '#2f9e6e'}).body);
  assert.notDeepEqual([...red].sort(), [...blue].sort());
  assert.notDeepEqual([...blue].sort(), [...green].sort());
  const c = new THREE.Color('#c9412c'), key = [c.r, c.g, c.b].map(v => v.toFixed(3)).join();
  assert.ok(red.has(key), 'default canopy colour is #c9412c');
  assert.equal(buildProp('parasol', {color: '#3b7ddd'}).triangles, p.triangles, 'colour does not change the shape');
  assert.equal(buildProp('stoneLion', {color: '#3b7ddd'}).triangles, buildProp('stoneLion').triangles, 'other kinds ignore colour');
});

test('feed basin: a black drum about 0.9 m across and 0.55 m high on a pale stone base, with a bowl on top', () => {
  const g = buildProp('feedBasin').body, p = g.attributes.position.array, c = g.attributes.color.array;
  let drumMax = 0, drumLo = Infinity, drumHi = -Infinity, dark = 0;
  for (let i = 0; i < p.length; i += 3) {
    const lum = (c[i] + c[i + 1] + c[i + 2]) / 3;
    if (lum < .06) { dark++; drumMax = Math.max(drumMax, Math.hypot(p[i], p[i + 2])); drumLo = Math.min(drumLo, p[i + 1]); drumHi = Math.max(drumHi, p[i + 1]); }
  }
  assert.ok(dark > 30, 'black stone: ' + dark);
  assert.ok(drumMax * 2 >= .85 && drumMax * 2 <= 1, 'drum ' + (drumMax * 2).toFixed(2) + ' m across');
  assert.ok(drumHi - drumLo >= .5 && drumHi - drumLo <= .62, 'drum ' + (drumHi - drumLo).toFixed(2) + ' m high');
  assert.ok(drumLo >= .25, 'the drum stands on a base');
});

test('pigeon house about 0.8 m with a pitched roof; stool is red; plane tree is pale-trunked, bare to about 5 m, with an open green crown', () => {
  const rgb = (g, f) => { const c = g.attributes.color.array, p = g.attributes.position.array; let n = 0; for (let i = 0; i < c.length; i += 3) if (f(c[i], c[i + 1], c[i + 2], p[i + 1])) n++; return n; };
  assert.ok(rgb(buildProp('stool').body, (r, g, b) => r > .5 && g < .2 && b < .2) > 20, 'red plastic');
  const tree = buildProp('planeTree').body;
  assert.ok(rgb(tree, (r, g, b, y) => y < 4.5 && r > .5 && g > .5 && b > .4) > 20, 'a pale trunk');
  assert.equal(rgb(tree, (r, g, b, y) => y < 5.2 && g > r * 1.15 && g > b * 1.3), 0, 'no leaves below about 5 m');
  assert.ok(rgb(tree, (r, g, b, y) => y > 5 && g > r && g > b) > 100, 'a green crown');
  const bb = new THREE.Box3().setFromBufferAttribute(tree.attributes.position);
  assert.ok(bb.max.x - bb.min.x > 5 && bb.max.x - bb.min.x < 10.5, 'a broad crown: ' + (bb.max.x - bb.min.x).toFixed(1) + ' m');
  const house = new THREE.Box3().setFromBufferAttribute(buildProp('pigeonHouse').body.attributes.position);
  assert.ok(house.max.y - house.min.y >= .7 && house.max.y - house.min.y <= .9);
});

test('stone platform: 12 x 7 x 0.9 m by default, any size on request, rubble sides, a coping and a flight of steps', () => {
  const size = g => { const b = new THREE.Box3().setFromBufferAttribute(g.attributes.position); return [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z]; };
  const [dx, dy, dz] = size(buildProp('stonePlatform').body);
  assert.ok(dx >= 7 && dx <= 8.2 && dz >= 12 && dz <= 12.2, `footprint ${dx.toFixed(2)} x ${dz.toFixed(2)} (the steps add to the front)`);
  assert.ok(Math.abs(dy - .9) < .02, 'height ' + dy);
  const [ex, ey, ez] = size(buildProp('stonePlatform', {w: 10, d: 5, h: 1.2}).body);
  assert.ok(ez >= 10 && ez <= 10.2 && ex >= 5 && ex <= 6.2 && Math.abs(ey - 1.2) < .02, `custom ${ex} ${ey} ${ez}`);
  const g = buildProp('stonePlatform').body, c = g.attributes.color.array, cols = new Set();
  for (let i = 0; i < c.length; i += 9) cols.add([c[i], c[i + 1], c[i + 2]].map(v => v.toFixed(3)).join());
  assert.ok(cols.size >= 6, 'rubble blocks vary in colour: ' + cols.size);
  assert.ok(buildProp('stonePlatform', {lowPower: true}).triangles < buildProp('stonePlatform').triangles);
  // the top is flagstones in a lighter tone than the plaza's, on dark joints, inside a coping; a pale tablet in the front face
  const p = g.attributes.position.array, nr = g.attributes.normal.array;
  const topCols = new Set(); let tablet = 0;
  for (let i = 0; i < p.length; i += 9) {
    const y = (p[i + 1] + p[i + 4] + p[i + 7]) / 3, x = (p[i] + p[i + 3] + p[i + 6]) / 3;
    if (nr[i + 1] > .99 && y > .85 && Math.abs(x) < 3) topCols.add([c[i], c[i + 1], c[i + 2]].map(v => v.toFixed(3)).join());
    if (nr[i] > .99 && Math.abs(x - 3.5) < .03 && c[i] > .6) tablet++;
  }
  assert.ok(topCols.size >= 4, 'flagstone tones and joint on top: ' + topCols.size);
  assert.ok(tablet >= 2, 'a pale tablet on the front face');
  const lum = k => { const [r, gg, bb] = k.split(',').map(Number); return (r + gg + bb) / 3; };
  assert.ok([...topCols].filter(k => lum(k) > .3).length >= 3, 'flagstones in a lighter tone than the paving');
});

test('every kind drawn from a dossier names the photo it is based on in a comment above its builder, and the photo exists', () => {
  const src = fs.readFileSync('site/showcase/props.js', 'utf8');
  for (const kind of [...NEW_KINDS, 'stoneLantern']) {
    const m = src.match(new RegExp(`((?:\\/\\/[^\\n]*\\n)+)function ${kind}\\(`));
    assert.ok(m, `${kind}: a comment block above the builder`);
    const files = [...m[1].matchAll(/\b(roushen|qiyuan|baisui|dongya|tiantai|ganlu)\/([\w.-]+\.jpg)/g)];
    assert.ok(files.length >= 1, `${kind}: names no photo as <temple>/<file>.jpg`);
    for (const [, temple, file] of files) assert.ok(fs.existsSync(`build/showcase/ref/${temple}/${file}`), `${kind}: ${temple}/${file} does not exist`);
  }
});

test('the options of the new kinds: variants and tiers change the shape, stay within budget and keep their height', () => {
  const cases = [['pagodaCenser', {variant: 'bells'}, 320, 160, 4.2], ['pagodaCenser', {n: 2}, 320, 160, 3.3], ['pagodaCenser', {variant: 'bells', n: 5}, 420, 190, 5.8],
    ['tripodCenser', {variant: 'drum'}, 320, 160, 2.85], ['flagpole', {variant: 'pennant'}, 320, 160, 8.1], ['flagpole', {variant: 'banner'}, 320, 160, 3.5],
    ['redStele', {variant: 'wide'}, 320, 160, 2.1], ['whiteBalustrade', {variant: 'rails'}, 320, 160, 1], ['conifer', {h: 5, color: '#2f6b3c'}, 320, 160, 5],
    ['boulder', {w: 4, d: 3, h: 2}, 320, 160, 2], ['glazedJar', {color: '#6f8a52'}, 320, 160, 1.2]];
  for (const [kind, opt, tris, lo, h] of cases) for (const lowPower of [false, true]) {
    const p = buildProp(kind, {...opt, lowPower});
    assert.ok(p.triangles <= (lowPower ? lo : tris), `${kind} ${JSON.stringify(opt)} ${lowPower ? 'low' : ''}: ${p.triangles} triangles`);
    assert.ok(Math.abs(p.height - h) <= .06 * h + .05, `${kind} ${JSON.stringify(opt)}: height ${p.height} vs ${h}`);
  }
  assert.ok(buildProp('pagodaCenser', {variant: 'bells'}).triangles > buildProp('pagodaCenser').triangles, 'bells add geometry');
  assert.ok(buildProp('pagodaCenser', {n: 5}).height > buildProp('pagodaCenser', {n: 2}).height + 1.5, 'tiers add height');
  assert.notDeepEqual(buildProp('flagpole').body.attributes.position.array, buildProp('flagpole', {variant: 'banner'}).body.attributes.position.array);
  const colours = g => { const c = g.attributes.color.array, set = new Set(); for (let i = 0; i < c.length; i += 3) set.add([c[i], c[i + 1], c[i + 2]].map(v => v.toFixed(3)).join()); return set; };
  assert.notDeepEqual([...colours(buildProp('conifer').body)].sort(), [...colours(buildProp('conifer', {color: '#2f6b3c'}).body)].sort(), 'conifer takes a colour');
  assert.equal(buildProp('conifer', {n: 3, variant: 'x'}).triangles, buildProp('conifer').triangles, 'unused options are ignored');
});

test('the incense burners say where their smoke leaves them; the rest say nothing', () => {
  for (const kind of ['pagodaCenser', 'tripodCenser', 'kioskCenser']) {
    const p = buildProp(kind);
    assert.ok(Number.isFinite(p.anchors.smoke) && p.anchors.smoke > .8 && p.anchors.smoke < p.height, `${kind}: smoke at ${p.anchors.smoke}`);
  }
  for (const kind of PROP_KINDS.filter(k => !['pagodaCenser', 'tripodCenser', 'kioskCenser'].includes(k))) assert.deepEqual(buildProp(kind).anchors, {}, kind);
});

test('fence segments tile: each kind is drawn along z for exactly its length w, front on +x, in any length', () => {
  assert.deepEqual(Object.keys(FENCE_KINDS).sort(), ['chainRail', 'lanternWire', 'redClothFence', 'reliefWall', 'whiteBalustrade', 'yellowWall']);
  for (const [kind, {len}] of Object.entries(FENCE_KINDS)) for (const w of [len, len * .8, len * 1.2]) for (const lowPower of [false, true]) {
    const p = buildProp(kind, {w, lowPower}), g = p.glow ? [p.body, p.glow] : [p.body];
    const box = new THREE.Box3(); for (const x of g) box.union(new THREE.Box3().setFromBufferAttribute(x.attributes.position));
    assert.ok(box.max.z <= w / 2 + .02 && box.min.z >= -w / 2 - .02, `${kind} w ${w}: z from ${box.min.z} to ${box.max.z}`);
    assert.ok(box.max.z - box.min.z >= w * .88, `${kind} w ${w}: only ${(box.max.z - box.min.z).toFixed(2)} m long`);
    assert.ok(box.max.x < .75 && box.min.x > -.75, `${kind}: ${(box.max.x - box.min.x).toFixed(2)} m deep`);
    assert.ok(p.triangles <= (lowPower ? 160 : 320), `${kind} w ${w} ${lowPower ? 'low' : ''}: ${p.triangles} triangles`);
    // the segment is symmetric along z: a post (or a wall) at each end, so two neighbours meet cleanly
    const half = a => { let neg = 0, pos = 0; for (const x of g) { const q = x.attributes.position.array; for (let i = 2; i < q.length; i += 3) { if (q[i] < 0) neg++; else pos++; } } return neg / (neg + pos); };
    assert.ok(Math.abs(half() - .5) < .15, `${kind}: lopsided along z`);
  }
});

test('the censers are black-bronze by default (owner_1 / owner_2 of 肉身宝殿), with a faint warm edge; verdigris only on request', () => {
  const lum = c => (c.r + c.g + c.b) / 3, stats = g => {
    const a = g.attributes.color.array; let dark = 0, n = 0, green = 0, warm = 0;
    for (let i = 0; i < a.length; i += 3) { const r = a[i], gg = a[i + 1], b = a[i + 2]; if (r > .5 && gg > .4 && b < .3) continue; /* the gilding */ n++; if (lum({r, g: gg, b}) < .13) dark++; if (gg > r * 1.12 && gg > b * 1.04) green++; if (r > b * 1.15 && r > gg) warm++; }
    return {dark: dark / n, green: green / n, warm: warm / n};
  };
  for (const [kind, opt] of [['pagodaCenser', {}], ['pagodaCenser', {variant: 'bells', n: 4}], ['tripodCenser', {}], ['tripodCenser', {variant: 'drum'}]]) {
    const st = stats(buildProp(kind, opt).body);
    // everything but the stone slab / plinth is black-bronze: not green, and the raised edges carry a little warm brown
    assert.ok(st.green < .08, `${kind} ${JSON.stringify(opt)}: ${(st.green * 100).toFixed(0)} % green`);
    assert.ok(st.warm > .02 && st.warm < .6, `${kind}: a faint warm edge (${(st.warm * 100).toFixed(0)} %)`);
  }
  const verd = stats(buildProp('pagodaCenser', {color: '#434d47'}).body);
  assert.ok(verd.green > .3, 'color: verdigris gives the green back (' + (verd.green * 100).toFixed(0) + ' %)');
  assert.ok(stats(buildProp('tripodCenser', {color: '#434d47'}).body).green > .3);
  for (const kind of ['pagodaCenser', 'tripodCenser', 'kioskCenser']) assert.equal(buildProp(kind, {color: '#434d47'}).triangles, buildProp(kind).triangles, kind + ': colour does not change the shape');
  // the tripod censer: a wide belly on three legs, four columns, two round roofs and a tall flat-topped finial; about 3.2 m, 2.3 m across
  const t = buildProp('tripodCenser'), b = new THREE.Box3().setFromBufferAttribute(t.body.attributes.position);
  assert.ok(t.height > 3 && t.height < 3.5 && b.max.x - b.min.x > 2.1 && b.max.x - b.min.x < 2.5, `${t.height} x ${b.max.x - b.min.x}`);
});

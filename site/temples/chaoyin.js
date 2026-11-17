// 潮音精舍: data corrections and hand-built structures. Evidence: build/showcase/ref/chaoyin/dossier.md (photos, satellite grid).
// The contract (every field and builder) is the comment at the top of ./index.js.
//
// What is built, and from what:
//   the gallery house  a hand-built two-storey house (kit has no builder for it: a hall with one eave gives no upper storey and a
//        重檐 hall would add a lower roof the photos do not have): white plastered ground floor behind four red columns, a red upper
//        floor on a beam with a band of small arched lattice windows, a grey-tile gable roof with plain eaves, the gilt plaque 潮音精舍
//        on the upper floor. From web_01 / web_03 (九华遍路 photos, about 2020-21, plaque read: 潮音精舍) and local_01 (2011, the same
//        kind of house with a dark-brown upper floor and a small plaque 潮音精舍 over an arched door; the colour was repainted red
//        between the two, the newer is drawn). Three bays, about 11 x 10 m: from the four columns of web_01 against a person's height.
//        Placed on the south-east roof of the satellite close-up (about x -759..-747, z 1177..1190), where the place pin is. FACING 207 deg
//        (south-south-west, toward the white paving and the tree at about (-761, 1189)): confidence LOW, the photos do not say. Reasons: in web_01
//        / web_03 a second wing with a red upper floor and a stepped gable stands at the viewer's left of the gallery, perpendicular to it, and a
//        tree stands in the court at the right; with the front facing SSW the long grey roof to the north-west is exactly at the viewer's left.
//   The long grey roof north-west of it is only moved onto its roof and coloured; it is not built.
export const name = '潮音精舍';

const rect = (cx, cz, w, d, facing) => {
  const a = facing * Math.PI / 180, f = [Math.sin(a), -Math.cos(a)], right = [f[1], -f[0]];
  const at = (lx, lz) => [+(cx + right[0] * lx + f[0] * lz).toFixed(2), +(cz + right[1] * lx + f[1] * lz).toFixed(2)];
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)];
};
const HOUSE = {at: [-752.6, 1183.4], facing: 207, width: 11, depth: 9.5};

export const corrections = {
  dropBuildings: [
    {id: 'osm-way-609994696', why: 'sat close-up: this L-shaped outline sits 6-8 m east of the two roofs it should cover; replaced by one outline per roof (dossier)'},
  ],
  addBuildings: [
    {id: 'temple-chaoyin-house', ring: rect(HOUSE.at[0], HOUSE.at[1], HOUSE.width, HOUSE.depth, HOUSE.facing), facing: HOUSE.facing, levels: 2, hip: false, wallColor: '#F0EEE8', roofColor: '#5F5A55',
      why: 'sat close-up: the south-east grey roof, x -759..-747, z 1177..1190, on the place pin; web_01 / local_01: the gallery house'},
    {id: 'temple-chaoyin-range', ring: [[-759.5, 1168.5], [-753.2, 1171.5], [-765.9, 1190.0], [-771.6, 1185.6]], facing: 135, levels: 2, hip: false, wallColor: '#F0EEE8', roofColor: '#5F5A55',
      why: 'sat close-up: the long grey roof north-west of the house (23 x 8 m); web_01: a second wing with a red upper floor and white wall; role unknown'},
  ],
  claims: [{id: 'temple-chaoyin-house', why: 'drawn by build(): the red-galleried two-storey house with the plaque 潮音精舍 (web_01, local_01)'}],
  modelNotes: {
    '潮音精舍': '主楼按实拍照片复原：两层，一层白墙、四根红柱，二层红色，一排小拱格窗，灰瓦，楼上悬“潮音精舍”匾（2011 年照片里二层是深褐色，后来漆成红色，画的是新的）。位置取自卫星影像，朝向（朝南偏西，面向院子）和进深是估计；西北一长排灰瓦房只挪到屋顶上，没有逐座画。',
  },
};

export function build(kit) {
  const {Batch, slab} = kit, W = HOUSE.width, D = HOUSE.depth, lite = kit.lowPower;
  const a = HOUSE.facing * Math.PI / 180, f = [Math.sin(a), -Math.cos(a)];
  // ground under the house: its lowest corner sets how deep the stone footing goes
  const g = kit.group(HOUSE.at[0], HOUSE.at[1], '潮音精舍'), fine = kit.fine(g);
  const rot = Math.atan2(f[0], f[1]); g.rotation.y = rot;
  const c = Math.cos(rot), s = Math.sin(rot), w2 = (lx, lz) => [HOUSE.at[0] + lx * c + lz * s, HOUSE.at[1] - lx * s + lz * c];
  const ys = []; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) ys.push(kit.groundAt(...w2(i * W / 2, j * D / 2)));
  ys.sort((p, q) => p - q); const y0 = ys[Math.floor(ys.length * .7)]; g.position.y = y0; const low = Math.min(...ys) - y0;
  const stone = new Batch(), wall = new Batch(), red = new Batch(), roof = new Batch(), trim = new Batch(), dark = new Batch();
  const WHITE = '#efeadb', RED = '#b3302a', REDD = '#8f2420', TILE = '#4f4c49', GR = '#8f8a7e';
  const gal = 2.0, zf = D / 2 - gal;                                  // the gallery: columns stand at the front, the white wall is set back
  const H1 = 3.5, H2 = 3.0;                                           // floor heights (m): the ground floor, the red upper floor
  slab(stone, -W / 2 - .2, W / 2 + .2, low - .4, .4, -D / 2 - .2, D / 2 + .2, GR);
  slab(wall, -W / 2, W / 2, .4, .4 + H1, -D / 2, zf, WHITE);          // ground floor wall, set back behind the columns
  slab(red, -W / 2, W / 2, .4 + H1, .4 + H1 + .45, -D / 2, D / 2, REDD);   // the beam under the upper floor
  slab(red, -W / 2 - .1, W / 2 + .1, .4 + H1 + .45, .4 + H1 + H2, -D / 2 - .1, D / 2 - .05, RED);   // the red upper floor, flush over the gallery
  const nc = 4; for (let k = 0; k < nc; k++) { const x = -W / 2 + .35 + k * (W - .7) / (nc - 1); slab(red, x - .2, x + .2, .4, .4 + H1, D / 2 - .55, D / 2 - .15, RED); }
  // doors and windows of the ground floor (web_01: a red door in the middle bay, small brown lattice windows either side)
  const fz = zf + .03;
  trim.quad([-.8, .4, fz], [.8, .4, fz], [.8, 2.9, fz], [-.8, 2.9, fz], '#7a2a20');
  for (const x of [-4.0, -2.4, 2.4, 4.0]) dark.quad([x - .45, 1.5, fz], [x + .45, 1.5, fz], [x + .45, 2.6, fz], [x - .45, 2.6, fz], '#3b2a24');
  // the upper floor's band of small arched lattice windows (web_01): eight along the front
  const uy = .4 + H1 + .45 + .95, uz = D / 2 - .05 + .02, nw = lite ? 5 : 9;
  for (let k = 0; k < nw; k++) { const x = -W / 2 + .9 + k * (W - 1.8) / (nw - 1); dark.quad([x - .32, uy, uz], [x + .32, uy, uz], [x + .32, uy + 1.2, uz], [x - .32, uy + 1.2, uz], '#33271f'); }
  // the gable roof: ridge along the front, flush gables, plain eaves a little proud (web_01, local_01)
  const ey = .4 + H1 + H2, rise = 2.9, ov = .9;
  for (const s2 of [-1, 1]) roof.quad([-W / 2 - ov, ey - .1, s2 * (D / 2 + ov)], [W / 2 + ov, ey - .1, s2 * (D / 2 + ov)], [W / 2 + ov, ey + rise, 0], [-W / 2 - ov, ey + rise, 0], TILE, [[0, 0], [(W + 2 * ov) / 6, 0], [(W + 2 * ov) / 6, 1.3], [0, 1.3]]);
  slab(trim, -W / 2 - ov, W / 2 + ov, ey + rise - .1, ey + rise + .25, -.25, .25, '#3a3633');
  for (const xe of [-W / 2, W / 2]) wall.tri([xe, ey, -D / 2], [xe, ey, D / 2], [xe, ey + rise - .1, 0], WHITE);
  const M = (m, o) => kit.material('#ffffff', {vertexColors: true, side: 2, ...o});
  stone.mesh(M(0, {map: kit.textures.coursed}), g); wall.mesh(M(0, {map: kit.textures.wall}), g); red.mesh(M(0), g); roof.mesh(M(0, {map: kit.textures.houseRoof}), g); trim.mesh(M(0), g); dark.mesh(M(0), fine);
  kit.count('hand-built gallery house', g);
  // the plaque 潮音精舍 on the red upper floor, over the middle bay (web_01)
  kit.plaque({at: w2(0, D / 2 + .08), facing: HOUSE.facing, y: y0 + .4 + H1 + .5, width: 2.6, text: '潮音精舍', field: '#8a5a2b', ink: '#f2d070', frame: '#c9a24a', place: '潮音精舍'});
}

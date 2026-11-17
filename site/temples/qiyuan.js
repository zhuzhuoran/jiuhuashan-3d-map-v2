// 祇园寺: data corrections and hand-built structures. Evidence: build/showcase/ref/qiyuan/dossier.md (photos, satellite grid).
// The contract (every field and builder) is the comment at the top of ./index.js.
//
// What is built, and from what (everything else in the temple is left to the generic renderer on purpose):
//   山门  gateTower on the pale-yellow glaze seen at (-1173..-1166, -111..-107) in a 0.06 m/px Esri close-up (the lowest eave sits
//         at the south edge of the gate's brown roof). Three storeys, three stacked yellow-glazed roofs, plaque 祇園禪寺, arched
//         door, red couplets, stepped gable walls, brown-tile roof on the block: local_01, web_01, web_02, web_03, web_05, web_08.
//         FACING: due south (185 deg) is the best fit, confidence medium. Reasons: the glaze lies on the south edge of the roof;
//         the pale plaza rectangle and the relief wall's line (x -1164.5) are both north-south aligned and local_01 / web_12 show the
//         wall running toward the camera from the gate's east end with the censer at the west. Against it: the mapped outline
//         osm-way-609990006 is turned about 35 deg (it would face south-west) and the owner has not said. Size 12 x 8 m is read off
//         the photos against people, not measured.
//   大雄宝殿  kit.hall: red walls with arched windows, two eaves in green-yellow glaze, dark-red lattice band with a yellow plaque
//         大雄寶殿 on the upper storey: web_07, web_09, web_10, web_11, compare_C. Placed on the olive roof of the satellite image
//         (centre about (-1128, -153), roof about 30 x 28 m with eaves). FACING 165 deg (south-south-east), confidence LOW: the
//         roof is a turned square on the imagery, web_09 shows the plaque face toward the gate side, and the dossier lists the hall's
//         front as unknown. The hall front (stair, doors) is not documented, so no stair is built.
//   perimeter walls  the yellow wall with round windows over the relief wall (x -1164.5, z -110..-77) and the short yellow wall west
//         of the gate: local_01, web_12, web_13. Wall lamps are not drawn here (the spot has no per-wall lamp prop).
export const name = '祇园寺';

// a rectangle of w x d metres centred on (cx, cz) whose front looks along `facing` (compass bearing), as a ring for the data
const rect = (cx, cz, w, d, facing) => {
  const a = facing * Math.PI / 180, f = [Math.sin(a), -Math.cos(a)], right = [f[1], -f[0]];   // right: the right hand of a person in front, looking at it
  const at = (lx, lz) => [+(cx + right[0] * lx + f[0] * lz).toFixed(2), +(cz + right[1] * lx + f[1] * lz).toFixed(2)];
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)];
};

const GATE = {at: [-1169.6, -114.3], facing: 185, width: 12, depth: 8};
const HALL = {at: [-1128, -153], facing: 165, width: 26, depth: 22};

export const corrections = {
  // the plaza is flat in the photos (local_01, web_12, web_06) while the hillside under it falls 3-5 m: a level court, cut into the slope, with
  // a balustrade where it stands above the road side (web_02, web_03) and an opening at its south end. It also carries the gate block (north edge).
  courts: [{id: 'qiyuan-plaza', polygon: [[-1184, -118], [-1163.4, -118], [-1163.4, -76], [-1184, -76]], balustrade: {}, gaps: [{at: [-1184, -78], width: 4}],
    why: 'local_01, web_12, web_06: the plaza is flat; pale rectangle x -1184..-1164, z -111..-65 in the 0.06 m/px Esri close-up, gate on its north edge'}],
  dropBuildings: [
    {id: 'overture-dea1196b-a24a-4a13-a7b2-512637145884', why: 'sat_outlines: ml_roofprint at (-1086,-145) lies on forest, no roof there (dossier §6)'},
    {id: 'osm-way-609990009', why: 'app.js draws this footprint as a glazed palace hall, but web_07 and sat_plain show brown-tile low halls with ochre walls in front of the 大雄宝殿; replaced by a plain hall on the same outline'},
    {id: 'overture-6b47fc50-0280-41e9-9a80-59b5be5f9cd2', why: 'sat_outlines: ml_roofprint at (-1085,-126) lies on forest and a narrow lane, no roof (dossier §6)'},
  ],
  moveBuildings: {
    'osm-way-609990014': {ring: rect(HALL.at[0], HALL.at[1], 28, 24, HALL.facing), why: 'sat_plain: the olive-yellow roof is x -1143..-1113, z -168..-140; the mapped 41 x 23 outline runs over the pyramid roof to the north-west and 10 m south-east of it (dossier §6)'},
    'osm-way-609990006': {ring: rect(GATE.at[0], GATE.at[1], GATE.width, GATE.depth, GATE.facing), why: 'sat close-up: the gate glaze sits at (-1168,-107), 7 m west of the mapped outline centre (-1162,-109); local_01 shows the gate, not a house'},
    'osm-way-609990005': {by: [-9, -5], why: 'sat_outlines: the outline sits 8-10 m east of the orange-tile roof x -1117..-1094, z -123..-101 it should cover (dossier §6)'},
  },
  restyle: {
    'osm-way-609990005': {roofColor: '#C0582E', why: 'sat_plain: this roof is orange-brown tile, unlike the grey halls; role unknown so nothing else is changed (dossier §1)'},
  },
  addBuildings: [
    {id: 'temple-qiyuan-low-hall', ring: [[-1148.14, -137.13], [-1134.02, -139.71], [-1139.59, -151.59], [-1136.6, -153.18], [-1138.79, -156.75], [-1154.11, -152.78]], facing: HALL.facing, levels: 2, hip: false, roofColor: '#6A6F72', wallColor: '#D8A035',
      why: 'web_07, web_09, sat_plain: the low halls in front of the 大雄宝殿 have brown-grey tile roofs and ochre walls; same outline as osm-way-609990009'},
  ],
  claims: [
    {id: 'osm-way-609990014', why: 'drawn by build(): the red-walled 大雄宝殿 with two green-yellow eaves (web_07, web_10)'},
    {id: 'osm-way-609990006', why: 'drawn by build(): the three-roof 山门 (local_01, web_01)'},
  ],
  modelNotes: {
    '祇园寺': '山门和大雄宝殿按实拍照片和卫星影像复原：山门三层赭黄、三重黄琉璃檐、匾额“祇園禪寺”；大殿红墙、拱窗、两层黄绿色瓦。山门朝向（约正南）、大殿朝向（约东南偏南）和院内布局没有实测，为估计；其余殿堂只按轮廓画成灰瓦黄墙民居式，没有逐座核实。',
  },
};

export function build(kit) {
  // ---- 山门 (local_01, web_01..05) ----
  const g = kit.gateTower({
    at: GATE.at, facing: GATE.facing, width: GATE.width, depth: GATE.depth, storeys: 3, storeyHeight: 3.2, roofs: 3, towerWidth: 7.6, upturn: 1.7,
    wallColor: '#eaa21e', roofColor: 'yellowGlaze', wingRoofColor: 'brownTile', stepGables: true, doors: 1, doorWidth: 2.4, doorHeight: 3.4,
    doorColor: 'darkDoor', windowSize: .7, plaque: {text: '祇園禪寺', field: '#1a1715', ink: '#e0a83a', width: 3.2}, place: '祇园寺', label: '祇园寺',
  });
  // red couplets either side of the arched door (web_01, web_03)
  const f = g.frame, fz = g.front + .08;
  const [cx, cz] = f.at(0, fz);
  if (!kit.lowPower) kit.couplets({at: [cx, cz], facing: GATE.facing, gap: 3.2, y: kit.heightAt(cx, cz) + .8, height: 2.4, width: .3, texts: ['', ''], place: '祇园寺'});

  // ---- 大雄宝殿 (web_07, web_09..11) ----
  kit.hall({
    at: HALL.at, facing: HALL.facing, width: HALL.width, depth: HALL.depth, eaves: 2, height: 12.5, podium: 1.4, porch: 'none',
    wallColor: '#9c2d27', columns: false, beam: '#3a2420', beamLine: '#e2b64a',
    roof: 'xieshan', roofColor: 'greenYellowGlaze', rise: 5.2, lift: 1.4, ornaments: !kit.lowPower, gableColor: '#9c2d27',
    upperWall: 'lattice', band: '#e3b53a',
    doors: {count: 1, shape: 'arch', width: 2.2, height: 3.4, color: '#4a2a22'},
    windows: {shape: 'arch', count: 3, size: 1.1, height: .5, color: '#2a2220', frame: '#efe9d8', front: 0},
    plaque: {text: '大雄寶殿', field: '#e3b53a', ink: '#3a2a20', width: 4.0}, place: '祇园寺', label: '祇园寺',
  });

  // ---- yellow perimeter walls (local_01, web_12, web_13) ----
  // over the relief wall (a spot fence): along the plaza's east edge, from the gate's front south to z -77; round windows
  kit.wall({path: [[-1163.9, -110], [-1163.9, -78]], kind: 'plaster', height: 5.0, thickness: .45, color: '#eaa21e', capColor: '#4d4a47',
    windows: {every: 8, size: .8, y: 4.0, shape: 'round'}, place: '祇园寺'});
  // the low wall west of the gate (local_01: a plain ochre wall with a tile coping, the censer in front of it)
  kit.wall({path: [[-1175.5, -111.3], [-1181.5, -111.6]], kind: 'plaster', height: 3.1, thickness: .45, color: '#eaa21e', capColor: '#5a4a40', place: '祇园寺'});
}

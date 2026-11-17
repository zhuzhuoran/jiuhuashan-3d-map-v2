// 胜鬘精舍: data corrections and hand-built structures. Evidence: build/showcase/ref/shengman/dossier.md (photos, satellite grid).
// The contract (every field and builder) is the comment at the top of ./index.js.
//
// What is built, and from what:
//   the gate hall  kit.hall on the west block's roof (brown tile, x -773..-764, z 1221..1234.5 in the 0.064 m/px Esri close-up, with pale-yellow
//                  wall tops round it): an ochre-yellow plastered hall, one tall storey, grey-tile roof with small up-turned ridge ends, an
//                  arched door at the top of a flight of steps, a dark gilt-framed plaque 胜鬘精舍 over it, a square window each side of the
//                  door. All from local_01 (a 2011 佛教导航 photo; plaque read). FACING west (270 deg), confidence medium: the story says the
//                  temple "sits east and faces west" with tea terraces in front, the terraces are west of the roofs, and local_01 shows the
//                  building rising above open ground with steps. Which of the two blocks this photo shows is NOT settled: the west block is
//                  the outer one that faces the tea terraces, so it is the better guess; the east block (the main hall, which faces the yard
//                  between the two) is only moved onto its roof and coloured.
export const name = '胜鬘精舍';

// a rectangle of w x d metres centred on (cx, cz) whose front looks along `facing` (compass bearing), as a ring for the data
const rect = (cx, cz, w, d, facing) => {
  const a = facing * Math.PI / 180, f = [Math.sin(a), -Math.cos(a)], right = [f[1], -f[0]];
  const at = (lx, lz) => [+(cx + right[0] * lx + f[0] * lz).toFixed(2), +(cz + right[1] * lx + f[1] * lz).toFixed(2)];
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)];
};
const GATE = {at: [-768.4, 1227.8], facing: 270, width: 12.8, depth: 8.8};
const MAIN = {at: [-743, 1224.2], facing: 270, width: 16.2, depth: 13.2};

export const corrections = {
  moveBuildings: {
    'osm-way-609994678': {ring: rect(GATE.at[0], GATE.at[1], GATE.width, GATE.depth, GATE.facing),
      why: 'sat close-up: the brown roof of the west block is x -773..-764, z 1221..1234.5; the mapped outline sat 8 m east and 6 m south of it, on the yard (dossier)'},
    'osm-way-609994677': {ring: rect(MAIN.at[0], MAIN.at[1], MAIN.width, MAIN.depth, MAIN.facing),
      why: 'sat close-up: the east block roof is x -749.5..-736.5, z 1216..1232.5; the mapped outline sat 8 m east of it, on the forest (dossier)'},
  },
  restyle: {
    'osm-way-609994677': {wallColor: '#D8A035', roofColor: '#5F5A55', why: 'sat close-up: pale-yellow wall tops round the compound, dark grey-brown tile; local_01 shows ochre walls and grey tile on this temple'},
  },
  claims: [{id: 'osm-way-609994678', why: 'drawn by build(): the ochre gate hall with the plaque 胜鬘精舍 (local_01)'}],
  modelNotes: {
    '胜鬘精舍': '前殿按一张 2011 年实拍照片复原：赭黄粉墙、深灰瓦、门前石阶、拱门、门上“胜鬘精舍”匾。位置取自卫星影像上的屋顶；照片拍的是院里哪一座没有核实（按临茶地的西侧一座画，朝西），东侧大殿只挪到屋顶上并涂成赭黄，院内其余不画。',
  },
};

export function build(kit) {
  kit.hall({
    at: GATE.at, facing: GATE.facing, width: GATE.width, depth: GATE.depth, eaves: 1, height: 4.9, podium: 1.1, porch: 'none', columns: false,
    wallColor: '#dca22d', roof: 'gable', roofColor: '#5f5a55', overhang: 1.1, rise: 2.8, lift: .7, ornaments: true, gableColor: '#dca22d',
    stepWidth: 3.2,
    doors: [{x: 0, w: 1.8, h: 3.0, shape: 'arch', color: '#2b221c', frame: '#cfc7b3'}],
    windows: {shape: 'rect', count: 0, front: 1, size: 1.0, height: .55, color: '#3c4a5c', frame: '#d8cdb0'},
    plaque: {text: '胜鬘精舍', field: '#241810', ink: '#e2b64a', frame: '#b98a2c', width: 2.8},
    label: '胜鬘精舍',
  });
}

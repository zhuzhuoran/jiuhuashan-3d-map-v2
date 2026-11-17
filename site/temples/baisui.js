// 百岁宫: data corrections and hand-built structures. Evidence: build/showcase/ref/baisui/dossier.md (photos, satellite grid).
// Contract: the comment at the top of ./index.js. Props and the spot's own paving are in ../showcase/baisui.js.
//
// What is built (and from what):
//   五百罗汉堂  local_03 (2010), web_07, web_08: two storeys, red round columns all round, white walls, round windows and three arched
//               doors on the front, orange-red tile roof with a second (upper) eave, a gilt plaque 五百罗汉堂 on the upper storey and one,
//               知苦断集, over the middle door; front toward the paved court (west) as web_01 shows. Size and place: the orange roof on
//               satellite_plain.png, x -727.2..-707.6, z -133.3..-98.4 (35 x 19.6 m), turned 3.5 degrees (long axis leans west going south).
//   hall platform + terrace + balustrade   local_03 (granite balustrade, hall floor a little above the court). The court itself (the pale strip
//               west of the hall, x -741..-731, z -156..-103, satellite_plain.png measured on a 3x crop) is paved by the spot, site/showcase/baisui.js,
//               on the map's ground: a flat terrace there needed 10 m retaining walls on the map's slope.
//   放生池      local_02 + the dark disc with its stepped stone rim on satellite_plain.png, centre about (-750.5, -126.5). The map has no
//               water the kit can make outside 化城寺, so the pool is a stone-rimmed terrace with a flat olive-green disc (local_02 water
//               colour) and a white stone balustrade round it.
//   兜率院 gate house  local_02: small white building, grey-tile gable, arched opening, on the dossier's position x -743..-735, z -142..-130
//               (the 360/qunar pin of 兜率院 is inside it).
// NOT built (the dossier says unknown, ask the owner): the entrance gate pavilion and its stair, the middle range and the courtyard building
// east of it, the north-west cluster, the south yard and the lower long building, the 百岁泉 enclosure, the rock spur.
export const name = '百岁宫';

// the roof of the 五百罗汉堂 (see above): centre and the rotation of its long axis
const HALL = {at: [-717.4, -115.9], facing: 273.5};
// the pool west of the court
const POOL = {at: [-750.3, -128.5]};

export const corrections = {
 dropBuildings: [
  {id: 'osm-way-609990039', why: 'satellite_outlines.png: this outline lies on the south end of the same orange roof as 五百罗汉堂 (double cover); dossier §6'},
  {id: 'overture-d7ef43f6-82e7-46a2-ad38-f885a0032e95', why: 'ml_roofprint standing on trees: satellite_station_outlines.png shows no roof there (the small orange roof is 20 m away); dossier §6'}],
 moveBuildings: {
  'osm-way-541482171': {ring: [[-726.11, -133.97], [-706.55, -132.77], [-708.69, -97.83], [-728.25, -99.03]],
   why: 'satellite_plain.png: the orange hip roof of 五百罗汉堂 is x -727..-708, z -133..-98.5, 14 m south of the OSM outline'},
  'osm-way-541482372': {ring: [[-758, -238], [-737, -238], [-731, -200], [-730, -182], [-738, -166], [-753, -166], [-754, -192], [-757, -215]],
   why: 'satellite_plain.png: the dark-roofed main block is 70 m long (z -238..-166) and about 25 m wide, a stepped mass, not the 37 x 18 m square ring (dossier §4)'},
  'osm-way-930752490': {ring: [[-747, 56], [-727, 56], [-727, 69], [-747, 69]],
   why: 'satellite_station_plain.png: the brown roof of the funicular upper station is x -747..-727, z 56..69, 8-10 m SE of the OSM outline'},
  'osm-way-609563978': {ring: [[-751, -3], [-740, -3], [-740, 27], [-751, 27]],
   why: 'satellite_station_outlines.png: the long dark roof is z -3..27, the outline lies 18 m north of it (identity unknown)'}},
 restyle: {
  'osm-way-541482372': {roofColor: '#6a5b52', wallColor: '#F0EEE8', why: 'satellite_plain.png and web_02: dark grey-brown tile, not blue-grey; walls white-beige (web_01, web_03)'},
  'osm-way-930752490': {roofColor: '#7a4a3a', why: 'satellite_station_plain.png: the station roof is brown'}},
 addBuildings: [
  {id: 'temple-baisui-doushuai', ring: [[-743, -142], [-735, -142], [-735, -130], [-743, -130]], facing: 90, levels: 1, why: 'local_02: 兜率院 gate house at the dossier position x -743..-735, z -142..-130'}],
 claims: [
  {id: 'osm-way-541482171', why: 'drawn by build(): the 五百罗汉堂 of local_03'},
  {id: 'temple-baisui-doushuai', why: 'drawn by build(): the white 兜率院 gate house of local_02'}],
 movePlaces: {
  '百岁宫-放生池': {to: POOL.at, why: '卫星影像上深色圆池的中心约在 (-750.5, -126.5)，取卫星影像（约 -126.5）与资料档案（约 -131）的折中，原标记在兜率院门房旁，偏了约 18 米；依据 satellite_plain.png 与 local_02',
   note: '按卫星影像把标记移到圆形放生池的中心（未经业主核实）。'}},
 dropLandmarks: [{key: 'baisui-block', why: 'the main block gets a normal roof on its real, longer outline (dossier §4: no square hole)'}],
 modelNotes: {
  '五百罗汉堂': '按 2010 年实拍照片和卫星影像复原：两层、红色圆柱、白墙圆窗和三道拱门、橙红色重檐瓦顶，正面朝西对着石铺院子；位置和大小取自橙红屋顶的卫星影像，细部（斗拱、彩绘）是简化的。',
  '百岁宫': '主楼按卫星影像拉长到约 70 米、改成深灰褐色瓦顶；它的立面、层数和内部（山门、大殿、肉身殿）没有外观照片，仍是示意。中段、东院、入口山门的位置尚未确认，没有画。'}};

// local frame of the hall (+z out of its front, +x to the right of a person facing it): world point of local (lx, lz)
const hallAt = (lx, lz) => { const f = HALL.facing * Math.PI / 180, Fx = Math.sin(f), Fz = -Math.cos(f); return [HALL.at[0] + lx * Fz + lz * Fx, HALL.at[1] - lx * Fx + lz * Fz]; };

// the mapped footpath runs through the pool and along the court: keep its road shoulders and pale band off the stonework
const inPoly = (poly, x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const COURT = [[-740.4, -156], [-731.2, -156], hallAt(-16.7, 14.2 + .4), hallAt(16.7, 14.2 + .4), [-741.4, -103], [-741.3, -129], [-743.8, -129], [-743.8, -143], [-741, -143]];
export function plan(kit) {
 kit.reserve('baisui-court', {covers: (x, z) => inPoly(COURT, x, z)});
 kit.reserve('baisui-pool', {covers: (x, z) => Math.hypot(x - POOL.at[0], z - POOL.at[1]) < 6.2});
}

export function build(kit) {
 const W = 32.6 / 2, D = 17.4 / 2;
 // the level platform the hall stands on, with the granite terrace in front of it (local_03: balustrade, the court below)
 const plat = kit.court({polygon: [hallAt(-W - .4, -D - .8), hallAt(W + .4, -D - .8), hallAt(W + .4, D + 5.5), hallAt(-W - .4, D + 5.5)], height: .3, paving: '#b9b2a2', pattern: 'coursed',
  balustrade: {color: '#c2b89f', height: .95}, openEdges: [0], place: '五百罗汉堂'});
 // the court west of it, 1.1 m lower (local_03/web_01: a flat paved court), with a bay round the 兜率院 gate house
 kit.court({polygon: COURT, y: plat.y - 1.1, paving: '#c8bfae', pattern: 'coursed', place: '百岁宫'});
 // 五百罗汉堂 (double upturned eaves of local_03: the corners rise and push out strongly)
 kit.hall({at: HALL.at, facing: HALL.facing, width: 32.6, depth: 17.4, eaves: 2, height: 11, podium: .9, porch: 'gallery', galleryDepth: 2.1,
  wallColor: 'white', roofColor: '#c9582f', roof: 'hip', beam: '#2e5f86', beamLine: '#d9d2c0', upperWall: 'lattice', band: '#2e5f86', upturn: 2.0, project: 1.2,
  doors: {count: 3, shape: 'arch', width: 2.2, height: 3.4, color: '#2a1d18', frame: '#cdc6b6'}, windows: {shape: 'round', count: 2, size: 1.1, front: 3},
  lanterns: kit.lowPower ? 1 : 4, label: '五百罗汉堂', place: '五百罗汉堂',
  plaques: [{text: '五百罗汉堂', field: '#1c1816', width: 4.2, y: 6.2}, {text: '知苦断集', field: '#1c1816', width: 2.6, y: 4.3}]});
 // 兜率院 gate house: a plain white gable with grey tile (local_02), standing on the court's bay
 kit.hall({at: [-739, -136], facing: 90, width: 11.4, depth: 7.4, eaves: 1, height: 4.6, podium: .25, porch: 'none', wallColor: 'white', roof: 'gable', roofColor: 'greyBrown', roofEdge: '#8a7b6d', rise: 2.3,
  columns: false, doors: [{x: 0, w: 2.6, h: 3.1, shape: 'arch', color: '#1d1714', frame: '#d8d2c2'}], ornaments: false, gableColor: '#f2eee4', place: '兜率院', label: '兜率院'});
 // 放生池: D-shaped against the retaining wall on its east side (local_02), a low balustrade round the curved side; satellite disc about 10 m across
 const [cx, cz] = POOL.at, pts = [...Array(28)].map((_, i) => { const a = 2 * Math.PI * i / 28; return [cx + Math.min(5.2 * Math.cos(a), 3), cz + 5.2 * Math.sin(a)]; });
 kit.pool({polygon: pts, pattern: 'dressed', wallColor: '#a8a295', balustrade: kit.lowPower ? false : {}, gaps: [{at: [cx + 3, cz], width: 9}], place: '百岁宫-放生池'});
}

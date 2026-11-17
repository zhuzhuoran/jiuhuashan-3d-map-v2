// 通慧禅林: data corrections and hand-built structures. Evidence: build/showcase/ref/tonghui/dossier.md (photos, satellite grid).
// Fill in from the dossier; the contract (every field and builder) is the comment at the top of ./index.js.
export const name = '通慧禅林';

// Evidence (build/showcase/ref/tonghui/): local_01 + web_01..03 (gate 通慧禅林: white plaster walls, grey tile, pink-granite stair), web_04
// (white three-storey block with hooded windows), web_05 (yellow hall, identity unconfirmed: not used), satellite_outlines.png +
// z40/satellite_outlines.png (roofs vs mapped outlines). Built: the 山门 on its stair (position inferred, see build()).
// the halls' interiors. Only data is corrected here.
export const corrections = {
 moveBuildings: {
  'osm-way-609898139': {to: [-1133, 226], why: 'z40 satellite: the red-tile hall roof spans x -1141..-1125, z 217..235; the mapped outline sat 8 m east and 10 m south of it, half on a grey roof'},
  'osm-way-609898140': {to: [-1138, 210], why: 'z40 satellite: the grey-tile roof north of the red hall spans x -1145..-1129, z 201..221; the outline lay 14 m east of it, on bare ground'},
  'osm-way-609898138': {to: [-1131, 245], why: 'z40 satellite: the long grey roof south of the red hall spans x -1146..-1118, z 235..252; the outline overshot east into the trees'}},
 restyle: {
  'osm-way-609898139': {roofColor: '#9A4A36', why: 'z40 satellite: this roof is red-brown tile, unlike its grey neighbours; local_01 shows the 宝殿 hall beside the gate under reddish tile'},
  'osm-way-609898138': {levels: 3, wallHeight: 9.6, why: 'web_04: the white block of 通慧庵 has three rows of hooded windows; architecture-temples.json lists 南殿 at 3.5 storeys'}},
 modelNotes: {'通慧禅林': '房屋位置按卫星影像上的屋顶校正（原轮廓偏东约 8–14 米）：中间红瓦屋顶是大殿，南北各一片灰瓦屋顶；白墙灰瓦按山门和白色楼房的实拍照片配色。山门（白墙拱门、「通慧禅林」匾、花岗岩石阶和一对石狮）按照片建，位置由寺志朝向、大殿在门后、门前小路三条线索推断，约有 ±8 米误差；高度和层数为估计。'}};

// The 山门 (local_01, web_01..03): a small white arched gate in a long white plaster wall with square lattice windows and a tile cap, plaque
// 通慧禅林 (black, gold characters), reached by a broad granite stair with pink-granite balustrades and a pair of stone lions at its foot; the
// 大雄宝殿 stands directly behind it (web_03). POSITION IS INFERRED (confidence: likely, +-8 m), from three cues: (1) architecture-temples.json
// (fjdh 2011) says the 山门 of 通慧禅林 faces north; (2) in web_03 the 重檐 hall is straight behind the gate, which on the satellite can only be the
// red-tile roof (x -1141..-1125, z 217..235), so the gate lies north of it, in the front range whose roof is the north grey roof (z 201..221);
// (3) the mapped lane runs past z 190 there (dashed path x -1144..-1133, z 192..171) and the tan open ground x -1148..-1134, z 190..215 is the
// forecourt the stair comes down to. The gate's side-to-side position (x -1139) follows the lane; the stair's rise follows the terrain.
export function build(kit) {
 const z = 199.5, x0 = -1149, x1 = -1129;
 kit.wall({path: [[x0, z], [x1, z]], kind: 'plaster', height: 3.7, topY: kit.heightAt(-1139, z) + 3.7, color: '#f1eee6', capColor: '#4a5058', thickness: .5,
  windows: {every: 4.2, size: .85, shape: 'square', frame: '#d6c3ae', y: 2.5},
  gates: [{at: 10, width: 2.6, height: 3.3, plaque: {text: '通慧禅林', side: 'back', width: 2.3, field: '#1c1814', ink: '#e3b94e', frame: '#c9a043'}}]});
 kit.stair({top: [-1139, z - .6], foot: [-1139, z - 11], width: 4.4, cheeks: 'balustrade', railColor: '#d9b8a6', lions: 'foot', cheekWidth: .35,
  colors: {flag: '#c9b39b', tread: ['#bfa88f', '#c6b098', '#b9a389']}});
}

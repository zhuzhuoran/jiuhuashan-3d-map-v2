// 东崖禅寺: data corrections and the hand-built red pavilion with its stair. Evidence: build/showcase/ref/dongya/dossier.md (photos,
// satellite grid). Photos named below are in that folder: L01 = local_01_bell_pavilion_stairs_2017, L02 = local_02_yunfang_pavilion,
// W0n = web_0n_*. Coordinates are read off satellite_outlines.png (north up, 5.5 px per metre, grid every 20 m), about +-3 m.
// Not built on purpose (the dossier marks them unknown): what the big grey-green-roofed building is, where the yellow colonnaded hall
// (W04) and the small yellow gate hall with the stone lanterns (W05) stand, 幽冥钟亭 (W09), the rock inscriptions, interiors.
export const name = '东崖禅寺';

export const corrections = {
 // the hall block: the two orange-tile roofs on the satellite image are x -812..-795, z 313..347 (dossier section 1 item 3); the mapped
 // outline was 9 m east of them and ended 10 m short at the south. Walls are yellow with orange-red tile in L01, L02 and W04.
 moveBuildings: {
  'osm-way-609561173': {ring: [[-811, 314], [-796, 314], [-796, 346], [-811, 346]], why: 'satellite_plain: the orange-tile roofs span x -812..-795, z 313..347; the outline was 9 m east and 10 m short (dossier 6)'},
  // the big grey-green roof: x -797..-774, z 294..317 on the satellite image; the outline lay about 9 m north-west of it, partly on trees
  'osm-way-609563975': {to: [-786, 304.6], why: 'satellite_plain: the grey-green roof centre is about (-786, 304.6); the outline was 7 m east and 9 m north of it (dossier 6)'}},
 restyle: {
  'osm-way-609561173': {wallColor: '#E8B52E', roofColor: '#C4572F', why: 'L01, L02, W04: the hall block behind the pavilion has saturated yellow walls and orange-red tile, not white and blue-grey'},
  // only the roof colour: what this building is, its storeys and its wall colour are not established (dossier 7)
  'osm-way-609563975': {roofColor: '#7C9486', why: 'satellite_plain: the roof is grey-green slate with a white terrace beside it; identity of the building unknown (dossier 7)'}},
 movePlaces: {
  '东崖禅寺': {to: [-808, 357], why: '东崖禅寺的标签原在殿东 20 米的空地上；L01、W01、W03 的匾额「東崖禪寺」就挂在崖边红亭上，卫星影像里红亭在 x -813..-803, z 353..361'},
  '东崖云舫': {to: [-805.5, 362], why: '去哪儿攻略「东崖云舫」页配的照片（L02）拍的就是这座红亭，原标签在亭东 17 米；放在红亭踏跺处，与禅寺标签错开几米'}},
 ground: [
  {polygon: [[-818, 350], [-811, 350], [-811, 364], [-817, 372], [-822, 366]], kind: 'rock', why: 'L01 left edge, W01, W02, L02: bare grey-tan granite boulders and rock face west of the stair, under the pavilion deck'},
  {polygon: [[-805.5, 352], [-801.5, 353], [-801.5, 363], [-805.5, 362]], kind: 'rock', why: 'L01 and W08: the rock face right of the stair under the east end of the deck'}],
 courts: [
  {id: 'dongya-halls', polygon: [[-814.5, 311], [-793.5, 311], [-793.5, 349], [-814.5, 349]], wallColor: '#a89c84', pattern: 'coursed', why: 'W04: the yellow hall stands on a coursed stone retaining wall at the cliff, not on a grey plinth; satellite_plain: hall block x -812..-795, z 313..347'}],
 modelNotes: {'东崖禅寺': '崖边红亭（東崖禪寺匾、绿色缠龙柱的平台、带石狮的石阶）按实拍照片和卫星影像建；亭后黄墙橙瓦的殿群按卫星屋顶位置和照片配色放置，体量为估计。北侧灰绿屋顶大楼的用途、黄色柱廊殿、小山门殿、幽冥钟亭的位置尚未查实，所以没有画。'}};

// The plaza south of the pavilion (W02, L01): the satellite shows bare pale ground x -820..-800, z 363..396. The map's terrain falls steeply
// to the west (about 0.5 m per m), so the plaza is two flat stone terraces cut into it: a forecourt at the stair's foot (L01: a flat
// stone apron with three broad steps down in front of the stele) and a lower plaza, their west side standing on a rubble retaining wall
// (W04, L02). The mapped footpath runs down their east edge: the terraces carry it (plan() clears its shoulders and its pale band).
const TERRACES = [
 {id: 'forecourt', poly: [[-817, 366.4], [-800.5, 366.4], [-800.5, 373.2], [-817, 373.2]], drop: 0},
 {id: 'plaza', poly: [[-817, 374.7], [-800.5, 374.7], [-800.5, 384.5], [-817, 384.5]], drop: .52}];
const inside = (poly, x, z) => x > poly[0][0] - .3 && x < poly[1][0] + .3 && z > poly[0][1] - .3 && z < poly[2][1] + .3;
export function plan(kit) { kit.reserve('dongya-halls', {covers: (x, z) => x > -814.5 && x < -793.5 && z > 311 && z < 349}); for (const t of TERRACES) kit.reserve('dongya-' + t.id, {covers: (x, z) => inside(t.poly, x, z)}); }

export function build(kit) {
 // The red pavilion of L01, L02, W01, W03, W08: square plan, red columns, one curled roof of orange-red tile with a ball finial, the plaque
 // 東崖禪寺 (gold on black) under the front eave, a carved frieze below it; it stands on a bridge-like deck on green dragon-wrapped
 // columns whose balustrade has red-edged panels; the stair climbs to it from the south (the camera of L01 looks north).
 const cx = -808, cz = 357, size = 4.6;
 const footZ = cz + size / 2 + .64 + 6.4, footG = kit.heightAt(cx, footZ), deck = 3.4, floor = footG + 3.55;   // stair: ~22 risers of .16 m
 const pav = kit.pavilion({at: [cx, cz], facing: 180, plan: 'square', size, height: 3.3, tiers: 2, drumColor: '#b8332a', drumHeight: .7, lift: 2.1, project: 1.8, roofColor: '#b84a30', columns: '#b8332a', beam: '#2f6f6c', rail: false,
  y: floor - deck, deck: {height: deck, columns: '#3f7f5a', color: '#b9b4a6', floor: '#c9c3b2', rail: '#d3cfc4', railEdge: '#c0392b', opening: true},
  plaque: {text: '東崖禪寺', width: 2.4}, label: '东崖禅寺'});
 const top = pav.frame.at(0, size / 2 + .64), foot = [cx, footZ];
 kit.stair({top, foot, topY: floor, width: 4.4, cheeks: 'balustrade', railEdge: '#c0392b', lions: 'foot', lionPlinth: 1.2});
 // the plaza terraces and the three steps between them (L01 shows three broad steps below the stele)
 const y1 = footG, y2 = footG - .52;
 kit.court({polygon: TERRACES[0].poly, y: y1, paving: '#b9b6ae', wallColor: '#a89c84', pattern: 'coursed'});
 kit.court({polygon: TERRACES[1].poly, y: y2, paving: '#b9b6ae', wallColor: '#a89c84', pattern: 'coursed'});
 kit.stair({top: [-808.75, 373.2], foot: [-808.75, 374.7], topY: y1, footY: y2, width: 16.5, cheeks: 'none', riser: .17});
 // where the mapped path leaves the plaza at its south end it goes down a short flight to the ground
 kit.stair({top: [-804.2, 384.5], foot: [-804.6, 388], topY: y2, width: 2.6, cheeks: 'wall', riser: .17});
 // the boulder west of the stair's foot, behind the stele (L01 left edge, W01, W02): a rounded grey-tan granite mass
 kit.rock({at: [-812.4, 359.2], size: [4.2, 3.2, 3.4], kind: 'boulder', seed: 5, color: '#b0a590'});
 // the two small red lanterns hanging from the pavilion's front beam (L02)
 kit.lanterns({at: pav.frame.at(0, size / 2 - .1), facing: 180, y: floor + 2.1, count: 2, spacing: size * .8, radius: .2});
}

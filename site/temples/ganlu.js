// 甘露寺 (九华山佛学院): data corrections and hand-built structures.
// Evidence: build/showcase/ref/ganlu/dossier.md. Photos named below are in that folder (L1 = local_corridor_qunar.jpg, Wnn = web_nn_*.jpg,
// SAT = satellite_plain.png / satellite_outlines.png, 0.154 m per pixel, grid every 20 m, read to about +-3 m).
// None of the photos of this temple carries a date, so every colour and shape below is "as photographed, year unknown".
// Built: the long yellow 5-storey block along the road (W01, W03, W05, W08, SAT), the two double-eave halls with orange tile (W08, W09, L1,
// SAT roof colours), the small arched gate under the plaque 甘露寺 (W03, W06). The generic renderer draws the rest (north group, east block,
// south annex) in yellow-ochre walls and grey tile.
// NOT built because the dossier marks it unknown: the hall fronts (W07 shows only a censer and part of a front), the inner courts and
// their wells, the real road-side gate and the "side gate of the 山门", 二天门, 定心石, the small round roof east of the compound.
export const name = '甘露寺';

const YELLOW = '#E8A92A';      // W01-W05: saturated yellow-ochre wall (the photos are undated; this is the colour they show)
const TILE = '#5F5A55';        // grey tile of the block and the minor buildings (W01, W08, W12, SAT)

// The long west block: a straight 71.5 m run along the hairpin road, 11.5 m deep, its west face on the road side. Placement from SAT:
// the dark roof strip starts at the NW corner (-1449, -1682) and ends at (-1436, -1612). facing 261 = the road side (west, a little south).
const BLOCK = {cx: -1437, cz: -1648.5, facing: 261, len: 71.5, depth: 11.5};
const rot = BLOCK.facing * Math.PI / 180, F = [Math.sin(rot), -Math.cos(rot)];
const blockAt = (lx, lz) => { const a = Math.atan2(F[0], F[1]), c = Math.cos(a), s = Math.sin(a); return [BLOCK.cx + lx * c + lz * s, BLOCK.cz - lx * s + lz * c]; };
const r1 = p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
const BLOCK_RING = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => r1(blockAt(a * BLOCK.len / 2, b * BLOCK.depth / 2)));
// the two halls (bodies; the roofs with their eaves reach 1.3 m beyond): SAT roof x -1437..-1415.5, z -1685.5..-1667 (north, golden) and
// x -1428..-1401.5, z -1661..-1640 (south, red-orange); PLAN78 gives the 大雄宝殿 as 17 x 15.5 m
const NORTH_HALL = {at: [-1426.4, -1676.2], width: 17.5, depth: 15};
const SOUTH_HALL = {at: [-1414.8, -1650.4], width: 24, depth: 18};
const rect = (c, w, d) => [[c[0] - w / 2, c[1] - d / 2], [c[0] + w / 2, c[1] - d / 2], [c[0] + w / 2, c[1] + d / 2], [c[0] - w / 2, c[1] + d / 2]];
const GATE = {at: [-1431, -1707], width: 6.4, depth: 4};

export const corrections = {
 moveBuildings: {
  // all seven OSM outlines lay 5-10 m east of the roofs they belong to (dossier section 6)
  'osm-way-610262608': {ring: rect([-1429, -1696], 24, 20), why: 'SAT: the north dark roof spans x -1441..-1406, z -1706..-1686 (its east part is the east block); the outline sat 6 m east and 5 m south and was too narrow on the west (dossier 6)'},
  'osm-way-610262609': {ring: BLOCK_RING, why: 'SAT: the long yellow block runs from (-1449, -1682) to (-1436, -1612) along the road; the outline was 8 m east and stopped at z -1654 (dossier 6); now drawn by hand'},
  'osm-way-610262610': {ring: rect(NORTH_HALL.at, NORTH_HALL.width, NORTH_HALL.depth), why: 'SAT: the golden-orange hall roof spans x -1437..-1415.5, z -1685.5..-1667; the outline was 6 m east and 7 m south (dossier 6)'},
  'osm-way-610262611': {ring: rect([-1408, -1684], 17, 44), why: 'SAT: the east dark roof spans x -1418.5..-1399.5, z -1694.5..-1662, continuing north under the north roof to z -1706; the outline was 7 m east and 6 m south (dossier 6)'},
  'osm-way-610262612': {ring: rect(SOUTH_HALL.at, SOUTH_HALL.width, SOUTH_HALL.depth), why: 'SAT: the red-orange hall roof spans x -1428..-1401.5, z -1661..-1640; the outline was 5 m east, 10 m south and reached over the yard (dossier 6)'},
  'osm-way-610262614': {ring: rect([-1421, -1623.5], 12, 25), why: 'SAT: the south block roof spans x -1438..-1415, z -1635..-1611, its west half is the long block; the outline reached 13 m south onto the entrance path (z -1613..-1600) (dossier 6)'}},
 dropBuildings: [{id: 'osm-way-610262613', why: 'its outline (x -1436..-1419, z -1656..-1629) lies on the courtyard; the real roof there is the middle of the long west block, now one hand-built block (dossier 6)'}],
 claims: [
  {id: 'osm-way-610262608', why: 'drawn by build(): north group, yellow with grey tile, 3 storeys (PLAN78, SAT)'},
  {id: 'osm-way-610262611', why: 'drawn by build(): east block, yellow with grey tile, 2 storeys (PLAN78 走马通楼, SAT)'},
  {id: 'osm-way-610262614', why: 'drawn by build(): south annex, yellow with grey tile (SAT, W08)'},
  {id: 'osm-way-610262609', why: 'drawn by build(): the long five-storey yellow block (W01, W05, W08)'},
  {id: 'osm-way-610262610', why: 'drawn by build(): the north double-eave hall with golden-orange tile (SAT, W08)'},
  {id: 'osm-way-610262612', why: 'drawn by build(): the south double-eave hall with red-orange tile (SAT, L1, W08)'}],
 ground: [{polygon: [[-1452, -1712], [-1396, -1712], [-1383, -1700], [-1383, -1672], [-1396, -1660], [-1396, -1600], [-1428, -1600], [-1445, -1606], [-1452, -1625], [-1456, -1670]], kind: 'forest', why: 'SAT (satellite_plain): dense bamboo canopy right down to the road edge round the compound; the pale pad was the footprint paint (dossier 4, W08, W15)'}],
 modelNotes: {'甘露寺': '九华山佛学院的长条黄楼（沿盘山公路约 70 米，一排排带黑色小雨篷的窗，分三段随坡升高）、两座橙瓦重檐殿、门额「甘露寺」的小拱门，按实拍照片和卫星影像建；所有照片都没有拍摄日期，颜色和样子是照片里的样子，不一定是今天的。两座殿的朝向、拱门和台阶的位置、楼层数是估计的；内院、公路一侧的大门、二天门、定心石没有可靠资料，没有画。'}};

export function build(kit) {
 const lite = kit.lowPower;

 // ---- the yellow blocks (kit.block): stone footing under ivy (W01), yellow wall, pitched grey roof with stepped gables, rows of small
 // dark hooded windows (W01, W03, W04, W05) that light at dusk; sections climb the slope (W08). The long block along the road: 71.5 m,
 // sections of 5, 5 and 4 storeys, a 3-bay drive-through in the first (W05).
 const bopt = {wallColor: YELLOW, roofColor: TILE, footing: '#8f9a7e'};
 const west = kit.block({...bopt, at: [BLOCK.cx, BLOCK.cz], facing: BLOCK.facing, width: BLOCK.len, depth: BLOCK.depth, storeys: [5, 5, 4], drive: 0});
 // the wall texts of W05 ("甘露古寺") and W01/W03 (the vertical sign "九华山佛学院"), as plaques
 const text = (i, dx, y, o) => kit.plaque({at: west.frame.at(west.sectionX(i) + dx, west.front + .08), facing: BLOCK.facing, y: west.sectionY(i) + y, vertical: true, field: YELLOW, ink: '#1a1715', frame: YELLOW, dark: YELLOW, rule: YELLOW, backing: false, ...o});
 text(0, -8.5, 6.2, {text: '甘露古寺', width: .95});
 text(1, 4, 4.2, {text: '九华山佛学院', width: 1.05, height: 6.1});
 // the rest of the compound (SAT roofs; PLAN78: 韦陀殿 and 知客堂 3-storey in the north, 走马通楼 two storeys in the east)
 kit.block({...bopt, at: [-1429, -1696], facing: 0, width: 24, depth: 20, storeys: 3, back: false});
 kit.block({...bopt, at: [-1408, -1684], facing: 90, width: 44, depth: 17, storeys: 2, back: false});
 kit.block({...bopt, at: [-1421, -1623.5], facing: 90, width: 25, depth: 12, storeys: 3, back: false});

 // ---- the two halls. Roof colours from SAT (golden-orange north, red-orange south); both double-eave with red timber on the upper floor
 // (L1, W08). FRONTS ARE A GUESS (the dossier: hall fronts unknown): L1 looks north along the lane between the block and the halls and meets a
 // hall front with an arched door and steps, so the north hall faces south onto that lane and the yard; the south hall faces it from the other
 // side (north). No plaques: nothing readable is photographed.
 const hallOpts = {eaves: 2, porch: lite ? 'none' : 'front', ornaments: !lite, steps: lite ? 2 : 5, stepWidth: lite ? 3.5 : 4.5, wallColor: '#E8A92A', beam: '#2f6f6c', upperWall: '#8a2e24', podiumFace: 'stone', lite: true};
 kit.hall({...hallOpts, facing: 180, at: NORTH_HALL.at, width: NORTH_HALL.width, depth: NORTH_HALL.depth, roofColor: '#D9923A', podium: 3.2});
 kit.hall({...hallOpts, facing: 0, at: SOUTH_HALL.at, width: SOUTH_HALL.width, depth: SOUTH_HALL.depth, roofColor: '#C75A30', podium: 2.4});

 // ---- the small arched gate with the plaque 甘露寺 (W03) and the lion-guarded stair with its red banner (W06). WHERE they stand is not
 // established: placed on the north side where PLAN78 says the temple faces and SAT shows a small orange roof at the north edge
 // of the compound; the owner must say.
 const gate = kit.gateTower({at: GATE.at, facing: 0, width: GATE.width, depth: GATE.depth, storeys: 1, roofs: 1, lite: true, ornaments: false, towerWidth: GATE.width, wallColor: YELLOW, roofColor: '#C75A30',
  doorWidth: 1.9, doorHeight: 2.9, doorColor: '#4a2a22', plaque: {text: '甘露寺', width: 2.2, field: '#f1ece0', ink: '#1a1715', frame: '#6b4a2a'}});
 const top = gate.frame.at(0, GATE.depth / 2 + .7), foot = gate.frame.at(0, GATE.depth / 2 + 7);
 kit.stair({top, foot, riser: lite ? .26 : .16, width: 3.2, cheeks: lite ? 'none' : 'wall', lions: lite ? false : 'foot', lionPlinth: 1.1});
 if (!lite) kit.lanterns({at: gate.frame.at(0, GATE.depth / 2 + .5), facing: 0, count: 1});
}

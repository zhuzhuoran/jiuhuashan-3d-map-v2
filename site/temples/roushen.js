// 肉身宝殿 (月身宝殿): data corrections and the hand-built hall, terrace, stairs, pavilions and the axis stair.
// Evidence: build/showcase/ref/roushen/dossier.md. The two best photos are the owner's own: owner_1_hall_front_stair.jpg and
// owner_2_forecourt_censers.jpg (the hall front, the stair, the censers). Satellite positions are read off satellite_outlines.png
// (hall area, 100 m half-width, centre -1760, 350: 5.5 px per metre). Nothing here comes from general knowledge of temples; what
// the photos do not show (the hall's flanks and rear, the south group, the forest stretch) is left as the data has it.
//
// Local frame of the hall (facing north, front toward -z): A(lx, lz) = [HX - lx, HZ - lz]; lx grows to the WEST (the right-hand
// side of a visitor who stands on the forecourt and looks at the hall), lz grows toward the forecourt (north).
export const name = '肉身宝殿';

const HX = -1779.5, HZ = 326;                  // hall centre: its double roof in the satellite image spans x -1790.4..-1768.5, z 315..337
export const A = (lx, lz) => [HX - lx, HZ - lz];

export const corrections = {
 // The real hall is ~50 m north-west of the map's pin (dossier section 0). The owner has not yet confirmed: no `confirmed`.
 movePlaces: {
  '肉身宝殿': {to: [HX, HZ],
   why: 'sat_hall: the double-eave brown roof x -1790..-1769, z 315..337 with the paved forecourt directly north of it; the 月身塔 pin (-1791, 328) lies on it; local_01 and web_03 show the hall facing north onto the forecourt (dossier section 0). Old pin (-1751, 368) was on the unrelated south roof group. Not yet confirmed by the owner.',
   note: '位置按卫星影像和实拍照片调整：殿顶（重檐）在原标注点西北约 50 米，殿前正北是铺石广场。业主尚未确认。'}},
 dropLandmarks: [{key: 'roushen-hall', why: 'the old hall was drawn on a machine-detected roofprint of the south roof group, 50 m from the real hall; rebuilt by hand below from the owner photos (dossier section 0)'}],
 dropBuildings: [
  {id: 'overture-a97ac975-cb7b-4cb3-858e-097866b88a92', why: 'dossier section 6: a 17 x 4 m sliver along a roof edge of the south group (sat_hall), not a building of its own'},
  {id: 'overture-97961735-4ee0-42ff-a187-a948310ba217', why: 'dossier section 6: 17 x 6 m, 5-10 m off the grey roof of the east wing, replaced by temple-roushen-east-hall on the roof'},
  {id: 'overture-c7176804-a71b-4307-80b5-a3ac74a92428', why: 'dossier section 6: 20 x 10 m, too small and mis-oriented for the east wing roof, replaced by temple-roushen-east-hall'},
  {id: 'overture-9956c71b-268b-4c23-8ad4-43c90a027d0d', why: 'dossier section 6: 6 x 3 m at the 钟楼 point on the plaza; the real bell tower is the larger pavilion built by hand below (web_12, sat_hall roofs at the forecourt corner)'}],
 addBuildings: [
  {id: 'temple-roushen-hall', ring: [[-1790.4, 315], [-1768.6, 315], [-1768.6, 337], [-1790.4, 337]], facing: 0, levels: 2,
   why: 'sat_hall: the hall roof x -1790.4..-1768.6, z 315..337 (re-read at 3x zoom); drawn by build()'},
  {id: 'temple-roushen-east-hall', ring: [[-1768, 318], [-1757, 318], [-1757, 341], [-1768, 341]], facing: 270, levels: 1, wallHeight: 5, roofRise: 2.2, roofColor: '#3D4141', wallColor: '#D8A035', hip: true,
   why: 'sat_hall: grey roof x -1768..-1756, z 316..342 east of the terrace; local_01 right: yellow walls under a grey tile roof. Facing unverified'},
  {id: 'temple-roushen-west-hall', ring: [[-1799, 339], [-1788, 339], [-1788, 347.5], [-1799, 347.5]], facing: 0, levels: 1, wallHeight: 5, roofRise: 2, roofColor: '#3D4141', wallColor: '#D8A035', hip: true,
   why: 'sat_hall: grey roof x -1799..-1787, z 333..347 (the part north of z 339 lies under the terrace and is left out); local_01 left: yellow wall, grey tile'}],
 claims: [{id: 'temple-roushen-hall', why: 'drawn by build(): the double-eave hall of owner_1 / owner_2'}],
 moveHalls: [
  {place: '月身塔', name: '钟楼', to: [-1785.3, 297], why: 'sat_hall: a roof at the forecourt corner x -1787..-1782, z 291..296 and the machine roofprint at (-1786, 300); web_12 shows the square pavilion'},
  {place: '月身塔', name: '肉身宝殿-鼓楼', to: [-1762, 298.5], why: 'sat_hall: grey roof x -1767..-1760, z 294..301 at the forecourt\'s east corner; the listing point (-1755, 300) is 7 m east of it'}],
 // The yellow-wall hall 地藏禅寺 and its two wings stood as white village houses (dossier sections 4 and 6).
 restyle: {
  'osm-way-609909708': {style: 'temple', kind: 'temple', wallColor: '#D8A035', roofColor: '#3D4141', levels: 2, wallHeight: 9, roofRise: 3.2, hip: true, lattice: true,
   why: 'web_09, web_13, local_03: yellow walls, red columns, dark tile, two eaves, plaque 地藏禅寺; the map drew a white 4-storey house with a red roof (dossier section 4)'},
  'osm-way-609909711': {style: 'temple', kind: 'temple', wallColor: '#D8A035', roofColor: '#3D4141', levels: 1, wallHeight: 5.2, roofRise: 2.4, hip: false, lattice: false, front: 3, lanterns: false,
   why: 'web_06 (straight down) and web_05: long wing hall of dark tile with a yellow end wall east of the stair; the map drew a white 5-storey tower (dossier section 4)'},
  'osm-way-609909710': {style: 'temple', kind: 'temple', wallColor: '#D8A035', roofColor: '#3D4141', levels: 1, wallHeight: 5.2, roofRise: 2.4, hip: false, lattice: false, front: 1,
   why: 'web_06 and web_05: the matching wing hall west of the stair, dark tile and a yellow end wall (dossier section 4)'}},
 // Level stone courts for the mapped buildings on the slope, so they stand on stone terraces with a balustrade instead of bare grey plinths
 // (web_09: the 地藏禅寺 hall stands on a stone terrace with a white balustrade, the stair arrives through a gap; web_06: the wings are stepped terraces).
 courts: [
  {id: 'roushen-dizang-court', polygon: [[-1817, 166], [-1788, 166], [-1788, 192.5], [-1817, 192.5]], height: .3, balustrade: {always: true, height: 1}, openEdges: [1, 2, 3], gaps: [{at: [-1802.8, 166], width: 11.5}], pattern: 'coursed',
   why: 'web_09, web_13, local_03: the yellow hall stands on a coursed-stone terrace with a white balustrade along its front edge; the stair comes up through the middle. Extent from the footprint (osm-way-609909708) plus 6 m in front.'}],
 modelNotes: {'肉身宝殿':
  '主殿按业主的两张实拍照片、2019 年照片和卫星影像复原：重檐、深色瓦、翘角，下层粉紫色墙面上有「地藏金布」四个金圆章，四个拱门，正门上有「東南第一山」匾，二层有「護國月身寶塔」匾，台阶两侧有石栏杆和石狮。' +
  '殿宽、殿深和台阶级数是按卫星影像和照片估算的；殿的两侧、后面、南面那组房子、殿后山路没有照片，保持原样。'}};

// The hall on its terrace, the forecourt stairs, the two corner pavilions, and the stair between the 地藏禅寺 wings.
export function build(kit) {
 const low = kit.lowPower, front = A;
 // the terrace level: the highest ground along its front edge plus half a metre (read before the court changes the ground)
 let hi = -1e9; for (let lx = -17.5; lx <= 17.5; lx += 1.75) hi = Math.max(hi, kit.heightAt(...front(lx, 14)));
 const TY = hi + .5;

 // Terrace: a front strip 2.5 m deep across x ±17.5 (owner_2: the balustraded edge, censers on it) and the block under the hall (±12), with
 // gaps in its balustrade at the three stairs. The terrain under it is cut away, and the ground inside reads as its level (props, paving).
 const poly = [[-17.5, 14], [-15.3, 14], [-11.7, 14], [-4.2, 14], [4.2, 14], [11.7, 14], [15.3, 14], [17.5, 14], [17.5, 11.5], [12, 11.5], [12, -11.5], [-12, -11.5], [-12, 11.5], [-17.5, 11.5]];
 kit.court({polygon: poly.map(([lx, lz]) => front(lx, lz)), y: TY, paving: '#b9b4a6', wallColor: '#8e8a7e', pattern: 'coursed', balustrade: {color: '#e4e0d6', height: 1, always: true},
  gaps: [{at: front(0, 14), width: 8.4}, {at: front(13.5, 14), width: 4.4}, {at: front(-13.5, 14), width: 4.4}], openEdges: [7, 8, 9, 10, 11, 12, 13]});

 // The hall: owner_1 / owner_2. Lower storey pink-mauve with four gold roundels (地 藏 | 金 布) over four yellow arched openings, a pair of
 // dark lattice door leaves between the middle columns, stone-coloured columns, two red lanterns, 東南第一山 over the door and the black
 // plaque 護國月身寶塔 on the lattice upper storey, a spike with a cross-bar on the ridge. Two eaves with upswept corners.
 const archY = {shape: 'arch', color: '#d9a141', w: 1.8, h: 2.3, frame: '#c9b8b0'}, leaf = {shape: 'rect', color: '#3b2a24', w: 1.9, h: 3.2, frame: '#6a4a3a', lattice: false};
 const h = kit.hall({at: [HX, HZ], facing: 0, width: 20, depth: 20, eaves: 2, porch: 'front', podium: .5, y: TY - .2, steps: 1, stepWidth: 5,
  height: 9.2, rise: 4.8, lift: 2.5, galleryDepth: 3.4, roof: 'xieshan', roofColor: 'darkTile', ornaments: !low, finial: 'spike',
  wallColor: 'pinkMauve', columns: '#c3b4aa', beam: '#6e3a36', beamLine: '#d9b04a', upperWall: low ? '#2f2622' : 'lattice',
  doors: [{x: -7.9, ...archY}, {x: -4.75, ...archY}, {x: -1.05, ...leaf}, {x: 1.05, ...leaf}, {x: 4.75, ...archY}, {x: 7.9, ...archY}],
  lanterns: 2, label: '肉身宝殿',
  plaques: [{text: '護國月身寶塔', field: '#1a1715', width: 4.2}, {text: '東南第一山', field: '#4a3322', width: 2.8, y: 3.35}]});
 const wallZ = 10 - 3.4;                                       // the front wall's face, local z of the hall
 for (const [lx, ch] of [[-7.9, '地'], [-4.75, '藏'], [4.75, '金'], [7.9, '布']]) // roundels over the arches, as seen from the forecourt (left to right)
  kit.plaque({at: h.frame.at(lx, wallZ + .12), facing: 0, shape: 'round', width: 1.75, text: ch, y: h.floor + 2.45, backing: false, field: '#c29a9a', ink: '#e0a83a', frame: '#e0a83a'});
 if (!low) for (const lx of [-4.75, 4.75]) kit.couplets({at: h.frame.at(lx, 9.5 + .32), facing: 0, y: h.floor + .9, gap: 3.17, height: 3.4, width: .3, texts: ['', ''], field: '#2c2825'});

 // The main stair (owner_1: broad white-stone treads, balustrades with carved ends, a lion either side of the foot: the two lions are the showcase spot's) and the two side stairs.
 kit.stair({top: front(0, 14), foot: front(0, 20), topY: TY, width: 7, cheeks: low ? 'none' : 'balustrade', lions: false});
 for (const s of [-1, 1]) kit.stair({top: front(s * 13.5, 14), foot: front(s * 13.5, 19.5), topY: TY, width: 3.4, cheeks: 'none', riser: low ? .3 : .16});

 // The corner pavilions (web_12, web_03): two tiers, red columns, a white-marble base and rail, upswept corners.
 kit.pavilion({at: [-1785.3, 297], size: 5.4, height: 3.6, tiers: 1, roofColor: 'darkTile', rail: false, podiumColor: '#e4e0d6', label: '钟楼', place: '月身塔'});
 kit.pavilion({at: [-1762, 298.5], size: 5.8, height: 3.6, tiers: 1, roofColor: 'darkTile', rail: false, podiumColor: '#e4e0d6', label: '鼓楼', place: '月身塔'});

 // The stair between the two wings up to the yellow hall 地藏禅寺 (web_06 straight down; web_09 and web_13: a broad stair, white balustrades).
 // Its ends are read off the footprints: the big hall's rear wall to the yellow hall's front. The central ramp of web_13 is left out (one flight).
 if (!low) kit.stair({top: [-1802.8, 166.4], foot: [-1802.5, 139.5], topY: kit.levelAt(-1802.8, 167) ?? undefined, width: 6, flights: 1, ramp: 0, cheeks: 'none', riser: .6, place: '肉身宝殿-地藏禅寺'});
}

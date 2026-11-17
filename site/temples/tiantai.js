// 天台禅寺 and 古拜经台: data corrections and hand-built structures. Evidence: build/showcase/ref/tiantai/dossier.md (the photos
// named below are in that folder; "SAT" is its Esri satellite grid, half-width 85 m, centre 770,1635). The contract (every field and
// builder) is the comment at the top of ./index.js.
//
// What is built, and from what:
//   hall          local_tiantai_stair_2019 (L1), local_feirenjian_2010 (L4), web_05 drone, web_08 snow: a two-tier double-eave hall facing
//                 the stair, dark brown-grey roof with strongly upswept corners, red timber under the eaves, white wall, on a stone
//                 podium. Its place: the roof mass in SAT (x 745-778, z 1629-1658), re-seated, NOT the OSM outline (13 m too far east).
//                 Its size (22 m front, 16 m deep, eaves about 3 m out) is read from L1 (the hall is about 5 times as wide as the
//                 stair) and SAT; the plan inside, the plaques and the doors are NOT known (dossier section 7): plain lattice doors.
//   wall + gate   L1, L4, web_01, web_03, web_09: a granite block wall in three tiers, about 8 m, white balustrade on top; a round-arch
//                 tunnel (ARCH: 3.4 m across) at its west end and, right of it, the boulder carved 非人间 (L4, web_01).
//   stair         L1, web_02, web_09, web_06 and the mapped steps (OSM way 541481610, which the satellite shows too): one long straight
//                 stair up the ridge with landings, stone cheeks, ending at a landing in front of the wall.
//   rocks         L1, L2/web_06: the cliff west of the stair, the bare granite slab east of it, a pinnacle further west.
// Everything stands on the terrain the map has (it keeps its smooth shape); the rocks stand for the real crags.
export const name = '天台禅寺';

// ---- the hall's frame, in plain numbers so that the corrections (data) and build() agree ----
const HALL = {at: [771, 1646], facing: 192, width: 22, depth: 16};
const rot = Math.atan2(Math.sin(HALL.facing * Math.PI / 180), -Math.cos(HALL.facing * Math.PI / 180));
const hallAt = (lx, lz) => [HALL.at[0] + lx * Math.cos(rot) + lz * Math.sin(rot), HALL.at[1] - lx * Math.sin(rot) + lz * Math.cos(rot)];
// the ring is the hall's walls and podium only (the eaves overhang it): it stops at the front edge, so the terrace, censer and flagpole lie in front of it
const hallRing = [[-12.5, -9], [12.5, -9], [12.5, 8.6], [-12.5, 8.6]].map(([x, z]) => hallAt(x, z).map(v => +v.toFixed(1)));

export const corrections = {
  dropBuildings: [
    {id: 'overture-952cf4ef-95dd-4d0d-82b6-43218b3cd029', why: 'ml_roofprint at 783,1680: SAT shows open ground and a path, no roof (dossier §6); it was drawn as a tall white block'},
    {id: 'overture-b80ad063-de06-4f1d-a679-276ff09422d7', why: 'ml_roofprint at 541.7,1577.3: SAT (satellite_baijing) shows grass and shrub slope, no roof (dossier §6)'},
    {id: 'overture-4fee11bd-b156-4d27-9d5f-9160ea1887ff', why: 'ml_roofprint, a 14 x 4.7 m strip on the west eave of 古拜经台 main roof; the real roof is far larger and now has the moved outline (dossier §6: doubtful)'},
  ],
  moveBuildings: {
    'osm-way-541481978': {ring: hallRing, why: 'SAT: the hall roofs x 745-778, z 1629-1658; the OSM outline is about 13 m east and a quarter of the area; L1 shows the hall behind the stair (dossier §1, §6)'},
    'osm-way-609775842': {to: [766, 1622], why: 'SAT: the dark roof north of the hall at x 755-776, z 1614-1630; the outline sat 8-10 m east of it, on a dark slope (dossier §6)'},
    'osm-way-609775843': {to: [789.5, 1644.5], why: 'SAT: the grey roof at x 784-795, z 1637-1652; the outline was 8-10 m off on a white wall edge and open ground (dossier §6)'},
    'osm-way-541481979': {to: [621, 1598], why: 'satellite_baijing: 古拜经台 main roof x 608-634, z 1587-1609; the OSM outline lies over the yard east of it, about 22 m off (dossier §6)'},
  },
  ground: [
    {kind: 'rock', polygon: [[736, 1626], [748, 1628], [750, 1650], [748, 1668], [740, 1672], [734, 1655]], why: 'satellite_plain: pale grey bare granite west of the hall, against dark forest; L1 and web_05 show the cliff there'},
    {kind: 'rock', polygon: [[780, 1662], [800, 1656], [816, 1664], [818, 1680], [800, 1686], [782, 1682]], why: 'satellite_plain: pale slab east of the stair; L1, L2 and web_06 show a wide bare granite slab on the stair\'s east side'},
    {kind: 'rock', polygon: [[750, 1652], [760, 1656], [759, 1668], [750, 1670], [746, 1662]], why: 'satellite_plain: grey rock where the wall meets the west cliff; web_02 and L4 show the wall built against bare rock'},
  ],
  restyle: {
    'osm-way-609775842': {roofColor: '#6b5648', levels: 1, why: 'SAT: dark brown roof like the hall; one-storey is a guess (dossier §7, ask the owner)'},
    'osm-way-609775843': {levels: 3, roofColor: '#7d7468', why: 'L1, L2, web_05: a white multi-storey block east of the hall under a grey roof; the number of storeys is estimated'},
  },
  claims: [{id: 'osm-way-541481978', why: 'drawn by build(): the two-tier hall of L1, L4, web_05'}],
  modelNotes: {
    '天台禅寺': '大殿按实拍照片和卫星影像复原：重檐、深褐灰瓦、檐下红木、白墙，坐在石台基上；殿前的台阶、石砌高墙和拱形山门（隧道）、“非人间”巨石也照片所见。殿宇大小、殿内布局、殿前平台上的陈设、东侧建筑和地藏古洞没有可靠资料，只画了最简单的样子。',
    '古拜经台': '轮廓已按卫星影像挪到主殿屋顶上，殿的黄墙橙红瓦配色来自实拍；山门、院子和香炉的位置还没有可靠资料，没有画。',
  },
};

export function build(kit) {
  const hall = kit.hall({
    at: HALL.at, facing: HALL.facing, width: HALL.width, depth: HALL.depth, eaves: 2, height: 12.5, porch: kit.lowPower ? 'front' : 'gallery', galleryDepth: 1.9, y: kit.groundAt(...HALL.at),
    podium: .9, podiumFace: 'stone', podiumColor: '#a39e91', podiumCap: '#c2bdae', wallColor: 'white', columns: '#a8302a', beam: '#7e2c25', beamLine: '#b8924a',
    doors: {count: 3, shape: 'rect', width: 2.6, height: 3.6, color: '#7a2a22'}, upperLattice: '#5a3a32',
    roof: 'xieshan', roofColor: '#5f4e44', lift: 2.2, ridge: false, ornaments: false, gableColor: '#f2eee4', label: '天台禅寺', stepWidth: 5,
  });
  const A = hall.frame.at, yH = hall.floor - .9;     // yH: the foot of the podium = the level of the terrace in front of it
  const yL = yH - 8.5;                               // the landing at the foot of the wall: the wall is about 8 m (geodata story: 8 米高的石台基)
  // the terrace in front of the hall (its top level with the podium foot, so the hall steps lead down onto it), white balustrade west and east
  kit.terrace({polygon: [A(-11, 6.6), A(16, 6.6), A(16, 11.9), A(-11, 11.9)], y: yH + .02, openEdges: [0, 2], balustrade: kit.lowPower ? undefined : {}});
  const gateBase = yL - kit.groundAt(...A(-5.5, 13.2));   // the tunnel's sill is the landing, far above the ground under the wall
  // the tiered granite wall, west to east, the tiers setting back toward the hall; tunnel gate at its west end
  kit.wall({path: [A(-10, 13.2), A(16, 13.2)], kind: 'stone', inside: 'right', topY: yH + .02, thickness: .8, tiers: [{height: 4}, {height: 2.6, setback: .8}, {height: 2.4, setback: .8}],
    balustrade: kit.lowPower ? undefined : {}, gates: [{at: 4.5, width: 3.4, height: gateBase + 3.2, base: gateBase}]});
  // the landing in front of the wall (flat stone, cut into the slope where the ground is higher)
  kit.terrace({polygon: [A(-9, 13.8), A(10, 13.8), A(10, 20), A(-9, 20)], y: yL, pattern: 'coursed', openEdges: [0]});
  // the boulder carved 非人间 against the wall, right of the tunnel (L4, web_01): the characters read right to left, gold on the stone
  kit.rock({at: A(1.5, 14.6), facing: HALL.facing, size: [6.4, 6.8, 3.2], seed: 11, y: yL - .4, inscription: {text: '非人间', vertical: false, color: '#d1a03e', width: 3.6, height: 1.2, y: -.5}});
  // the crags: the cliff west of the hall and stair (L1: the grey pillar at the left, pines on it), a pinnacle further west, and the bare granite slab east of the stair
  kit.rock({at: A(-14.5, 6), facing: HALL.facing, kind: 'slab', size: [10, 26, 16], seed: 3, color: '#a39e91'});
  kit.rock({at: A(-27, 14), facing: HALL.facing, kind: 'boulder', size: [4.5, 16, 4.5], seed: 5, color: '#a39e91'});
  kit.rock({at: A(15, 27), facing: HALL.facing, kind: 'slab', size: [18, 9, 26], seed: 8, color: '#aaa699'});
  // the stair up the ridge, from the mapped steps' foot to the landing
  kit.stair({top: A(0.5, 20), foot: [761.4, 1692.4], topY: yL, width: 4.5, landings: 3, riser: kit.lowPower ? .32 : .2, cheeks: kit.lowPower ? 'none' : 'balustrade'});
}

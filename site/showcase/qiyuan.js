// 祇园寺: the forecourt in front of the 山门 (a showcase spot; the format is in spots.js). Evidence: build/showcase/ref/qiyuan/dossier.md
// and its photos. Plain data, world metres (x east, z south). The gate itself, the main hall and the yellow wall above the relief wall are
// built in site/temples/qiyuan.js.
//
// Layout read from the Esri close-up (0.06 m/px) and local_01 / web_12 / web_13: the 山门 stands at the north edge of a pale grey paved
// rectangle (x -1184..-1164.5, z -111..-65) and faces south over it; the carved relief wall runs along the east edge from the gate's
// east end (the dark north-south strip at x -1164.5 in the close-up); the censer stands at the west end, in front of the yellow wall
// west of the gate. How sure: the plaza and the wall line are good (several photos + imagery); the gate's exact turn (south, 185 deg)
// is medium; the length of the plaza southward (to z -65) and what lies beyond it are estimates.
//
// What each group is based on:
//   paving        local_01, web_06 (aerial): large pale blue-grey slabs; the outline is the pale rectangle of the imagery.
//   relief wall   local_01, web_12, web_13, web_04: a pink-grey wall with one long carved panel, grey coping. 33 m long here is read off the
//                 imagery (the panel in the photos is about 20 m); its panel is the prop's generic low relief, not the real carving.
//   lions         local_01, web_01, web_03: a pair on square stone pedestals, one each side of the door, facing out.
//   censer        local_01, web_04, web_12: the plain dark three-tier pagoda censer on a stone slab at the plaza's west part. NO bells
//                 (that is the Roushen/Tiantai form). web_03's second censer, beside the gate on the road side, is not built: its place is
//                 unknown.
//   bonsai        local_01, web_12: three pine bonsai on white stone stands in front of the relief wall. Their count and spacing are from
//                 local_01; the exact spots are approximate.
//   conifers      local_01, web_06: tall rust-brown conifers (autumn dawn-redwoods) behind the plaza's west wall. Count and spots estimated;
//                 the rust colour is an autumn colour, so it may read wrong in summer photos.
//   balustrade    web_02, web_03: the stone balustrade along the road edge is now the temple module's level court (qiyuan-plaza).
// Not built (no evidence of where or what): the 牧牛图 balustrade of the main hall (local_02: only a place point), the white village
// houses across the balustrade, the cars, lanterns hung on the gate (web_14, ceremony only), wall lamps, the crane in local_01.
export const qiyuan = {
  id: 'qiyuan',
  centre: [-1172, -92],   // the middle of the plaza
  // Every sentence below is a story line of the place 祇园寺 in site/data/geodata.json.
  notes: {
    // story[1], 2nd sentence, whole
    gate: {title: '山门', text: '整体按山门、天王殿、大殿的传统格局布置，却依山就势、曲折多变，又借松林和溪流营造环境。'},
    // story[1], 1st sentence, whole
    hall: {title: '大雄宝殿', text: '9 座单体建筑中，只有弥勒殿和大雄宝殿是宫殿式，其余都是民居式。'},
    // story[0], 1st sentence, whole
    temple: {title: '祇园寺', text: '始建于明代，清末和民国期间重修扩建。'},
  },
  picks: [
    {x: -1169.6, z: -114.3, up: 5, r: 7, note: 'gate'},
    {x: -1128, z: -153, up: 8, r: 13, note: 'hall'},
  ],

  // the plaza floor: large pale grey slabs (local_01), cut round the gate block (a claimed footprint) and the relief wall
  paving: [{
    pattern: 'bond', direction: 0, slab: {depth: 1.1, lenMin: 1.9, lenMax: 2.6},
    polygon: [[-1184, -111], [-1164.8, -111], [-1164.8, -76], [-1184, -76]],
    tones: ['#b4b8b8', '#a9aeaf', '#bdc0bd', '#a1a6a7'], joint: '#8c9090', kerbColor: '#8a8a84', lift: 0.12, seed: 5,
    exclude: [[[-1164.8, -111], [-1164.2, -111], [-1164.2, -78], [-1164.8, -78]]],
  }],

  props: [
    // the pair of lions at the door (the gate's front face is at about (-1169.7, -110)); yaw faces out, south
    {kind: 'stoneLion', x: -1173.5, z: -108.3, yaw: -95, note: 'gate'},
    {kind: 'stoneLion', x: -1166.8, z: -107.7, yaw: -95, mirror: true, note: 'gate'},
    // the dark three-tier pagoda censer on its slab, no bells (local_01)
    {kind: 'pagodaCenser', name: 'censer', x: -1179, z: -106.5, yaw: -90, scale: 1.3, note: 'temple'},
    // bonsai on stone stands in front of the relief wall
    {kind: 'bonsai', x: -1166.1, z: -100, yaw: 180},
    {kind: 'bonsai', x: -1166.1, z: -93.5, yaw: 180},
    {kind: 'bonsai', x: -1166.1, z: -87, yaw: 180},
    // tall rust-brown conifers behind the west wall (local_01, web_06)
    {kind: 'conifer', x: -1180.5, z: -116.5, h: 15, yaw: 0},
    {kind: 'conifer', x: -1184.5, z: -113.5, h: 11, yaw: 40},
    {kind: 'conifer', x: -1176.5, z: -121, h: 13, yaw: 90},
  ],

  fences: [
    // the relief wall along the east edge, walked from south to north so its carved face looks west over the plaza
    {kind: 'reliefWall', path: [[-1164.5, -78], [-1164.5, -110]]},
  ],

  // incense smoke rising from the censer
  effects: {smoke: [{prop: 'censer'}]},
};

// 东崖禅寺: the plaza south of the red pavilion and what stands on it. Evidence: build/showcase/ref/dongya/dossier.md and its photos
// (L01 = local_01_bell_pavilion_stairs_2017, L02 = local_02_yunfang_pavilion, W02 = web_02_lotus_sculpture_plaza, W07 = web_07_ribbon_railing_walk).
// The pavilion, its stair and lions, and the two stone plaza terraces are built in site/temples/dongya.js (the terrain falls steeply to the
// west, so the plaza is flat stone cut into it); the props that stand on those terraces take their heights from there: the stair-foot
// forecourt and the lower plaza are courts (kit.court): props and fences there take their heights from the court, no y given.
//
// What each thing is based on, and what is only approximate:
//   飞弘桥 stele     L01: a tall block of grey granite with a black panel and three red characters, on a stone base, at the stair's foot to the
//                    west of the west lion, its face to the south. W02 shows the same stele beside the stair. Its exact spot is read off L01.
//   lotus sculpture  W02: a lotus of white petals with red tips on rough rocks at the plaza's west edge, left of the stele. Spot estimated.
//   red-cloth fence  W02: red cloth wound round a grey rail along the plaza's east edge, with a viewing telescope on a tripod (not drawn: no prop).
//                    It runs along the east edge of both terraces, which is where the satellite image shows the plaza ending.
//   padlock chain rail  L01 right edge: grey panels edged in red with a chain of brass padlocks, east of the stair's foot.
//   ribbon rail      W07: the walkway south of the plaza has a rail wound with red ribbons. W07 does not say where along the walk it was
//                    taken: 14 m of it are drawn on the downhill side of the mapped path just south of the plaza, an estimate.
//   black tiered censer  W05 and L02 (left): a dark three-storey tower with flared roofs, lit inside, with incense smoke. L02 shows it north of
//                    the pavilion beside the yellow hall; W05 puts it by the small yellow gate hall, whose place is unknown, so the spot
//                    here (between the pavilion and the hall block) is an estimate from L02 only.
// Not drawn because the dossier does not place them: the pair of stone lanterns at the small yellow gate hall (W05), the red lanterns at that
// hall and in the alley (W05, W06), laundry by the boulder (L01), the telescope, the water tank at the walkway's top (W07).
// yaw: 0 faces east, -90 faces south. props and fences on the plaza courts get no y: the kit reads the court level.
export const dongya = {
  id: 'dongya',
  centre: [-808, 366],   // between the pavilion and the plaza (the distance cut-off is measured from here)
  // Each sentence is a source sentence of 东崖禅寺 in site/data/geodata.json (its 史料 story), quoted in the comment beside it.
  notes: {
    // "清代，东崖寺与祇园寺、甘露寺、百岁宫一起形成九华山四大丛林。"
    temple: {title: '东崖禅寺', text: '清代，东崖寺与祇园寺、甘露寺、百岁宫一起形成九华山四大丛林。'},
    // "民国时期东崖寺方丈容虚于 1929—1934 年倡议并主办“江南九华山佛学院”，为佛教界培养了一批僧伽人才。"
    college: {title: '东崖寺', text: '民国时期东崖寺方丈容虚于 1929—1934 年倡议并主办“江南九华山佛学院”，为佛教界培养了一批僧伽人才。'},
  },
  // the pavilion and, behind it, the hall block (x -811..-796, z 314..346)
  picks: [
    {x: -808, z: 357, up: 6, r: 5, note: 'temple'},
    {x: -803.5, z: 330, up: 5, r: 9, note: 'college'},
  ],
  paving: [],
  props: [
    // the stele 飞弘桥 (L01): west of the west lion, facing south, on the forecourt
    {kind: 'redStele', x: -813.6, z: 367.3, yaw: -90, scale: 1.3, color: '#c7352b'},
    // the lotus sculpture on its rocks at the forecourt's west edge (W02)
    {kind: 'lotusSculpture', x: -815, z: 371.4, yaw: 0},
    // the black tiered censer north of the pavilion (L02, left)
    {kind: 'blackCenser', x: -806, z: 349.4, yaw: -90, scale: 1.25, name: 'censer'},
  ],
  fences: [
    // the chain rail east of the stair's foot, its panels to the plaza (L01, right)
    {kind: 'chainRail', path: [[-804, 366.7], [-800.8, 366.7]], face: 'right'},
    // the red-cloth fence along the plaza's east edge, forecourt then lower plaza (W02)
    {kind: 'redClothFence', path: [[-800.9, 367.8], [-800.9, 373.2]], face: 'right'},
    {kind: 'redClothFence', path: [[-800.9, 374.7], [-800.9, 384.5]], face: 'right'},
    // the ribbon rail on the downhill side of the walk south of the plaza (W07; position estimated)
    {kind: 'redClothFence', path: [[-806.3, 391], [-807.6, 405]]},
  ],
  effects: {
    smoke: [{x: -806, z: 349.4, y: 4.5, scale: 1}],
  },
};

// 回香阁: footprints put on their roofs, roof and wall colours, and the 华严宝殿. Evidence: build/showcase/ref/huixiangge/dossier.md
// (satellite z/satellite_outlines.png at 0.091 m/px; web_01 华严宝殿 front, web_02 yellow hall, web_03 white gate; r3 text for sizes).
// Left out on purpose (unknown): the bronze skirt eave over the hall's front, the censers, the white gate, which hall is 山门殿.
export const name = '回香阁';

const HALL = [[-945.5, 679.1], [-928.9, 691.9], [-940.5, 706.9], [-957.1, 694.1]];

export const corrections = {
 moveBuildings: {
  'osm-way-609561172': {ring: HALL, why: 'sat z/outlines: the orange 重檐 roof spans (-945.5,679) (-929,692) (-940.5,707) (-957,694); the outline was 6 m east of it'},
  'osm-way-609561170': {ring: [[-959.9, 703.6], [-950.1, 711.2], [-957.7, 721.0], [-967.5, 713.4]], why: 'sat z/outlines: the small orange roof is centred (-959,712), the outline was 5 m east'},
  'osm-way-609561171': {ring: [[-971.6, 651.4], [-949.0, 671.0], [-963.4, 687.6], [-986.0, 668.0]], why: 'sat z/outlines: the grey-tile range covers (-972,651) (-949,671) (-963,688) (-986,668), the outline covered only its east part'}},
 restyle: {
  'osm-way-609561170': {wallColor: '#E8B52E', roofColor: '#B4552F', why: 'sat: orange-brown roof; web_02 (same article) yellow walls, orange tile. Identity of the hall is not confirmed'},
  'osm-way-609561171': {wallColor: '#F0EEE8', roofColor: '#4F5659', levels: 2, why: 'sat: dark grey tile; web_03: white walls, grey tile, red columns, two storeys'}},
 claims: [{id: 'osm-way-609561172', why: 'built by hand in build(): the 重檐 华严宝殿 of web_01'}],
 modelNotes: {'回香阁': '华严宝殿（重檐、橙褐瓦、红柱、深色格窗上层、「華嚴寶殿」匾）按实拍照片和卫星屋顶复原，尺寸取方志记载的 21×19 米；殿前青铜裙檐、香炉、白墙山门未建。东南小殿按屋顶颜色涂成黄墙橙瓦，具体是哪座殿未核实；西北灰瓦白墙楼群只确定了屋顶范围。'}};

export function build(kit) {
 const c = [-943, 693];
 // web_01: two eaves, orange-brown tile, red columns all round, dark lattice upper storey, plaque 華嚴寶殿 gold on black; sat: faces SW
 kit.hall({at: c, facing: 217.5, width: 21, depth: 19, eaves: 2, porch: 'gallery', wallColor: 'templeYellow', roofColor: '#B4552F', roof: 'xieshan', upperLattice: '#4a2a22', soffit: '#3a2a22',
  plaques: [{text: '華嚴寶殿', field: '#2a1e16'}], label: '华严宝殿'});
}

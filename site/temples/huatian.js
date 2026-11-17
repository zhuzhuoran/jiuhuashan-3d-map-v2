// 华天禅寺: data corrections only. Evidence: build/showcase/ref/huatian/dossier.md (local_01, web_01, web_02, satellite grid).
// Shown: a walled compound whose halls have WHITE plastered walls, dark grey tile with a blue-green eave band, red columns and white stone
// balustrades (web_02 念佛禅院 front; web_01 gate terrace with white walls). The mapped footprints inside the compound wall (x -1415..-1330,
// z -402..-352 in the satellite image) were drawn as terracotta / blue houses; they are redrawn as temple buildings in white with dark roofs.
// NOT built (position unknown): the gate on its granite terrace with the stone stupa lantern and two flagpoles (web_01), the black censer
// before the 念佛禅院 (local_01), the long white wall with big painted characters (web_01).
export const name = '华天禅寺';

const WHITE = '#F6F2E8', DARK = '#3D4141';
const why = 'web_01, web_02: white walls, dark grey tile, red columns; footprint lies inside the walled compound of sat_outlines';
const temple = {style: 'temple', kind: 'temple', wallColor: WHITE, roofColor: DARK, levels: 2, wallHeight: 6.6, why: why + '; web_01, web_02 show two-storey white buildings'};

export const corrections = {
  claims: [
    {id: 'osm-way-609986537', why: 'inferred position (likely): drawn by build(): the 念佛禅院 hall (web_02, local_01) on the central roof, facing west onto the paved yard (satellite; censer-like object in the yard)'},
  ],
  restyle: {
    'osm-way-609986536': {...temple},
    'osm-way-609986538': {...temple},
    'osm-way-609986539': {...temple},
    'overture-f94ceb3b-c15f-4a6d-8d90-6bbacd9c8243': {...temple},
    'overture-280ae66d-acd9-437b-bea1-275d276bcc26': {...temple},
    'overture-604e1fc5-6098-4331-9439-f13d3d2c4ae3': {...temple},
    'overture-3f3670fe-a3c1-410b-94cc-d98fdd78fbaf': {...temple},
  },
  modelNotes: {
    '华天禅寺': '念佛禅院按实拍照片建出：两层、白墙、红柱、深色花窗、青绿色檐下彩带、深灰瓦，匾额“念佛禅院”“法喜充满”；位置由卫星图推断为院内中间那栋、正面朝西对着铺石院子。山门（白墙、深灰瓦、“华天禅寺”匾）放在西侧围墙边，位置较不确定。院内其他房子按照片改为两层白墙深灰瓦，轮廓来自地图数据。门前石阶、石塔、写大字的白墙和黑色香炉没有建。',
  },
};

// POSITION (inferred, see dossier): the 念佛禅院 two-storey hall is the central roof osm-way-609986537; its front looks WEST (265 deg) onto the paved
// yard that is the only open court of the compound and holds a censer-sized object (satellite), and the ground falls to the west (kit ground heights),
// toward the road. The gate (web_01) is inferred on the compound's west wall at (-1408.5, -379.5), where a small roof sits on the wall line; confidence
// lower (possible to likely): a gate on the road side fits the slope, the stair in web_01 rises toward it.
export function build(kit) {
  kit.hall({footprint: 'osm-way-609986537', facing: 265, eaves: 2, height: 9.6, porch: 'front', wallColor: '#F6F2E8', columns: '#b8332a', beam: '#2f6f6c',
    upperWall: 'lattice', roof: 'xieshan', roofColor: '#5f5a55', podium: .9, podiumFace: 'stone',
    doors: {count: 3, shape: 'rect', width: 1.7, height: 3.5, color: '#3a2a24', lattice: true},
    plaques: [{text: '念佛禅院', field: '#8a1f1a', ink: '#f2d070', width: 3.4},
              {text: '法喜充满', field: '#8a1f1a', ink: '#f2d070', width: 2.4, y: 3.5}], label: '华天禅寺'});
  kit.gateTower({at: [-1408.5, -379.5], facing: 270, width: 7, depth: 3.6, storeys: 1, storeyHeight: 4.6, roofs: 1, towerWidth: 7, projection: .1,
    wallColor: '#F6F2E8', roofColor: '#3D4141', wingRoofColor: '#3D4141', stepGables: true, doors: 1, doorWidth: 2.2, doorHeight: 3.3, doorColor: '#7a2a22',
    plaque: {text: '华天禅寺', field: '#8a1f1a', ink: '#f2d070', width: 2.6}});
}

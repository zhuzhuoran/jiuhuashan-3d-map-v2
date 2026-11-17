// 聚龙禅寺. Evidence and reasoning: build/showcase/ref/julong/dossier.md (§Position).
// Layout inferred from the satellite image (confidence LIKELY): a courtyard compound rotated ~27 deg. The big rust-roofed block osm-way-609980754 is
// the hall at the north side (story: 殿坐北朝南; the pale paved yard lies directly south of it; its roof is the only large one around the yard);
// the small orange-roofed block with the place pin, osm-way-609980753, is the south range whose SE face runs along a lane (satellite) and carries
// the yellow street front with the arched door (web_01: street running along the front, stone lions at the door).
//   hall   dark-red timber front with two-storey-high red columns, glazed lattice windows, blue-green eave band, plaque 聚龍禪寺 (local_01, web_02).
//          Roof colour is NOT photographed: terracotta from the satellite roof.
//   front  ochre plaster, white-framed arched door, plaque 聚龙禅寺 (web_01), grey tile.
export const name = '聚龙禅寺';

const why0 = 'inferred position (likely): ';

export const corrections = {
  claims: [
    {id: 'osm-way-609980754', why: why0 + 'drawn by build(): the dark-red hall (local_01) on the large roof north of the yard, facing the yard (south-east, 155 deg)'},
    {id: 'osm-way-609980753', why: why0 + 'drawn by build(): the yellow street front with the arched door (web_01); the pin sits on it; its SE face meets the lane'},
  ],
  modelNotes: {
    '聚龙禅寺': '大殿（深红木构、红柱、青绿色檐下彩带、匾额“聚龍禪寺”）按照片复原，位置由卫星图推断：院落北侧最大的屋顶，朝南偏东；屋瓦颜色照片里看不到，按卫星图取陶红色。寺门（赭黄抹灰、白框拱门、“聚龙禅寺”匾）放在带标注点的那一栋、朝向小巷一侧，位置为推断，尺寸为估计。',
  },
};

export function build(kit) {
  kit.hall({footprint: 'osm-way-609980754', facing: 155, eaves: 1, height: 9.4, porch: 'front', wallColor: '#6b2a24', columns: '#b8332a', beam: '#2f6f6c',
    roof: 'xieshan', roofColor: '#8A4B35', podium: .8, doors: {count: 3, shape: 'rect', width: 1.6, height: 3.6, color: '#4a2a22', lattice: true},
    plaque: {text: '聚龍禪寺', field: '#1d2b22', ink: '#f2d070', width: 3.6, y: 6.4}, label: '聚龙禅寺'});
  kit.gateTower({footprint: 'osm-way-609980753', facing: 152, width: 13, depth: 9.5, storeys: 2, storeyHeight: 3.3, roofs: 1, towerWidth: 3.4, projection: .1,
    wallColor: '#E0A92E', roofColor: '#6A6F72', wingRoofColor: '#6A6F72', stepGables: false, doors: 1, doorWidth: 2.1, doorHeight: 3.3, doorColor: '#5a2a2a', doorFrame: '#efe9dc',
    plaque: {text: '聚龙禅寺', field: '#ece4d0', ink: '#3a2a1a', width: 2.8, y: 5.0}});
}

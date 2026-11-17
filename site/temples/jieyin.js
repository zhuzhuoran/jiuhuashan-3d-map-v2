// 接引庵: data corrections only. Evidence: build/showcase/ref/jieyin/dossier.md (satellite close-up, geodata story).
// No photo of this nunnery could be confirmed (no plaque read, no caption naming it), so nothing is hand-built: the outline is put on
// its roof and the colours follow the satellite image. What the satellite shows (0.064 m/px close-up, x -820..-806, z 1080..1100): a
// dark-grey tile roof in an L, with pale-yellow plastered wall tops forming a yard on its east and south sides.
export const name = '接引庵';

export const corrections = {
  moveBuildings: {
    'osm-way-609994687': {ring: [[-815.9, 1080.0], [-806.0, 1080.0], [-806.0, 1099.6], [-820.3, 1099.6], [-820.3, 1089.5], [-815.9, 1089.5]],
      why: 'sat close-up: the grey roof is an L, x -820.3..-806, z 1080..1099.6; the mapped outline ran 7 m south over the path and the stream bank and 2 m east of the roof'},
  },
  restyle: {
    'osm-way-609994687': {wallColor: '#D8A035', roofColor: '#5F5A55', levels: 1, hip: false,
      why: 'sat close-up: dark-grey tile roof, pale-yellow wall tops along its east and south sides; the story says 四开间平房 (a one-storey bungalow)'},
  },
  modelNotes: {
    '接引庵': '只做了位置和颜色的修正：屋顶轮廓按卫星影像放回灰瓦屋顶上，墙按卫星影像里的淡黄色墙头画成赭黄，按文字记载画成单层平房。没有找到能确认就是接引庵的照片，门、院子、菜地和花圃都没有画。',
  },
};

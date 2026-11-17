// 法华寺: data corrections and hand-built structures. Evidence: build/showcase/ref/fahua/dossier.md (photos, satellite grid).
// Fill in from the dossier; the contract (every field and builder) is the comment at the top of ./index.js.
export const name = '法华寺';

// Evidence (build/showcase/ref/fahua/): local_01 = web_01 (same photo) and web_02: the 山门 of 法华寺 has saturated yellow plaster walls with a
// grey tile roof over the door; the plaque 法华寺 is painted on the wall. satellite_outlines.png: the mapped outlines near the pin sit 6-10 m
// east of the brown-tile roofs. The gate itself is not built: no photo or image shows where it stands.
export const corrections = {
 moveBuildings: {
  'osm-way-609898147': {by: [-7, 0], why: 'satellite_outlines: the brown-tile roofs around the 法华寺 pin lie 6-8 m west of the mapped outlines (x -1160..-1143)'},
  'osm-way-609898150': {by: [-7, 0], why: 'satellite_outlines: same 6-8 m eastward offset of the outline against the roof beside the pin'},
  'osm-way-609898146': {by: [-7, 0], why: 'satellite_outlines: same 6-8 m eastward offset of the outline against the roof north of the pin'}},
 restyle: {
  'osm-way-609898147': {wallColor: '#D8A035', roofColor: '#7A6C60', style: 'temple', why: 'local_01, web_02: 法华寺 walls are yellow ochre plaster under grey-brown tile; this is the outline the pin sits on'},
  'osm-way-609898150': {wallColor: '#D8A035', roofColor: '#7A6C60', style: 'temple', why: 'local_01, web_02: yellow walls and grey-brown tile; the small outline beside the pin, taken as part of the same yard'},
  'osm-way-609898146': {wallColor: '#D8A035', roofColor: '#7A6C60', style: 'temple', why: 'local_01, web_02: yellow walls and grey-brown tile; the outline just north of the pin, taken as part of the same yard (unconfirmed)'}},
 modelNotes: {'法华寺': '只做了颜色和位置：照片里的山门是黄色粉墙、灰瓦；卫星影像显示原轮廓偏东 6–8 米，已移到屋顶上。山门、石狮和香炉在照片里能看到，但没有位置依据，未建；哪几栋属于法华寺为推测。'}};

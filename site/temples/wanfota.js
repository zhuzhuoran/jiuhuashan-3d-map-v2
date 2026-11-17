// 万佛塔: the bronze pagoda rebuilt with kit.pagoda in place of app.js's seven gold cylinders. Evidence: build/showcase/ref/wanfota/dossier.md.
// Photos there: L01 = local_01_commons2008 (front, 2008), W01 aerial from the south (vjshi), W02 straight down (drone), W03 night (huitu, 2022),
// W04 day front (huitu, 2022), W06 drone across the forest; owner = shenguang/owner_5 (2026-11-17 17:16, the tower small on the ridge, lit).
// Built from them: 8 sides, 7 storeys, 33 m (official figures, geodata); the ground storey inside a veranda (副阶) of 16 columns under its own
// skirt roof with a raised porch gable over the front stair (L01, W02); a railed balcony on each of the six upper storeys and an upturned
// eight-sided eave over each (L01, W03, W04); weathered bronze body, darker grey-bronze eaves (L01, W01, W02, W06); a ring-and-gourd finial
// (L01, W02); lit at dusk (W03, owner). Approximate: the radii and storey heights (read off L01 and the 9.6 m OSM outline, no plan), the
// facing (toward the long, open south part of the plaza, where W03 / W04 show the broad paved forecourt), the openings on every face.
export const name = '万佛塔';
const PAGODA = 'osm-way-609561169';

export const corrections = {
 dropLandmarks: [{key: 'wanfo-pagoda', why: 'L01 (2008), W03/W04 (2022), W02: dark bronze, railed balconies, a columned veranda with a skirt roof and upturned eight-sided eaves; the old model was seven gold cylinders with flat cone brims'}],
 claims: [{id: PAGODA, why: 'drawn by build(): the pagoda; the OSM octagon (r about 9.6 m) is the outline of its veranda roof (satellite_outlines)'}],
 modelNotes: {'万佛塔': '按官方资料（八面七层、高 33 米）和 2008、2022 年的实拍照片、航拍及卫星影像重建：底层外围一圈十六根柱子的回廊（副阶），上覆一圈裙檐，正面台阶上方有一个凸出的小歇山门檐；上面六层每层有一圈带栏杆的平座，每层一道八角翘檐；塔身是风化的深青铜色，檐面颜色更深；塔顶是相轮加葫芦的塔刹；傍晚亮灯。各层直径、层高按照片和地图轮廓估计，没有实测图；塔门朝向按塔前广场的方向推定（朝南偏东），每一面都画了门窗，实际哪几面开门未核实。塔前香炉、香亭等陈设位置未查实，没有摆放。'}};

export function build(kit) {
 kit.pagoda({footprint: PAGODA, facing: 155, sides: 8, storeys: 7, height: 33, radius: 4.6, taper: .78,
  veranda: {radius: 7.8, eave: 9.4, height: 4.2}, podium: 1.2, podiumRadius: 9.0,
  bodyColor: '#9a8452', eaveColor: '#77756b', railColor: '#a48e5a', trimColor: '#6a5a3c', upturn: 1.25, finial: {color: '#9a8452'},
  lit: true, skyline: true, label: '万佛塔'});
}

// 九莲精舍: footprint fixes only. Evidence: build/showcase/ref/jiulian/dossier.md. No photo of the exterior was found, so no walls or roofs are restyled.
export const name = '九莲精舍';

// a rectangle centred on (cx, cz), `len` long along the bearing-0.11 axis the roofprint already uses, `wid` wide
const rect = (cx, cz, len, wid) => {
  const u = [-0.11, 0.994], v = [0.994, 0.11], h = (a, b) => [+(cx + u[0] * a + v[0] * b).toFixed(2), +(cz + u[1] * a + v[1] * b).toFixed(2)];
  return [h(-len / 2, -wid / 2), h(-len / 2, wid / 2), h(len / 2, wid / 2), h(len / 2, -wid / 2)];
};

export const corrections = {
  moveBuildings: {
    'overture-88dd7009-da15-4fdb-8a20-a13130e63201': {ring: rect(-540.1, 1390.7, 30.5, 14), why: 'sat_plain 0.16 m/px: the long brown roof spans x -547.6..-533.3, z 1375..1409 (14 x 30 m, about the 400 m2 hall of the guide); the roofprint (27 x 12) sat 2 m east and short'},
    'osm-way-609996643': {to: [-561, 1382.5], why: 'sat_plain: the grey roof next to it spans x -568..-554, z 1376.6..1388.5; this footprint sat 6 m east of it on the yard'},
  },
  modelNotes: {'九莲精舍': '按卫星影像把大殿的长屋顶（约 14 × 30 米）和旁边灰顶房子放回屋顶位置；没有找到可靠的外观照片，墙和瓦的颜色沿用通用画法。玉佛殿的确切位置（是长屋顶还是旁边的灰顶房）没有资料，没有画。'},
};

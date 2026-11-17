// 吉祥寺: three footprints the data lacks. Evidence: build/showcase/ref/jixiang/dossier.md (photos, satellite grid).
// The mapped data has no building at all here, although the satellite shows three roofs at the pin (84.9, 1335): a dark grey-tile roof
// 12 x 16 m (x 74..88, z 1312..1332), a dark slate roof 9 x 14 m east of it (x 85..97, z 1321..1336) and a brown-grey roof 12 x 9 m
// (x 103..117, z 1315..1326), with a pale flat roof between the first two and a blue tarp to the south (not drawn). Walls are pale
// yellow: the only photo of the temple itself (web_1/09 and web_3/02, both from the 百度百科 吉祥寺 page) is a yellow-washed front with
// a stone door frame, a black board 吉祥寺, a red column and a barred arched window. Which of the roofs that front belongs to, and which way
// it looks, is not known (default south, down the slope); the roofs are drawn as plain low halls, nothing is hand-built.
export const name = '吉祥寺';

const WALL = '#E6BF55', ROOF = '#5F5A55';

export const corrections = {
  addBuildings: [
    {id: 'temple-jixiang-west', ring: [[78, 1312], [87.5, 1318], [80, 1332.5], [73.6, 1325.5]], levels: 1, hip: false, wallColor: WALL, roofColor: ROOF,
      why: 'sat_zoom (0.055 m/px): a dark grey-tile roof at x 73..88, z 1312..1333; no building in the data; yellow walls from web_1/09'},
    {id: 'temple-jixiang-centre', ring: [[88.6, 1321], [96, 1325], [90.5, 1336], [84, 1331]], levels: 1, hip: false, wallColor: WALL, roofColor: ROOF,
      why: 'sat_zoom: a dark slate roof at x 84..96, z 1321..1336 beside the 吉祥寺 pin; yellow walls from web_1/09'},
    {id: 'temple-jixiang-east', ring: [[104, 1317], [116, 1315], [117, 1324], [106, 1326]], levels: 1, hip: false, wallColor: WALL, roofColor: '#6e5646',
      why: 'sat_zoom: a brown-grey roof with an orange patch at x 103..117, z 1315..1326; role unknown, drawn like its neighbours'},
  ],
  modelNotes: {
    '吉祥寺': '地图数据里原来没有这里的建筑；按卫星影像上的三处灰瓦屋顶补了三座矮殿，墙色取自唯一一张寺门实拍（浅黄墙、石门框、“吉祥寺”黑底匾）。哪一座是正殿、门朝哪边都没有资料，朝向按顺坡向南估计，也没有画殿内和院内陈设。',
  },
};

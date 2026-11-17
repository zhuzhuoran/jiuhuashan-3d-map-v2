// 海慧寺: colours of the two roofs at the pin only. Evidence: build/showcase/ref/haihui/dossier.md (local_01, web_01..03).
export const name = '海慧寺';

const WALL = '#b3a994', ROOF = '#5f5750';

export const corrections = {
  restyle: {
    'overture-6e50c2e1-7423-44ed-aa87-9842b8e3ef49': {wallColor: WALL, roofColor: ROOF, horseHead: false, why: 'local_01, web_01: the 海慧寺 front is a grey cobble-set stone wall under old dark tile, no white plaster; this roofprint is at the pin'},
    'overture-42578537-3227-4688-bfbd-661a70efa93f': {wallColor: WALL, roofColor: ROOF, horseHead: false, why: 'web_02, web_03: stone walls and weathered dark tile in the same cluster, 9 m west of the pin'},
  },
  modelNotes: {'海慧寺': '只改了牌匾处两座房子的颜色：墙是灰褐色的卵石嵌砌石墙，瓦是旧的深色瓦，依据一张门口实拍（2011 年）和网上几张同寺照片。这一片屋顶挤在坡上，哪几座属于海慧寺没有资料，位置和形状沿用原数据。'},
};

// 招隐寺: data corrections only. Evidence: build/showcase/ref/zhaoyin/dossier.md (satellite close-up 0.09 m/px; no usable photo found).
// Nothing is hand-built: no photo of the buildings exists in the repo or was confirmed on the web. Close-up read: x 1000 at px 165,
// z 1920 at py 215, 11 px/m.
export const name = '招隐寺';

export const corrections = {
  moveBuildings: {
    'overture-8ed9b372-788f-4e38-a3af-968182c9e3fb': {by: [3.2, -0.7], why: 'sat close-up: the red roof spans x 1009..1019, z 1928..1940; the machine outline sat 3 m west of it (dossier §2)'},
    'overture-20286b1e-5240-4ade-8fa9-bcdf27fdbbc7': {by: [2, -2.5], why: 'sat close-up: the pale-roofed building is centred near (1019, 1944.5); the machine outline sat 2-3 m south-west (dossier §2)'},
  },
  restyle: {
    'overture-8ed9b372-788f-4e38-a3af-968182c9e3fb': {roofColor: '#A8412C', style: 'temple', kind: 'temple', why: 'sat close-up: bright red roof (sheet or red tile) at the north-west end of the compound (dossier §2)'},
  },
  addBuildings: [
    {id: 'temple-zhaoyin-white-roof', ring: [[1064.2, 1967], [1073.8, 1967], [1073.8, 1976.4], [1064.2, 1976.4]], facing: 225, levels: 1, hip: false, roofColor: '#D9D9D4',
      why: 'sat close-up: a white-roofed building about 9 x 10 m at x 1064..1074, z 1966..1977, north of the blue-roofed one, with no footprint in the data (dossier §2)'},
  ],
  modelNotes: {
    '招隐寺': '只依卫星影像把房顶轮廓放回真实屋顶位置：西北端红色屋顶，东南角一座白色屋顶；没有找到可核验的实拍照片，殿堂的朝向、墙色和院内陈设都没有画，为估计的简化体块。',
  },
};

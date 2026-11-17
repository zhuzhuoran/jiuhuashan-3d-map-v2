// 九华山真如庵: data corrections only. Evidence: build/showcase/ref/zhenru/dossier.md (satellite close-up 0.09 m/px; no usable photo found).
// Nothing is hand-built: no photo of the buildings exists in the repo or was confirmed on the web, so only the footprints are put on the
// roofs that show in the imagery. Roof outlines below are read off the 0.09 m/px close-up (x 920 at px 475, z 1840 at py 330, 11 px/m).
export const name = '九华山真如庵';

export const corrections = {
  moveBuildings: {
    'overture-efcdcee1-cdbc-46c0-9d87-c34bcfc2be47': {by: [0.5, -3.5], why: 'sat close-up: the long brown-tile roof is x 921.4..931.9, z 1851..1880.5; the machine outline sat 3 m south of it (dossier §2)'},
    'overture-876336e3-7d49-44fa-aec6-e5facaf2567e': {ring: [[921.4, 1846], [928.2, 1846], [928.2, 1851.2], [921.4, 1851.2]], why: 'sat close-up: only the dark roof at the south end is a building; the rest of the outline (z 1832..1846) lies on a pale path and ruined walls (dossier §2)'},
  },
  restyle: {
    'overture-efcdcee1-cdbc-46c0-9d87-c34bcfc2be47': {roofColor: '#8C6A3E', style: 'temple', kind: 'temple', why: 'sat close-up: the long hall roof is rust-brown tile, not the grey of the default (dossier §2)'},
    'overture-876336e3-7d49-44fa-aec6-e5facaf2567e': {roofColor: '#3D4141', style: 'temple', kind: 'temple', why: 'sat close-up: dark blue-grey roof at the north end of the courtyard (dossier §2)'},
  },
  addBuildings: [
    {id: 'temple-zhenru-north-range', ring: [[928.4, 1846.2], [941.4, 1846.2], [941.4, 1850.8], [928.4, 1850.8]], facing: 180, levels: 1, hip: false, roofColor: '#3D4141',
      why: 'sat close-up: a second dark roof, x 928..941, z 1846..1851, in line with the first along the north edge of the courtyard'},
    {id: 'temple-zhenru-south-low', ring: [[945.2, 1890.0], [957.4, 1886.2], [959.0, 1891.0], [946.8, 1894.8]], facing: 190, levels: 1, hip: false, roofColor: '#3D4141',
      why: 'sat close-up: a dark blue-green roof about 13 x 5 m at x 945..959, z 1886..1895, south-east of the courtyard'},
  ],
  modelNotes: {
    '九华山真如庵': '只依卫星影像把房顶轮廓放回真实屋顶位置：中间一座长殿（褐色瓦），北端两段深色瓦房，院东南一座深色瓦房；没有找到可核验的实拍照片，殿的朝向、墙色、门窗和院内陈设都没有画，为估计的简化体块。',
  },
};

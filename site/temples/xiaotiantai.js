// 小天台: data corrections only. Evidence: build/showcase/ref/xiaotiantai/dossier.md.
// Confirmed by its plaque 小天臺 (web_d/04, web_d/10) and the catalog photo: a three-storey deep-yellow block with small hooded windows,
// a stone door frame and a flight of grey stone stairs with a pair of dark stone lions. WHICH footprint it is, is not known: the owner
// circled "two houses east of 圆觉精舍" on a screenshot (the pin), the satellite roofs there are small and brown, and the facade photos have
// no geo-tag. So only colours are changed, on the two footprints that lie on real roofs next to the circled spot; nothing is built.
export const name = '小天台';

const OCHRE = '#D8A035', TILE = '#3D4141';
export const corrections = {
  dropBuildings: [{id: 'overture-d917129d-1f8b-40a3-839b-fe153573649b', why: 'ml_roofprint 31 x 6 m on the road strip and forest edge east of it (satellite_plain x -1929..-1918, z 951..980): no roof under it'}],
  restyle: {
    'overture-33c1cadf-99da-4a84-ac19-3dea79b2b90f': {style: 'temple', kind: 'temple', wallColor: OCHRE, roofColor: TILE, levels: 3, wallHeight: 10, roofRise: 2.4, hip: false, lattice: false,
      why: 'web_d/04, web_d/10: the 小天台 facade is deep yellow; this roof (satellite x -1938..-1923, z 928..939) is east of 圆觉精舍 as the owner circled. Which house is unconfirmed'},
    'overture-e18948f3-e540-4452-aacb-82c69c080824': {style: 'temple', kind: 'temple', wallColor: OCHRE, roofColor: TILE, levels: 3, wallHeight: 10, roofRise: 2.4, hip: false, lattice: false,
      why: 'web_d/04, web_d/10: yellow facade; a real roof at x -1954..-1942, z 941..952 next to the circled spot. Which house is unconfirmed'}},
  modelNotes: {'小天台':
    '实拍照片（门额「小天台」）显示它是三层深黄色墙面的房子，门前有灰色石阶和一对深色石狮。照片没有坐标，具体是哪两栋房子尚未确认，这里只把圈出区域旁两栋房屋的墙色改成黄色，没有新建。'}};

// 小天台: data corrections, and the long stone stair up from the road (the owner's photos, 2026-11-17). Evidence: build/showcase/ref/xiaotiantai/dossier.md.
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

// The stair from 莲花大道 up to 小天台 (the owner, 2026-11-17: "从马路到小天台的那个台阶你没做出来，这个也挺重要的", with two photos
// build/showcase/ref/xiaotiantai/owner_1_stair_from_road.jpg, owner_2_stair_foot_wide.jpg and a screenshot of where he stood,
// owner_3_my_position_on_map.png). The photos show one straight, steep flight of pale grey stone about 3 m wide rising from the outside
// of a road bend into the trees, a carved stone balustrade on both sides with a post every couple of metres, and a pair of grey stone
// lions on tall plinths at its foot; the temple's flag shows above the trees at its top.
// Position: his blue dot is on the road beside 准提庵停车场, i.e. at the hairpin whose apex is (-2025, 942) and points east at 小天台;
// the stair leaves the outside of that bend. The satellite image shows only forest canopy over it, so the line itself is NOT seen: it
// is drawn straight from the bend up to the foot of the yellow block next to the pin (the temple's flag stands above the stair's top
// in owner_2).
// Foot and top may each be several metres off; the number of steps and landings is not counted (two landings are assumed).
const FOOT = [-2023.2, 943.2], TOP = [-1957.5, 946.5];   // from the road's outer edge at the bend to just below the yellow block at x -1954..-1942
export function build(kit) {
  kit.stair({top: TOP, foot: FOOT, width: 3.2, riser: kit.lowPower ? .5 : .3, landings: 3, landingDepth: 1.8, footLanding: 1.2, topLanding: 2,
    cheeks: 'balustrade', railColor: '#cfcabd', railHeight: 1, lions: 'foot', lionPlinth: 1.3,
    colors: {flag: '#bdb7aa', edge: '#a8a295', riser: '#a39d90', tread: ['#c4beb1', '#b9b3a6', '#cbc5b8'], cheek: '#b3ad9f', plinth: '#8d887d', plinthCap: '#a39d90'}});
}

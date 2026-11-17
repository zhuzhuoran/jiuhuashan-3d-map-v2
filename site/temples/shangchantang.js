// 上禅堂: data corrections, the 金沙泉 / 滴水观音 pavilion. Evidence: build/showcase/ref/shangchantang/dossier.md.
// The complex runs along a 45 degree axis (satellite_plain, 0.18 m/px, crop x -1715..-1635, z 325..405). Its roofs are dark grey, its walls
// deep ochre with grey stone footings (local_01..03, web_a, web_b). Roof outlines below are read off that crop (+-3 m, rotated 45 degrees).
// 肉身宝殿's own footprints (x < -1750) are not touched; nothing here lies within 60 m of them.
export const name = '上禅堂';

// a rectangle of w x d m centred (cx, cz), turned by `deg` degrees (the first side runs at that bearing in x/z)
const rect = (cx, cz, w, d, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), pts = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]];
  return pts.map(([u, v]) => [+(cx + u * c - v * s).toFixed(2), +(cz + u * s + v * c).toFixed(2)]); };
const OCHRE = '#D8A035', TILE = '#3D4141';

export const corrections = {
  dropBuildings: [{id: 'overture-34f27195-fb7c-40a9-9b2e-e3894e037c75', why: 'ml_roofprint of 8 x 8 m on the pale 明瓦 skylight in the middle of the big roof (satellite crop); replaced by temple-shangchantang-main, the whole roof'}],
  addBuildings: [
    {id: 'temple-shangchantang-main', ring: rect(-1672.5, 361.5, 18, 16, 45), facing: 135, levels: 2, wallHeight: 9, roofRise: 3.2, hip: true, wallColor: OCHRE, roofColor: TILE, lattice: false,
      why: 'satellite crop: the central dark-grey roof with the pale skylight (大殿, two joined halls under one roof with a 天井 per the plan), centre about (-1672, 361), 45 deg axis'},
    {id: 'temple-shangchantang-nw', ring: rect(-1687.5, 341, 14.5, 14, 45), facing: 135, levels: 2, wallHeight: 8, roofRise: 3, hip: false, wallColor: OCHRE, roofColor: TILE, lattice: false,
      why: 'satellite crop: the dark-grey roof at the north-west end, centre about (-1687.5, 341)'},
    {id: 'temple-shangchantang-east', ring: rect(-1656.5, 355, 14, 11, 45), facing: 45, levels: 2, wallHeight: 8, roofRise: 2.8, hip: false, wallColor: OCHRE, roofColor: TILE, lattice: false,
      why: 'satellite crop: the dark-grey roof at the east end behind the yellow wall, centre about (-1656.5, 355)'}],
  restyle: {
    'overture-4a0599e1-e4d6-4087-970b-42ccbcaed98c': {style: 'temple', kind: 'temple', wallColor: OCHRE, roofColor: TILE, levels: 3, wallHeight: 10, roofRise: 3, hip: false, horseHead: false, lattice: false,
      why: 'sat roof (-1692, 374) dark grey; the plan says the guest block is three storeys, ochre-walled like the rest (local_01..03); the map drew a white 4-storey block'},
    'overture-43cd29d7-3f2b-419b-9026-fb93db7279a9': {style: 'temple', kind: 'temple', wallColor: OCHRE, roofColor: TILE, levels: 2, wallHeight: 8, roofRise: 2.6, hip: false, lattice: false,
      why: 'sat roof south of the skylight; ochre walls under dark tile as in local_01'}},
  claims: [],
  modelNotes: {'上禅堂':
    '按公开照片（2018 年 Wikimedia 及网友实拍）和卫星影像画成赭黄色墙面、深灰色瓦顶的民居式院落，西南角画了金沙泉·滴水观音亭。' +
    '各座房屋的屋顶范围是按卫星图估读的，误差约 3 米；山门（开在东山墙）、天井和石刻没有位置资料，暂未画出。'}};

export function build(kit) {
  // A small level court under the pavilion (local_03: it stands on a flat paved yard in front of the rock), so the slope does not show under it.
  const PX = -1699.5, PZ = 391.5;
  kit.court({polygon: [[PX - 4, PZ - 4], [PX + 4, PZ - 4], [PX + 4, PZ + 4], [PX - 4, PZ + 4]], y: kit.heightAt(PX, PZ - 3) + .4, paving: '#b3b0a6', wallColor: '#9d978a', pattern: 'coursed'});
  // 金沙泉 / 滴水观音 pavilion (local_03, web_a/06, web_d/04): two stacked upturned eaves in dark grey tile on four red columns, the plaque
  // 金沙泉 under the lower eave and 滴水观音 under the upper one, the spring rock inside. Position: the 金沙泉 pin; the turn is toward the
  // courtyard (the complex), estimated.
  kit.pavilion({at: [PX, PZ], toward: [-1675, 365], plan: 'square', size: 4.6, height: 3.3, tiers: 2, roofColor: 'darkTile', columns: '#a8302a', beam: '#3a5a52', drumColor: '#a8302a', drumHeight: 1.3, rail: false,
    podiumColor: '#cfc9b8', plaque: {text: '金沙泉', field: '#1a1715', ink: '#e0b24a', width: 1.9}, place: '金沙泉', label: '金沙泉'});
}

// 大觉禅寺: data corrections and hand-built structures. Evidence: build/showcase/ref/dajue/dossier.md.
// Built: the 大雄宝殿 only (kit.hall): two gold copper-tile eaves, red walls and columns, dark upper storey, white carved-stone podium
//   (web_01, web_02, web_03; plaque 大雄宝殿). Placed on the big gold/green roof at the south end of the compound in the satellite image
//   (centre about (-625, 1848), eave to eave about 42 x 35 m, ridge running about 40 deg, platform and stair on the NW side).
//   FACING 312 deg (north-west): the platform of the satellite image and the stair seen in web_02 are on that side. Confidence medium.
//   Size and height are read off the roof and the photos, not measured.
export const name = '大觉禅寺';

const HALL = {at: [-625, 1848], facing: 312, width: 36, depth: 28};

export const corrections = {
  dropBuildings: [
    {id: 'overture-b1d58f4f-a2fb-4ee7-ada8-c8aa3028dc2b', why: 'sat_plain: this machine roofprint (-622, 1859) lies on the south-east eave of the big gold-tile 大雄宝殿 roof; the hall is rebuilt there (web_01, web_02)'},
    {id: 'overture-4eb22aca-a8f9-4d8b-aac9-0078a9edad5c', why: 'sat_plain: a 4 x 3 m roofprint (-609, 1850) on the east corner of the same gold roof, a fragment of the hall roof'},
  ],
  claims: [],
  addBuildings: [
    {id: 'temple-dajue-bluehall', ring: [[-676.4, 1773.4], [-667.8, 1780.2], [-680, 1793.3], [-686.7, 1786.5]], facing: 130, roofColor: '#3f6fb5', levels: 1, wallHeight: 5.5,
      why: 'sat_plain: a 18 x 19 m building with a bright blue steel-sheet roof at (-677, 1783) next to the yard has no footprint in the data'},
  ],
  modelNotes: {'大觉禅寺': '只建了大雄宝殿：两层金色铜瓦屋檐、红色殿身、深色上层、白色石雕台基，按网上两张大殿照片和卫星影像建。大殿的朝向（朝西北）、大小和高度是估计的；寺里其他建筑、院子里的蓝顶棚房按卫星影像放，样子没有照片。'},
};

export function build(kit) {
  kit.hall({
    at: HALL.at, facing: HALL.facing, width: HALL.width, depth: HALL.depth, eaves: 2, height: 17, podium: 1.6, podiumFace: 'stone', podiumColor: '#e4e0d6', podiumCap: '#c9c5b8',
    stepWidth: 9, porch: 'gallery', galleryDepth: 2.4, columns: '#a8302a', wallColor: '#a8302a', upperWall: '#3d2a26', band: '#a8302a',
    roof: 'xieshan', roofColor: 'yellowGlaze', rise: 6.5, lift: 1.6, ornaments: !kit.lowPower, soffit: '#6e3a2c',
    doors: {count: 3, width: 3, height: 4.6, color: '#4a2a22'},
    plaque: {text: '大雄宝殿', field: '#2a1d1a', ink: '#c8302a', width: 5}, place: '大觉禅寺', label: '大觉禅寺',
  });
}

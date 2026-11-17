// 慧居寺: data corrections and the two red-roofed halls. Evidence: build/showcase/ref/huiju/dossier.md (photos, satellite grid).
// The contract (every field and builder) is the comment at the top of ./index.js.
//
// What is changed, and from what (everything else is left to the generic renderer on purpose):
//   gold-glaze halls  app.js drew the three big mapped footprints (osm-way-609775846 / -847 / -848) as yellow-glazed palace halls. The
//         photo local_01 (去哪儿, forecourt) and web_2/10 show a yellow-walled hall with a DARK grey-tile roof, and the satellite shows dark
//         grey-brown tile on exactly those three outlines, so they are restyled to dark tile and ochre walls. Their outlines sit right on
//         the roofs (sat_zoom), so they are not moved. -847 is trimmed where it ran under the south red roof.
//   two red roofs  the satellite shows two orange-red tile roofs with no outline at all: one 22 x 17 m at about (-66.6, 1319) (the south
//         one: the pins 古藏经楼 and 九天玄母圣殿 are on it, the 1997 藏经楼 stands "on the slope south of the main hall" in the official
//         guide) and one about 17 x 14 m at (-25.5, 1292) (the pin 慧居寺-兜率宫). Photos web_1/01, web_1/02, web_2/02 (寺庙信息网,
//         captioned 慧居寺) show a red-tile 重檐 hall with yellow walls and red columns on a cliff-edge podium; they are drawn as such. The
//         south one has two eaves (the photographed form); the east one a single eave (its form is not photographed).
//         FACING of both is a guess: toward the pale flagged yard between them (south hall 52 deg, east hall 240 deg). Confidence low.
//   north roof  a 21 x 19 m dark-grey roof at (-80, 1253) with no outline (韦驮宝殿 pin (-77, 1258) is on it): added as a plain hall with
//         lime-white walls (white walls with tile roofs on the zhihu 慧居寺 photos web_2/06, web_2/07), facing the yard.
//   blue shed  the 6 x 4 m machine footprint at (-100, 1267) sits on a 12 x 12 m blue sheet-metal roof; ring fitted to the roof.
//   dropped  osm-way-609775849 (outline on the empty flagged yard between the two red roofs) and osm-way-609775850 (outline on forest,
//         15 m south of the south red hall): sat_zoom shows no roof under either.
export const name = '慧居寺';

const rect = (cx, cz, w, d, facing) => {
  const a = facing * Math.PI / 180, f = [Math.sin(a), -Math.cos(a)], right = [f[1], -f[0]];
  const at = (lx, lz) => [+(cx + right[0] * lx + f[0] * lz).toFixed(2), +(cz + right[1] * lx + f[1] * lz).toFixed(2)];
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)];
};

const SOUTH = {at: [-66.6, 1319], facing: 52, width: 20, depth: 15};   // the 重檐 red hall (藏经楼 / 九天圣母殿 pins)
const EAST = {at: [-25.5, 1292], facing: 240, width: 16, depth: 12};   // the single-eave red hall (兜率宫 pin)
const DARK = '#5F5A55', OCHRE = '#E3A53A';

export const corrections = {
  // the flagged yard is flat in L01 and in the satellite (pale rectangle between the halls and the forest) while the hillside under it falls
  courts: [{id: 'huiju-yard', polygon: [[-62, 1258], [-50, 1254], [-28, 1274], [-29, 1286], [-44, 1292], [-56, 1281]], height: 0.3,
    why: 'local_01: a level flagstone yard; sat_zoom: pale yard x -62..-28, z 1254..1292 between the dark-roofed halls and the forest'}],
  dropBuildings: [
    {id: 'osm-way-609775849', why: 'sat_zoom: the outline lies on the pale flagged yard between the two red roofs, no roof under it (dossier §6)'},
    {id: 'osm-way-609775850', why: 'sat_plain: the outline at (-54, 1337) lies on forest south of the red hall, no roof there (dossier §6)'},
  ],
  moveBuildings: {
    'osm-way-609775847': {ring: [[-86.3, 1293.5], [-68.1, 1286.5], [-61.4, 1299], [-69.2, 1301.6], [-69, 1304], [-79, 1311], [-90, 1304]], why: 'sat_zoom: the brown-grey roof ends at the south red hall; the mapped outline ran 15 m under its roof (dossier §6)'},
    'overture-3dd4aff9-d570-45cc-aed7-ab6840069b6f': {ring: [[-106, 1263], [-94, 1263], [-94, 1276], [-106, 1276]], why: 'sat_zoom: the machine footprint is 6 x 4 m but the blue sheet-metal roof it sits on is about 12 x 13 m at x -106..-94, z 1263..1276'},
  },
  restyle: {
    'osm-way-609775846': {roofColor: DARK, wallColor: OCHRE, front: 1, why: 'local_01, web_2/10: yellow-walled hall with a dark grey-tile roof facing a flagged yard; sat_zoom: dark tile on this outline'},
    'osm-way-609775848': {roofColor: DARK, wallColor: OCHRE, front: 1, why: 'local_01, web_2/10: yellow wall and dark tile; sat_zoom: dark grey tile on this outline, the flagged yard lies to its north-east'},
    'osm-way-609775847': {roofColor: DARK, wallColor: OCHRE, why: 'sat_zoom: grey-brown tile like its neighbours; the wall colour is not photographed, ochre like the other halls round the yard'},
    'overture-3dd4aff9-d570-45cc-aed7-ab6840069b6f': {roofColor: '#5C7FA8', wallColor: '#F0EEE8', levels: 1, why: 'sat_zoom: a pale-blue sheet-metal roof; a shed, nothing more is known'},
  },
  addBuildings: [
    {id: 'temple-huiju-weituo', ring: rect(-80, 1253, 20, 18, 118), facing: 118, levels: 2, hip: false, roofColor: '#6A6F72', wallColor: '#F0EEE8',
      why: 'sat_zoom: a dark grey-tile roof about 21 x 19 m at (-80, 1253) with no outline; the 韦驮宝殿 pin (-77, 1258) is on it; white walls from web_2/06'},
    {id: 'temple-huiju-zangjing', ring: rect(SOUTH.at[0], SOUTH.at[1], SOUTH.width + 1.5, SOUTH.depth + 1.5, SOUTH.facing), facing: SOUTH.facing, levels: 2,
      why: 'sat_zoom: orange-red tile roof about 22 x 17 m at (-66.6, 1319), pins 古藏经楼 and 九天玄母圣殿 on it; web_1/01, web_2/02 show the red 重檐 hall'},
    {id: 'temple-huiju-doushuai', ring: rect(EAST.at[0], EAST.at[1], EAST.width + 1.5, EAST.depth + 1.5, EAST.facing), facing: EAST.facing, levels: 2,
      why: 'sat_zoom: orange-red tile roof about 17 x 14 m at (-25.5, 1292), pin 慧居寺-兜率宫 on it'},
  ],
  claims: [
    {id: 'temple-huiju-zangjing', why: 'drawn by build(): the red 重檐 hall of web_1/01 and web_2/02'},
    {id: 'temple-huiju-doushuai', why: 'drawn by build(): the second red-tile hall of the satellite image'},
  ],
  modelNotes: {
    '慧居寺': '两座红瓦大殿（南面的藏经楼一带、东面的兜率宫一带）按卫星影像上的红色瓦顶和实拍照片复原：红瓦、黄墙、红柱，南殿为重檐，东殿的形制没有照片，只画成单檐。院子周围三座灰瓦黄墙的大屋依据实拍和卫星影像，由金色琉璃瓦改成了深灰瓦。各殿朝向（朝向中间的石板院）为估计，殿内、牌匾和台基下的楼层没有画。',
  },
};

export function build(kit) {
  kit.hall({at: SOUTH.at, facing: SOUTH.facing, width: SOUTH.width, depth: SOUTH.depth, eaves: 2, porch: 'front', wallColor: 'templeYellow', roofColor: '#B8472F', beam: '#2f6f6c', lanterns: 0, label: '古藏经楼'});
  kit.hall({at: EAST.at, facing: EAST.facing, width: EAST.width, depth: EAST.depth, eaves: 1, porch: 'front', wallColor: 'templeYellow', roofColor: '#B8472F', lanterns: 0});
}

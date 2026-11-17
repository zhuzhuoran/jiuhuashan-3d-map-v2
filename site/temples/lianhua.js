// 莲花庵: data corrections and hand-built structures. Evidence: build/showcase/ref/lianhua/dossier.md (photos, satellite grid).
// The contract (every field and builder) is the comment at the top of ./index.js.
//
// What is built, and from what:
//   the facade  kit.hall on the brown roof seen at x -795..-783, z 1172.5..1182.5 in the 0.064 m/px Esri close-up: an ochre plastered
//               hall of two storeys under a dark grey-tile roof with flush gables; an arched door with a pale stone surround and the plaque
//               蓮花庵 (dark board, gold characters) over it; lattice windows either side. All of it from web_01 (a Zhihu 九华遍路 photo of
//               the facade, plaque read: 蓮花庵). FACING south (180 deg) is a guess, confidence low: web_01 shows the facade with the hill
//               behind it and the bronze censer at its left, but not where the camera stood; the satellite shows a paved strip and the
//               terraces south of the roof. Size 12.2 x 9.5 m is the roof read off the imagery.
export const name = '莲花庵';

// a rectangle of w x d metres centred on (cx, cz) whose front looks along `facing` (compass bearing), as a ring for the data
const rect = (cx, cz, w, d, facing) => {
  const a = facing * Math.PI / 180, f = [Math.sin(a), -Math.cos(a)], right = [f[1], -f[0]];
  const at = (lx, lz) => [+(cx + right[0] * lx + f[0] * lz).toFixed(2), +(cz + right[1] * lx + f[1] * lz).toFixed(2)];
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)];
};
const HALL = {at: [-789.1, 1177.6], facing: 180, width: 12.2, depth: 9.5};

export const corrections = {
  moveBuildings: {
    'osm-way-610254902': {ring: rect(HALL.at[0], HALL.at[1], HALL.width, HALL.depth, HALL.facing),
      why: 'sat close-up (0.064 m/px): the brown roof is x -795..-783, z 1172.5..1182.5; the mapped outline sat 5 m east of it and ran 6 m south over the yard (dossier)'},
  },
  claims: [{id: 'osm-way-610254902', why: 'drawn by build(): the ochre two-storey hall with the plaque 蓮花庵 (web_01)'}],
  modelNotes: {
    '莲花庵': '正面按一张实拍照片复原：赭黄粉墙、深灰瓦、拱门配浅色石框、门上“蓮花庵”匾，两侧格窗。屋顶位置取自卫星影像；朝向（按朝南画）、层数和院里布局没有核实，为估计。',
  },
};

export function build(kit) {
  kit.hall({
    at: HALL.at, facing: HALL.facing, width: HALL.width, depth: HALL.depth, eaves: 1, height: 6.3, podium: .3, porch: 'none', columns: false,
    wallColor: '#dfa22c', roof: 'gable', roofColor: '#4d4a47', overhang: 1.1, rise: 3.2, lift: .5, ornaments: false, gableColor: '#dfa22c',
    doors: [{x: 0, w: 1.9, h: 3.1, shape: 'arch', color: '#1d1813', frame: '#d9d3c4'}],
    windows: {shape: 'rect', count: 0, front: 2, size: 1.1, height: .5, color: '#4a3436', frame: '#d6c9a6'},
    stepWidth: 2.4,
    plaque: {text: '蓮花庵', field: '#2a1d15', ink: '#e2b64a', frame: '#9b7a3a', width: 2.5},
    label: '莲花庵',
  });
}

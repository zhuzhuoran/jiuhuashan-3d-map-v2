// 九华莲社: data corrections and hand-built structures. Evidence: build/showcase/ref/lianshe/dossier.md (photos, satellite grid).
// The contract (every field and builder) is the comment at the top of ./index.js.
//
// What is built, and from what:
//   the long hall  kit.block (a plain two-storey block with a pitched roof) on the large roof seen at x -620.5..-604, z 1173.5..1206.5 in the
//        0.109 m/px and 0.082 m/px Esri images (about 13 x 30 m, the long axis turned 7 deg off north-south). Its east wall is drawn as a plain
//        light lime-grey wall (the kit's rubble texture was tried and came out far too dark and coarse against local_01's pale lime and small
//        stones), with the arched door of local_01 (a 2011 佛教导航 photo, 九华莲社石砌外墙与入口) and a plain eave. The block puts windows on
//        both storeys where the photo shows barred windows only in the upper one: approximate. The satellite shows a pale strip along that east side, the white
//        rubble wall seen at a slant. FACING 97 deg (east): the long wall carrying the door is the one local_01 shows; the story's
//        "二进四开间" (two ranks of four bays) fits a 30 m block of two ranks behind a 13 m front only if the front is the short end, so
//        the front is uncertain: confidence LOW. Only the wall facing is drawn from the photo; the door position along the wall (near the
//        south end, one window to its left) is read from local_01 and is not measured.
export const name = '九华莲社';

const rect = (cx, cz, w, d, facing) => {
  const a = facing * Math.PI / 180, f = [Math.sin(a), -Math.cos(a)], right = [f[1], -f[0]];
  const at = (lx, lz) => [+(cx + right[0] * lx + f[0] * lz).toFixed(2), +(cz + right[1] * lx + f[1] * lz).toFixed(2)];
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)];
};
const HALL = {at: [-612.1, 1189.7], facing: 97, width: 30.6, depth: 12.9};

export const corrections = {
  addBuildings: [
    {id: 'temple-lianshe-hall', ring: rect(HALL.at[0], HALL.at[1], HALL.width, HALL.depth, HALL.facing), facing: HALL.facing, levels: 2, hip: false, wallColor: '#D9D2C0', roofColor: '#5F5A55',
      why: 'sat close-up: the large roof x -620.5..-604, z 1173.5..1206.5 next to the place pin; no mapped outline covers it; local_01: stone-rubble two-storey wall'},
  ],
  moveBuildings: {
    'osm-way-609994683': {by: [-5, 0], why: 'sat close-up: the roof it should cover lies about 5 m west; its east corner also ran 4 m into the 九华莲社 roof (dossier)'},
  },
  claims: [{id: 'temple-lianshe-hall', why: 'drawn by build(): the long two-storey stone-rubble hall (local_01)'}],
  modelNotes: {
    '九华莲社': '主体按卫星影像上的大屋顶和一张 2011 年实拍照片复原：两层、石块垒墙配白灰缝、灰瓦、墙上有铁栏小窗和拱门。哪一面是正面、门开在墙的哪个位置没有核实，为估计；二进四开间的内部布局没有画。',
  },
};

// a plain arched door with a pale stone surround, standing on the wall face at local (lx) of a frame, door sill at world y
function archDoor(kit, frame, lx, face, w, h) {
  const [x, z] = frame.at(lx, face), g = kit.group(x, z, '九华莲社'), fine = kit.fine(g); g.rotation.y = frame.rot; g.position.y = frame.y(.3);
  const b = new kit.Batch(), s = new kit.Batch(), n = kit.lowPower ? 5 : 8, hw = w / 2, rr = hw, hs = h - rr;
  // the opening: a dark rectangle up to the spring of the arch, then the arch (a fan)
  b.quad([-hw, 0, .02], [hw, 0, .02], [hw, hs, .02], [-hw, hs, .02], '#1e1914');
  for (let i = 0; i < n; i++) { const t0 = Math.PI - Math.PI * i / n, t1 = Math.PI - Math.PI * (i + 1) / n; b.tri([0, hs, .02], [rr * Math.cos(t0), hs + rr * Math.sin(t0), .02], [rr * Math.cos(t1), hs + rr * Math.sin(t1), .02], '#1e1914'); }
  // the stone surround: two jambs and a ring of voussoirs
  for (const sg of [-1, 1]) s.quad([sg * hw, 0, .04], [sg * (hw + .28), 0, .04], [sg * (hw + .28), hs, .04], [sg * hw, hs, .04], '#cfc8b6');
  for (let i = 0; i < n; i++) { const t0 = Math.PI - Math.PI * i / n, t1 = Math.PI - Math.PI * (i + 1) / n, R = rr + .28; s.quad([rr * Math.cos(t0), hs + rr * Math.sin(t0), .04], [R * Math.cos(t0), hs + R * Math.sin(t0), .04], [R * Math.cos(t1), hs + R * Math.sin(t1), .04], [rr * Math.cos(t1), hs + rr * Math.sin(t1), .04], '#cfc8b6'); }
  const M = c => kit.material('#ffffff', {vertexColors: true, side: 2, ...c}); b.mesh(M(), fine); s.mesh(M(), fine); kit.count('arched door', g); return g;
}

export function build(kit) {
  const blk = kit.block({at: HALL.at, facing: HALL.facing, width: HALL.width, depth: HALL.depth, storeys: 2, storeyHeight: 3.3, wallColor: '#d4ccb8', roofColor: '#5F5A55', footing: '#8a857a',
    stepGables: false, windows: {every: 6.2, hood: false, back: true, color: '#2f2a27'}, label: '九华莲社'});
  // the arched door in the long east wall, near its south end
  archDoor(kit, blk.frame, 9.5, blk.front, 1.7, 3.0);
}

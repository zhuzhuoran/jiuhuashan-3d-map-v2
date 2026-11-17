// 旃檀禅林: data corrections and the central hall. Evidence: build/showcase/ref/zhantan/dossier.md (photos, satellite grid).
// Contract: the comment at the top of ./index.js.
//
// The three big halls (maps footprints osm-way-538484526 / -527 / -528) already sit on their roofs in the satellite image (0.22 m/px),
// and the generic palace-hall renderer already draws them with maroon tile, yellow walls and red columns, which matches web_a / web_b /
// local_01 in colour. What the generic renderer lacks is the stone terrace with the broad white-balustrade stair, the dark green-black
// bracket band under the eaves and the plaque. Only the CENTRAL hall is rebuilt (local_01_huayan: 華嚴寶殿, its camera lies ~11 m from the
// map pin, which stands on the central roof; confidence medium). The two flank halls stay generic.
export const name = '旃檀禅林';

const HALL = 'osm-way-538484526';
const CX = -1429.55, FRONT_Z = 266.9;   // the footprint's centre x and its north (front) edge

export const corrections = {
  claims: [{id: HALL, why: 'drawn by build(): the central double-eave hall of local_01_huayan (plaque 華嚴寶殿), standing on a stone terrace with a broad stair'}],
  ground: [{polygon: [[-1481, 244], [-1383, 244], [-1383, 299], [-1481, 299]], kind: 'paved', why: 'satellite_plain: the whole court between the street (z 242) and the hall roofs is grey paving with a few trees (x -1481..-1383, z 244..299); the map had green grass in the middle'}],
  modelNotes: {'旃檀禅林':
    '中间的大殿按 2010 年实拍照片（华严宝殿：重檐、红褐色瓦、黄色墙面、红柱、深绿蓝色彩画斗拱、门前宽石阶和白色石栏杆）和卫星影像复原；' +
    '两侧两座大殿只按卫星影像上的屋顶位置和同色系画出，没有逐座对应殿名。屋瓦是红褐色，并非金色。大山门石牌坊的位置没有资料，暂未画出。'}};

export function build(kit) {
  const low = kit.lowPower;
  const h = kit.hall({footprint: HALL, facing: 0, eaves: 2, porch: 'gallery', galleryDepth: 2.6, podium: 2.4, podiumFace: 'stone', podiumColor: '#b9b7a4', steps: 0,
    roof: 'xieshan', roofColor: '#8a3a30', beam: '#2f5a55', beamLine: '#d9b04a', wallColor: '#e3a53a', columns: '#b8332a', upperLattice: '#a8302a',
    upturn: 1.8, doors: {count: 5, shape: 'rect', width: 1.9, height: 4.2, color: '#9a2f26', lattice: true},
    ornaments: !low, label: '旃檀禅林', plaque: {text: '華嚴寶殿', field: '#b02a20', ink: '#f2d070', width: 4.2}});
  // the broad stair up to the terrace (local_01: white balustrades, a lion either side of the foot, a carved ramp in the middle)
  const topZ = FRONT_Z - 0.5, topY = h.floor, footZ = FRONT_Z - 10.5;
  kit.stair({top: [CX, topZ], foot: [CX, footZ], topY, width: 11, flights: 3, ramp: 2.2, cheeks: low ? 'none' : 'balustrade', lions: 'foot',
    colors: {ramp: '#8f9a8a'}});
}

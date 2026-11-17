// 聚龙禅寺: the hall courtyard. Evidence: build/showcase/ref/julong/dossier.md. The paved yard is the pale rectangle between the hall (north) and the
// pin building (south) in the satellite image; the black tiered censer stands before the hall (local_01, right of the door; web_02). Its exact spot is
// estimated. Position of everything is inferred (likely), see the dossier.
export const julong = {
  id: 'julong',
  place: '聚龙禅寺',   // the geodata place whose story the tap notes must quote
  centre: [-1328, -304],
  // "官方规划以“聚龙寺”收录此寺，记载清康熙年间这里曾是化城寺东序寮房之一，清末毁损后又重建。" (story, 史料)
  notes: {
    history: {title: '聚龙禅寺', text: '官方规划以“聚龙寺”收录此寺，记载清康熙年间这里曾是化城寺东序寮房之一，清末毁损后又重建。'},
  },
  picks: [{x: -1326, z: -296, up: 5, r: 7, note: 'history'}],
  paving: [{polygon: [[-1338.2, -305.8], [-1324.6, -312.1], [-1321, -304.4], [-1334.6, -298.1]], pattern: 'flags', direction: 25, slab: {size: 1.2}}],
  props: [
    {kind: 'blackCenser', x: -1326.1, z: -307.6, yaw: -90, scale: 1.25, name: 'censer'},
  ],
  fences: [],
  effects: {smoke: [{prop: 'censer', scale: 1}]},
};

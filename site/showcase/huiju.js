// 慧居寺: the flagged yard north-east of the dark-roofed halls. Evidence: build/showcase/ref/huiju/dossier.md.
//   L01 = local_01_huiju_forecourt (去哪儿攻略): a yellow-walled hall with a dark tile roof along the left, big grey flagstones, a dark
//   tiered censer with a red candle rack in front of the hall's end, stone benches along the right (forest side).
//   The yard itself is the pale ground the satellite shows between the halls and the forest, x -62..-30, z 1255..1292.
// Estimated: the censer and bench spots (L01 does not give a position; they are put where the yard meets the hall end).
export const huiju = {
  id: 'huiju',
  place: '慧居寺',
  centre: [-50, 1275],
  notes: {
    // "藏经楼下设有九天圣母殿，为全山独有。"
    jiutian: {title: '九天圣母殿', text: '藏经楼下设有九天圣母殿，为全山独有。'},
    // "抗日战争时，青阳中学曾迁到这里。"
    school: {title: '慧居寺', text: '抗日战争时，青阳中学曾迁到这里。'},
  },
  picks: [
    {x: -66, z: 1319, up: 6, r: 9, note: 'jiutian'},
    {x: -57, z: 1272, up: 3, r: 10, note: 'school'},
  ],
  paving: [
    {polygon: [[-62, 1258], [-50, 1254], [-28, 1274], [-29, 1286], [-44, 1292], [-56, 1281]], pattern: 'flags', direction: 30, slab: {size: 1.4}, tones: ['#a7a69c', '#b3b1a6', '#9c9b92', '#aaa89d'], kerb: false, lift: 0.08},
  ],
  props: [
    {kind: 'blackCenser', x: -46, z: 1272, yaw: -150},
    {kind: 'candleRack', x: -49.5, z: 1274.5, yaw: -150},
    {kind: 'bench', x: -41.5, z: 1267, yaw: 225},
    {kind: 'bench', x: -38.8, z: 1269.8, yaw: 225},
  ],
  fences: [],
  effects: {
    smoke: [{x: -46, z: 1272, y: 4.5, scale: 0.8}],
  },
};

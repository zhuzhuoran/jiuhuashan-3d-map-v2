// 万佛塔: the paved plaza round the pagoda, nothing else. Evidence: build/showcase/ref/wanfota/dossier.md. The outline is the pale ground of
// satellite_outlines.png (x -1019..-977, z 787..848, long axis NNW-SSE); web_03 / web_04 (2022) and web_09 (2026) show it paved in large
// square flags. Not placed, because no photo fixes where they stand: the censer pavilion, the bronze censers and beasts, the signboard.
export const wanfota = {
  id: 'wanfota',
  place: '万佛塔',
  centre: [-995, 815],
  notes: {},
  picks: [],
  paving: [{
    polygon: [[-1018.7, 787.1], [-1001.3, 787.8], [-994.1, 794.3], [-983.2, 796.5], [-982.5, 813.2], [-976.7, 821.9], [-976.7, 833.5], [-979.6, 842.2],
      [-985.4, 848.0], [-991.2, 842.2], [-999.9, 833.5], [-1010.0, 824.8], [-1015.8, 813.2], [-1018.7, 800.1]],
    pattern: 'flags', centre: [-993.5, 811.3], direction: -65, slab: {size: 1.2},
    tones: ['#b9b3a6', '#aea89b', '#c2bcae', '#a39d90'],
  }],
  props: [],
  fences: [],
  effects: {},
};

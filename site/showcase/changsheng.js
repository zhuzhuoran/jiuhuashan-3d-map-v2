// 长生庵: one pagoda censer in the court in front of the ochre block (local_01, web_a/01, web_a/02: a tall dark five-tier bronze censer
// standing in the court, right of the door as seen from the court, with a small yellow roofed kiosk beside it that is NOT built).
// Position estimated: about 6 m in front (south) of the block's south face, near the middle of the court by the pin; the owner has not
// said where it stands. The tree and the stone stools in web_a/03 are left out (no position).
export const changsheng = {
  id: 'changsheng',
  place: '长生庵',
  centre: [-1470, 188],
  notes: {
    // story[0], whole
    history: {title: '长生庵', text: '官方规划记载长生庵始建于明初，清康熙年间曾为化城寺西序寮房之一；咸丰年间毁损后，于同治六年（1867年）由住持僧实宝重修。'},
    // story[1], whole
    house: {title: '民居式建筑', text: '规划记录其为两层民居式建筑，体现了九华街寺院与地方民居相结合的建筑形制。'},
  },
  picks: [{x: -1489.5, z: 175, up: 5, r: 10, note: 'house'}],
  paving: [],
  props: [{kind: 'pagodaCenser', x: -1467, z: 191, n: 5, yaw: 0, scale: 1.1, note: 'history'}],
  fences: [],
  effects: {},
};

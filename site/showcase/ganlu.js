// 甘露寺 / 九华山佛学院: the showcase spot. Evidence: build/showcase/ref/ganlu/dossier.md (sections 3 and 5) and its photos. None of
// the photos carries a date. What each thing is based on, and what is only an estimate:
//   the paving   web_07 shows the censer standing on grey slab paving, and web_13 (probable) slate paving in an inner court: a strip of grey
//                 flagstones in the yard between the two halls (satellite image, x -1431..-1418, z -1666..-1661) is the only paving here.
//                 ESTIMATE: its size and place; the inner courts are not documented (dossier section 7 item 8).
//   NOT built: the court with the brown relief wall of web_04. The photo shows it, but nothing says where it is (dossier: "not located"),
//                 and the satellite image has no open ground of that size beside the block. Ask the owner.
//   the censer    web_07_incense_burner_hall_front.jpg: a bronze tripod censer with an open drum under a two-layer lid, in front of a hall with
//                 red columns. Which hall, and how far from its steps, is not known: it stands in the yard between the two halls
//                 (satellite image: the strip x -1435..-1417, z -1669..-1662). ESTIMATE: position.
//                 Smoke rises from it as incense does.
//   the banner    web_06_approach_stair_lions_banner.jpg: a red banner with the characters 甘露寺 hung on a short pole beside the left-hand
//                 lion at the foot of the stair. The stair itself is built in site/temples/ganlu.js (its position is an estimate); the banner
//                 stands where the photo puts it, on the left of someone climbing, beside the stair's foot. The characters are not drawn.
// Not here, because the dossier does not support it: pigeons, flags, lanterns on wires, the wall inscriptions (they are plaques in
// site/temples/ganlu.js), cars, the air-conditioner units of L1, any paving inside the halls' yards.
// yaw: degrees about the vertical axis, THREE's rotateY: 0 faces +x (east), 90 faces -z (north), -90 faces +z (south), 180 west.
export const ganlu = {
  id: 'ganlu',
  centre: [-1425, -1665],   // the middle of the compound (the distance cut-off is measured from here)
  // One sentence only; it says no more than the sentence in this place's story in site/data/geodata.json.
  notes: {
    temple: {title: '甘露寺（九华山佛学院）', text: '始建于清康熙年间，坐南朝北，盘山公路环抱。'},   // story[0]: "始建于清康熙年间，坐南朝北，盘山公路环抱。进大门后要从山门侧门出去……"
  },
  // a tap sphere over the long block along the road
  picks: [{x: -1437, z: -1648, up: 9, r: 11, note: 'temple'}],

  paving: [{
    pattern: 'flags', direction: 0, slab: {size: 1.3}, centre: [-1431, -1666],
    polygon: [[-1431, -1666], [-1418, -1666], [-1418, -1661.3], [-1431, -1661.3]],
    tones: ['#9a9a95', '#8d8e89', '#a4a49d', '#858681'], joint: '#5e5e5a', lift: 0.12,
  }],

  props: [
    // web_07: the bronze tripod censer with the drum, in the yard between the two halls
    {kind: 'tripodCenser', variant: 'drum', x: -1425.5, z: -1663.6, yaw: -90, scale: 1.1, name: 'censer'},
    // web_06: the red banner beside the left lion at the stair's foot (the stair's foot is at about (-1431, -1716); left of a climber is east)
    {kind: 'flagpole', variant: 'banner', x: -1427.6, z: -1714.6, yaw: 90, color: '#cf2f33', scale: 1},
  ],

  fences: [],

  effects: {smoke: [{prop: 'censer'}]},
};

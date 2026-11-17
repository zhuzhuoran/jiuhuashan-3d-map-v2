// 天台禅寺 on 天台正顶 (the two-tier hall, its tiered stone wall and the stair up the ridge): a showcase spot. The evidence is the dossier
// build/showcase/ref/tiantai/dossier.md (sections 3 and 5) and its photos; the hall, wall, gate, stair and rocks are built in
// site/temples/tiantai.js (the hall's frame is HALL there: centre (771, 1646), front toward 192 deg; the terrace and the landing are
// kit terraces, and props and fences stand on their levels without a y). Only what a photo shows, where it shows it:
//
//   two pagoda censers   web_04_two_iron_pagoda_censers (tall, dark metal, five tiers, bells hung from every eave corner, a gilded finial) and
//                        local_tiantai_stair_2019 (L1: on the landing at the foot of the wall, either side of the stair's last flight, about four
//                        metres tall: scale .8 of the prop). Their exact spacing is read off L1; smoke from them is NOT in any photo, the
//                        brief asked for it (a censer burns incense: the 化城寺 spot and the dossier of 古拜经台 show smoke from a censer).
//   small censer         web_03_podium_wall_arch_censer_hall: a smaller pagoda censer on the wall top. It stands on the terrace at the wall's
//                        edge; the exact spot is a guess.
//   white balustrade     local_feirenjian_2010 and web_01 (white granite, small cube-capped posts) round the landing at the wall's foot (L1: the
//                        low balustrade between the stair and the wall); the wall top and the terrace have theirs in the temple module.
//   flagpole             local_feirenjian_2010 (L4) and web_03: a white pole with a red flag at the terrace's south-west end; the flag colour in
//                        L4 is not legible (dossier section 3), red is assumed from web_03 and L1, where it is red.
//   pines                local_tiantai_stair_2019, web_09, web_02: mountain pines on the cliff and slope west of the stair. Positions are
//                        approximate.
//   paving (古拜经台)    local_gubaijingtai_2024 and web_12: the pale flagstone yard under the cliff; it is laid on the OSM outline of 古拜经台,
//                        which the dossier (section 6) says lies over the yard. Nothing else is placed there: the dossier does not know which way the
//                        gate and the hall front face, so the lion, the two yard censers and the gate wait for the owner's photos.
// Not here on purpose (dossier section 7): crowds, umbrellas (not a fixture), the inside of the hall, the terrace's furnishings, 地藏古洞.
//
// yaw: THREE's rotateY, 0 faces +x (east), 90 faces north, -90 south. group is only a label here.
export const tiantai = {
  id: 'tiantai',
  centre: [770, 1635],   // the middle of the spot, map metres
  // Three sentences, each quoted from the 天台禅寺 `story` in site/data/geodata.json (storySources: 九华山风景区官网 · 天台景点 (2023-03-01) and
  // the 九华山地质公园规划 table):
  notes: {
    hall: {title: '天台寺', text: '峰顶的地藏寺古名天台寺，是九华山最高的建筑。'},        // story[0]: “峰顶的地藏寺古名天台寺，是九华山最高的建筑。”
    podium: {title: '石台基', text: '在凹地上筑起 8 米高的石台基'},                          // story[1]: “在凹地上筑起 8 米高的石台基，殿宇底部架空、下设蓄水井” (the first clause, unchanged)
    gate: {title: '寺门', text: '寺门在渡仙桥下，桥梁上镌“中天世界”四个大字。'},          // story[1]: “寺门在渡仙桥下，桥梁上镌“中天世界”四个大字。”
  },
  // invisible tap spheres: the hall, the wall (its middle, level with the wall's centre), the tunnel gate
  picks: [
    {x: 771, z: 1646, up: 7, r: 9, note: 'hall'},
    {x: 766.2, z: 1658.9, up: 5.5, r: 5, note: 'podium'},
    {x: 762.8, z: 1658.4, up: 7.1, r: 3, note: 'gate'},
  ],
  paving: [{
    // 古拜经台's yard (the OSM outline of 古拜经台 = the yard in the satellite image), pale flagstones; the houses are cut out of it
    pattern: 'flags', polygon: [[634.6, 1629.7], [645, 1619.4], [630.6, 1604.9], [620.1, 1615.2]], direction: 45, slab: {size: 1.4},
    tones: ['#bdb9ae', '#aeaa9f', '#c6c2b7', '#a39f95'], joint: '#7d7a72', kerbColor: '#8a867c', lift: .12, seed: 5,
  }],
  props: [
    // the two big censers on the landing, either side of the stair's last flight (stair top at (767.3, 1665.7), 4.5 m wide)
    {kind: 'pagodaCenser', variant: 'bells', n: 5, x: 764.8, z: 1661.7, yaw: 60, scale: .8, name: 'censerW', note: 'gate'},
    {kind: 'pagodaCenser', variant: 'bells', n: 5, x: 771.5, z: 1663.1, yaw: 40, scale: .8, name: 'censerE', note: 'gate'},
    // the small censer on the terrace at the wall's edge, east of the gate
    {kind: 'pagodaCenser', variant: 'bells', n: 3, x: 776.15, z: 1657.83, yaw: 30, scale: .5, note: 'podium'},
    // the flagpole at the terrace's south-west end
    {kind: 'flagpole', x: 759.6, z: 1653.8, yaw: -20, color: '#d62d2d'},
    // pines west of the stair
    {kind: 'mountainPine', x: 760.2, z: 1670.4, yaw: 20, filler: true},
    {kind: 'mountainPine', x: 759.0, z: 1676.2, yaw: 140},
    {kind: 'mountainPine', x: 757.6, z: 1683.0, yaw: 260, filler: true},
    {kind: 'mountainPine', x: 756.4, z: 1688.9, yaw: 80},
  ],
  // the white balustrade round the landing (south edge, the stair arriving in the gap, and both sides); the polylines go along the edge
  fences: [
    {kind: 'whiteBalustrade', path: [[759.22, 1662.92], [764.51, 1664.04]]},      // south edge, west of the stair (inset 1 m: a segment stands on the lowest ground under it, so it must lie wholly on the landing)
    {kind: 'whiteBalustrade', path: [[770.57, 1665.33], [775.85, 1666.46]]},      // south edge, east of the stair
    {kind: 'whiteBalustrade', path: [[775.85, 1666.46], [776.68, 1662.54]]},      // east side
    {kind: 'whiteBalustrade', path: [[759.22, 1662.92], [760.06, 1659.01]], face: 'right'},   // west side
  ],
  effects: {
    smoke: [{prop: 'censerW', scale: 1}, {prop: 'censerE', scale: 1}],
  },
};

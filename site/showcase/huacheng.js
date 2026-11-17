// 化城广场 and 放生池 in front of 化城寺: the first showcase spot (see spots.js for the format of a spot). Plain data, world metres
// (x east, z south).
//
// History: the first version of this spot was dressed from imagination (a censer, banners, a wish tree, stone lanterns, old street
// lamps, incense carts, a lawn) and the real place has none of those. On 2026-11-17 the owner pointed out it did not resemble the
// place and supplied photos; this version was redone from them.
//
// What each thing is based on, and what is only approximate:
//   the paving      the owner's photos of the plaza (user1, user4): old weathered granite slabs laid in arcs round the pond. The
//                   outline of the plaza (`zone`) is traced generously on the Esri satellite image (the pale open ground south and
//                   west of the dark pond); the mapped houses are cut out of it, so the paved shape follows the building data.
//   pigeons         the owner's photos: white, grey, black and a few brown-and-white birds, thickest round the feed basins. The
//                   number (130) is a judgement, not a count.
//   feed basins     user4: three black round stone basins with a metal bowl on a rough pale stone base, a little wooden pigeon house
//                   and a red stool beside them. Their exact positions are approximate (south-west of the pond, a few metres apart).
//   parasols        pink and orange at the shop front east of the temple stair (the owner's photo user2 and the 2019 Wikimedia Commons
//                   photo: they stand beside the stair's foot; the stair itself is stone built in app.js, so they stand east of its outline),
//                   and one at the shop fronts on each of the other sides; the pots are potted plants along the shop fronts.
//   娘娘塔          user1 and the owner (2026-11-17): an open-air low stone platform, no roof — a coursed-stone base with a granite
//                   coping, a tablet on its plaza face and steps at its south end, plane trees growing from it. It stands at the
//                   plaza's east edge where the map data had a small roofed house (an ML roofprint of the platform and its trees,
//                   now dropped in app.js): the owner circled that house and said 娘娘塔 has no roof. A first platform put at the
//                   listing's 娘娘塔 point in mid-plaza was wrong and is gone. Size (11 x 6 x 0.9 m) is read off the photo and the
//                   satellite image, not measured.
//   plane trees     user1 and the satellite image: tall pale-trunked trees growing from the 娘娘塔 platform along its back (east)
//                   side. Their exact positions are approximate.
//   carp            the scenic area's official photo: mostly red and orange, a few white.
// Not here on purpose: the temple stair, the gate front and the pond's wall, balustrade and water are built in app.js; the stair's
// outline is `paving.exclude` below.
//
// yaw: degrees about the vertical axis, THREE's rotateY: 0 faces +x (east), 90 faces -z (north), -90 faces +z (south). A prop's
// front is its +x side. scale multiplies the map's own 1.25 (1 for the platform and the trees, which are drawn at true size).
// group: 'temple' | 'pond' | 'plaza' (the pond group is left out when there is no pond). filler: the things a lowPower build may
// leave out (a third of them). note: key into notes.
export const huacheng = {
  id: 'huacheng',
  centre: [-1349, 155],   // the middle of the plaza (the distance cut-off is measured from here)
  pond: true,             // this spot owns the pond that app.js passes to createShowcase
  // The four things a tap can reach; the sentences were checked against geodata.json (the 化城寺 story, its 提示 line and 藻井).
  notes: {
    temple: {title: '化城寺', text: '九华山的开山祖寺，寺名为朝廷所赐。'},
    pond: {title: '放生池', text: '寺前这座月牙形的池子，就是化城寺的放生池。'},
    square: {title: '化城广场', text: '1986 版电视剧《西游记》曾在这里取景。'},
    nine: {title: '九龙戏珠', text: '大殿藻井雕着九条龙，建于清光绪十五年（1889）。'},
  },
  // Invisible tap spheres: centre `up` metres above the ground at (x, z). The temple stairs and the gate doors (the tap point is the centre).
  picks: [
    {x: -1359.5, z: 129, up: 3, r: 6, note: 'temple'},
    {x: -1362.6, z: 121.5, up: 4, r: 4, note: 'nine'},
  ],

  // The plaza floor: slabs 0.5 m deep and 1.2-1.6 m long in arcs round the centroid of the pond, over `polygon` (a convex polygon)
  // minus every house and the pond with its coping.
  paving: [{
    pattern: 'arcs',
    polygon: [[-1375, 141.3], [-1368, 127], [-1344, 121], [-1333, 125], [-1325.6, 135.1], [-1322.5, 163.8], [-1323.5, 184.4], [-1337.9, 198.7], [-1358.5, 204.9], [-1370.9, 200.8], [-1379.1, 163.8]],
    // the stone forecourt built in app.js (the gate terrace, the three-flight stair, the landing and the steps down to the pond
    // walkway): the paving stops at this outline, and no prop or pigeon stands inside it (the data tests keep 0.3 m off it)
    exclude: [[[-1369.97, 124.33], [-1352.77, 114.39], [-1350.46, 118.39], [-1354.30, 120.61], [-1344.50, 137.59], [-1357.49, 145.09], [-1364.04, 130.74], [-1365.99, 127.36], [-1367.66, 128.33]]],
    lift: 0.2, seed: 3, slab: {depth: 0.5, lenMin: 1.2, lenMax: 1.6},
    tones: ['#8c867a', '#7f7a6f', '#969084', '#75706a'], joint: '#5e5a53', kerbColor: '#6b665c',
  }],

  props: [
    // the feed basins south-west of the pond, a pigeon house and a red stool beside the middle one
    {kind: 'feedBasin', x: -1365.5, z: 168, yaw: 0, note: 'square', group: 'plaza'},
    {kind: 'feedBasin', x: -1362, z: 172.5, yaw: 30, note: 'square', group: 'plaza'},
    {kind: 'feedBasin', x: -1358.2, z: 177.2, yaw: 80, note: 'square', group: 'plaza'},
    {kind: 'pigeonHouse', x: -1364.3, z: 173.4, yaw: -40, note: 'square', group: 'plaza'},
    {kind: 'stool', x: -1359.4, z: 171.2, yaw: 20, group: 'plaza'},
    // parasols: two beside the foot of the temple stairs on its east side, one at each of two other shop fronts
    {kind: 'parasol', x: -1341.5, z: 132.4, yaw: 0, color: '#d9778a', group: 'temple'},
    {kind: 'parasol', x: -1338.2, z: 131.4, yaw: 40, color: '#e2862b', group: 'temple'},
    {kind: 'parasol', x: -1347.5, z: 194.5, yaw: 10, color: '#d9778a', group: 'plaza'},
    {kind: 'parasol', x: -1329.8, z: 157, yaw: 70, color: '#e2862b', group: 'plaza'},
    // potted plants along the shop fronts
    {kind: 'planter', x: -1327.4, z: 151.5, yaw: 4, group: 'plaza', filler: true},
    {kind: 'planter', x: -1327.5, z: 162, yaw: -3, group: 'plaza'},
    {kind: 'planter', x: -1332.2, z: 182.6, yaw: 3, group: 'plaza', filler: true},
    {kind: 'planter', x: -1370.5, z: 186, yaw: -4, group: 'plaza'},
    {kind: 'planter', x: -1362.2, z: 190.2, yaw: 3, group: 'plaza', filler: true},
    // 娘娘塔: the open-air stone platform at the plaza's east edge, its long face to the plaza (west-south-west), tablet towards the
    // north end and steps at the south end as in photo user1; three plane trees grow from it along its back
    {kind: 'stonePlatform', x: -1326.3, z: 173.2, yaw: -160.6, w: 11, d: 6, h: 0.9, mirror: true, group: 'plaza'},
    {kind: 'planeTree', x: -1326.7, z: 169.1, yaw: 0, group: 'plaza', on: 'stonePlatform'},
    {kind: 'planeTree', x: -1325.4, z: 172.9, yaw: 90, group: 'plaza', on: 'stonePlatform'},
    {kind: 'planeTree', x: -1324.0, z: 176.6, yaw: 200, group: 'plaza', on: 'stonePlatform'},
  ],
  // the spot's moving things: pigeons (extra gathering places besides the basins: centre, spread in metres, weight: the open middle of the plaza), carp, ripples
  effects: {
    pigeons: {count: 130, spread: 4.5, hubs: [{x: -1346, z: 175, s: 8, w: 1.4}, {x: -1337, z: 176, s: 6, w: 0.7}]},
    koi: {count: 12}, ripples: 5,
  },
};

// 化城寺前广场和放生池: the first showcase spot (see index.js for how a spot is read). Plain data, world metres (x east, z south).
//
// What is documented in our sources and what is atmosphere:
//   documented  the stone steps, the pair of stone lions and the red lanterns at the temple's doors; the crescent pond (built in
//               app.js); the stone-paved square (化城广场) round the pond; the coloured umbrellas in front of the shops by the pond.
//   atmosphere  everything else (censer and incense table, candle rack, banner poles, stone lanterns, street lamps, benches, bollards,
//               stalls, the wish tree, a marker stone, planters, koi, lotus, birds, incense smoke). Typical of a Chinese temple forecourt, not surveyed.
//   Layout is the author's: the door frame is the temple's south-east facade (osm-way-609757872), whose doors face about 56 degrees
//   south of east; the free ground between the doors and the pond is a strip about ten metres wide.
//
// yaw: degrees about the vertical axis, THREE's rotateY: 0 faces +x (east), 90 faces -z (north), -90 faces +z (south). A prop's
// front is its +x side. scale multiplies the map's own 1.25 (1 for steps, lotus and tree). group: 'temple' | 'pond' | 'lawn' (the pond
// group is left out when there is no pond). filler: the things a lowPower build may leave out (a third of them). note: key into notes.
export const huacheng = {
  id: 'huacheng',
  // The four things a tap can reach; the sentences were checked against geodata.json (the 化城寺 story, its 提示 line and 藻井).
  notes: {
    temple: {title: '化城寺', text: '九华山的开山祖寺，寺名为朝廷所赐。'},
    pond: {title: '放生池', text: '寺前这座月牙形的池子，就是化城寺的放生池。'},
    square: {title: '化城广场', text: '1986 版电视剧《西游记》曾在这里取景。'},
    nine: {title: '九龙戏珠', text: '大殿藻井雕着九条龙，建于清光绪十五年（1889）。'},
  },

  // Stone paving: slabs 1.0 x 0.5 m in running bond, long side along `grain` (the pond's straight side), laid within `apron` metres
  // of the pond and inside `areas` (the strip from the temple's doors down to the pond), kept off water, houses and footways.
  paving: {
    origin: [-1335.49, 137.3], grain: [0.901, -0.434], apron: 7, lift: 0.2, seed: 3,
    tones: ['#c9c3b5', '#bdb7a9', '#d2ccbe'], dark: '#aaa497', joint: '#8d887a', border: '#948e80',
    areas: [
      [[-1362.36, 133.21], [-1351.51, 126.05], [-1342.76, 139.32], [-1353.61, 146.48]],
      [[-1336.4, 180], [-1336.67, 181.38], [-1337.45, 182.55], [-1338.62, 183.33], [-1340, 183.6], [-1341.38, 183.33], [-1342.55, 182.55], [-1343.33, 181.38], [-1343.6, 180], [-1343.33, 178.62], [-1342.55, 177.45], [-1341.38, 176.67], [-1340, 176.4], [-1338.62, 176.67], [-1337.45, 177.45], [-1336.67, 178.62]],
      [[-1344.6, 174], [-1341.4, 175], [-1340.2, 178.5], [-1343.6, 178.2]],
      [[-1355.48, 174.84], [-1359.22, 173.43], [-1356.93, 167.35], [-1353.19, 168.76]]],
  },

  props: [
    // the temple's doors: steps, lions, red lanterns (documented); censer, table, candle rack, planters (atmosphere)
    {kind: 'stoneLion', x: -1356.7, z: 132.35, yaw: -56.6, note: 'temple'},
    {kind: 'stoneLion', x: -1352.02, z: 129.27, yaw: -56.6, note: 'temple'},
    {kind: 'lanternPole', x: -1359.58, z: 132.7, yaw: 0, note: 'square'},
    {kind: 'lanternPole', x: -1351.74, z: 127.52, yaw: 0, note: 'square'},
    {kind: 'planter', x: -1366.75, z: 124.01, yaw: 4, filler: true},
    {kind: 'planter', x: -1356.07, z: 116.96, yaw: -3, filler: true},
    {kind: 'censer', x: -1354.72, z: 136.08, yaw: -56.6, note: 'nine'},
    {kind: 'incenseTable', x: -1353.23, z: 138.33, yaw: -56.6, note: 'nine'},
    {kind: 'candleRack', x: -1358.8, z: 136.61, yaw: 33.4},
    // round the pond (atmosphere)
    {kind: 'stoneLantern', x: -1354.91, z: 141.59, yaw: 0, group: 'pond'},
    {kind: 'stoneLantern', x: -1347.96, z: 136.89, yaw: 0, group: 'pond'},
    {kind: 'stoneLantern', x: -1371.2, z: 153.8, yaw: 0, group: 'pond'},
    {kind: 'stoneLantern', x: -1337.7, z: 133.3, yaw: 0, group: 'pond'},
    {kind: 'stoneLantern', x: -1348.93, z: 170.67, yaw: 68.7, group: 'pond'},
    {kind: 'streetLamp', x: -1331.29, z: 167.52, yaw: -43.6, group: 'pond'},
    {kind: 'streetLamp', x: -1345.03, z: 174.59, yaw: -80.3, group: 'pond'},
    {kind: 'streetLamp', x: -1360.71, z: 167.07, yaw: -138.3, group: 'pond'},
    {kind: 'streetLamp', x: -1365.98, z: 161.01, yaw: -139.6, group: 'pond'},
    {kind: 'streetLamp', x: -1356.49, z: 141.2, yaw: 0, group: 'pond'},
    {kind: 'bench', x: -1330.58, z: 161.76, yaw: 151.2, group: 'pond'},
    {kind: 'bench', x: -1341.15, z: 170.28, yaw: 112.5, group: 'pond'},
    {kind: 'bench', x: -1357.08, z: 166.48, yaw: 41.7, group: 'pond'},
    {kind: 'bench', x: -1363.62, z: 159, yaw: 40.4, group: 'pond'},
    {kind: 'bollard', x: -1369, z: 153.3, yaw: 3, group: 'pond', filler: true},
    {kind: 'bollard', x: -1369.47, z: 150.73, yaw: -2, group: 'pond', filler: true},
    {kind: 'bollard', x: -1349.86, z: 135.93, yaw: 0, group: 'pond', filler: true},
    {kind: 'bollard', x: -1347.34, z: 134.56, yaw: 4, group: 'pond', filler: true},
    {kind: 'bollard', x: -1351.71, z: 139.72, yaw: 1, group: 'pond', filler: true},
    {kind: 'lotusPad', x: -1340.66, z: 162.95, yaw: 40, scale: 1.2, note: 'pond', group: 'pond'},
    {kind: 'lotusPad', x: -1349.47, z: 163.91, yaw: 130, scale: 1.4, note: 'pond', group: 'pond'},
    {kind: 'lotusPad', x: -1355.95, z: 158.87, yaw: -110, scale: 0.9, note: 'pond', group: 'pond'},
    {kind: 'signpost', x: -1349.08, z: 133.19, yaw: -146.6, group: 'pond'},
    {kind: 'trashBin', x: -1337.04, z: 168.34, yaw: -56.1, group: 'pond', filler: true},
    // the lawn corner, south-east: the tree, stalls, planters (atmosphere); umbrellas (documented)
    {kind: 'wishTree', x: -1340, z: 180, yaw: 20, group: 'lawn'},
    {kind: 'bench', x: -1340.6, z: 183.2, yaw: 90, group: 'lawn'},
    {kind: 'bench', x: -1343.6, z: 180.6, yaw: -180, group: 'lawn'},
    {kind: 'bench', x: -1336.6, z: 181.2, yaw: 160.6, group: 'lawn'},
    {kind: 'stoneLantern', x: -1337, z: 177.4, yaw: 0, group: 'lawn'},
    {kind: 'stoneLantern', x: -1343.6, z: 183.6, yaw: 0, group: 'lawn'},
    {kind: 'stele', x: -1345.6, z: 176, yaw: 30, group: 'lawn'},
    {kind: 'stall', x: -1357, z: 173.2, yaw: 69.3, group: 'lawn'},
    {kind: 'stall', x: -1333.5, z: 172, yaw: 127.8, group: 'lawn'},
    {kind: 'parasol', x: -1327.8, z: 160, yaw: 0, color: '#c9412c', group: 'lawn'},
    {kind: 'parasol', x: -1327.6, z: 165.5, yaw: 40, color: '#3b7ddd', group: 'lawn'},
    {kind: 'parasol', x: -1330.8, z: 170.3, yaw: 80, color: '#2f9e6e', group: 'lawn'},
    {kind: 'planter', x: -1329.6, z: 156, yaw: 5, group: 'lawn', filler: true},
    {kind: 'planter', x: -1346.43, z: 175.25, yaw: -5, group: 'lawn', filler: true},
    {kind: 'planter', x: -1357.5, z: 187.5, yaw: 3, group: 'lawn', filler: true},
    {kind: 'planter', x: -1350.5, z: 187, yaw: -4, group: 'lawn', filler: true},
    {kind: 'planter', x: -1334, z: 185.5, yaw: 5, group: 'lawn', filler: true},
    {kind: 'planter', x: -1327.5, z: 184.5, yaw: -2, group: 'lawn', filler: true},
    {kind: 'streetLamp', x: -1354, z: 187.2, yaw: 0, group: 'lawn'},
    {kind: 'streetLamp', x: -1330.5, z: 185, yaw: 0, group: 'lawn'},
  ],
  // banner poles (幡): the cloth hangs from a cross bar pointing along yaw
  flags: [{x: -1356.29, z: 139.51, yaw: 33.41, height: 6.5}, {x: -1352.12, z: 136.75, yaw: -146.59, height: 6.5}],
  // incense smoke: y is the height of the bowl's mouth above the paving
  smoke: [{x: -1354.72, z: 136.08, y: 1.1, scale: 1.7}],
  koi: {count: 12}, ripples: 5,
  birds: {count: 6, radius: 30, rise: -8},
};

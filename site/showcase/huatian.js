// 华天禅寺: a showcase spot, empty so far. The evidence is in build/showcase/ref/huatian/dossier.md.
// Fill in the fields below as described at the top of spots.js; an empty spot builds nothing and costs nothing. Do not edit
// spots.js, index.js, props.js or ambience.js to add a spot: this file is the whole of it.
export const huatian = {
  id: 'huatian',
  place: '华天禅寺',   // the geodata place whose story the tap notes must quote
  centre: [-1372, -388],   // the middle of the spot, map metres; the distance cut-off is measured from here (placeholder until the spot is dressed)
  // Nothing is dressed: the gate terrace, the stupa lantern and the black censer (local_01, web_01) have no known position.
  // One tap note on the central hall (osm-way-609986537), quoting the second sentence of the 史料 story of 华天禅寺 in geodata.json.
  notes: {
    plaques: {title: '华天禅寺', text: '寺额“华天禅寺”为康有为所题，殿额“念佛禅堂”为赵朴初所题。'},
  },
  picks: [{x: -1363, z: -386, up: 5, r: 8, note: 'plaques'}],
  paving: [],
  props: [],
  fences: [],
  effects: {},
};

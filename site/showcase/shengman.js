// 胜鬘精舍: a showcase spot. Evidence: build/showcase/ref/shengman/dossier.md, photo local_01 (2011).
// The gate hall is built in site/temples/shengman.js. This spot has the one pair of objects local_01 shows at its steps.
//   lions  local_01: two white stone lions with red ribbons, one at each side at the foot of the steps, facing out (west). The spacing is read
//          off the photo against the door width; the photo shows the left one close and the second only at the edge, so the pair is an estimate.
// Not drawn: the small dark stand at the left of local_01 (a lamp or censer, not identifiable), the tea terraces in front (the ground texture
// already shows terraces), the wall with tile coping beside the hall (its line is unknown).
export const shengman = {
  id: 'shengman',
  place: '胜鬘精舍',   // the geodata place whose story the tap notes must quote
  centre: [-768, 1227],
  notes: {
    // story[0], 1st clause, whole: "安徽省重点寺院，位于中闵园西。"
    temple: {title: '胜鬘精舍', text: '安徽省重点寺院，位于中闵园西。'},
  },
  picks: [{x: -768.4, z: 1227.8, up: 3, r: 8, note: 'temple'}],
  paving: [],
  props: [
    // the steps' foot is 1.1 m of podium (5 risers at .225) west of the front wall, i.e. about 6 m west of the hall's centre
    {kind: 'stoneLion', x: -775.4, z: 1224.4, yaw: 180, note: 'temple'},
    {kind: 'stoneLion', x: -775.4, z: 1231.2, yaw: 180, mirror: true, note: 'temple'},
  ],
  fences: [],
  effects: {},
};

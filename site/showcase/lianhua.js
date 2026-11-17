// 莲花庵: a showcase spot. Evidence: build/showcase/ref/lianhua/dossier.md, photo web_01.
// The hall itself is built in site/temples/lianhua.js; this spot has the one object web_01 shows in front of it.
//   censer  web_01: a bronze tripod censer with a lidded top and bell-lugs on the court at the facade's left (the viewer's left), a few
//           metres from the corner. The distance from the wall is read off the photo against the door, so it is an estimate.
// Nothing else is drawn: the photo shows no lions, trees or paving worth placing, and the rest of the court is not photographed.
export const lianhua = {
  id: 'lianhua',
  place: '莲花庵',   // the geodata place whose story the tap notes must quote
  centre: [-789, 1177],
  notes: {
    // story[0], whole: "玉兰在九华山极少见，目前仅在中闵园莲花庵附近发现 5 株胸径达 50 厘米以上的大树。"
    magnolia: {title: '莲花庵', text: '玉兰在九华山极少见，目前仅在中闵园莲花庵附近发现 5 株胸径达 50 厘米以上的大树。'},
  },
  picks: [{x: -789.1, z: 1177.6, up: 4, r: 7, note: 'magnolia'}],
  paving: [],
  props: [
    // a person facing the south-facing facade looks north, so the viewer's left is west: the censer stands 4.5 m west of the door and 3.2 m out from the wall
    {kind: 'tripodCenser', name: 'censer', x: -793.6, z: 1185.5, yaw: -90, scale: 1.0},
  ],
  fences: [],
  effects: {smoke: [{prop: 'censer'}]},
};

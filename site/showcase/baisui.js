// 百岁宫 (the ridge complex round (-725, -150), its court, pool and the 五百罗汉堂 terrace): a showcase spot. Evidence: build/showcase/ref/baisui/
// dossier.md and its photos. The architecture (hall, terraces, pool, 兜率院 gate house) is in site/temples/baisui.js; this file only dresses it.
//
// What is here, and what each thing is based on:
//   the bronze censer   local_03 (right edge) and web_08: a dark bronze pagoda-shaped censer, three tiers, at the south end of the hall
//                       terrace. Its smoke: local_03 shows haze there. The tier count (3) is read off web_08.
//   the glazed jars     local_03, web_07/web_08: large brown glazed jars used as planters on the hall terrace beside the granite balustrade.
//                       Three are placed (the photo shows about one in every four posts); the spacing is approximate.
//   the pine            local_03: a pine at the north end of the hall, its crown over the terrace corner. Its exact place is approximate.
//   the tap note        geodata.json, 百岁宫 story (建筑): the five-storey block that holds the whole temple.
// Heights: the props have no y; they stand on the hall court that site/temples/baisui.js builds (the map's heightAt returns the court's level there).
// Not here on purpose (the dossier says unknown): the entrance gate pavilion, its stair, lions, stele, pennant and boulder; the 百岁泉 enclosure.
// The court paving follows the terrain (see paving below).
export const baisui = {
  id: 'baisui',
  centre: [-728, -125],
  notes: {
    block: {title: '一座五层楼里的寺院', text: '从山门看大殿只有一层，从后门看却是五层，楼里还有巨岩横陈。'},
    // source: geodata.json 百岁宫 story[1].text (建筑), last sentence: "从山门看大殿只有一层，从后门看却是五层，楼里还有巨岩横陈。"
  },
  picks: [
    {x: -746, z: -203, up: 8, r: 16, note: 'block'},
  ],
  // the court is paved by the kit (site/temples/baisui.js: a level granite court), so no spot paving
  paving: [],
  props: [
    {kind: 'pagodaCenser', x: -729.6, z: -102.3, yaw: 0, n: 3, name: 'luohanCenser', group: 'temple'},
    {kind: 'glazedJar', x: -729.9, z: -128.7, yaw: 0, group: 'temple'},
    {kind: 'glazedJar', x: -730.4, z: -120.7, yaw: 0, group: 'temple'},
    {kind: 'glazedJar', x: -730.9, z: -112.7, yaw: 0, group: 'temple', filler: true},
    {kind: 'mountainPine', x: -728.8, z: -131.9, yaw: 20, group: 'temple'},
  ],
  fences: [],
  effects: {smoke: [{prop: 'luohanCenser'}]},
};

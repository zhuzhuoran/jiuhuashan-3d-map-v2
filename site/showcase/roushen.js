// 肉身宝殿 (the hall at about (-1779.5, 326), facing north onto its forecourt): the forecourt paving, the censers, the 華表, the flagpole, the
// stele and the terrace balustrade. Evidence: build/showcase/ref/roushen/dossier.md; the two photos that carry this file are the owner's own,
// owner_1_hall_front_stair.jpg and owner_2_forecourt_censers.jpg. The hall, its terrace, stairs and the corner pavilions are built in
// site/temples/roushen.js (the terrace is a kit court, so props standing on it read its level from the ground without a `y`; the balustrade along its edge is the court's).
//
// Position frame: A(lx, lz) is the hall's: lz grows from the hall toward the forecourt (north), lx grows to the WEST (the right-hand side of a
// visitor who stands on the forecourt looking at the hall). yaw: degrees about the vertical (0 faces east, 90 north, -90 south, 180 west).
//
// What each thing is based on, and what is only approximate:
//   the paving     owner_2 foreground and local_01: large rough-dressed grey granite slabs laid in straight courses, some 1 m wide. Outline from
//                  sat_hall: the pale open ground x -1797..-1759, z 290..313 (the rest of the forecourt, east of the east pavilion, is left out);
//                  cut round the three stairs and the two pavilions. Slab tones and joints are a judgement.
//   two bronze     owner_2 (right, big, smoking, three legs, two-layer pagoda lid on four dragon-wrapped columns, inscription 月身寶殿 round the
//   tripod censers bowl) and local_01 / web_11 (two of them in front of the stair, one either side). Distance from the stair foot read off
//                  owner_2 and local_01; approximate.
//   two bell-hung  owner_1 (left and right of the stair top, tall, five or so tiers with bells), owner_2 (left), web_11 and web_14 (the same form:
//   pagoda censers three tiers, dragon-head corners, bells). Standing on the terrace just outside the hall's front corners (owner_1: level with the wall's ends); the tier count is read off owner_1.
//   stone lions    owner_1 (one either side of the stair foot, on low plinths), owner_2 and local_01; they face the forecourt.
//   华表           local_01 right edge: a dark stone dragon pillar with a lantern, on the forecourt beside the west side stair. Position approximate.
//   flagpole       local_01, web_03, web_11: a tall white pole with a red flag, on the terrace between the right-hand edge of the stair and the right pagoda censer (web_11, local_01). Position approximate.
//   stele          owner_2 left, at the foot of the terrace wall beside the east side stair: a black stone with light characters (九华山月身殿 is what
//                  the characters seem to say; the stele here carries stand-in marks only).
// Not here on purpose (the photos do not show them, or the dossier lists them as unknown): shrubs in planters at the stair sides (web_10, positions
// unclear), the small black censer lanterns beside the stair (owner_2, local_01: too small to place), the yellow kiosk censer at the foot of the
// 地藏禅寺 stair (web_09: the stair's foot is not pinned down), tall broadleaf trees behind the hall, crowds, coloured prayer flags (permanent or not:
// ask the owner), the lawn with the path (web_02), stalls.
import {A} from '../temples/roushen.js';

const a = (lx, lz) => A(lx, lz), box = (lx0, lx1, lz0, lz1) => [a(lx0, lz0), a(lx1, lz0), a(lx1, lz1), a(lx0, lz1)];

export const roushen = {
  id: 'roushen',
  centre: [-1779.5, 316],   // the middle of the forecourt in front of the hall (the distance cut-off is measured from here)
  // Three stickers. Each sentence is shorter than a sentence of this place's `story` in site/data/geodata.json (place 肉身宝殿) and says no more.
  notes: {
    // story[1] (史料): "今天殿中的七级八角木塔为清代所建，立在石塔之上，高 17 米。"
    tower: {title: '殿中木塔', text: '殿中的七级八角木塔为清代所建，立在石塔之上，高 17 米。'},
    // story[0] (信仰): "金乔觉圆寂后被尊为地藏菩萨应化，僧徒在神光岭上建起肉身宝殿，这里成为佛教信徒朝拜地藏菩萨的圣地。"
    faith: {title: '肉身宝殿', text: '金乔觉圆寂后被尊为地藏菩萨应化，僧徒在神光岭上建起肉身宝殿。'},
    // story[3] (提示): "殿内是礼拜的地方，请保持安静，拍照先看现场是否允许。"
    quiet: {title: '殿内请安静', text: '殿内是礼拜的地方，请保持安静，拍照先看现场是否允许。'},
  },
  // Invisible tap spheres (centre `up` m above the ground): the door, the upper storey, the stair.
  picks: [
    {x: a(0, 8)[0], z: a(0, 8)[1], up: 4.5, r: 3.5, note: 'quiet'},
    {x: a(0, 3)[0], z: a(0, 3)[1], up: 11, r: 5.5, note: 'tower'},
    {x: a(0, 17)[0], z: a(0, 17)[1], up: 2, r: 4, note: 'faith'},
  ],

  paving: [{
    pattern: 'bond',
    polygon: [[-1797, 290.5], [-1759, 290.5], [-1759, 311.8], [-1797, 311.8]],
    // the three stairs (with their cheeks and the lions at the main one's foot) and the two pavilions' bases
    exclude: [box(-4.5, 4.5, 11.6, 20.8), box(11.2, 15.8, 11.6, 20.2), box(-15.8, -11.2, 11.6, 20.2),
      [[-1788.4, 293.8], [-1782.2, 293.8], [-1782.2, 300.2], [-1788.4, 300.2]], [[-1765.4, 295], [-1758.8, 295], [-1758.8, 302], [-1765.4, 302]]],
    direction: 0, lift: 0.2, seed: 5, slab: {depth: 0.9, lenMin: 1.1, lenMax: 1.8},
    tones: ['#9a9588', '#8f8a7d', '#a29d90', '#85807a'], joint: '#615d55', kerbColor: '#7a756a',
  }],

  props: [
    // the two big bronze censers on the forecourt, one either side of the stair foot (named so smoke can leave them)
    {kind: 'tripodCenser', x: a(6.4, 23)[0], z: a(6.4, 23)[1], yaw: 0, name: 'tripodW', group: 'forecourt'},
    {kind: 'tripodCenser', x: a(-6.4, 23)[0], z: a(-6.4, 23)[1], yaw: 0, name: 'tripodE', group: 'forecourt'},
    // the two bell-hung pagoda censers on the terrace at the hall's front corners
    {kind: 'pagodaCenser', x: a(10.6, 12.3)[0], z: a(10.6, 12.3)[1], variant: 'bells', n: 4, name: 'pagodaW', group: 'terrace', on: 'terrace'},
    {kind: 'pagodaCenser', x: a(-10.6, 12.3)[0], z: a(-10.6, 12.3)[1], variant: 'bells', n: 4, name: 'pagodaE', group: 'terrace', on: 'terrace'},
    // the flagpole on the terrace's front edge at the right of the stair, the dragon pillar beside the west side stair, the stele at the east wall foot
    {kind: 'flagpole', x: a(6.9, 13.2)[0], z: a(6.9, 13.2)[1], yaw: 0, group: 'terrace', on: 'terrace'},
    // the pair of stone lions at the stair foot (owner_1, owner_2, local_01), facing the forecourt; drawn here, not by the stair, to keep the temple budget
    {kind: 'stoneLion', x: a(5.5, 20.4)[0], z: a(5.5, 20.4)[1], yaw: 90, group: 'forecourt'},
    {kind: 'stoneLion', x: a(-5.5, 20.4)[0], z: a(-5.5, 20.4)[1], yaw: 90, group: 'forecourt'},
    {kind: 'dragonPillar', x: a(18.4, 17)[0], z: a(18.4, 17)[1], yaw: 0, group: 'forecourt'},
    {kind: 'redStele', x: a(-8.6, 15.2)[0], z: a(-8.6, 15.2)[1], yaw: 90, scale: .8, variant: 'wide', color: '#e6dfc8', group: 'forecourt'},
  ],

  fences: [],   // the terrace's balustrade is part of the court built in site/temples/roushen.js

  // incense smoke on the four censers (owner_2: the big one smokes heavily)
  effects: {
    smoke: [{prop: 'tripodW'}, {prop: 'tripodE', scale: 1.1}, {prop: 'pagodaW', scale: .7}, {prop: 'pagodaE', scale: .7}],
  },
};

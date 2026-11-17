// 香山茅蓬: data corrections only. Evidence: build/showcase/ref/xiangshan/dossier.md.
// The satellite image shows five roofs in a bamboo clearing; the data has two small roofprints that sit on parts of them. Walls and roofs follow
// web_02 / web_01 (white pebble-set walls, dark-grey tile, stepped gables, granite gate frame) and the official 白墙褐瓦 text. Nothing is hand-built:
// the gatehouse of web_01 cannot be placed (its position is unknown).
export const name = '香山茅蓬';

const WALL = '#efece4', ROOF = '#80858a';

export const corrections = {
  moveBuildings: {
    'overture-1d145a7a-6b96-4501-85cf-1d681c6a9efe': {ring: [[-416.8, 1472], [-404.6, 1472], [-404.6, 1482], [-416.8, 1482]], why: 'sat_plain: the north-east roof of the clearing spans x -416.8..-404.6, z 1472..1482; the roofprint covered only part of it'},
    'overture-70f1a823-9a8b-4356-9099-48a591736ba4': {ring: [[-425.8, 1482.3], [-409, 1482.3], [-409, 1498.3], [-425.8, 1498.3]], why: 'sat_plain: the central hip roof spans x -425.8..-409, z 1482..1498; the roofprint was a small square on its middle'},
  },
  addBuildings: [
    {id: 'temple-xiangshan-nw', ring: [[-427, 1471.7], [-417.6, 1471.7], [-417.6, 1482.3], [-427, 1482.3]], facing: 180, wallColor: WALL, roofColor: ROOF, levels: 2, horseHead: true, why: 'sat_plain: a grey roof at x -427..-417.6, z 1472..1482 (north-west range of the courtyard) has no footprint'},
    {id: 'temple-xiangshan-south', ring: [[-429.4, 1495.4], [-416, 1495.4], [-416, 1507.3], [-429.4, 1507.3]], facing: 180, wallColor: WALL, roofColor: ROOF, levels: 2, horseHead: true, why: 'sat_plain: a grey roof at x -429.4..-416, z 1495..1507 (south range) has no footprint'},
  ],
  restyle: {
    'overture-1d145a7a-6b96-4501-85cf-1d681c6a9efe': {wallColor: WALL, roofColor: ROOF, style: 'temple', horseHead: true, levels: 2, why: 'web_02, web_01: white pebble-set wall, dark-grey tile, stepped gable; official guide 白墙褐瓦 (research/r3/architecture-temples.json)'},
    'overture-70f1a823-9a8b-4356-9099-48a591736ba4': {wallColor: WALL, roofColor: ROOF, style: 'temple', horseHead: true, levels: 2, why: 'web_02, web_01: white pebble-set wall, dark-grey tile; sat_plain shows grey roofs; official 白墙褐瓦'},
    'overture-c343dcad-b015-4cf2-a691-e9f57593a47c': {roofColor: '#4a78c0', why: 'sat_plain: the small roof at (-437, 1515) is bright blue steel sheet'},
  },
  modelNotes: {'香山茅蓬': '按卫星影像放了竹林空地里的五座屋顶：白色墙面、深灰瓦、马头墙，样子参考网上一组带“香山茅蓬”的实拍（石子嵌墙、花岗石门框）和官方“白墙褐瓦”的说法。每座房子的层数、门楼的位置、院里的泉井和牡丹都没有可靠位置，没有画。'},
};

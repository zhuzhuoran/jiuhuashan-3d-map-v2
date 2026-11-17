// 龙池庵: data corrections only. Evidence: build/showcase/ref/longchi/dossier.md (local_01, web_01, web_03, satellite grid).
// Shown: a village-house nunnery (民居式, official plan) with ochre-yellow plastered walls, brown-red clay tile, two storeys with small
// windows and stepped gable walls, an arched door under a tiled hood with the plaque 龙池庵 (local_01, web_01, web_03). The five mapped
// footprints on the hairpin of the road (sat_outlines) were white houses with grey roofs; they are recoloured. The gate is not built:
// its position is INFERRED (see build()).
export const name = '龙池庵';

const wall = '#E0A92E', roof = '#8A4B35';
const why = 'local_01, web_01: ochre-yellow plaster walls, brown-red clay tile, two storeys; footprint lies on the roofs at the road hairpin (sat_outlines)';

export const corrections = {
  restyle: {
    'osm-way-610262604': {wallColor: wall, roofColor: roof, levels: 2, horseHead: true, why: 'web_01 shows stepped gable walls on the main building; ' + why},
    'osm-way-610262602': {wallColor: wall, roofColor: roof, levels: 2, why},
    'osm-way-610262601': {wallColor: wall, roofColor: roof, levels: 2, why},
    'osm-way-610262603': {wallColor: wall, roofColor: roof, levels: 2, why},
    'overture-9d4e1cae-d0e1-4533-a462-50e9a49c2d79': {wallColor: wall, roofColor: roof, levels: 2, why},
  },
  modelNotes: {
    '龙池庵': '外观按实拍照片：赭黄色抹灰墙、褐红色小青瓦（陶瓦）、两层、山墙呈阶梯状。拱门山门（“龍池菴”匾、阶梯山墙）按照片建出，位置由卫星图和地势推断：放在院子朝向盘山公路（东北）的一侧，沿这条边具体在哪里可能差几米；其余建筑轮廓来自地图数据，仅为示意。',
  },
};

// GATE (inferred, confidence POSSIBLE to LIKELY: facing likely, spot along the edge possible). web_01 / local_01 look at the gate and the plaque from a
// stone bank BELOW it, so the gate faces the downhill side. Kit ground heights fall from 560 (SW) to 543 (NE) across the compound, the road hairpin
// (satellite, dashed) runs round its NE side, and the open yard of the satellite lies between the roofs and that road. The gate is therefore put on the
// yard's NE edge, front to the road (40 deg). Along that edge it could be several metres either way. The plaque reads 龍池菴 as photographed
// (local_01: the board, read right to left); the vertical 龍池庵 on the big gable is not drawn.
export function build(kit) {
  kit.gateTower({at: [-1279, -1404.5], facing: 40, width: 6.4, depth: 3.4, storeys: 1, storeyHeight: 4.2, roofs: 1, towerWidth: 6.4, projection: .1,
    wallColor: '#E0A92E', roofColor: '#5f5a55', wingRoofColor: '#5f5a55', stepGables: true, doors: 1, doorWidth: 2.1, doorHeight: 3.2, doorColor: '#2a1a14', doorFrame: '#e9c25a',
    plaque: {text: '龍池菴', field: '#6b2a2a', ink: '#f2d070', width: 1.9}});
}

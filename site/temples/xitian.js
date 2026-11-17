// 西天寺: data corrections only. Evidence: build/showcase/ref/xitian/dossier.md (local_01 and satellite grid; web results showed other temples).
// Shown: yellow walls (local_01: yellow gate and hall with blue-green glaze trim; research/r3 notes yellow-walled blocks on this ridge).
// NOT built: the hall with the 大雄宝殿 plaque and its balustraded stair (local_01): where it stands is not known. 古地藏洞 (-909,-350) and
// 万福寺 (-924,-371) are 110 m east on another terrace and are not part of this module.
export const name = '西天寺';

const why = 'local_01 (去哪儿攻略, caption 西天寺黄色山门与石阶): yellow plastered walls; footprint lies on the temple roofs of sat_outlines';

export const corrections = {
  restyle: {
    'osm-way-610262591': {wallColor: '#D8A035', roofColor: '#6A7B78', why: 'local_01: yellow walls; sat_plain: the roof is a pale grey-green sheet; ' + why},
    'overture-24932d8e-cca3-4438-9dcb-874f4dc1533b': {wallColor: '#D8A035', why},
    'overture-8af23dac-f107-42ef-b195-b78ea5c30b0f': {wallColor: '#D8A035', why},
    'overture-65b770eb-bc58-40d4-9b5a-5ccba6730e05': {wallColor: '#D8A035', why},
    'overture-e07be533-c933-40d8-83cd-e7b772b28dbe': {wallColor: '#D8A035', why},
  },
  modelNotes: {
    '西天寺': '只按一张照片和卫星图做了颜色：墙为黄色。大殿（匾额“大雄宝殿”、栏杆石阶）的位置没有资料，地图上没有建出；其余屋顶是卫星图上机器识别的轮廓，仅为示意。',
  },
};

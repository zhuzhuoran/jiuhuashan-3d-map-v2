// 长生庵: data corrections only. Evidence: build/showcase/ref/changsheng/dossier.md.
// The photos (local_01, web_a/web_b: 九华遍路 and fjdh.cn) show a two-storey deep-ochre block with a dark grey tile roof, small hooded
// windows, the characters 長生庵 down the wall and a court in front with a tree and a dark bronze pagoda censer. The map pin (-1464, 190)
// stands in an open paved court whose NORTH-WEST side is osm-way-609768162 (23 x 17 m, drawn as a white 3-storey town house); that block is
// the best match for the photographed one (court in front of its south face, the pin in the court). Confidence: medium-low, the owner has
// not confirmed which house it is; the satellite roofs of the old town are too small and dull to tell the block apart.
export const name = '长生庵';

export const corrections = {
  restyle: {
    'osm-way-609768162': {style: 'temple', kind: 'temple', name: '长生庵', precinct: '长生庵', wallColor: '#D8A035', roofColor: '#3D4141', levels: 2, wallHeight: 9, roofRise: 3, hip: false, horseHead: false, lattice: false, lanterns: false,
      why: 'local_01, web_a/01, web_a/02: deep-ochre walls under a dark grey tile roof, two storeys, standing on the south-east court where the 长生庵 pin lies; the map drew a white house'}},
  modelNotes: {'长生庵':
    '按网友实拍照片复原：赭黄色墙面、深灰色瓦顶的两层房屋，门前有院子和一座深色铜香炉。房屋是在院子西北侧选了最吻合的一栋，尚未经业主确认，具体是哪一栋、尺寸和门的位置都是估计。'}};

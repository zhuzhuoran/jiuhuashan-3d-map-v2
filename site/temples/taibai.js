// 太白书堂: data corrections and hand-built structures. Evidence: build/showcase/ref/taibai/dossier.md (photos, satellite grid).
// Fill in from the dossier; the contract (every field and builder) is the comment at the top of ./index.js.
export const name = '太白书堂';

// Evidence (build/showcase/ref/taibai/): web_01, web_02 (the compound from the pond side: white plaster walls, grey tile, 马头墙 gables, a red
// timber gallery, a small dark-roofed pavilion), web_03 (the plaque 太白书堂), local_01 (2010: white high wall behind the ginkgo). The mapped
// outlines were drawn as a street shop (terracotta) and an old-street house (brown). The pavilion is not built: its position is not fixed.
export const corrections = {
 restyle: {
  'osm-way-609761311': {style: 'minyuan', wallColor: '#F0EEE8', roofColor: '#6A6F72', horseHead: true, levels: 2, why: 'web_01, web_02, local_01: white plaster walls, grey tile and stepped gables, not terracotta shop roofs'},
  'osm-way-609761312': {style: 'minyuan', wallColor: '#F0EEE8', roofColor: '#6A6F72', horseHead: true, why: 'web_01, web_02: white plaster walls, grey tile and stepped gables, not brown roofs'}},
 modelNotes: {'太白书堂': '按实拍照片改了配色：白色粉墙、灰瓦、马头墙，而不是普通寺庙的黄墙；院内的红柱回廊、小亭和古银杏在照片里有，但位置没有依据，未建。'}};

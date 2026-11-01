# Third-party notices · Direction B 水墨山水

本原型仅由 `?proto=B` 激活。以下资源均来自工作树现有文件或本机已有构建工具；本次没有下载资源。字体和 Splitting 为用户预置的未跟踪文件，随本原型交付。所有原有照片及地理数据继续沿用各自来源/许可说明，本次没有新增照片或变更其许可。

## 资源清单

| 名称 | 版本 | 来源 URL | 许可 | 使用方式 / 交付位置 |
| --- | --- | --- | --- | --- |
| Three.js | r160 / 0.160.0 | https://github.com/mrdoob/three.js/tree/r160 | MIT | 既有 vendored 库，`site/vendor/build/three.module.js` 和 addons；现有 `site/vendor/LICENSE-three.txt`，并包含于 app.bundle.js |
| LXGW WenKai Regular / 霞鹜文楷 | 1.530；字体 name 表标注 October 18, 2026；用户提供的本站子集 | https://github.com/lxgw/LxgwWenKai | SIL Open Font License 1.1，含原作者关于网页子集保留名称的额外许可 | Vendored，`site/fonts/lxgw-wenkai-subset.woff2`、`OFL.txt`、`subset-chars.txt`；保留 LXGW WenKai 名称，仅网页加载，不作为桌面字体发布 |
| Splitting.js | 1.1.0（用户提供） | https://github.com/shshaw/Splitting | MIT | Vendored，`site/vendor/splitting/splitting.min.js`、`splitting.css`、`LICENSE.md`；仅 B 首帧后动态加载 |
| esbuild | 0.25.10 | https://github.com/evanw/esbuild/tree/v0.25.10 | MIT | 既有本机构建工具，未新增 vendored 副本；用于 scripts/build_web.sh，不在浏览器运行 |
| B 宣纸纹理 | 本原型 v1，192 × 192 RGBA，40,100 bytes | 本工作树 `site/paper-b.png` | 本次原创，非第三方素材 | 固定随机种子 2411，用 Pillow 生成墨色 alpha 噪声，无外部图片输入；唯一新增图片 |
| B 地形设色和建筑背面挤出 shader、展卷 CSS | 本原型 v1 | 本工作树 `site/proto.js`、`site/proto.css` | 本次原创，非第三方 shader | 仅使用 Three.js 提供的标准 shader chunk 接口，没有复制外部效果代码 |

## Inspiration only — no code copied

以下为用户 brief / mood board 列出的参考方向，不打包、不导入、不复制代码或图片；版本未指定。MIT 的标注来自用户提供的 brief，本次未联网重新核实。不存在这些仓库的运行时依赖。

| 参考 | 版本 | 来源 URL | brief 标注许可 | 实际关系 |
| --- | --- | --- | --- | --- |
| OmarShehata/webgl-outlines | 未指定；非依赖 | https://github.com/OmarShehata/webgl-outlines | MIT | 描边方法参考；本原型独立编写背面挤出，无该仓库代码 |
| gl-transitions | 未指定；非依赖 | https://github.com/gl-transitions/gl-transitions | MIT | brief 的转场参考；本原型仅原创 CSS 展卷，未使用其 GLSL 或转场图片 |
| theTenScenesOfWestLake | 未指定；用户 mood board 截图 | https://xihu10.sqsl.art/ | MIT | 仅青绿与纸色视觉参考，没有复制代码、模型或图像 |

未使用 cn-font-split、pmndrs/postprocessing、OutlinePass、Shadertoy、React Bits、hanzi-writer 字形数据，亦未复制 webgl-landscape、Chinese-Painting-Shader、threejs-ink-mask 等未确认许可来源。字体直接使用已提供子集；未声称已运行 cn-font-split。

## 许可全文

以下逐字保留已交付资源附带的许可，原文件亦保留在各资源目录。原创文件不套用第三方版权声明。

### Three.js — MIT

```text
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

### Splitting.js 1.1.0 — MIT

```text
MIT License

Copyright (c) 2018 Stephen Shaw

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### LXGW WenKai — SIL OFL 1.1（含版权及额外许可）

```text
Copyright 2021-2026 LXGW (https://github.com/lxgw/LxgwWenKai), with Reserved Font Name '霞鹜', '霞鶩', '落霞孤鹜', '落霞孤鶩' and 'LXGW'. [ADDITIONAL PERMISSION] The Reserved Font Names '霞鹜', '霞鶩', '落霞孤鹜', '落霞孤鶩' and 'LXGW' may continue to be used in Modified Versions recompiled from the Original Version, without modifications to the font source code; or in Modified Versions subsetted or converted to other formats (e.g., WOFF/WOFF2) solely for web font delivery, provided such Modified Versions are not made available as installable desktop fonts (e.g., on mainstream platforms like Google Fonts, or third-party non-commercial platforms recognized by the author @lxgw; other web font platforms please contact the author @lxgw for confirmation).
Copyright 2020 The Klee Project Authors (https://github.com/fontworks-fonts/Klee)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

### esbuild 0.25.10 — MIT（构建工具，非 vendored 新资源）

```text
MIT License

Copyright (c) 2020 Evan Wallace

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

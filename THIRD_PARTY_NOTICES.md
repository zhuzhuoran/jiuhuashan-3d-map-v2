# Direction A · 云海日出：资源与许可

此原型没有新增第三方运行时、图片、噪声纹理或字体。新增 GLSL 与镜头接入代码为本项目编写。未访问网络，未复制 Shadertoy、React Bits 或无许可仓库的代码。

| 名称 | 版本／范围 | 来源 | 许可及使用方式 |
| --- | --- | --- | --- |
| three.js | 项目既有 r160；沿用 `site/vendor/` | https://github.com/mrdoob/three.js/tree/r160 | MIT；既有运行时及 shader chunks 继续使用，完整原始许可保留于 `site/vendor/LICENSE-three.txt`，并列于下方。 |
| three.js — `webgl_shaders_sky` | 概念参考，未引入 `Sky.js` | https://threejs.org/examples/webgl_shaders_sky.html | MIT；**inspiration only, no code copied**。只参考天顶、地平线、太阳方向之间的关系。自写渐变、太阳盘和光晕，未引入完整大气散射。 |
| Nugget8 / Three.js-Ocean-Scene | 简报提供的 README 画面；未下载／固定任何代码版本 | https://github.com/Nugget8/Three.js-Ocean-Scene | MIT（依据已提供简报的许可核对记录）；**inspiration only, no code copied**。仅参考移动端低成本天空渐变与太阳盘的表现方式，未引入海洋、水面或天空代码。 |

未使用 takram/three-geospatial、ez-tree、gpgpu_birds、pmndrs/postprocessing；它们没有新增资源或代码进入原型。所有新着色器都可在本地源码直接审阅。

## MIT License — three.js r160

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

上述为项目中实际使用的 MIT 软件的完整许可正文。Nugget8 仅为画面／概念灵感，无软件副本分发；未在离线环境中杜撰其版权年份或作者声明。

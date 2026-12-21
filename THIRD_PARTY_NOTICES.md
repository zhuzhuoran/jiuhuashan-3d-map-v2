# Code, data and media rights / 代码与素材使用范围

[中文说明](README.md) · [English guide](README.en.md) · [逐张图片清单 / Image inventory](research/place-photos/RIGHTS.md)

**只有维护者有权许可的原创程序代码采用 [MIT](LICENSE)。** 复用代码时请保留版权和许可声明。第三方代码按原许可使用，照片、缩略图、地理数据、导览内容、文献、截图、名称和标识不随代码一并授权。能在 GitHub 上下载，不代表能把整站复制到别处发布。若要改作其他景区的地图，建议保留程序和必要的第三方声明，换用有权使用的数据、图片和文案。

**The root [MIT License](LICENSE) applies to the maintainer’s original software only.** Examples include the application logic, HTML templates and styles in `site/`, original build and data-processing scripts, tests and deployment code. Preserve the MIT copyright and permission notice in copies or substantial portions of that software. Other components keep their own terms, including when embedded in a script, a bundle, an offline page or a screenshot. This file describes scope; it does not change any upstream license.

## Software / 程序

| Component | Notice to retain |
| --- | --- |
| [Three.js and included add-ons](site/vendor/) | [MIT, © 2010–2023 three.js authors](site/vendor/LICENSE-three.txt). This includes the Three.js code in `site/app.bundle.js`. |
| [coordtransform 2.1.2](scripts/lib/package/) | [MIT, © 2015 记忆的残骸](scripts/lib/package/LICENSE). |

A build may combine these components with original code and non-code material. Do not infer the license for the whole output from its file extension. Check separately installed build and test dependencies under their own terms.

## Map sources / 地图与地形

以下按仓库的[来源记录](site/data/provenance.json)、[资料与许可面板](site/data-notes.js)和[使用说明](使用说明.md)列出。各来源的条款只适用于相应部分，不能用其中一项许可概括整个数据库。

The following are source-level records, not a single license for [the combined data](site/data/). Retain attribution, identify modifications and check the applicable sharing obligations before distributing a database or a map made from it.

| Source | Use and recorded terms |
| --- | --- |
| © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) | Building footprints and transport features. [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Check obligations for produced works and derivative databases separately. |
| [Overture Maps](https://docs.overturemaps.org/attribution/) | Buildings (release `2026-09-23.1`): ODbL. The project records [CDLA-Permissive-2.0](https://cdla.dev/permissive-2-0/) for the Places input. Preserve upstream source notices. |
| [East Asia building footprints, Qian Shi et al. (2023)](https://doi.org/10.5281/zenodo.8174931) | Supplied through Overture, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Clipped, deduplicated, simplified and extruded with inferred roofs. |
| [3D-GloBFP, Che et al. (2024)](https://doi.org/10.5194/essd-16-5357-2024) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) per the project notes. Used to rank building heights within an area, not as surveyed heights. |
| [Copernicus DEM GLO-30](https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model) | Terrain derived from data © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided by ESA under Copernicus. The project notes also identify ALOS AW3D30 (JAXA) and NASADEM (NASA) as patch sources. Consult the product terms before redistribution. |

## Photos, text and other material / 图片、文字与其他素材

- **[图片清单](research/place-photos/RIGHTS.md)** 逐项对应 `site/media/` 内的主图和缩略图。47 张照片没有记录开放许可，另有 4 张仅列出 CC BY-NC-ND 2.0，不能据此用于商业推广或传播改编版本。地点核验不等于版权核验。未确认用途许可前，请勿将这些图片打包再发布。
- **[Image inventory](research/place-photos/RIGHTS.md):** check each image and its thumbnail. Some have no stated license; others require credit, share-alike, noncommercial use or no derivatives. The guesthouse photos and supplied reference graphic carry no public reuse grant from this project. A link, watermark or attribution alone is not permission.
- **Guide and source material:** place descriptions, quotations, route text, linked websites, archived documents and reference images in [research/](research/) are not licensed by the root MIT file. See [place-by-place research](research/place-details/README.md) for source details. Consult the rights holders for uses not covered by an applicable license or law.
- **Screenshots and branding:** [效果图/](效果图/) and [发布结果/](发布结果/) include screenshots, previews and publication materials. The software license does not grant rights to embedded imagery, the guesthouse identity, names, logos or other marks, or imply endorsement.

For a missing credit or incorrect license, [open an issue](https://github.com/zhuzhuoran/jiuhuashan-3d-map-v2/issues) with the file path, source page and a public rights statement if available. Do not post private contracts, contact details or identity documents.

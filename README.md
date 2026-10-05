# 九华山三维地图 v2 · 卡通光影版

九华街、百岁宫、闵园、天台、花台一带（约 5.47 × 5.54 公里）的可交互三维导览，重点标注居之林民宿。依据公开地图、商家平台、规划文件和照片复原，不是倾斜摄影或实测成果。

完整的数据来源、精度说明和每轮改动记录见 [使用说明.md](使用说明.md)。

后续主仓库为 `zhuzhuoran-cmd/jiuhuashan-3d-map-v2`。画面采用 v2 的三段卡通光影、1.6 倍地形增强、成片树林及更新后的寺庙和公共设施模型；原仓库截至 `aa2d378` 的后续提交已合入，包括两项抽屉触摸修复和回归测试。GitHub Pages 继续使用下面的原网址。

寺庙与景点详情的本轮资料、逐项出处和待补充清单见 [详情卡片资料记录](research/place-details/README.md)，32张高清实拍（三批收录）及其作者、日期和许可见 [实拍收录记录](research/place-photos/README.md)。修改已核实内容后依次运行 `.venv/bin/python scripts/r3/place_details.py`、`.venv/bin/python scripts/r3/place_photos.py`、`.venv/bin/python scripts/r3/photo_thumbs.py` 应用，再运行 `sh scripts/build_offline.sh` 更新离线版。照片在卡片顶部显示，点开可放大；拍摄年份直接标在缩略图上。

地图首屏不请求地点照片；打开地点卡片后才加载这个地点的照片缩略图，点开放大后只加载当前原图，切换照片时再加载下一张。卡片里显示的是 `photo_thumbs.py` 生成的缩略图（`site/media/thumbs/`，960 像素宽，竖幅居中裁成正方形，与卡片的居中裁切显示一致）；尺寸和文件本身已较小的照片直接使用原图，居之林使用既有 960 宽照片。换照片或加照片后重跑这个脚本；`--check` 检查缩略图与数据一致，已加入 `test_map_fixes.sh`，同时检查大图按需加载及切换行为。

## 本地运行

```sh
python3 -m http.server 8769 --bind 127.0.0.1 --directory site
```

然后打开 http://127.0.0.1:8769/ 。浏览器需要支持 WebGL。

网页加载的是打包压缩后的 `site/app.bundle.js`（含 Three.js，gzip 后约 227 KB，原来分 14 个文件约 396 KB），不是 `app.js` 源码。**改了 `site/` 下任何 `.js` 之后都要运行 `sh scripts/build_web.sh`**，再刷新页面；它重新打包，并把 `index.html` 里的版本参数换成新包的哈希，手机不会继续用旧缓存，源码模块的 `?v=` 不必再手改。`sh scripts/build_web.sh --check` 检查打包是否最新（已加入 `test_map_fixes.sh`）；连续打包结果逐字节一致。`test_map_fixes_browser.cjs` 需要往源码里注入检查入口，它的测试服务器改为直接加载 `app.js` 源码。

在手机上看：手机和电脑连同一个 Wi-Fi，运行下面的命令，再在手机上打开它打印出来的地址。

```sh
python3 scripts/serve_lan.py
```

## 视角控制

镜头观察中心会跟随实际地形，避免平移到低处后中心悬空、放大提前停住。光标或双指中心落在天空或地图外时，缩放回退到当前地面中心；地图边缘同时约束相机与观察中心，近地时保留 8 米安全高度。按钮和手势共用 10–12500 米观察距离限制，不能无限进入地形内部。

指南针只朝北，保留当前位置、远近和俯仰；采用绕观察中心转动的动画，避免转向途中穿过中心造成突然贴近。需要回到熟悉的初始画面，点击“九华街”；看整个区域点击“全山”。“俯视”保留当前远近，连续点缩放按钮按次数累计。操作地图、点击视角控件或调整地形高度会接管镜头并暂停路线预演。

双指松开一根后可继续单指旋转；手指重合、交叉或失去触摸捕获后不会留下卡住的手势状态。保留现有 OrbitControls，仅补充剩余触点接管、零距离双指保护、鼠标中键坐标和小于 1 的设备像素比保护。

`sh scripts/test_map_navigation.sh` 检查地形中心、缩放边界、转向动画与手势状态；`sh scripts/test_map_navigation_browser.sh` 用实际地图和 Chromium 原生触摸事件检查拉远/俯仰/平移/捏合、指南针、连续缩放、横竖屏、路线和地形高度切换。浏览器测试入口仅存在于测试服务器临时打包文件中，不进入交付 bundle；结果位于 `build/camera-browser-test/`。自动化结果不替代 iPhone、安卓与微信实机手感确认。

## 可选 GPS 定位

点击右侧定位按钮后才请求浏览器权限，再次点击关闭。坐标沿用数据的 WGS84 原点与东/南向米制比例，只在地图范围内显示；本应用不上传、保存定位数据，导出地图也不包含位置标记。

首次可靠定位只在点击后 20 秒内、没有后续操作、镜头飞行或路线预演时自动居中。之后只更新标记。超出范围或拒绝权限立即隐藏；暂时超时、短暂精度波动、返回前台会保留灰色“上次位置”。30 秒未更新即不再标成实时位置，旧位置最多保留 2 分钟。首次尚未取得可靠位置时，超时、暂时不可用或无效结果会在约 5 秒后重试，连续失败逐步延长至 10、20、40、60 秒（定时器最多另有 5 秒调度误差）；拒绝权限不自动重试。监听没有新结果时按 60、120、240 秒间隔重新请求，成功后恢复 60 秒；切到后台会停止监听和定时器。

精度超过 100 米的新结果不会直接显示；有可靠历史位置时，连续 3 次超过 100 米或单次超过 200 米才隐藏历史标记。超过 1000 米时提示检查系统“精确位置”或到开阔处。错误提示每次开启最多各显示一次，读屏只播报状态变化。

运行 `node --test scripts/test_geolocation.mjs` 验证状态、数据坐标和生命周期；运行 `sh scripts/test_geolocation_browser.sh` 验证实际 bundle 的允许/拒绝权限、范围进出，以及镜头、标签、提示和图片导出。浏览器测试结果位于 `build/gps-browser-test/`，测试检查入口只存在于测试服务器临时生成的文件里。

真机验收仍需使用 HTTPS（GitHub Pages 可满足；普通局域网 HTTP 不满足，localhost 开发例外），分别检查 iPhone Safari、iOS 微信和安卓微信的首次授权、拒绝后重试、系统精确位置开关、切后台及静止/步行时更新。若使用 iframe，父页面还需要允许 geolocation。地图输入固定按 WGS84 解释；不能只凭微信/浏览器名称自动转换 GCJ-02，需要在多个已知点位对照实测后再决定。浏览器与系统的定位服务自身可能使用网络，这与本应用不上传定位数据是两回事。

## 离线单文件

```sh
sh scripts/build_offline.sh
```

这条命令先运行 `build_web.sh` 打包 `site/app.js`，再生成 `九华山三维地图-双击打开.html`。这个文件内嵌了全部程序、数据和照片，双击就能打开。生成的文件不放进仓库。

## 微信扫码测试

当前网页已发布到免费的 GitHub Pages：

https://zhuzhuoran-cmd.github.io/jiuhuashan-map-preview/

二维码、访问地址和发布回执位于 [发布结果](发布结果/上线说明.md)。这是可在微信内置浏览器打开的网页，供小范围扫码测试。页面已设置不建议搜索引擎收录；网址仍是公开可访问的。

地图加载完成后会自动播放约 10 秒的操作动画：手机上是双指同向滑动平移、单指拖动旋转、双指开合缩放，电脑上改用鼠标说法（右键拖动平移、左键拖动旋转、滚轮缩放）。动画播放后自动淡出；触碰地图即可提前结束，右侧工具列的“?”按钮可以重播。

手势可以从名称标签或地图背景上开始；轻点标签查看详情，拖动或双指操作不会误打开详情。运行 `sh scripts/test_map_input.sh` 可执行手势回归测试（使用 jsdom 和项目内的 OrbitControls；不替代手机微信实测）。

界面为 2026-10-01 的「宣纸与墨」改版（详见使用说明）。手机上平时只有顶栏、视角切换、右侧工具列和底部入口栏；搜索、推荐路线、游览须知、地点详情和图层都是可拖动的底部抽屉，打开时其他控件原地淡出。电脑上左侧是品牌和探索栏，地点详情盖在列表上，关闭后回到列表。重点地点（居之林、一级地点和正在看的地点）的名称标签永远显示，被占时用细线移到能看清的位置。路线预演可以暂停后继续；暂停期间打开居之林简介，可直接点卡片内的“继续路线预演”，简介自动收起并接着走。运行 `sh scripts/test_camera_handoff.sh` 检查镜头交接、暂停进度和过期回调取消。

地点卡片顶部是实拍照片，下面是名称、概况和看点；文字与照片出处收进同一个可展开区域；民宿卡片的“致电民宿”是主按钮。

运行 `sh scripts/test_sheet_drag.sh` 检查抽屉调整后的连续点击、拖动关闭和取消。运行 `sh scripts/test_ui_browser.sh` 在 Chromium 中检查搜索、照片、原生触摸拖动、正文滚动后的把手、路线暂停恢复和七种屏幕布局；结果写入 `build/ui-browser-test/`。浏览器测试可通过 `CHROMIUM_PATH` 指定已有的 Chromium。

## 地点搜索

输入查询后会搜索全部现有地点（商家仅保留居之林），空白列表仍使用原来的精选点位。同义词按真实类型匹配：公厕／厕所／卫生间／洗手间／WC、索道／缆车、游客中心、车站、寺庙等；正式名称和精确别名排在部分匹配前。支持已有简称、全半角、大小写、空白和多个词，例如“虎形山厕所”“天台 缆车 上站”。短中文按字面匹配，已知异体写法使用资料中的别名；没有自动猜测错别字。

运行 `node --test scripts/test_place_search.mjs` 检查同义词、简称、排序、所有正式名、去重、清空与输入法处理。浏览器依赖沿用原 UI 检查：`NODE_PATH="$PWD/build/browser-test-tools/node_modules" node scripts/test_place_search_browser.cjs`，默认检查 `http://127.0.0.1:8770/`；可用 `PREVIEW_URL` 指定现有预览、`CHROMIUM_PATH` 指定 Chromium，或设置 `TEST_ENGINE=webkit`（需安装同版本 WebKit）。报告与截图位于 `build/place-search-<引擎>/`，不替代真实手机微信验收。

## v2 修复回归

运行 `PYTHON=.venv/bin/python sh scripts/test_map_fixes.sh` 检查 257×257 高程兼容遍历、运行时公厕坐标与独立来源、模型点位 ID、台阶／步道／混合路段计时及内部直线接驳。改路线后先运行 `.venv/bin/python scripts/r3/routes.py`，再执行检查；重复生成应逐字节一致。

浏览器依赖沿用 `scripts/test_ui_browser.sh` 安装的 Playwright。运行 `NODE_PATH="$PWD/build/browser-test-tools/node_modules" node scripts/test_map_fixes_browser.cjs`，在 Chromium 中检查默认动画、桌面／手机视口、公厕与售票处实体重复点击、标签、关闭返回及虚线接驳。可用 `CHROMIUM_PATH` 指定浏览器。先用同一 Playwright 的 CLI 安装 WebKit，再加 `TEST_ENGINE=webkit` 运行同一检查。测试仅在本地服务器响应中加入检查入口，交付网页不包含这些入口；报告与截图写入 `build/map-fixes-<引擎>/`。WebKit 检查不替代原生 Safari 或真实手机微信验收。

## 手机性能适配

优化以手机为主：近景按 400 米空间块剔除屏幕外的地形和建筑，远景保留原来的合批；顶点数据共享，模型形状保持不变。持续慢帧时先逐步降低三维画面的渲染分辨率，到达下限后才降低画质档位；界面文字不受影响。停止操作后恢复当前档位的清晰度，同时减少动画和标签计算，降低持续使用时的负载。

运行 `sh scripts/test_render_performance.sh` 检查分块边界、建筑拾取和分辨率策略。浏览器控制台中的 `window.mapDiagnostics` 可查看当前画质、像素比、活动分辨率预算、三角面提交数及标签更新次数。浏览器模拟的手机尺寸用于回归检查，实际帧率与发热仍需真机验证。

## 微信云托管

当前使用地址：https://jiuhuashan-map-321692-12-1496540370.sh.run.tcloudbase.com/ 。用户已配置 GitHub 自动部署，2026-10-01 的界面改版已核对线上 62 个资源全部生效。

本轮改以 v2 为主并发布现有 GitHub Pages，未修改微信云连接配置。若微信云仍连接原源码仓库，后续自动同步需要将 GitHub 来源改为 `zhuzhuoran-cmd/jiuhuashan-3d-map-v2` 的 `main`；2026-10-01 的核验为历史记录。

需要手动上传时，运行 `python3 scripts/package_wechat_cloud.py` 生成云托管部署包。容器使用 Nginx，监听 `8080`，健康检查路径为 `/healthz`。账号环境选择、上传发布和验收说明见 [部署说明](deploy/wechat-cloud/README.md)。

## 目录

| 路径 | 内容 |
| --- | --- |
| `site/` | 网页：`index.html`、`app.bundle.js`（`build_web.sh` 生成的打包文件，网页实际加载它）、`app.js`（Three.js 场景）、`dom.js`（通用 DOM 小工具）、`photo-viewer.js`（照片放大查看与署名）、`map-export.js`（导出 PNG）、`data-notes.js`（“资料与许可”弹窗内容）、`camera-flight.js`（镜头移动与到达回调）、`render-performance.js`（空间分块与分辨率策略）、`routes.js`（推荐路线：行程面板、地图上的路线与路线预演）、`traveller.js`（路线预演中的小人和景交车、缆车、索道车厢模型）、`guide.js`（面板“游览须知”页）、`style.css`、`mobile.css`、`data/`（地形、建筑、地点）、`media/`（居之林业主实拍、天然睡佛及地点高清实拍；`media/thumbs/` 是卡片缩略图）、`vendor/`（Three.js） |
| `scripts/` | 数据构建（`build_data.py`、`r3/*.py`，其中 `r3/routes.py` 生成推荐路线，`r3/guide.py` 写入地点看点、文化故事和游览须知）、校验（`validate.py`）、离线打包、手机预览服务器 |
| `research/` | 检索结果与独立抽检报告（`r3/verify-*.json`）、官方规划文件 |
| `效果图/` | 各轮渲染截图与修复前后对比 |

重建数据的顺序见使用说明的“文件、重建与验证”一节。Python 依赖见 `requirements.txt`。

## 数据许可

- 地图：© OpenStreetMap contributors（ODbL）、Overture Maps。
- 地形：Copernicus DEM GLO-30。
- 补充建筑轮廓：Qian Shi 等，CC BY 4.0。
- Three.js：MIT。

逐项来源和许可见使用说明。居之林照片由业主提供，仅用于本项目。新增地点实拍按各自的CC0、CC BY、CC BY-SA或CC BY-NC-ND许可使用；后者仅限非商业用途，依据是用户说明本项目替他人制作、只在不超过30人的小范围使用，若改作商业推广须撤下或另取授权，逐张署名与原始文件页见实拍收录记录及卡片内的“资料与照片出处”。

## 2026-10-05 地点与实拍更新

移除居之林以外 850 个商家及附属设施点位，当前保留 328 个地点；同步清理研究输入、CSV 导出、建筑商家关联和废弃招牌代码，重建时仍只保留居之林。公共建筑轮廓、寺院、交通、公厕和既有 GPS/视角控制保留。

新增 44 张国内实拍，标准图库覆盖地点从 26 增至 69；加上既有观景图片和居之林照片，共 71 个地点带图。来源、逐图核验及未补齐地点见 `research/place-photos/README.md` 和 `research/place-details/待补充清单.csv`。网页按需加载本地照片，不增加首屏图片请求；未知拍摄日期不会用网页发布时间替代。

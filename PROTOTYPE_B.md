# B · 水墨山水可点击原型

仅 `?proto=B` 开启。`?proto=B&ui=classic` 保留原印章、扇形菜单和线性尺的形状，改用墨色。无参数路径不加载 B 的 CSS、纸纹、字体或 Splitting，也不执行 B 的场景改色或描边。

这是视觉和交互原型，不是生产替换、测绘成果或正式发布。

## 已实现

- 地形沿用原 `onBeforeCompile`，按模型原始海拔（反算 ×1.6 夸张值）设赭、青绿、墨绿层次。保留原纹理明暗、道路和手工场地裁切；“地形高度”只改变几何，不会让海拔配色漂移。
- 房屋保留 `MeshToonMaterial`，共用三阶灰度 ramp。非居之林建筑和树木在纹理、顶点颜色之后重新设色；居之林独立材质保留朱红，3D 标记在所有档位可见，实拍照片不改色。
- 近纸色 CSS 天空、相近雾色和柔和光照。自制 192 × 192 纸纹平铺于地图和纸面，`html.lite` 完全关闭纸纹。
- 原创背面挤出描边，只处理建筑空间分块和合并后的地标批次，不处理地形、植被、实例细节或透明材质。与原位置/索引共享几何，单独焊接描边法线，关闭描边拾取。共享一个墨线 shader，每个选中批次多一次 draw。
- 仅镜头到目标距离 < 2100 时描边。tier 0/1/2/3 的目标周边筛选半径为 650/1000/1400/1600 场景单位，上限 24/36/48/60 个批次；每 160 ms 重选一次，离开近景或隐藏建筑后移除。宽度参数为 1.25 CSS px，按 CSS 视口换算，不随 DPR 缩小。实际手机像素宽度尚未验收。
- 开场采用固定 `clip-path` 裁切的上下纸页，以 transform 展卷；CSS 动画 2.4 秒，2.55 秒移除遮罩。轻点或 Escape 跳过；reduced-motion 不创建展卷。开场在场景就绪、已绘制后播放，不延迟数据请求，也不等待字体。
- “九华”、章节和详情标题使用 `writing-mode:vertical-rl`；Splitting 为标题逐字入场。已有字体子集使用 `font-display:swap`，至少跨两个 rAF 和一个任务后才启用字体及请求 Splitting，系统宋体兜底。未增加 preload。
- 被改变的已选 UI：**印章入口/扇形菜单 → 竖排卷签；线性海拔刻度 → 山形刻度**。图层面板明确列出两项改动，并提供两个 query 链接。镜头环、线图标、GPS 蓝色状态保留形状和语义。卷签继续使用原按钮、焦点、Escape、scrim 和菜单事件，海拔尺继续使用原连续镜头逻辑。
- B 版取消自动手势演示，以免遮住展卷；“操作指南”仍可点击播放。搜索、照片、路线、图层、GPS、备案入口的数据和处理器未改写。
- 保留现有 TIERS、移动端上限、AdaptiveResolution。reduced-motion 时 B 的 3D 居之林标记也停止自转。新增 CSS 仅动画 transform/opacity。

## 未实现

- tier ≥ 2 的 Sobel / 深度法线全屏描边：未实现，所有档位均为 **0 个新增全屏 pass**。
- 可选墨晕 shader / CSS radial bloom、SVG 笔刷书写、水墨云 sprite：未实现。
- 未重新切字体；直接使用用户提供的子集，不引入 cn-font-split。
- 未部署、提交或推送；没有改动地理、道路、照片或业务数据。

## 验证与限制

- `node --check`：`site/app.js`、`site/proto.js`、重建后的 bundle。
- `sh scripts/build_web.sh` 及 `--check`：离线使用本机已有 esbuild 0.25.10；构建后更新 `index.html` hash。
- 现有空间分块与 AdaptiveResolution 测试通过。临时 Node/Three.js 检查覆盖 flag 默认无副作用、延后资源加载、跳过、reduced-motion、classic 分支、四档描边批次上限、远景/建筑图层关闭、共享几何和居之林独立设色。
- 将实际地形 hook 与 Three.js r160 模板展开，用本机 Mesa surfaceless EGL 编译并链接了 18 组 GLSL ES 1/3、带/不带阴影的程序（地形、建筑、居之林、树木、背面描边），全部通过。**这不是浏览器画面或真机验收。**
- 尝试按指定命令启动 8112 HTTP 服务，沙箱返回 `socket: Operation not permitted`；按指定 Chrome 参数启动 Playwright，同样因 socket 权限失败。故尚不能确认浏览器无控制台错误，亦未取得同视角新旧截图或端到端交互通过结果。
- **iOS Safari、Android Chrome、微信内置浏览器和中低端安卓均未实测。** FPS、真实画面墨线宽度、长标题竖排和触控适配均待实机确认；不填估算 FPS。
- B 的外描边有数量和距离上限，远处和细小建筑不加新墨线。真实浏览器中的局部接缝与线条观感待截图验收。
- 字体子集外的字使用系统衬线字体；横屏长标题允许换竖列，尚未做真机排版验收。

可在允许浏览器启动的环境运行 `python3 -m http.server 8112 --directory site`。先核对 `/` 与改动前相同视角，再检查 `/?proto=B` 和 `/?proto=B&ui=classic`。手机视口使用 390 × 844、DPR 1.5；同时检查 844 × 390、桌面、reduced-motion，以及各档画面。操作检查包括菜单四入口、搜索地点、照片翻页/退出、路线预演/关闭、图层及高度拖动、海拔尺拖动/方向键、GPS 允许/拒绝和 ICP 链接。

运行时可查看 `window.protoBDiagnostics` 的 UI 模式、展卷用时/跳过状态、描边批次数与全屏 pass 数，以及原有 `window.mapDiagnostics` 的档位和 DPR。

## 文件与体积

新增 `site/proto.js`、`site/proto.css`、`site/paper-b.png`、本说明和 `THIRD_PARTY_NOTICES.md`；使用已有未跟踪 `site/fonts/`、`site/vendor/splitting/`。修改 `site/app.js`，重建 `site/app.bundle.js` 和 `site/index.html`。原 `style.css`、`mobile.css`、`temple.css`、`render-performance.js`、`camera-flight.js` 不变。

最终 bundle 及按需 JS 体积见下方构建记录。gzip 使用 Python `gzip.compress(..., mtime=0)`，原始基线取本次修改前工作树文件。

<!-- B_SIZE_REPORT -->

| JS（bytes） | 修改前 | 修改后 | 增量 |
| --- | ---: | ---: | ---: |
| app.bundle.js 原始 | 801,869 | 812,009 | +10,140 |
| app.bundle.js gzip | 238,315 | 242,076 | +3,761 |

B 额外按需请求 Splitting：原始 3,871 bytes / gzip 1,761 bytes。新增 JS 合计约 **14,011 bytes 原始 / 5,522 bytes gzip**，低于 30 KB gzip。字体 162,020 bytes；唯一新增图片纸纹 40,100 bytes，低于 80 KB。

# 云海日出 · 可点击原型交付记录

入口：`/index.html?proto=A`。不带该参数，或使用其他值，走原有场景、雾、光照、机位与界面逻辑。本次没有提交、推送或部署。

## 实现与简报对应

| 要求 | 实现 |
| --- | --- |
| 独立开关 | `site/proto.js` 是唯一 URL 解析入口，提前给 `<html>` 添加 `proto-a`；不写持久化开关。A 的自动画质结果另存于 `jiuhua.protoAAutoTier`，不会改写默认版的画质记忆。 |
| 程序化天空 | 一张低面数球形穹顶，一次 draw call；自写地平线渐变、太阳盘和光晕，无图片。默认晨光，源码保留晨光／正午／黄昏参数。 |
| 云海 | 将高度雾写进既有地形、建筑、树木和线材质的 `onBeforeCompile`；保留地形挖空、道路遮罩和细节纹理。两层轻量数值噪声、视线密度解析积分，无体积步进。天空同一次绘制延续远处云海。 |
| 漂移与地形 | 只有一个漂移 uniform。云层跟随现有地形高度缩放，材质共享该 uniform；DPR 调整不重建云层或触发淡入。九华街与民宿附近适当减雾，保留道路可读性。云层高度是美术参数，不是实测天气。 |
| 晨光焦点 | 复用原 DirectionalLight，调整为低角度暖光；按 `featured` 点位和 `r4-juzhilin-site` 独立材质识别民宿。屋顶、庭院、白墙增加带纹理的 emissive，地形有局部暖光斑。tier0–3 均保留，没有新 SpotLight 或灯光通道。 |
| 开场 | 首次实际渲染后启动 3600 ms 飞行，复用 `camera-flight.js` 的 smootherstep/hop，从云海上方进入九华街。A 的终点从民宿一侧观看街区，使暖色屋顶落在前景。 |
| 接管与无障碍 | 触摸／点击、滚轮、Escape 或跳过按钮均可直达终点；界面控件仍可接管后续操作。减少动态效果下飞行 0 ms、云漂移停止、民宿图钉旋转停止、CSS 动效关闭。 |
| 界面与兜底 | 保留镜头环、海拔尺、印章、线形工具条、照片、搜索、路线、图层、GPS、备案链接。仅 A 使用晨光 CSS 兜底、加载底色和局部对比色；首个 GL 帧后仅以 opacity 淡入。 |
| 性能档位 | `TIERS`、手机默认 tier1／上限 tier2、`AdaptiveResolution` 及 0.25 DPR 下降步长不变。所有档位新增全屏后处理 pass 均为 0。 |

未实现可选的鸟群、树／竹风摆、SMAA、Bloom、体积云。没有新增依赖、图片、字体或噪声贴图；没有引入完整 Sky addon。许可与灵感来源见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 已执行检查

- 已运行 `sh scripts/build_web.sh`，重建 bundle、更新 HTML 哈希；`--check` 验证一致。
- 环境没有可用 npm registry 元数据，构建通过 `/tmp` 中的 npm 命令适配器调用本机已有的 **esbuild 0.25.10**。构建脚本与配置未改动，没有联网安装。
- 所有新增／改动 JS，包括 bundle，均通过 `node --check`；`git diff --check` 通过。
- 原有 `scripts/test_render_performance.sh` 通过，覆盖空间批次、拾取与自适应分辨率。
- `/tmp` 的离线检查通过：精确 URL 开关及关闭时零 DOM 写入；材质 hook 叠加；共享漂移、地形缩放和静态云；民宿材质独立提亮；3.6 秒准确到达；触摸、工具条、滚轮、Escape、按钮与首帧前跳过；新导航接管；reduced-motion 的 0 ms 到达。
- 使用项目真实 r160 shader 生成器，在本地 surfaceless EGL / Mesa GLES 3.2 中编译并链接 **24 组**着色器：WebGL 1、WebGL 2、阴影变体，分别覆盖天空、现有地形裁切、Toon、Lambert、Standard、Basic、线条与实例化植被，全部通过。
- 在 `/tmp` 渲染并查看了仅含天空 shader 和 DEM 的 390×844 离线预览，用于检查云海层次、太阳及前景暖光位置。它不包含完整建筑与 DOM，**不是站点截图、浏览器验收或真机实测**，没有作为站点资源加入。

## 未完成的验收与已知限制

沙箱拒绝创建监听 socket，`python3 -m http.server 8111 --directory site` 返回 `PermissionError: Operation not permitted`。使用指定 playwright-core、Chrome 路径和 SwiftShader 参数启动浏览器，也在 crashpad 的 `setsockopt` 处被拒绝并以 SIGTRAP 退出。因此以下项目均明确为**未实测**，不能用上述离线检查代替：

- 浏览器无控制台错误、`?proto=A` 完整页面渲染、无参数页面的逐像素／行为回归对照。
- 手机竖屏 390×844、横屏 844×390、桌面 1440×900 的完整截图与遮挡检查。
- 印章菜单、镜头环、海拔尺连续拖动、搜索、照片、路线预览、图层／地形、GPS 授权及备案链接的浏览器点击回归。
- 浏览器实际 draw call 计数、DPR 自适应时的视觉连续性。
- 中端安卓与微信内置浏览器的 FPS、首屏时间和交互体验；**没有真机数据**。

原型的云海是高度雾近似：从低处看远山时会有明显空气遮蔽；太阳也会被真实模型山脊挡住。云雾浓度、低视角地点标注的拥挤程度以及各设备上的可读性仍需完整页面和真机验证。没有把模型重建或美术参数宣称为测绘／天气实测结果。

可在允许浏览器运行的环境中用指定的 8111 端口继续验收；调试控制台可读取 `window.protoADiagnostics`，其中包含开场状态、云层高度／漂移、材质数量、天空 draw call 设计预算。`window.mapDiagnostics` 保留原有实时统计。`protoADiagnostics.setTimeOfDay('dawn' | 'noon' | 'dusk')` 可切换天空参数，未增设常驻界面控件。

## JS 体积

gzip 使用相同 level 9、无文件名／时间戳的方式计算，单位为字节。

| 文件 | 修改前 raw | 修改后 raw | raw 增量 | 修改前 gzip | 修改后 gzip | gzip 增量 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `site/app.bundle.js` | 801,869 | 812,280 | 10,411 | 238,315 | 242,174 | 3,859 |
| 独立的提前开关 `site/proto.js` | 0 | 350 | 350 | 0 | 263 | 263 |

新增实际加载 JS 合计约 **10.5 KiB raw / 4.0 KiB gzip**；低于 40 KB gzip 预算。`proto-atmosphere.js` 与 `proto-opening.js` 已包含在 bundle 中，不重复加载。

新增文件：三个 `site/proto*.js`、本记录、`THIRD_PARTY_NOTICES.md`。
修改文件：`site/app.js`、`site/style.css`、`site/index.html`、生成的 `site/app.bundle.js`。

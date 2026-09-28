# 九华山三维地图 · 实景增强版

九华街、百岁宫、闵园、天台、花台一带（约 5.47 × 5.54 公里）的可交互三维导览，重点标注居之林民宿。依据公开地图、商家平台、规划文件和照片复原，不是倾斜摄影或实测成果。

完整的数据来源、精度说明和每轮改动记录见 [使用说明.md](使用说明.md)。

## 本地运行

```sh
python3 -m http.server 8769 --bind 127.0.0.1 --directory site
```

然后打开 http://127.0.0.1:8769/ 。浏览器需要支持 WebGL。

在手机上看：手机和电脑连同一个 Wi-Fi，运行下面的命令，再在手机上打开它打印出来的地址。

```sh
python3 scripts/serve_lan.py
```

## 离线单文件

```sh
sh scripts/build_offline.sh
```

这条命令用 esbuild 打包 `site/app.js`，生成 `九华山三维地图-双击打开.html`。这个文件内嵌了全部程序、数据和照片，双击就能打开。生成的文件不放进仓库。

## 微信扫码测试

当前网页已发布到免费的 GitHub Pages：

https://zhuzhuoran-cmd.github.io/jiuhuashan-map-preview/

二维码、访问地址和发布回执位于 [发布结果](发布结果/上线说明.md)。这是可在微信内置浏览器打开的网页，供小范围扫码测试。页面已设置不建议搜索引擎收录；网址仍是公开可访问的。

地图加载完成后会自动播放约 10 秒的半透明手机手势动画：双指同向滑动平移、单指拖动旋转、双指开合缩放。动画播放后自动淡出；触碰地图即可提前结束，左上方“操作指南”可以重播。

手势可以从名称标签或地图背景上开始；轻点标签查看详情，拖动或双指操作不会误打开详情。运行 `sh scripts/test_map_input.sh` 可执行手势回归测试（使用 jsdom 和项目内的 OrbitControls；不替代手机微信实测）。

## 微信云托管（备用部署方式）

运行 `python3 scripts/package_wechat_cloud.py` 生成云托管部署包。容器使用 Nginx，监听 `8080`，健康检查路径为 `/healthz`。账号环境选择、上传发布和验收说明见 [部署说明](deploy/wechat-cloud/README.md)。

## 目录

| 路径 | 内容 |
| --- | --- |
| `site/` | 网页：`index.html`、`app.js`（Three.js 场景）、`routes.js`（推荐路线：行程面板、地图上的路线与路线预演）、`guide.js`（面板“游览须知”页）、`style.css`、`mobile.css`、`data/`（地形、建筑、地点）、`media/`（居之林业主实拍）、`vendor/`（Three.js） |
| `scripts/` | 数据构建（`build_data.py`、`r3/*.py`，其中 `r3/routes.py` 生成推荐路线，`r3/guide.py` 写入地点看点、文化故事和游览须知）、校验（`validate.py`）、离线打包、手机预览服务器 |
| `research/` | 检索结果与独立抽检报告（`r3/verify-*.json`）、官方规划文件 |
| `效果图/` | 各轮渲染截图与修复前后对比 |

重建数据的顺序见使用说明的“文件、重建与验证”一节。Python 依赖见 `requirements.txt`。

## 数据许可

- 地图：© OpenStreetMap contributors（ODbL）、Overture Maps。
- 地形：Copernicus DEM GLO-30。
- 补充建筑轮廓：Qian Shi 等，CC BY 4.0。
- Three.js：MIT。

逐项来源和许可见使用说明。居之林照片由业主提供，仅用于本项目。

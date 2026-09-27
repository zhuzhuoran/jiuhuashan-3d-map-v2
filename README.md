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

## 目录

| 路径 | 内容 |
| --- | --- |
| `site/` | 网页：`index.html`、`app.js`（Three.js 场景）、`style.css`、`mobile.css`、`data/`（地形、建筑、地点）、`media/`（居之林业主实拍）、`vendor/`（Three.js） |
| `scripts/` | 数据构建（`build_data.py`、`r3/*.py`）、校验（`validate.py`）、离线打包、手机预览服务器 |
| `research/` | 检索结果与独立抽检报告（`r3/verify-*.json`）、官方规划文件 |
| `效果图/` | 各轮渲染截图与修复前后对比 |

重建数据的顺序见使用说明的“文件、重建与验证”一节。Python 依赖见 `requirements.txt`。

## 数据许可

- 地图：© OpenStreetMap contributors（ODbL）、Overture Maps。
- 地形：Copernicus DEM GLO-30。
- 补充建筑轮廓：Qian Shi 等，CC BY 4.0。
- Three.js：MIT。

逐项来源和许可见使用说明。居之林照片由业主提供，仅用于本项目。

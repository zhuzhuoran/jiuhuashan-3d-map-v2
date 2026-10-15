# Product

<!-- impeccable:product-schema 1 -->

## Platform
web

## Users
居之林民宿住客，以及到九华山游览的散客；两者均为本轮用户明确指定的受众。

## Product Purpose
在可交互三维地图中认识九华山地点、查看真实资料与照片、探索推荐路线，并找到居之林民宿。不是导航测绘成果，不把三维重建当作实测。

## Capabilities and Constraints
现有静态 HTML/CSS/JavaScript、Three.js 项目；保留搜索、照片、路线预演、地形和图层、GPS 权限流程及备案信息。按用户本轮要求删除截图/PNG 导出功能。JavaScript 更改后必须重建 app.bundle.js；保持手机竖屏、横屏、桌面和 reduced-motion 可用。
本轮是本地交互重设计，不构成发布授权，不改地点、道路、照片许可和业务数据。

## Brand Commitments
用户要求寺院古朴气质与苹果地图式现代 UI/连续动效结合，拒绝过时、平庸、千篇一律的交互。认可印章主入口和印信控件方向；要求主入口能明显辨认可点击，可通过轻摆或外圈提示；要求海拔尺拖动过程中就改变真实镜头，而不是松手才改变。

## Evidence on Hand
site/data/geodata.json 和地形数据提供位置、高程模型；site/media/ 提供已有照片，保留出处和使用限制。海拔以现有地形模型估算，不新增未经证实的精确实测数值。

## Product Principles
- 首先可发现、可操作，其次表现文化身份。
- 地图为主体，控件服务于探索和阅读，不重做三维地形。
- 连续输入连续响应；手动操作必须能接管镜头。
- 清楚区分本地模拟屏幕验收、手机实机验收与正式部署。

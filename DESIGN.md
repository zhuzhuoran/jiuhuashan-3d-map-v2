---
name: 九华山三维导览 · 寺门与印
description: 寺院印章的文化表达与连续响应的现代地图控件
colors:
  seal: "#b5392c"
  seal-deep: "#8f2a20"
  seal-ink: "#fbefe6"
  ink: "#1c2a25"
  paper: "#fbf9f3"
  tool-surface: "rgba(251,250,246,.97)"
  tool-ink: "#26352f"
typography:
  display:
    fontFamily: '"Songti SC", "Noto Serif SC", "Source Han Serif SC", "STSong", "SimSun", serif'
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.08
  body:
    fontFamily: '"PingFang SC", "HarmonyOS Sans SC", "HarmonyOS Sans", "MiSans", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif'
    fontSize: "14px"
    lineHeight: 1.5
rounded:
  tool: "12px"
  tool-group: "16px"
  seal: "20px"
  ruler-label: "8px"
spacing:
  tools-gap: "2px"
  tool-group-gap: "8px"
  desktop-gutter: "20px"
  phone-gutter: "12px"
components:
  seal:
    backgroundColor: "{colors.seal}"
    textColor: "{colors.seal-ink}"
    rounded: "{rounded.seal}"
    width: "76px"
    height: "76px"
  tool:
    backgroundColor: "{colors.tool-surface}"
    textColor: "{colors.tool-ink}"
    rounded: "{rounded.tool}"
    width: "44px"
    height: "44px"
---

# Design System: 九华山三维导览

## Overview
**Creative North Star: 寺门与印。**
用户选定的组合，不重新做风格投票：印章菜单、简约中性的线性图标工具，以及连续拖动海拔尺。主题不替代可理解的文字和可操作性。地图为主，工具服务探索，不复制任何品牌的专有界面。

## Colors
朱红用于印章、按下/选中及居之林；墨色承载读数和明确的选中态；浅纸色提高山体背景上的可读性。定位已开启仍用现有蓝色语义，避免同红色选中混淆。

## Typography
宋体用于印章、地名和标题，黑体用于功能说明、正文和数值。海拔数值用 tabular-nums。沿用项目字体栈，不新增长中文字体下载，避免手机首屏额外请求。

## Layout
顶部保留用户选定的甲方案横向镜头环：地名渐隐、中心强调和朱红定位点。居之林民宿仅在横向镜头环第三位（全山、九华街、居之林民宿），不再增加独立常驻按钮，也不重复放入印章展开菜单。线性图标工具位于侧边，不代替顶部镜头环。桌面保留左侧探索/资料面板；手机保留可拖动底部资料抽屉和横屏侧板。海拔尺在右侧，工具在侧边，印章在下方。
主要响应式边界沿用项目：820px；横屏手机另以宽度≤960px且高度≤520px识别。海拔尺景点间距为可触摸性作非线性展开，不可视为等比例测量尺。

## Elevation & Depth
侧边工具不使用印章框、字形图标或大面积玻璃特效；暖白底（97%不透明）、8%墨色细边和两层轻阴影（0 2px 6px黑8%、0 8px 20px黑10%）仅用于分离地图背景。读数和菜单使用必要的离地阴影；扇形菜单展开时背景变暗以区分层次。

## Shapes
侧边工具使用44px触摸区域与22px统一描边SVG，工具组宽52px、16px圆角、4px内距；主印章76px、20px圆角，展开后收成圆章。扇形功能钮58px；小屏的扇形半径按窗口宽度收缩。

## Components
- **印章入口**：真实button和aria-expanded；四项功能“找地点、推荐路线、游览须知、操作指南”，不仅用隐喻字。首次显示“轻点印章，打开导览”；菜单收起时保留间歇轻摆和外圈，不因已使用记录永久关闭。只有文字提示使用首用记忆；尊重减少动态效果设置。Escape及外部点击关闭。
- **纸白精密工具条**：定位与朝北一组；图层独立；桌面缩放另成一组，组间距8px。工具用SVG而非汉字图标，保留aria-label和悬停提示。图标采用24网格、22px画布、实际1.75px非缩放描边：断环中心点、18px级指南针环与修长双色针、平行叠层（上移0.5px）、14px加减线。图层选中仅加8%墨底；定位保留蓝色与实心中心。统一按压0.96，80ms进入、160ms无回弹复原；触摸按住、滑出、取消和失焦均清理状态，减少动态效果时不播放过渡。桌面悬停5%墨底，并使用当前aria-label作提示。全山、俯视由镜头环提供。截图按钮、处理器和PNG导出模块按用户要求删除。
- **海拔尺**：读数来自现有地形模型，显示约数；四景点由模型高程排序。拖动期间生成连续镜头姿态并逐帧响应，松手短暂落定于近邻景点。是景点间观景切换，不是徒步轨迹/GPS海拔计。方向键、Home、End可操作；取消、失去捕获和切后台释放镜头。
- **动效**：一般反馈采用自然减速；印章扇形是一处有意的展开效果。允许用户明确要求的首用提示，禁止给每个控件无意义循环抖动。

## Do's and Don'ts
- 保留真实项目地形、资料、照片出处和导航安全边界。
- 先保证功能可发现、触摸连续性和中断正确，再修饰。
- 海拔为模型估算；不把景点间插值称为真实道路或精确测绘。
- 不用静态截图冒充真实三维效果；不把自动化浏览器验收称为iPhone或微信实测。
- 本地验收、提交和部署分别报告；未获授权不发布。

---
name: 九华山三维导览 · 晴山童趣
description: 卡通光影山体上的一层贴纸：粗墨线、硬投影，颜色说明地点的类别
colors:
  ink: "#25331f"
  cream: "#fffcf2"
  sun: "#f5be32"
  temple: "#e8563f"
  scenery: "#2f9e6e"
  facility: "#3b7ddd"
  ink-soft: "#5c6853"
  paper-tab: "#efe8d2"
typography:
  display:
    fontFamily: '"PingFang SC", "HarmonyOS Sans SC", "HarmonyOS Sans", "MiSans", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif'
    fontSize: "14px"
    fontWeight: 800
    lineHeight: 1
  body:
    fontFamily: '"PingFang SC", "HarmonyOS Sans SC", "HarmonyOS Sans", "MiSans", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif'
    fontSize: "14px"
    lineHeight: 1.6
rounded:
  chip: "12px"
  label: "10px"
  tool-group: "15px"
  search: "16px"
  sheet: "var(--r-sheet)"
spacing:
  phone-gutter: "12px"
  desktop-gutter: "20px"
  chip-gap: "7px"
  tool-group-gap: "10px"
components:
  search-pill:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.search}"
    height: "48px"
  chip:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    height: "36px"
  chip-active:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
  label-major:
    backgroundColor: "{colors.temple}"
    textColor: "#ffffff"
    rounded: "{rounded.label}"
    height: "28px"
  label:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.label}"
    height: "24px"
  tool:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tool-group}"
    width: "44px"
    height: "44px"
---

# Design System: 九华山三维导览

## Overview
**Creative North Star: 晴山童趣。**
用户在四种风格样稿和一个可操作原型里选定的方向（2026-11-04）：界面像贴在卡通光影山体上的一张张贴纸，和 v2 的三段卡通光影、成片树林放在一起是同一个世界。它替代了此前的「寺门与印」（印章菜单、顶部镜头环、海拔尺），那一版已整体删除，不再保留。

地图仍是主体。贴纸只做三件事：让人立刻知道去哪儿点（搜索框和快捷地点一直在），让地名分出主次（大寺最醒目，设施拉近才出现），让常用动作有手感（按下会沉下去，选中会弹一下）。

## Colors
- **墨（ink #25331f）**：所有描边、硬投影、正文和选中态。贴纸的辨识度来自这一圈墨线，不靠阴影的柔和。
- **奶白（cream #fffcf2）**：贴纸底色，比纯白暖，压在绿色山体上不刺眼。
- **日光黄（sun #f5be32）**：当前选中的快捷地点、打开中的图层、居之林的标签、行程计数。黄色只用于“现在是这个”。
- **类别色**：寺庙红 #e8563f、景点绿 #2f9e6e、设施蓝 #3b7ddd。大寺整块用寺庙红；其余地点是奶白贴纸加一个类别色圆点。颜色说明类别，不做装饰。
- 状态色另算：开放中浅绿、快到点浅黄（圆点闪烁）、已关闭浅灰。

## Typography
系统黑体（苹方、鸿蒙黑体、MiSans、雅黑），不下载网络字体：微信内打开时 Google Fonts 不可用，首屏也不能多一个大字体文件。层级靠字重：贴纸文字 800，标题 900，正文 400–600。数字用 tabular-nums。宋体只留在数据说明和旧的说明性段落里。

## Layout
- **顶栏（#topbar）**：常驻搜索框 + 一排快捷地点（全山、九华街、居之林民宿、百岁宫、天台）。黄色贴纸滑到选中的那个下面；手动拖动地图后它淡出，因为此时镜头已不在那个位置。居之林民宿一项直接打开它的卡片。
- **工具（.stamp-row）**：右侧一列，三组：定位 / 指北 / 俯视；图层；我的行程（带数量）。桌面另有缩放一组；手机横屏多一个“导览”按钮打开面板。
- **导览面板（#panel）**：手机竖屏平时缩成一条标签栏（推荐路线、找地点、游览须知、我的行程），点哪个标签就在哪个标签展开，往上滑也展开；地名、路线取景和地图居中都避开这条标签栏。桌面是左侧常驻的一栏，没有关闭按钮。
- **卡片（#card）**：手机上默认约半屏（最高 460px），往上拉到全屏；桌面在左侧栏的位置。
- 响应式边界沿用项目：820px；横屏手机为宽度 ≤960px 且高度 ≤520px。

## Elevation & Depth
没有柔和的大阴影。贴纸的“浮起”= 2–2.5px 墨线描边 + 0 2–3px 0 的硬投影；按下时向下移 2–3px、投影归零，像把贴纸按平。面板和卡片用同一圈墨线，不加毛玻璃。

## Shapes
圆角矩形贴纸：快捷地点 12px、地名 10px、工具组 15px、搜索框 16px。触摸目标至少 44px；地名贴纸外观不变，但按钮的可点区域向外扩到约 44px 高。

## Components
- **地名贴纸（.maplabel）**：大寺（p=1）整块寺庙红、白字；其余奶白贴纸加类别色圆点；居之林日光黄带房子图标；位置为估计的用虚线描边；选中后变成墨色贴纸、外圈一层黄光、弹一下。尺寸与 app.js 的 LABEL_SIZE 保持一致（碰撞避让据此计算，测试会对照实际渲染宽度检查）。
- **按远近分层**：大寺和居之林任何距离都显示；有介绍的寺庙 3.6 km 内、其他寺庙 2.6 km 内、景点按原规则；公厕停车场等设施 1.1 km 内；车站按重要程度 2.4 / 1.4 km。图层面板里四张贴纸（寺庙、景点山水、公共设施、村镇地名）可分别关掉，记在本机；居之林、道路名、当前选中和行程里的地点始终显示。
- **卡片**：点地名时，标签变形展开成卡片，镜头保持当前高度和朝向，把这个地点移到卡片上方；关卡片回到原视角。卡片里有“附近 n / 8”和左右箭头，左右滑文字区、触控板双指左右滑也能切换（照片条保留自己的横向滚动）。寺院显示“今天 17:00 停止接待”，车站与缆车站按数据里的运营时间显示开没开（北京时间，注明以现场为准）。“听讲解”用设备自带声音朗读名称、看点和介绍。“加入行程”时一张小贴纸沿弧线飞进行程按钮。
- **我的行程**：最多 12 处，记在本机；地图标签右上角标出序号；面板第四个标签页可逐个跳转、移除、在地图上看全部。
- **照片**：从点的那张缩略图放大成全屏，左右滑换张，往下拉关闭。
- **搜索**：手机上点搜索框，面板直接展开到全屏、键盘弹出；框里没字时显示“大家常搜”贴纸；回车打开第一个结果。
- **路线预演**：三维小人和车厢模型沿真实路线走；走过的路段是粗线，前方是淡色底线；到站时进度条下方弹出这一站的说明；走完弹出“走完啦”贴纸。
- **首次打开**：不再弹出整张教学卡；顶栏下出现一行手势提示，7 秒后或第一次触摸时消失。完整演示是“游览须知”里的“看一遍操作演示”按钮。
- **加载画面**：歪贴的日光黄“九华”贴纸弹出、墨线山形描绘、粗描边进度条；加载失败时贴纸变灰。

## Motion
弹出和选中用回弹缓动 cubic-bezier(.3,1.45,.5,1)，进出时长 0.3–0.45s；按下 80ms。镜头飞行仍是主角，界面动效只在用户操作时出现。尊重“减少动态效果”：去掉弹出、变形、走完贴纸和闪烁，状态变化照常可见。

## Do's and Don'ts
- 保留真实项目地形、资料、照片出处、GPS 权限流程和备案信息。
- 颜色只说明类别和状态；黄色只表示“当前选中”。
- 新贴纸组件必须同时有按下、选中、键盘焦点三种状态。
- 改地名贴纸的字号、内边距或描边时同步改 LABEL_SIZE。
- 不用网络字体，不用毛玻璃和柔和大阴影，不用表情符号代替图标。
- 开放状态与运营时间是参考，不写成实时信息。
- 本地验收、真机验收与正式部署分开报告；推送到 main 即部署，未获授权不合并。

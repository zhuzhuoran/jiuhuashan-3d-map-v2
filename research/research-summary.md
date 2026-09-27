# 九华山实景增强：可复用研究数据

获取日期：2026-09-26。范围是九华街及周边，不是九华山全域的商户普查。

## 可直接接入的数据

- `business-pois.json`：27 个住宿网页记录。
- `restaurant-pois.json`：9 个餐饮或咖啡网页记录。其中酒店与其餐厅是不同功能点，不能相加称作 36 家独立经营主体。
- `architecture-references.json`：9 处地标的文献尺寸、布局、观察到的外观与未证实字段。
- `official-geopark-plan-2025.pdf`：政府公开规划原文；打印页 72–74（PDF 物理页 78–80）为主要建筑描述。

所有商家坐标来自公开页面中明确标记的 `mapType: bd` / `baiduCoord`，是 **BD-09**。先 BD-09 → GCJ-02 → WGS84，再与 OSM 和模型地形叠加。建议复用 [coordtransform](https://github.com/wandergis/coordtransform)（MIT），并保留原坐标、转换方法与网页来源。转换后仍是网页标注点，不是房屋入口或建筑测绘坐标；不能直接作为逐栋模型对应关系。

居之林民宿已核对公开页面：九华山风景区凤形新村 19 号，原始 BD-09 为 117.803473, 30.488953。[酒店页面](https://hotels.ctrip.com/hotels/1391967.html)

## 适合本轮实现的建筑差异

化城寺应表现四进与台地、白墙青褐瓦和马头墙；祇园寺主要宫殿与普通寮房应有区别；百岁宫宜做依崖连续楼体；肉身宝殿应有暗色重檐歇山顶、红墙石柱环廊和北向平台；旃檀禅林宜有三大殿体量与广阶。具体文献字段均在 JSON，并分别放入 documented、visuallyObserved、renderingInference、uncertain，避免把推断当实测。

[九华山地质公园规划](https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf)与[九华山人文资源一览表](https://www.jiuhuashan.gov.cn/Content/show/300307.html)提供了这些传统建筑的文献参数。来源可能沿用较早调查，不能据此声称 2026 年实测。

需要保持不确定性的地方：百岁宫源文“东墙 55 米”与五层楼比例异常，不建议采用；肉身殿 15 米与内部塔 17 米的高程基准不明确，不画穿顶塔；化城寺藏经楼两层/三层存在来源差异。旃檀新三殿不能套用旧大雄殿 11.5×15.5×18 米尺寸。

旃檀三殿名称有冲突：[官方一日游](https://www.jiuhuashan.gov.cn/jhsdzgy/Content/show/773420.html)写大悲/大愿/大行；[心善寺 2016 年现场参访](https://www.temple.mebou.org/event_detail.php?event_id=69)写入口左至右大悲/华严/大愿，同文也使用大雄。已把冲突录入 JSON。模型可优先标整体“旃檀禅林”，不添加未经复核的“大行宝殿”标签。

## 视觉参考

- [政府化城寺图片页面](https://www.jiuhuashan.gov.cn/Content/show/770111.html)：已查看正立面，白墙、三拱门、石阶、灰褐瓦、红灯笼、双石狮和池岸可作形态依据。`official-huacheng-reference.png` 是研究缓存。
- [旃檀禅林 360° 全景](https://www.360cities.net/image/jiuhuashan-316a-panorama-cube-equi)：可用于理解院落和台阶关系。

图片/全景只作观察及来源链接，未建立素材再分发许可。普通商家外立面、层数、开窗和招牌并未逐栋核实；可做统一风格的细节增强，但应在数据说明中标识为展示推断。

## 计数边界

本批 36 个点是经网页核实的公开列表记录（27 住宿 + 9 餐饮/咖啡），不是当地全部商家，也不证明正在营业。

[九华镇 2024 年工作总结](https://www.jiuhuashan.gov.cn/OpennessContent/show/1644275.html)的五经普法人单位/抽样个体数据、[全景区民宿报道](https://www.jiuhuashan.gov.cn/News/show/747229.html)的 1064 家民宿，以及携程目的地餐厅检索的 547 条，范围、口径、时间均不同于模型边界，不能当作模型内商家总数。

## 全部商家索引

| 类别 | 名称 | 地址 | 来源 |
|---|---|---|---|
| 住宿 | 九华山居之林民宿(肉身宝殿店) | 安徽青阳九华山风景区凤形新村19号 | [公开页面](https://hotels.ctrip.com/hotels/1391967.html) |
| 住宿 | 九华山隐山云居民宿 | 安徽青阳九华山风景区凤形新村1号 | [公开页面](https://hotels.ctrip.com/hotels/2306999.html) |
| 住宿 | 九华山茂居酒店(肉身宝殿店) | 安徽青阳九华山风景区九华镇凤形新村59号 | [公开页面](https://hotels.ctrip.com/hotels/44331537.html) |
| 住宿 | 九华山巷里民宿(化城寺店) | 安徽青阳九华山风景区九华镇化城路67号 | [公开页面](https://hotels.ctrip.com/hotels/106278876.html) |
| 住宿 | 九华山梵涧小筑民宿(九华山上店) | 安徽青阳九华山风景区凤形新村45号 | [公开页面](https://hotels.ctrip.com/hotels/917368.html) |
| 住宿 | 九华山云栖澜山民宿(九华山上化城寺店) | 安徽青阳九华山风景区芙蓉路28-5号 | [公开页面](https://hotels.ctrip.com/hotels/54458989.html) |
| 住宿 | 九华山空空之外·山野民宿(九华山上店) | 安徽青阳九华山风景区九华镇灯塔新村154号 | [公开页面](https://hotels.ctrip.com/hotels/116908487.html) |
| 住宿 | 沉香山色民宿(九华山上店) | 安徽青阳芙蓉路九华镇中心小学向东50米 | [公开页面](https://hotels.ctrip.com/hotels/127255094.html) |
| 住宿 | 九华山半舍归山民宿(化城寺店) | 安徽青阳九华镇化城路75号 | [公开页面](https://hotels.ctrip.com/hotels/133189823.html) |
| 住宿 | 九华山喜舍(肉身宝殿店) | 安徽青阳九华山风景区白马新村130号 | [公开页面](https://hotels.ctrip.com/hotels/19588028.html) |
| 住宿 | 九华山如山民宿(九华山上店) | 安徽青阳九华镇灯塔新村161-1号 | [公开页面](https://hotels.ctrip.com/hotels/104354966.html) |
| 住宿 | 九华山九华精品民宿(九华山上店) | 安徽青阳九华山风景区九华街白马新村196号 | [公开页面](https://hotels.ctrip.com/hotels/6788424.html) |
| 住宿 | 花筑·常品山居民宿(九华山上肉身宝殿店) | 安徽青阳九华山风景区九华镇白马新村180号 | [公开页面](https://hotels.ctrip.com/hotels/68072292.html) |
| 住宿 | 九华山久里·云栖民宿(九华山上店) | 安徽青阳九华山风景区九华镇灯塔新村182号 | [公开页面](https://hotels.ctrip.com/hotels/67684713.html) |
| 住宿 | 九华山集梦山居民宿(九华山上店) | 安徽青阳九华山风景区凤行新村九华镇小学东侧约200米 | [公开页面](https://hotels.ctrip.com/hotels/104471916.html) |
| 住宿 | 九华山观山云居民宿(九华山上店) | 安徽青阳九华山风景区九华镇芙蓉路9号 | [公开页面](https://hotels.ctrip.com/hotels/107206791.html) |
| 住宿 | 九华山圣苑山庄(检票口祗园寺店) | 安徽青阳九华镇灯塔新村55号 | [公开页面](https://hotels.ctrip.com/hotels/1010748.html) |
| 住宿 | 九华山心灵驿栈精品民宿(九华街店) | 安徽青阳九华镇灯塔新村164号 | [公开页面](https://hotels.ctrip.com/hotels/831729.html) |
| 住宿 | 九华山风景区缘起居民宿 | 安徽青阳九华山风景区上闵园11号 | [公开页面](https://hotels.ctrip.com/hotels/117864675.html) |
| 住宿 | 九华山东崖宾馆 | 安徽青阳九华山风景区化城路8号检票口内200米 | [公开页面](https://hotels.ctrip.com/hotels/436601.html) |
| 住宿 | 九华山聚龙大酒店 | 安徽青阳九华山风景区 | [公开页面](https://hotels.ctrip.com/hotels/437569.html) |
| 住宿 | 九华山肆简寒舍民宿(百岁宫店) | 安徽青阳灯塔新村38号3楼 | [公开页面](https://hotels.ctrip.com/hotels/133287834.html) |
| 住宿 | 花筑·九华山归野慢山礼佛美宿(肉身宝殿店) | 安徽青阳九华山风景区凤形新村48号 | [公开页面](https://hotels.ctrip.com/hotels/132002762.html) |
| 住宿 | 九华山九舍自在庭院民宿(九华山上肉身宝殿店) | 安徽青阳九华山风景区九华镇白马新村176号 | [公开页面](https://hotels.ctrip.com/hotels/68551056.html) |
| 住宿 | 九华山缘客临山庄(肉身宝殿店) | 安徽青阳九华山风景区九华镇凤形新村15号 | [公开页面](https://hotels.ctrip.com/hotels/33594046.html) |
| 住宿 | 九华山小张家文艺民宿(九华山上店) | 安徽青阳九华山风景区芙蓉路10号 | [公开页面](https://hotels.ctrip.com/hotels/99939705.html) |
| 住宿 | 九华山简禾祇苑(肉身宝殿店) | 安徽青阳九华镇凤形新村42号 | [公开页面](https://hotels.ctrip.com/hotels/108713573.html) |
| 餐饮/咖啡 | 提拉米酥·咖啡·甜品(肉身宝殿店) | 九华山风景区九华镇白马新村67号（肉身宝殿山门对面） | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/78647251.html) |
| 餐饮/咖啡 | 九华山聚龙大酒店·餐厅 | 池州市九华山风景区化城路2号(景区检票口旁边) | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/10560661.html) |
| 餐饮/咖啡 | 董家小厨徽宜饭店(肉身殿店) | 九华山一一一风景区芙蓉路肉身殿北门广场(木之缘)二楼 | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/16630274.html) |
| 餐饮/咖啡 | 胜品饭店 | 芙蓉路化城寺向西120米路西电影院市场 | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/24397593.html) |
| 餐饮/咖啡 | 九华山竹林山庄 | 九华山灯塔新村163号 | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/43226270.html) |
| 餐饮/咖啡 | 上海饭店(芙蓉路店) | 九华山财神殿东涯宾馆马路向前走月亮湾市场2层(大悲楼中间) | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/24781067.html) |
| 餐饮/咖啡 | 曾福兴 | 化城路11号（东崖宾馆旁边） | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/28591604.html) |
| 餐饮/咖啡 | 东崖宾馆·自助餐厅 | 九华镇化城路8号(九华山景区内) | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/30139033.html) |
| 餐饮/咖啡 | 九华山芙蓉食府 | 九华山风景区九华镇白马新村66号 | [公开页面](https://you.ctrip.com/yougourmet/restdetail/jiuhuamountain182/127688671.html) |

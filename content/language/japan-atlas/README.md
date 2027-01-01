# 日本47都道府县互动文化地图（v32候选）

## 地理数据与授权

- 来源：geoBoundaries gbOpen JPN ADM1，ID JPN-ADM1-85111906，2020年日本统计局国势调查小地域边界（e-Stat）；元数据列明日本数字厅地址基础注册名称与点位来源。[geoBoundaries](https://www.geoboundaries.org/) / [e-Stat](https://www.e-stat.go.jp/gis/statmap-search?type=2)。
- 使用 CC BY 4.0；[授权](https://creativecommons.org/licenses/by/4.0/)，[e-Stat使用条款](https://www.e-stat.go.jp/en/terms-of-use)。保留原始全来源字段、固定快照地址、SHA256 及界面可展开署名。来源、下载链接、许可详见 boundary-metadata.json。
- build.py 将开放GeoJSON（47个对象）转换成教学SVG路径，进行近似等距投影、环简化，省略了一些极小和偏远的岛屿。西南诸岛单独插图；不是法律边界或导航地图。1415个源多边形中保留320个可视多边形，11983个顶点，47个行政区都有真实边界，地图不伪造矩形行政区。
- 按日本常见八地方地理框架分组，界面将九州/冲绳分列，三重列近畿（与JNTO旅游分区东海不同）。地名与代码参考 [国土交通省](https://nlftp.mlit.go.jp/ksj/gml/codelist/PrefCd.html) 与 [e-Stat](https://www.e-stat.go.jp/municipalities/cities/areacode)，行政中心参考 [国土交通省统计](https://www.mlit.go.jp/statistics/details/t-other-2_tk_000360.html)。
- 重新生成：从 boundary-metadata.json 的 simplifiedGeometryGeoJSON 下载源文件，运行 `python content/language/japan-atlas/build.py source.geojson`，严格核对 SHA256。

## 教学内容

- 47张地方文化卡，47组日文名称/中文/假名、都道府县厅所在地、47项代表性文化、47项地方美食和阅读例句。原创简短介绍，含日语读音。地方文化不限于单个县，内容不声称是官方完整教材。
- 每县两条官方资料入口：日本国家旅游局及日本农林水产省乡土料理。94个不同链接由其官方目录提取：[JNTO](https://www.japan.travel/en/destinations/)、[MAFF 东日本](https://www.maff.go.jp/e/policies/market/k_ryouri/areastory/index.html)、[MAFF 西日本](https://www.maff.go.jp/e/policies/market/k_ryouri/areastory/page/2/index.html)。链接为进一步阅读，未将第三方网页全文、照片或音频复制进站。
- 交互：SVG行政区点选、地区筛选、中文/日语/假名关键词目录、滚轮/按钮缩放、鼠标拖动/手机双指缩放、地名显示/隐藏、定位和上一县/下一县；地图找县、错题重练、各47项行政中心和文化小测（每轮最多10项）。所有题目反馈仅当前会话，不写入学习同步或FSRS数据；听读沿用现有本机语音。

## 验证

- 静态核验47个稳定JP编号、1/6/7/9/7/5/4/7/1 地区分布、47个路径、94个不同来源链接、各47项小测选项和唯一答案。
- Chromium 真浏览器验证320×720、390×844、1280×900：首页到日语再进地图、实际地图内部坐标点选、真实鼠标拖动与缩放、移动端模拟双指PointerEvent、全部47地区逐项选择（电脑）、筛选搜索、地图找县正确/错误揭示、行政中心与文化小测、离线重新打开、语言和会计本地存储不变。不声称已在真实iPhone上验证物理触摸或真人音频。

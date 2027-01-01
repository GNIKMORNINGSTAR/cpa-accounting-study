# 世界文化地图（初版）

- Natural Earth 1:50m Admin-0 Countries，版本5.1.1，公有领域。原始下载 https://naturalearth.s3.amazonaws.com/50m_cultural/ne_50m_admin_0_countries.zip ，SHA256 5fed433373581fa648920435f937d95f2d3c0200e067409c6478dcdf1b853139；[数据说明](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/)；[许可](https://www.naturalearthdata.com/about/terms-of-use/)。
- 242条国家与地区**地理条目**（非主权国家统计），207条简化边界路径，84条使用小区域点标记（其中35条因尺寸仅用点）。源数据绘制事实管理范围，非官方法律/导航地图，不表达主权立场。等经纬度投影、简化极小岛屿以控制资源体积。
- 中英文名称及大洲分组来自 Natural Earth。36张原创文化卡，含19个欧洲条目（英国、法国、德国、意大利、西班牙等）+ 美国、加拿大、日本、中国、澳大利亚，另增埃及、肯尼亚、摩洛哥、印度、越南、韩国、泰国、新加坡、墨西哥、秘鲁、巴西和新西兰。包括行政中心、历史遗产、生活文化、外语例句与中文翻译。每卡官方资料链接（联合国教科文组织缔约国遗产目录及国家/地区官方旅游机构等）；未复制第三方全文、图片、音频。不假称国家文化卡已全部完成，其他206条标注待逐步完善，并提供 UNESCO 遗产目录。
- 自由探索支持地图选择、拖动、双指/按钮/滚轮缩放、地名开关、国家目录搜索、大洲筛选和重点国家快捷入口。定位与详情双向切换，日本可跳转本站细分地图。
- 复现：`python -m pip install pyshp`，下载上述原始 ZIP 到本地，运行 `python content/language/world-atlas/build.py /path/ne_50m_admin_0_countries.zip`。输出 docs/world-atlas-data.js。
- 不新增存储、同步字段或网络脚本；仅显式点击资料链接需要联网。

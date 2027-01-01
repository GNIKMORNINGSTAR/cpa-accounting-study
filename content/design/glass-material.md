# v34 学习卡片玻璃拟态
- 参考 [Apple Human Interface Guidelines – Materials](https://developer.apple.com/design/human-interface-guidelines/materials) 与 [WWDC25 – Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/)。网页以 CSS 半透明表面、静态环境色、斜向高光、内边缘、阴影和有限 backdrop-filter 做近似表现，不冒充 Apple 原生 Liquid Glass。
- 分层：课程浏览、语言词卡、知识/挖空记忆卡、地图文化卡、题干容器为玻璃表面；主焦点卡适用更明显的边缘和少量背景模糊，长列表只用轻量渐变；答题选项选中/正确/错误状态、固定提交与评分栏、讲义重点标记、输入框等保留原有清晰色彩。
- 支持自动深浅配色、高对比度、减少透明度及减少动态效果系统偏好。没有全屏运动、重型滤镜、外部字体/脚本或新增数据持久化。
- 附带修正：旧复习页章节原生下拉因长选项在窄屏撑宽整页，导致固定学题栏被移出可视区域。仅约束 resting select/input 的最大宽度，保留原生菜单；窄屏记忆卡显示答案、固定评分栏已真实浏览器点击验证。
- PWA版本更新至v34，显式预缓存CSS。38组既有回归及新增玻璃材质四视口测试，验证真实课程、复习与词卡、世界/日本文化地图、离线和记忆数据不变。

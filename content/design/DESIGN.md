# 学无止境 · 墨蓝书房 / 青玉语言 / 酒红 ACCA

## 设计原则（适用于后续 Dot、Muse、Codex 的 UI 实施）
这是长期学习产品，而非营销落地页。学习行为优先于视觉装饰：看清题干、读懂分录、快速复习与认知反馈。保持已有入口与数据协议，低饱和、移动优先、可离线。皇冠图标仍是财经与语言的切换入口，四个底部导航不增加功能。

### 参考技能与设计资料（2027-01-01 查阅）
- [Impeccable](https://github.com/pbakaus/impeccable)（Apache-2.0）：以独特产品语言为目标，先批评现有界面，再检查版式、留白、信息层级、易用性和响应式；用去冗余区分主次，不增加装饰噪声。
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（MIT）：把产品需求映射至明确的颜色、字体、导航、交互状态和可访问性规范；用一致设计变量代替散落样式。
- [Apple HIG: Materials](https://developer.apple.com/design/human-interface-guidelines/materials)（公开设计指南）：视觉材质服务于功能分层。CSS 磨砂玻璃不是原生 Liquid Glass。
- 没有安装或运行第三方 Skill 脚本，没有遥测、CDN、外部字体或生产依赖。仅引用公开方法论，CSS、SVG 图标和项目规则独立编写。

## 视觉语言
- CPA：墨蓝 #244563、暖纸 #F3F2EE、金棕 #805B2A，用于标题/行动/点睛。
- ACCA：酒红 #873E51、暖白 #F5F0EE，和 CPA 保持共用布局。
- 语言：青玉 #286C60、淡青白 #EFF3EF，课程、发音和单词练习保持一致。
- 每域配独立暗色调，按钮文字有单独对比角色 `--on-main`。正确、错误、警告颜色与品牌色分离；CPA/ACCA/语言切换不改变正确含义。遵循系统减少动效、高对比度和减少透明度设置。
- 标题用设备内置宋体/衬线（没有安装时自然回退），正文使用系统中文无衬线，数字等宽。原始题干和解释内容保持。
- 用一张主卡明确今天先做什么，其他任务以编号、细分割线呈现；课程工具密集但不嵌套装饰卡；阅读/统计数据使用实色纸面。玻璃只为重点学习对象提供材质层次，不让每个列表元素都发光。
- 四项导航使用项目原创线形 SVG，文字标签与选中语义保留，色彩不作为唯一选中标识。
- 不堆叠发光、渐变文字、多余图标、无意义的标签、巨大的空白或过度动画。既有组件可复用，先消除重复再增加样式。

## 验收方式
每次视觉升级须在实际入口检查手机、平板、桌面（浅/深色），真实操作答题、翻卡、课程及图表。检查最窄 320px 不横溢、固定操作区可触及、正文与主按钮文字对比至少 4.5:1、键盘焦点、没有新增外部网络请求和学习记录修改，运行全部既有测试；版本发布单独获用户确认。

## v36 · 桌面式读书空间（用户反馈「AI味有点重」）
v35 审美复查：整页有色渐变、统一圆角、课程入口同质、每个面板高光，导致视觉强调过多。在 v36 取消全页渐变，根据用户后续明确指定「黑白配色」，三域统一中性黑白灰底板、操作按钮和文本；答题对错、重难点、状态提示和学习图表语义色不变。皇冠保持原形，在应用内以灰度显示。标题强调字重和字号，取消装饰性标签。首页改为有章节标题和横线的学习日程；桌面主任务/课业并列，手机保持一列。练习工具改索引列表，语言入口变成字母/假名书脊式条目。读书与地图资料使用实色面板，玻璃仅保留记忆卡/词卡，避免重复表面。原导航文本、触控区、学习流程、离线更新、题库与数据协议保持。

## v37 · 黑白银雾玻璃（用户指定全局部署）
保留 v36 的黑白灰、字体和清晰信息层级。全站主要面板、章节卡、题库、记忆卡、语言工具、地图详情、统计和菜单统一银雾玻璃；页面仅作微弱中性光泽。导航、固定答题操作栏、重点学习卡采用实时背景模糊，长列表和普通卡片用边缘高光及内阴影而非逐项实时模糊。在无障碍高对比度、减少透明度时恢复实色。状态色、题目答题选中状态和重点边框优先。不改学习记录、同步、题库、交互或授权。

## v38 · 用户实测 T16A 清墨黑白
经过 G、T4B、T6B、T8B、T9B、T11A、T14A、T15、T16A 对照，用户接受黑白、胶囊圆角、无描边评分、浅色信息分区、选中填充，并明确认为记忆卡上半部尚可，底部灰横线不舒服、评分按钮需上移。v38 启用实色黑白页面、去掉全局玻璃/装饰渐变、评分区域不设横线及框，保留实际背词揭晓、听读、FSRS、题目/图表/同步与原有入口。词卡主词、读音、听读同组，例句单独浅底；四档评分保持可触及并上移。答题对错、重难点、学习图表的语义色独立保留。原玻璃素材文件保留旧版本历史，不再在主入口加载。高对比及键盘焦点不可取消。全站逐页与回归通过后，单独获得用户的上线确认。

### v38 recall refinement (2027-01-01, candidate only)
Owner rejected the first applied recall layout: rating controls sat too high, and the CPA card dock overlaid explanations. Use a bounded flex reading pane and separate borderless rating strip; preserve touch space, independent scrolling, and existing data/sync. Group CPA filter and catalog into one toolbar row. At 390×844, Japanese ratings y≈668–724 (center 82.5%), CPA dock y716–776 with 12px clearance from the reading pane and 14px from navigation. Tested 320/390/768/1280 widths and light/dark. Not a fixed golden-ratio position; safe-area and content-driven. Await owner feedback and release approval.

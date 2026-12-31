# 学习空间（网页版）

CPA《会计》学习空间网页版：30章 / 556道原创题（深度解析403/556）/ 120知识点 / 216张记忆卡 / ACCA 36题 / 30章笔记。

在线使用：https://gnikmorningstar.github.io/cpa-accounting-study/

界面与 Muse 学习空间一致：左上考试体系切换（CPA/中级/高级/CFA/ACCA）+ 右上科目胶囊，首页一屏（左大卡学到哪/下一步/立即开始 + 右今天做什么前3项 + 今日复习构成），底部四导航（首页/课程/复习/我的），统一学习队列（断点续做）、复习队列（错题+记忆卡合并、每日封顶30、逐项翻卡评分）、课程长页（专项练习/30章路径/笔记/知识点/课程库）、错题本、记忆卡、记忆曲线、ACCA红色独立系统、统计/进度/计划/设置。深绿低饱和配色（#1E5C46 / 底 #F3F5F3），ACCA 红（#B42318），支持深色模式。可本机使用，并可选用独立 GitHub 私库同步码；不再与 Cloudflare 或 Muse 同步。

## 版权与来源

- 题目与解析：原创编写。
- 笔记：来自 [CacinieP/CICPA-Learning](https://github.com/CacinieP/CICPA-Learning)，遵循 CC BY-NC-SA 4.0（https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode），非商业使用、相同方式共享。
- 考试大纲来源：中国注册会计师协会（见 data.json 内 notes.source / syllabus 标注）。

仅供个人学习。


## 2026-12-31 · 独立网页版增量

- 本次仅维护 GitHub Pages 网页入口（`docs/`），不调整旧 Cloudflare Worker 或 Muse 空间。
- 题库总览：可组合搜索、按章节/题型/难度筛选、逐题展开答案解析、分页浏览。
- Word 导出：同源纯 JavaScript 生成原生 OOXML DOCX，支持全量/筛选和含答案/练习版，保留原题 ID；无第三方 CDN。
- 手写感解析：仅在交卷或揭晓答案后自动圈画原题中的有依据词句，使用原解析摘录作批注；不编造理由，无法准确定位时退回完整解析。可切换普通解析，保留原题与答案。
- 网页保留无计时器设计。
- 多端同步：专用私库 `GNIKMORNINGSTAR/cpa-study-data` 中仅保存 AES-GCM 加密文档；本机旧快照保持原样，增量答题/复习用唯一事件幂等合并。详见 [Pages 同步说明](README-pages-sync.md)。
- 「学无止境」品牌标记：用户选定 B 版，酒红底与极简金色王冠，网站 favicon 和手机主屏幕图标。

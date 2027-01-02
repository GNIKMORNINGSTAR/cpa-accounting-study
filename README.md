# 学无止境

当前网页入口为 [GitHub Pages](https://gnikmorningstar.github.io/cpa-accounting-study/)，源码在 `docs/`。请先读 [AGENTS.md](AGENTS.md)、[Pages 同步说明](README-pages-sync.md)和[教学导入规范](content/IMPORT.md)。

[四端候选与核验报告](content/PLATFORM-20270102.md) · [构建与验收方法](clients/README.md)

下文保留旧版历史。Cloudflare Worker、D1 和 Muse 同步已退出当前网页工作流。

# CPA《会计》学习空间（独立版）

- 代码与题库：本 GitHub 仓库（私有）
- 运行：Cloudflare Worker（页面 + 登录 + 数据接口）
- 数据：Cloudflare D1（学习时长、答题记录、错题、记忆卡，多端同步）
- 登录：首次用初始化码设置个人密码，之后手机/电脑同一密码登录；学习数据不公开
- 题库：60 道原创题（单选/多选/判断/计算填空/分录/简答/案例），覆盖总论、存货、固定资产、无形资产、投资性房地产、资产减值及长投、负债、职工薪酬、借款费用、或有事项、金融工具、租赁、收入、政府补助、所得税
- 自动记录：答错进错题本并生成记忆卡，不需手动填写；2026-12-25 按用户要求停用独立站计时、保留历史时长与同步字段

部署：Worker 绑定 D1 数据库 `DB` 与密钥 `SETUP_CODE`（初始化码，不入仓库）。

## v2 双向同步（2026-12-24）
- 内容基线与 Muse CPA学习空间一致：120 知识点、506 原创题、198 填空卡（src/data.json，部署时 gzip 分块存 D1 appdata 表，Worker 运行时解压加载）。
- 同步文档 schema 与合并规则见 src/merge.js；`GET/PUT /api/sync` 需 Bearer SYNC_TOKEN（Worker Secret，不入仓库）；网页端登录后用 `/api/doc` 读写同一同步文档。
- 部署：Worker 模块 worker.js/html.js/merge.js + D1 绑定 DB + Secret SYNC_TOKEN/SETUP_CODE。

## v3 双系统同步（2026-12-27）
- 与 Muse CPA学习空间 2026-12-27 改动对齐：断点续做（每答一题即时落盘，续做卡/答题卡/跳题，同步文档新增 quizDraft 按 updatedAt 合并）、真题难度组卷 15 题 + 50 道原创变式（题库 556）、CPA 深绿 / ACCA 红色双系统（ACCA FR/FM 36 道英文题干中文解析，数据隔离）、开源笔记 CacinieP/CICPA-Learning 30 章全文（CC BY-NC-SA 4.0，src/notes.json，D1 appdata_notes 分块，/api/notes 登录后读取）、交互修复（计算题非数字不判错、简答未作答不能自评）。
- 无计时器（2026-12-25 用户决定，历史 sessions 保留）。

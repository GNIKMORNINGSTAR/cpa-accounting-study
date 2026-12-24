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

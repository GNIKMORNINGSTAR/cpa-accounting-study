# AGENTS.md — CPA《会计》独立学习站接手文档

面向接手本仓库的任何 AI Agent（OpenAI Dot、字节小豆、Muse 等）或开发者。改代码前先读完本文件。

## 项目是什么

CPA《会计》个人学习网站，与 Muse 里的「CPA学习空间」双向同步数据。
- 线上地址：https://cpa-accounting-study.gnikmorningstar.workers.dev
- 内容基线（v3，2026-12-27）：120 个知识点、556 道 CPA 原创题（含50道真题难度变式）、ACCA FR/FM 36 道、198 张挖空填空卡 + 18 张预置卡，30 章 + 开源笔记全文（CC BY-NC-SA 4.0）。双系统 CPA深绿/ACCA红色，断点续做 quizDraft。无计时器，禁止恢复。
- 用户是单人使用（后续可能扩多用户账号、CPA 全科、ACCA，架构预留科目维度）。

## 架构

```
浏览器 ──登录 Cookie──> Cloudflare Worker (src/worker.js)
                         ├─ 静态前端 HTML (src/html.js，单文件内嵌)
                         ├─ 内容数据：D1 appdata 表（gzip+base64 分块，运行时解压加载）
                         ├─ 学习数据：D1 syncdoc 表（同步文档，见下）
                         └─ 同步 API /api/sync <──Bearer 令牌── Muse 学习空间
GitHub 本仓库 = 代码与题库源文件（src/data.json）的版本备份
```

- 无构建步骤：Worker 模块直接部署 `src/worker.js`、`src/html.js`、`src/merge.js`。
- `src/data.json` 是题库/知识点/卡片源数据，`src/notes.json` 是开源笔记源数据（D1 appdata_notes 分块）；`src/data.js` 是其 JS 包装（本地参考，部署不打包，数据走 D1 appdata）。
- `src/questions.js`、`gen_questions.py` 是 v1（60 题）遗留，仅作历史参考，不要再往里加题。

## 目录结构

| 路径 | 说明 |
|---|---|
| `src/worker.js` | Worker 入口：鉴权、路由、同步 API、D1 读写 |
| `src/html.js` | 前端单页应用（export const HTML） |
| `src/merge.js` | 双向同步合并规则（与 Muse 空间侧完全一致，改动须两边同步） |
| `src/data.json` | 120 知识点 / 506 题 / 198 填空卡 / 18 预置卡源数据 |
| `wrangler.toml` | Worker 名、D1 绑定（database_id 在内，非密钥） |
| `test/mock.mjs` | 本地 mock 测试 |
| `README.md` | 项目说明与版本记录 |

## D1 数据库（cpa-accounting-study）

| 表 | 结构 | 说明 |
|---|---|---|
| `auth` | id=1, salt, hash | 单用户密码（PBKDF2 哈希），初始化后不可重置走 setup |
| `sessions` | token_hash, expires | 登录会话 |
| `state` | id=1, json, updated_at | v1 遗留，勿删（兼容） |
| `syncdoc` | id=1, json, updated_at | **同步文档**：全部学习数据 |
| `appdata` | id, chunk | 题库数据 gzip+base64 分块（每块约 12k 字符，按 id 拼接解压） |

## 同步接口与鉴权

同步文档 schema（version=1）：
`{version, updatedAt, attempts[], wrong[], cards[], sessions[], chapters[], lessonProgress[], reviewEvents[]}`

- `GET /api/sync`：拉取同步文档。`PUT /api/sync {doc}`：合并后写回，返回合并结果与 counts。
- 鉴权：`Authorization: Bearer <SYNC_TOKEN>`，令牌只存在 Cloudflare Worker Secret，**绝不进仓库、前端或聊天**。
- 网页端登录后用 `GET/PUT /api/doc` 读写同一同步文档（Cookie 鉴权），服务端合并。
- 合并规则（`src/merge.js`，禁止破坏）：
  - attempts / reviewEvents：只增不改，按 `uid` 去重；
  - wrong / chapters / lessonProgress：按 uid/title/lessonId，`updatedAt` 较新者为准；
  - cards：按 `key`，`updatedAt` 较新为准，`reps/lapses` 取较大者防回退；
  - sessions：按 `uid`，`seconds` 取最大值；
  - 任何合并都不得删除对方数据、不得重复计数；重复同步必须幂等。

## 部署步骤

1. 先 `git pull` 拉最新，确认在 `main` 分支最新提交上改。
2. 本地验证：`node --check src/worker.js src/html.js src/merge.js`，跑 `test/mock.mjs` 相关测试；合并逻辑改动必须自测幂等（同一 doc 合并两次 counts 不变）。
3. 若改了 `src/data.json`：重新 gzip+base64 分块写入 D1 `appdata` 表（先清空再按序插入），并核对 `/api/status` 返回的题量/知识点数。
4. 部署 Worker：模块 `worker.js`（main）+ `html.js` + `merge.js`，绑定 D1 `DB`，Secret `SYNC_TOKEN` 与 `SETUP_CODE`（值只从 Cloudflare 环境变量/安全存储取，不要写进任何文件）。
   - 有 wrangler 环境：`wrangler deploy`（Secret 用 `wrangler secret put`）。
   - 无 wrangler：用 Cloudflare API `PUT /accounts/{account_id}/workers/scripts/cpa-accounting-study` multipart 上传，metadata 含 bindings。
5. 部署后验证：`GET /api/status`（题量 506、知识点 120、填空卡 198、version 2）、无令牌访问 `/api/sync` 返回 401、带令牌 GET 正常、首页能打开登录。
6. 代码提交 GitHub 并在提交信息写清改了什么；部署与提交保持一致，不留「线上和仓库不一致」。

## 改动规矩

- 先拉最新再改；所有改动走 Git 提交，不直接改线上不回仓库。
- 部署前跑测试（语法检查 + mock + 合并幂等自测）。
- 密钥只走 Cloudflare 环境变量（Worker Secret），绝不进仓库、前端代码、日志或聊天。
- 改同步 schema 或合并规则，必须同时改 Muse 学习空间侧并保持两边一致，否则会数据打架。
- 前端保持干净低饱和、入口清楚、手机可用。2026-12-25 用户明确取消独立站及后续 Dot 站点的计时功能：不展示计时、不创建新学习时长记录，不加手动计时或补录；保留同步文档 sessions 字段及历史记录，合并规则不变。Muse 端须由其维护者另行处理，不在本次修改范围内。

## 禁止事项

- **不改已有题目 ID、知识点 ID、卡片 key**（同步去重与历史记录靠它们对齐；新增题目用新 ID）。
- 不破坏同步去重/幂等逻辑，不写会删除用户学习数据的迁移。
- 不抄商业题库/教材原题/付费课程题目；新增题目必须原创并标注章节、知识点、难度、题型。
- 不把用户密码、初始化码、同步令牌写进仓库或发到外部渠道；不替用户设置/重置密码。
- 不裸奔接口：新增 API 必须鉴权（Cookie 或 Bearer 令牌）。


## 2026-12-31 新版独立 GitHub Pages 学习空间（用户确认）

- 新主入口 https://gnikmorningstar.github.io/cpa-accounting-study/，源码位于 `docs/`；用户确认独立网页不再与原 Cloudflare Worker 或 Muse 空间同步。本次网页改动不要触碰旧站 Worker、D1 或 Muse 数据。
- 新网页同步使用专用私有仓库 `GNIKMORNINGSTAR/cpa-study-data`，只保存 AES-GCM 密文。用户在自己的设备输入专库限定的细粒度令牌，生成共享同步码；不可把令牌/码/加密密钥写入源码、项目仓库、日志、聊天或同步密文正文。不得加载第三方脚本。
- 旧网页 `ls-v1`/`ls-v2` 本地记录保留原样并作为带来源的快照合并；旧记录没有事件 ID，不能伪造逐题历史；新答题和复习以独立 UID 追加合并。冲突重读 SHA、幂等、禁止覆盖未知或解密失败的云端文档。
- Cards 按原始稳定 key，题库 ID、知识点 ID 不动；不恢复计时。改动结构时仍按用户确认的迁移方案执行。
- 网页发布前至少执行 `node test/mock.mjs`、`node test/pages-sync.test.cjs`、`node test/pages-integration.cjs`、`node test/question-bank.test.mjs`、`node test/test-annotate.cjs` 和脚本语法检查。详见 README-web.md、README-pages-sync.md。

- GitHub Pages PWA（2026-12-31）：离线缓存限制于 /cpa-accounting-study/ 下明确列出的公开静态资源，禁止缓存 GitHub API、令牌、学习数据或同域其他站点资源。修改网页壳或静态脚本/样式/图标时同步递增 docs/sw.js 的 CACHE 版本；数据兼容更新可由 data.json 网络优先与缓存回退处理。部署前追加 node test/pwa-offline.test.cjs。首次联网离线包就绪才支持断网冷启动。

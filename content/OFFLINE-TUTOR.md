# 离线学习导师

v43 候选 · CPA 六科 · 会计与审计优先

在「课程」打开离线学习导师。输入自然语言、术语或资料 ID，可查看原资料、分步阅读或进入现有练习。会计的原有追问库仍可从同一课程区域浏览，答题解析也继续按当前题和错选项调用原有追问排序。

| 查询 | 首条资料 | 复核重点 |
|---|---|---|
| 长投为什么用权益法 | 考点 `kp06-3` | 企业长投按重大影响或共同控制等具体情形判断，区分个别报表对子公司采用的成本法，按应享净资产变化和既有案例理解 |
| 车间设备日常修理费为什么计管理费用 | 原题 `acc03-q3` | 原问题含旧口径前提。按受益对象判断，正常生产加工的设备维修通常先归集制造费用。对照行政设备维修例题 `je-03-07` |
| 审计完整性与发生如何区别 | 讲义 `cpa-audit-lesson-dot2-direction` | 完整性检查遗漏，发生检查已记录的交易是否真实。抽样方向还需考虑证据可靠性和总体完整性 |

检索对选定科目的讲义、考点、原题、卡片和追问建内存索引。开源章节笔记以本章第一个考点作为定位入口，摘录保留原作者和许可。输入先做 Unicode 规范化，使用显式别名、准确 ID、词组和中文二元组重合进行确定性排序。三组已核对问法优先展示相应来源。追问排序只调整已符合词项匹配的候选。重复结果按稳定 ID 和规范化内容去重。匹配不足时显示未覆盖状态。资料摘录可用于定位原文，对同一术语命中的结果仍需按准则、年代和业务条件阅读。

课内分步卡直接使用现行讲义、原题解析和已有案例。资料缺少某一步时跳过该步。答题前只给已审过的非答案提示。提交后才可进分步解析。错题相关练习沿用同科同考点、易混考点及已审过的跨题型链路。阅读路径显示实际已答数、待处理错题、卡片评分与到期情况。阅读可以跳到原讲义，站点没有可证明的阅读完成事件，因此不显示阅读达标率或推断掌握度。浏览、检索及翻阅指导无账本写入。开始正式练习时沿用原来草稿和记录方式，并保护当前已有断点。

本轮只有 CPA 六科使用导师。其中会计和审计有经核验的问法与答题提示，其余科目的命中取决于现有资料。ACCA 和语言保留各自学习入口。

## DeepTutor 参考记录

核对 HKUDS/DeepTutor 的 `17cedeca45733c339b808819eb1f720ad6f00e72` 树、官方文档及根许可证。根 LICENSE 为 Apache License 2.0，所查 Git 树无根 NOTICE 文件。本轮独立实现理念，未复制上游源码或把 DeepTutor 运行时、模型服务、工具或前端依赖包含在网页内。将来若复制或再分发上游代码，须审查对应版本及实际依赖的许可证，附 Apache-2.0 文本，保留适用版权和归属声明，标注修改，并按 Apache-2.0 第 4 条处理适用的 NOTICE。仓库现有 CacinieP/CICPA-Learning 笔记保留 CC BY-NC-SA 4.0 以及原有来源和版本。

| 官方组件 | 观察 | 本轮对应 |
|---|---|---|
| Turn application service、engine 和 tool/capability registry | CLI、SDK 和 WS 共用服务与规范化上下文，工具与多步能力分开 | 小型查询和分步阅读各自有清楚入口，共用科目与稳定资料 ID |
| Knowledge、RAG tool、引用 | 资料用于定位证据，工具流程在服务端执行 | 只搜索当前科目已随包交付的材料。结果指回原文或原题 |
| Mastery Path 的 Outline、Study、Review | 先确定来源和当前要点。考核与自我声明各有证据，存在到期复习 | 用原考点组织读、练、复习。仅投影现有记录，未新增掌握门槛、自评分或持久会话 |

在对应版本源码中核对了 TurnApplicationService、DeepTutorApp、RAG 工具和 Mastery 路径导航。[应用服务](https://github.com/HKUDS/DeepTutor/blob/17cedeca45733c339b808819eb1f720ad6f00e72/deeptutor/app/service.py) · [SDK 入口](https://github.com/HKUDS/DeepTutor/blob/17cedeca45733c339b808819eb1f720ad6f00e72/deeptutor/app/facade.py) · [RAG 工具](https://github.com/HKUDS/DeepTutor/blob/17cedeca45733c339b808819eb1f720ad6f00e72/deeptutor/tools/rag_tool.py) · [Mastery 导航](https://github.com/HKUDS/DeepTutor/blob/17cedeca45733c339b808819eb1f720ad6f00e72/deeptutor/tools/mastery_nav.py)

上游参考见[架构](https://deeptutor.info/docs/developers/architecture/)、[Mastery Path](https://deeptutor.info/docs/learning-workspace/mastery/)、[README](https://github.com/HKUDS/DeepTutor/blob/17cedeca45733c339b808819eb1f720ad6f00e72/README.md)及[许可证](https://github.com/HKUDS/DeepTutor/blob/17cedeca45733c339b808819eb1f720ad6f00e72/LICENSE)。

## 后续本机模型接入设计

以下为待另行实现和验收的设计。当前候选版只有离线静态资源。

1. **先做独立本机伴随进程。** 锁定经过兼容验证的 DeepTutor 提交，使用 Python 3.11–3.14 建隔离虚拟环境，依据 SDK 文档安装依赖并执行 `deeptutor init --home <隔离目录>`。用官方 `deeptutor.app.DeepTutorApp` 和 `TurnRequest` 启动请求，消费 `stream_turn(turn["id"])`，支持 `cancel_turn()`。上游设置由本机运行目录管理。先用合成课程验证结果、超时和取消，再加入有权处理的课程资料。
2. **先试本机模型。** 在上游设置中选择 Ollama，按官网 provider 表配置 `http://127.0.0.1:11434/v1` 与设备可运行的中文模型。优先沿用本轮文本检索，等确有需要再为有权使用的资料配置本机嵌入。对照核验中文推理、首字延迟、引用准确度与内存。对低配置设备保留现有离线导师作为完整回退路径。远程模型和模型密钥另行评估与授权。
3. **进程边界采用受控桥。** 对原生桌面客户端，可让受控主进程连接本机伴随进程。对于独立本地网页，使用同源界面或严格校验来源的回环服务。上游 `deeptutor serve --host 127.0.0.1 --port 18001` 提供 FastAPI，先从 `/openapi.json` 核对版本并启用认证。实验客户端通过 `/ws` 和 `protocol_version: "2.0"` 接收事件，处理序号续订、取消及终态错误。用隔离目录和短时凭据，验证 Origin 和认证。GitHub Pages 继续走静态离线方案。
4. **只传用户选择的题和证据。** 适配请求包含本科范围、用户明确提交的问题及该科资料列表。每条资料含稳定 ID、来源版本和限定摘录。禁用自动记忆、代码执行、网络检索和外部工具。若上游版本不能可靠约束能力和工具白名单，先用受控模型端完成生成实验。同步码、完整账本、答题历史及未提交的输入留在原应用。
5. **验证返回引用再呈现。** 使用结构化结果，包含段落及引用 ID，逐条检查引用属于请求中提供的证据、可从本地课程定位、版本对应。引用缺失、模型不可用、断网或越科时，显示原检索材料。模型文字用纯文本或安全渲染。现有得分、FSRS 和同步入口继续由原应用管理。上线前用合成账号回归未答题隔离、越科资料、注入文本、取消和断网回退。

官方接口见[Python SDK](https://deeptutor.info/docs/developers/guides/sdk/)、[FastAPI 与 WS](https://deeptutor.info/docs/developers/reference/http-api/)和[本地模型配置](https://deeptutor.info/docs/get-started/providers/#local-models)。

## 本地复测

```bash
CONTENT_BASE=origin/main bash scripts/verify-content.sh origin/content/dot-audit-applied-20270102 audit 2
node scripts/check-pwa-upgrade.cjs v42
node scripts/check-sync-upgrade.cjs v42
TUTOR_SCREENSHOTS=/tmp/study-tutor node test/offline-tutor-browser.test.cjs
node scripts/build-clients.cjs
```

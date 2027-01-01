# CPA 教学批次接入

在项目根目录使用 Git、Node 24、Bash 和 Python 3。只在独立整合分支运行。内容分支提供 JSON，导入器用 git show 读取同一提交中的五个文件，不切换工作树，也不运行来源分支的脚本。

## 本地浏览器测试

全量回归还需要 Playwright 和 Chromium。本次使用 Playwright 1.62.1、Chromium 156。缺依赖时可在项目根目录执行以下命令，或给 CHROMIUM_PATH 指定本地 Chromium。测试优先取该环境变量，其次取 /usr/bin/chromium，最后取 Playwright 安装的浏览器。

```bash
npm install --no-save --no-package-lock playwright@1.62.1
npx playwright install chromium
node test/content-browser.test.cjs
```

测试只在回环地址提供临时静态页面，使用独立浏览器配置。它会下载六份临时 DOCX 并用 Python 标准库检查 ZIP 和正文。缺少浏览器时测试失败，不会跳过。浏览器依赖仅用于本地测试，站点不加载第三方脚本。

## 复现已整合的 Muse 审计第一批

```bash
git fetch origin main content/audit-batch1-20270101
CONTENT_BASE=origin/main bash scripts/verify-content.sh origin/content/audit-batch1-20270101 audit 1
```

这个批次的原始分章讲义、multi 题型和答案有历史差异。程序比对五份原稿，在临时目录用整合分支的 review_batch1.py 重新生成并逐字节核对审校文件。已收录的内容不会再次追加。审校依据见 [第一批复核记录](audit/REVIEW-batch1.md)。

## 接收新批次

例如对已抓取的经济法第二批，先预检，人工核实原创性、准则条文及适用时间，再应用并执行回归。

```bash
node scripts/content.cjs origin/content/law-batch2 law 2
node scripts/content.cjs origin/content/law-batch2 law 2 --apply
CONTENT_BASE=origin/main bash scripts/verify-content.sh
git diff --stat
```

不带 --apply 只读。每次追加一科一批，重复命令幂等。同批内容变化、旧批被删除或重排均报错。提交前默认对比 HEAD，PR 阶段用 CONTENT_BASE 指定原始基线。应用同时更新 docs/content-batches.js、docs/sw.js、docs/index.html 和 docs/update.html，四个文件一起提交。一次追加递增一个 vN 版本，同步缓存、页面元数据、两处显示和更新页最低版本。安装及就绪检查验证页面版本和批次文件 SHA-256。提交前确认测试全部通过，不执行发布操作。

## 文件约定

路径为 content/<科目代码>/batch<正整数>/。会计、审计、税法、财管、经济法、战略对应 accounting、audit、tax、fm、law、strategy。四个数组文件均需提供，允许个别数组为空并在清单写 0，整个批次至少有一条记录。参考 [新知识点样例](../test/content.test.cjs) 和 [六科补充讲义样例](../test/support/content-fixtures.cjs)。样例文字只用于验证。

- manifest.json 包含 subject、数字 batch、章节名数组 chapters、来源说明数组 sources，以及四个数量 sections、knowledgePoints、questions、cards。
- lessons.json 每节填写 id、chapter、title、body、keyPoints 字符串数组、concepts 对象数组（id、name、body）、references 数组。每条依据为 [名称, 官方 HTTPS 地址, 适用期说明]。可选 followups 字符串数组。新知识点至少关联一节讲义。多节讲义可关联同一知识点，同节不可重复列出一个 ID。
- knowledge-points.json 填写 id、subject、chapter、正整数 chapterNo、title、level、summary、extension、keywords 字符串数组。等级支持 normal、basic、key、hard、core、important。
- questions.json 填写 id、subject、chapter、topic、lessonId、kpId、stem、difficulty（1 至 3）、type、options、answerIndexes、standardAnswer、explanation、sourceLinks。每条来源对象包含 title、url，有讲义依据时须与其中同一条匹配。来源限政府或中注协官方站点，校验不联网。
- single、multiple、judge 使用无字母前缀的选项，零基整数索引。单选和判断一个答案，多选至少两个。答案按索引顺序写成“A. 甲；C. 丙”，判断直接写选项原文。short、calc、comprehensive 两个数组都填 []，保留文字答案。
- cards.json 填写 key、kpId、topic（章节名）、front、back、cardType（knowledge、cloze、compare、case），可选 detail 字符串数组。第四项若非空须为官方链接。

讲义、知识点、题目、卡片分别采用 cpa-law-lesson-xxx、cpa-law-kp-xxx、cpa-law-q-xxx、cpa-law-card-xxx，替换 law 为科目代码，后缀用小写字母、数字和连字符。会计沿用现有 30 章和 kp01-5 一类定位格式，章节名称须与 docs/data.json 完全一致。旧 ID 和 key 不可复用。题干去除空白并统一 Unicode 宽度和大小写后判重，不识别语义改写。


## 复用已有考点

- 知识点可来自当前批次、先前已导入批次或内置课程。先导入被引用批次。引用时科目、章节名称须一致，只写原 ID，不要把原知识点再放入 knowledge-points.json。
- 只补讲义时，concepts 写入已有 id、name 和 body。会计在原案例旁追加讲义，其余科目在对应章节添加学习入口。
- 只补题时，kpId 指向已有知识点。lessonId 可引用含该考点的旧讲义，也可省略并直接提供官方来源。新建考点的题仍须填对应 lessonId。
- 只补卡时，填原 kpId 和相同的章节名作为 topic。挖空卡 front 使用完整的【___】，空位外须有题意。back 按顺序填写每空答案，以中文分号或箭头分隔。例如“科目【___】，主题【___】。”对应“会计；权责发生制”。判定检查空位与非空答案数量，答案含义由教学校审确认。挖空训练和记忆卡共用一个稳定 key 与复习进度。
- 新内容与全部公开运行时题库及前序批次比对，包括 44 道分录题、税法原题、Muse 和解包后的 ACCA 题。三对历史同题干会计题保留原 ID，后续批次仍不得使用这些题干。私人导入资料和学习记录不参与读取。

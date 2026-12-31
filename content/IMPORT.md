# CPA 教学批次接入

在项目根目录使用 Git、Node 24、Bash 和 Python 3。只在独立整合分支运行。内容分支提供 JSON，导入器用 git show 读取同一提交中的五个文件，不切换工作树，也不运行来源分支的脚本。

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

不带 --apply 只读。每次追加一科一批，重复命令幂等。同批内容变化、旧批被删除或重排均报错。提交前默认对比 HEAD，PR 阶段用 CONTENT_BASE 指定原始基线。应用只更新 docs/content-batches.js 和 docs/sw.js，两者一起提交。离线包按批次递增缓存版本，安装时验证批次文件 SHA-256。保留缓存名末尾的 -content-N。提交前确认测试全部通过，不执行发布操作。

## 文件约定

路径为 content/<科目代码>/batch<正整数>/。会计、审计、税法、财管、经济法、战略对应 accounting、audit、tax、fm、law、strategy。每个批次自包含，四类记录均为非空数组。可执行的最小样例见 [fixture](../test/content.test.cjs)，样例文字只用于验证。

- manifest.json 包含 subject、数字 batch、章节名数组 chapters、来源说明数组 sources，以及四个数量 sections、knowledgePoints、questions、cards。
- lessons.json 每节填写 id、chapter、title、body、keyPoints 字符串数组、concepts 对象数组（id、name、body）、references 数组。每条依据为 [名称, 官方 HTTPS 地址, 适用期说明]。可选 followups 字符串数组。每个知识点恰好归属一节，每节至少一题。
- knowledge-points.json 填写 id、subject、chapter、正整数 chapterNo、title、level、summary、extension、keywords 字符串数组。等级支持 normal、basic、key、hard、core、important。
- questions.json 填写 id、subject、chapter、topic、lessonId、kpId、stem、difficulty（1 至 3）、type、options、answerIndexes、standardAnswer、explanation、sourceLinks。每条来源对象的 title、url 须与所在讲义的同一条依据匹配。来源限政府或中注协官方站点，校验不联网。
- single、multiple、judge 使用无字母前缀的选项，零基整数索引。单选和判断一个答案，多选至少两个。答案按索引顺序写成“A. 甲；C. 丙”，判断直接写选项原文。short、calc、comprehensive 两个数组都填 []，保留文字答案。
- cards.json 填写 key、kpId、topic（章节名）、front、back、cardType（knowledge、cloze、compare、case），可选 detail 字符串数组。

讲义、知识点、题目、卡片分别采用 cpa-law-lesson-xxx、cpa-law-kp-xxx、cpa-law-q-xxx、cpa-law-card-xxx，替换 law 为科目代码，后缀用小写字母、数字和连字符。会计沿用现有 30 章和 kp01-5 一类定位格式，章节名称须与 docs/data.json 完全一致。旧 ID 和 key 不可复用。题干去除空白并统一 Unicode 宽度和大小写后判重，不识别语义改写。

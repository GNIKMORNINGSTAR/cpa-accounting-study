# 中日汉字与文字文化（v33候选）
- 7段原创历史时间线：古代东亚文字交流、奈良万叶假名、平安假名发展、近代整理、1946/1949日本改革、1956后中国独立简化，以及1981/2010常用汉字表。
- 历史引用均为官方来源，随卡提供：[日本历史民俗博物馆](https://www.rekihaku.ac.jp/kids/schedule/special/o141015.html)、[国立国会图书馆汉字表沿革](https://ndlsearch.ndl.go.jp/rnavi/humanities/post_576)、[文化厅当用汉字字体表](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kakuki/syusen/tosin05/index.html)、[中国教育部文字改革回顾](https://www.moe.gov.cn/jyb_zzjg/moe_187/moe_410/moe_458/tnull_17118.html)、[2010年常用汉字表](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/kanji/index.html)。注意旧字体在日本地名、人名、旧文献等仍可能存在，常用表非所有用字指定清单。
- 48组现代日语 / 中文简体 / 历史字形参照，含假名、词语、读音和形体区别。7组中日同简、23组日语采用与中文不同的简化形、15组日本保留传统结构、3组三栏同形。逐条对照文化厅2010年常用字表（字形参照为表内括号的历史字形；不是汉字所有历史异体）。[原始PDF](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/pdf/joyokanjihyo_20101130.pdf)，本地pdftotext -layout 后逐行核验48个现代字，其中30个有括号旧字的对应关系均通过。
- 日本现代字形笔顺来自 KanjiVG r20260714（d95a97627fd9fe5b2c8d06ca81e38149609c0c1e），Ulrich Apel 与贡献者，CC BY-SA 3.0。新增27个笔顺路径对象264笔，原21字直接复用 v32 路径；全部48现代字可逐步展示及动画。原204组路径不改动，新增文件单独保持CC BY-SA授权，[KanjiVG许可](https://creativecommons.org/licenses/by-sa/3.0/)及既有本仓库 content/language/japanese-n5/kanji-vg/COPYING。字形参照只用于对比，未伪造传统字笔顺。
- 20个易混日语词（手紙、勉強、留守、怪我、検討等），原创双语例句与语境，词义非穷尽义项。8道历史、48道字形/读音、20道易混词题可按类别随机抽题与会话内错题重练。
- 日文区域标明 lang=ja，优先系统日文字体，例如 Hiragino Kaku Gothic ProN / Yu Gothic / Meiryo / Noto Sans CJK JP，缺字体由浏览器回退，未内置大型在线字体；中文标签仍按中文显示。日本地图顶部加入快捷地名（东京、京都、大阪、北海道、冲绳）、跨区域日文/中文/读音查询和自动定位；用户此前找京都的痛点已处理。
- 复现：从官方PDF执行 pdftotext -layout；下载 https://codeload.github.com/KanjiVG/kanjivg/zip/d95a97627fd9fe5b2c8d06ca81e38149609c0c1e；运行 build.py /tmp/joyo2010.txt /tmp/kanjivg-culture.zip。构建校验官方新旧字对应和SVG笔顺顺序，输出独立的学习数据及CC BY-SA路径。
- 不写入持久化学习、同步或计时数据；离线包预缓存新模块。

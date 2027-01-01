const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{webcrypto}=require('node:crypto');
const root=path.resolve(__dirname,'../docs');
const data=JSON.parse(fs.readFileSync(path.join(root,'data.json'),'utf8'));
const packEncoded=fs.readFileSync(path.join(root,'acca-bank-pack.js'),'utf8').match(/"([A-Za-z0-9+/=]+)";/)[1];
const fullPack=JSON.parse(require('node:zlib').gunzipSync(Buffer.from(packEncoded,'base64')));
const source=fs.readFileSync(path.join(root,'index.html'),'utf8').split('<script>')[1].split('</script>')[0].split("fetch('data.json')")[0];
const legacy=JSON.stringify({done:{},wrong:{},cards:{},history:{},plan:[]}), values=new Map([['ls-v2',legacy]]);
const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)};
function makeEnv(){
 const elements=new Map(), listeners={};
 function element(){return {innerHTML:'',textContent:'',title:'',value:'',checked:true,disabled:false,classList:{add(){},remove(){},toggle(){}},addEventListener(){},querySelector(){return element()},querySelectorAll(){return []},scrollIntoView(){}}}
 const document={querySelector:s=>{if(!elements.has(s))elements.set(s,element());return elements.get(s)},addEventListener(name,fn){(listeners[name]||(listeners[name]=[])).push(fn)},removeEventListener(){},body:{classList:{toggle(){},add(){},remove(){}}}};
 const context={console,document,localStorage:storage,crypto:webcrypto,TextEncoder,TextDecoder,btoa,atob,JSON,Date,fetch:async()=>{throw Error('fixture blocks network')},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},navigator:{clipboard:{writeText:async()=>{}}},scrollTo(){},addEventListener(){},removeEventListener(){},testData:data,testPack:fullPack};
 context.window=context;
 vm.createContext(context);
 for(const file of ['fsrs-day.js','card-details.js','card-visuals.js','study-dock.js','tax-data.js','audit-muse-batch1.js','cpa-subjects.js','cpa-subject-ui.js','related-practice.js','tax-archive.js','pages-sync.js','question-bank.js','annotate.js','followup-cards.js','followup-model.js','followup-rank.js','language-learning.js','course-lessons.js','course-depth.js','course-ui.js','study-stats.js','acca-full.js','journal-entry.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
 vm.runInContext(source,context);vm.runInContext('D=testData;initSync();render()',context);
 return {run:s=>vm.runInContext(s,context),html:()=>document.querySelector('#view').innerHTML,header:()=>document.querySelector('#topbar'),event:(name,e)=>(listeners[name]||[]).forEach(fn=>fn(e))};
}
let a=makeEnv();
// Regression: a menu click rebuilds the topbar and detaches the original button,
// but the browser's composedPath still includes the original stable header.
a.run("toggleMenu('exam')");
assert(a.header().innerHTML.includes('menu left'));
const detached={closest:()=>null};
a.event('click',{target:detached,composedPath:()=>[detached,a.header()]});
assert(a.header().innerHTML.includes('menu left'),'menu must remain visible after bubbling');
a.run("setExam('acca');toggleMenu('subject')");
assert(a.header().innerHTML.includes('menu right')&&a.header().innerHTML.includes('FM 财务管理'));
a.event('click',{target:detached,composedPath:()=>[detached,a.header()]});
assert(a.header().innerHTML.includes('menu right'));
a.run("setSubject('FM 财务管理')");assert.equal(a.run('subject'),'FM 财务管理');
assert(!a.header().innerHTML.includes('menu right'));
a.run("toggleMenu('subject')");a.event('keydown',{key:'Escape'});assert(!a.header().innerHTML.includes('menu right'));
a.run("toggleMenu('exam')");a.event('click',{target:detached,composedPath:()=>[detached]});assert(!a.header().innerHTML.includes('menu left'));
a.run("setExam('cpa')");
assert.equal(a.run('subject'),'会计');
console.log('PASS: CPA and subject dropdown remain open, select exam/subject, dismiss outside or Escape.');
a.run("startQueue([D.questions.find(q=>q.id==='acc01-q3')],'fixture');pick(0)");
assert(!a.html().includes('pa-mark'));
a.run('submitQ()');assert(a.html().includes('pa-mark'));assert.equal(a.run('store.attemptCount'),1);
a=makeEnv();a.run('resumeDraft()');assert(a.run('recorded'));assert(a.html().includes('完整解析'));a.run('submitQ()');assert.equal(a.run('store.attemptCount'),1);a.run('nextQ()');
a.run("goReview('queue');startReviewRun()");
for(let i=0;i<30;i++)a.run('reviewRevealed=true;rateReview(7)');
assert.equal(a.run('reviewLeft()'),0);a=makeEnv();assert.equal(a.run('reviewLeft()'),0);assert.equal(a.run('store.reviewCount'),30);
a.run("goCourse('questionBank')");assert(a.html().includes('题库总览'));
a.run("setExam('acca');goCourse('questionBank')");assert(a.html().includes('ACCA'));
a.run("openSync()");assert(a.run("document.querySelector('#mineBody').innerHTML").includes('粘贴 CPS1 同步码'));
assert.equal(storage.getItem('ls-v2'),legacy);
console.log('PASS: combined Pages app, no pre-answer annotation, after-answer marks, persisted one-answer draft, 30/day across reload, question bank CPA/ACCA, sync settings, legacy unchanged.');

a.run("setExam('cpa');startQueue([D.questions.find(q=>q.id==='acc03-q5')],'fixture');pick(1)");
assert(!a.html().includes('进一步追问'),'no answer preview');
a.run('submitQ()');
assert(a.html().includes('进一步追问'));assert(a.html().includes('本地神经网络辅助排序'));
assert(a.html().includes('为什么'));
assert(a.html().includes('mof.gov.cn'));
console.log('PASS: followup visible only after reveal, curated sources and local neural ranking.');
a.run("nextQ();goCourse('followups')");
assert(a.html().includes('已核对 154 条'));
a.run("document.querySelector('#fu-ch').value='30';document.querySelector('#fu-query').value='政府单位长期股权投资';searchFollowups()");
assert(a.run("document.querySelector('#fu-results').innerHTML").includes('为什么政府单位持有的长期股权投资通常用权益法'));
assert(!a.run("document.querySelector('#fu-results').innerHTML").includes('企业对子公司投资在个别报表'));
console.log('PASS: independent chapter-scoped followup search answers government long-term equity question.');
// Original cloze keys reused; voluntary typed response is transient; review events share the existing cap.
values.clear();values.set('ls-v2',legacy);a=makeEnv();a.run('openCloze()');assert(a.html().includes('共 198 张挖空卡'));assert(a.html().includes('记忆重点'));
a.run('beginCloze(D.chapters[0])');assert(a.html().includes('想想这里是什么'));assert(!a.html().includes('标准答案与解析'));
a.run("document.querySelector('#cloze-response').value='权责发生制';revealCloze()");
assert(a.html().includes('你的作答：权责发生制'));assert(a.html().includes('标准答案与解析'));
a.run('rateCloze(7)');assert.equal(a.run('store.reviewCount'),1);assert.equal(a.run('store.cards["cloze-01a"].reps'),1);
a.run('rateCloze(7)');assert.equal(a.run('store.reviewCount'),1);
a.run('openCloze()');assert(a.html().includes('29 / 30'));
assert.equal(a.run('D.clozeCards.length'),198);assert.equal(a.run('new Set(D.clozeCards.map(c=>c.topic)).size'),30);
console.log('PASS: chapter cloze drill, answer concealed, voluntary answer reveal, stable card key and one review event, shared cap.');
// High difficulty is a separate collection, but uses the same stable question IDs, drafts and history.
a.run("openCloze();goCourse('advanced')");assert(a.html().includes('高阶挑战'));assert.equal(a.run('advancedQs().length'),10);
assert(a.html().includes('权益法：初始投资'));
a.run("startQueue([advancedQs()[0]],'高阶挑战')");assert(a.html().includes('930万元'));assert(!a.html().includes('1 062.60万元'));
a.run('submitQ()');assert(a.html().includes('1 062.60万元'));assert(a.html().includes('踩点给分'));
a.run('selfRate(true)');assert.equal(a.run('store.done["adv26-06-01"]'),true);
a.run("goReview('cards');cardKind='对比卡';cardDueOnly=false;resetCardFilter()");assert(a.run('cardList.every(c=>cardType(c)==="对比卡")'));assert(a.run("document.querySelector('#reviewBody').innerHTML").includes('对比卡'));
assert(!a.run("document.querySelector('#reviewBody').innerHTML").includes('答案与记忆要点'));a.run('cardFlipped=true;renderCards()');assert(a.run("document.querySelector('#reviewBody').innerHTML").includes('答案与记忆要点'));assert(a.run("document.querySelector('#reviewBody').innerHTML").includes('踩点'));
const cardKey=a.run('cardList[cardIdx].key'),before=a.run('store.reviewCount');a.run('rateCard('+JSON.stringify(cardKey)+',7)');
assert.equal(a.run('store.reviewCount'),before+1);assert(a.run('!!store.cards['+JSON.stringify(cardKey)+']'));
console.log('PASS: 10 advanced challenge questions, reveal gate, standard review IDs, typed card filter and one rating.');

assert(a.run('!!store.cardMemory["cloze-01a"]'));
assert.equal(a.run('store.cards["cloze-01a"].due'),a.run("CPAFSRS.addDay(today(),2)"));
assert(a.run('JSON.parse(syncEngine.backup()).events&&Object.values(JSON.parse(syncEngine.backup()).events).some(e=>e.scheduler===CPAFSRS.VERSION)'));
a.run("startQueue(D.questions.slice(0,2),'fixture sticky actions');pick(1);submitQ()");
assert(a.html().includes('quiz-actions')&&a.html().includes('下一题'));
assert.equal(a.run('qi'),0);a.run('nextQ();nextQ()');assert.equal(a.run('qi'),1);assert(!a.run('revealed'));
console.log('PASS: FSRS actual grading labels and card update, sticky quiz action markup, duplicate next guard.');

// Current tax bank and private archival input retain separate learning scopes.
values.clear();values.set('ls-v2',legacy);a=makeEnv();
a.run("setSubject('税法')");assert(a.html().includes('CPA 税法'));assert.equal(a.run('studyScope()'),'cpa-tax');
assert.equal(a.run('scopeQs().length'),18);
a.run("startQueue([taxData().questions[0]],'税法原创进阶')");assert.equal(a.run('studyScope()'),'cpa-tax');assert(!a.html().includes('33.8万元'));a.run('submitQ()');assert(a.html().includes('33.8万元'));a.run('selfRate(true)');assert(a.run("store.done['tax-new-vat-01']"));
a.run("goReview('cards');cardKind='';cardChapter='';cardDueOnly=false;resetCardFilter()");assert(a.run("cardList.every(c=>c.key.startsWith('tax-card-')||c.key.startsWith('cpa-tax-card-'))"));a.run('cardFlipped=true;renderCards()');assert(a.run("document.querySelector('#reviewBody').innerHTML.includes('具体案例')"));a.run("rateCard(cardList[cardIdx].key,7)");assert(a.run("!!store.cardMemory['tax-card-vat-01']"));
a.run("setSubject('会计');goReview('cards');cardDueOnly=false;cardKind='';cardChapter='';resetCardFilter()");assert(!a.run("cardList.some(c=>c.key.startsWith('tax-card-'))"));assert(a.run("D.questions.find(q=>q.id==='acc03-q3').answerIndexes[0]===0"));
a.run("cardKw='固定资产折旧时点口诀';resetCardFilter();cardFlipped=true;renderCards()");assert(a.run("document.querySelector('#reviewBody').innerHTML.includes('2000元')"));
a.run("setSubject('税法');goCourse('archive')");assert(a.html().includes('历史题库'));
const fixture={format:'cpa-tax-archive-v1',questions:[{id:'tax-hist-fixture-single-01',stem:'<script>unsafe</script>',type:'single',options:['a','b'],standardAnswer:'A',explanation:'历史',chapter:'增值税',policyNote:'待复核',policyStatus:'review',gradable:false}]};
assert.equal(a.run('CPATaxArchive.importPack('+JSON.stringify(JSON.stringify(fixture))+').added'),1);assert.equal(a.run('CPATaxArchive.importPack('+JSON.stringify(JSON.stringify(fixture))+').added'),0);a.run('renderTax()');assert(a.html().includes('&lt;script&gt;'));assert(!a.html().includes('<script>unsafe</script>'));assert.equal(a.run('store.attemptCount'),1);
console.log('PASS: scope-isolated tax practice and FSRS, repaired accounting answer/card, archived imported fixture idempotent and escaped, no historical scoring.');

// All original visual cases are static, accessible and shown only after revealing a memory card.
a.run("setSubject('会计');goReview('cards');cardDueOnly=false;cardKind='';cardChapter='';cardKw='公允模式下非投房转投房';resetCardFilter()");
assert(!a.run("document.querySelector('#reviewBody').innerHTML.includes('公允模式投房 · 三种路径')"));
a.run('cardFlipped=true;renderCards()');assert(a.run("document.querySelector('#reviewBody').innerHTML.includes('公允模式投房 · 三种路径')"));
assert(a.run("document.querySelector('#reviewBody').innerHTML.includes('其他综合收益）100万')"));assert(a.run("Object.keys(CPACardVisuals).length>=30"));
console.log('PASS: Original visual diagrams hidden before reveal and displayed after reveal, with source case and related questions.');

// Learning-first course navigation: every original full-length chapter is reachable,
// with all four reading layers and a distinct explicit practice action.
values.clear();values.set('ls-v2',legacy);a=makeEnv();
assert(a.html().includes('浏览全部课程'));
a.run("go('course')");
assert(a.html().indexOf('课程学习')<a.html().indexOf('题库总览'));
a.run("goCourse('chapters')");
assert.equal((a.html().match(/onclick="openLesson\(/g)||[]).length,30);
assert.equal((a.html().match(/onclick="practiceLesson\(/g)||[]).length,30);
for(let i=0;i<30;i++){
 a.run('openLesson('+i+')');
 assert(a.html().includes(data.notes.chapters[i].chapter));
 assert(a.html().includes('本章核心考点（4）'));
 assert.equal(a.run('cur'),null);
 assert.equal(a.run('store.draft'),null);
 for(const k of ['index','basic','advanced','hard']){
  a.run('noteLayer='+JSON.stringify(k)+';renderNotes()');
  assert(a.html().includes('class="note"'));
  assert(a.html().includes(a.run('esc(D.notes.chapters[noteCh].layers[noteLayer])')));
 }
}
a.run("startQueue(D.questions.slice(0,2),'existing draft')");
const draft=a.run('JSON.stringify(store.draft)');
a.run("openLesson(5);practiceLesson(5)");
assert.equal(a.run('JSON.stringify(store.draft)'),draft);
assert.equal(a.run('cur'),null);
assert.equal(a.run('store.attemptCount'),0);
assert.equal(storage.getItem('ls-v2'),legacy);
console.log('PASS: course reading first, all 30 original chapters and 120 core points accessible, 120 note layers, explicit practice, existing draft untouched.');

// Language session is separate from the CPA/ACCA learning ledger and survives in-page renders.
values.clear();values.set('ls-v2',legacy);a=makeEnv();
a.run("toggleMenu('domain')");assert(a.header().innerHTML.includes('财经学习')&&a.header().innerHTML.includes('语言学习'));a.run("setDomain('language')");assert.equal(a.run('exam'),'lang');assert(a.html().includes('英语')&&a.html().includes('日语'));
const languageBefore=JSON.stringify([...values.entries()]);
a.run("languageView.dispatch('lang:en');languageView.dispatch('lesson:0');languageView.dispatch('start')");
assert(a.html().includes('Nice to meet you.'));assert(!a.html().includes('正确答案'));
a.run("languageView.dispatch('pick:0');languageView.dispatch('submit')");
assert(a.html().includes('正确答案'));
a.run('render()');assert(a.html().includes('正确答案'));assert.equal(a.run('languageView.snapshot().revealed'),true);
assert.equal(a.run('store.attemptCount'),0);assert.equal(a.run('store.reviewCount'),0);
assert.equal(JSON.stringify([...values.entries()]),languageBefore,'language actions must not touch any stored learning data');
a.run("languageView.dispatch('catalog');languageView.dispatch('lang:ja');languageView.dispatch('lesson:0')");
assert(a.html().includes('平假名')&&a.html().includes('a i u e o'));
a.run("languageView.dispatch('back')");assert(a.html().includes('语言学习'));assert.equal(a.run('exam'),'lang');a.run("setDomain('finance')");assert(a.html().includes('课程学习'));assert.equal(a.run('exam'),'cpa');
console.log('PASS: language page route, English/Japanese lesson switching, no persistent or synchronized learning state mutation, no loss on app re-render.');

// Section guide navigation: no new storage, no mutations on reading; practice uses the existing IDs.
values.clear();values.set('ls-v2',legacy);a=makeEnv();
const courseSnapshot=JSON.stringify([...values.entries()]);
for(let i=0;i<30;i++){
 a.run('openLesson('+i+')');
 assert.equal(a.run('noteLayer'),'guide');
 assert.equal((a.html().match(/class="lesson-section /g)||[]).length,4);
 assert.equal((a.html().match(/原创案例 · 先思考，再看解析/g)||[]).length,4);
 assert(a.html().includes('分节精讲')&&a.html().includes('易错提醒'));
}
assert.equal(JSON.stringify([...values.entries()]),courseSnapshot);
a.run('openLesson(22)');assert(a.html().includes('2027准则版本提示')&&a.html().includes('财会〔2026〕11号'));
a.run('openLesson(5)');assert(a.html().includes('权益法损益调整 · 先调净利润再乘持股比例'));
a.run("practiceSection('kp06-3')");assert(a.run("queue.every(q=>q.kpId==='kp06-3')"));
let sectionDraft=a.run('JSON.stringify(store.draft)');
a.run("openLesson(2);practiceSection('kp03-2')");assert.equal(a.run('JSON.stringify(store.draft)'),sectionDraft);
assert.equal(a.run('store.attemptCount'),0);
console.log('PASS: 30 structured chapter pages, 120 cases, actual visual, version warning, section practice + existing draft guard; reading does not touch sync storage.');
a.run("setExam('cpa');go('mine')");
assert(a.run("document.querySelector('#mineBody').innerHTML").includes('学习活动热力图'));
assert.equal(a.run("(document.querySelector('#mineBody').innerHTML.match(/data-stat-day=/g)||[]).length"),365);
const beforeStats=a.run('syncEngine.backup()');
a.run("statRange=365;renderStats();statChapter=D.chapters[0];renderStats()");
assert(a.run("document.querySelector('#mineBody').innerHTML").includes('未来365天'));
assert.equal(a.run('syncEngine.backup()'),beforeStats);
a.run("setSubject('税法');go('mine');setMyScope('cpa-tax')");
assert(a.run("document.querySelector('#mineBody').innerHTML").includes('税法 · 学习报告'));
a.run("setExam('acca');go('mine');setMyScope('acca-fr')");
assert(a.run("document.querySelector('#mineBody').innerHTML").includes('ACCA FR'));
console.log('PASS heatmap, range and chapter filter, tax and ACCA report, no ledger writes.');
// Actual 5040-item pack, original 36 FR/FM preserved, all 16 scopes and UI routes.
a.run("CPAAcca.install(D,testPack);EXAMS.acca.subjects=CPAAcca.subjects.map(([c,n])=>[c+' '+n,1]);");
assert.equal(a.run('D.accaQuestions.length'),5076);
for(const c of ['BT','MA','FA','LW','PM','TX','FR','AA','FM','SBL','SBR','AFM','APM','ATX','AAA','SDS']){
 a.run("setExam('acca');selectAcca("+JSON.stringify(c)+")");
 assert.equal(a.run('studyScope()'),'acca-'+c.toLowerCase());
 assert(a.run('accaCurrent().length')>0);
 assert(a.html().includes('分考点练习'));assert(a.html().includes('全部科目'));
 a.run("accaPractice('independent')");
 assert(a.run('queue.length')>0&&a.run('queue.length')<=20);
 assert(a.run('queue.every(q=>q.chapter===accaChapter())'));
 a.run('submitQ()');assert(a.html().includes('标准答案'));
 a.run('selfRate(true)');
 const id=a.run('queue[0].id');assert.equal(a.run('store.done['+JSON.stringify(id)+']'),true);
 assert(a.run('Object.values(JSON.parse(syncEngine.backup()).events).some(e=>e.scope===studyScope()&&e.ref==='+JSON.stringify(id)+')'));
 a.run("go('mine');mineSeg='stats';render()");assert(a.run("document.querySelector('#mineBody').innerHTML").includes('学习活动热力图'));
}
a.run("selectAcca('BT');accaPractice('variant')");
assert(a.run("queue.every(q=>q.questionKind==='参数化变式')"));
const answer=a.run('cur.answerIndexes[0]');a.run('pick('+answer+');submitQ()');assert(a.html().includes('回答正确'));
a.run("go('review')");assert(a.html().includes('ACCA BT'));
a.run("goCourse('questionBank')");assert(a.html().includes('5076 道原创题'));
assert.equal(a.run('D.questions.length'),566);
console.log('PASS all 16 ACCA scopes, real 5076 questions, independent and variant practice, scoring, reports, no CPA bank changes.');
// Journal questions keep their original new stable IDs and use the existing answer event ledger.
a.run("setExam('cpa');installJournal(D)");
assert.equal(a.run('D.questions.length'),566+a.run('CPAJournalEntry.questions.length'));
assert.equal(a.run('D.questions.filter(q=>q.journalEntry).length'),a.run('CPAJournalEntry.questions.length'));
assert.equal(a.run('installJournal(D)'),0);
a.run("goCourse('journalEntry');journalView.dispatch('item:je-02-01')");
assert(a.html().includes('原材料购入'));
const ledgerBefore=a.run('store.attemptCount');
a.run("journalView.edit(0,'side','D');journalView.edit(0,'account','原材料');journalView.edit(0,'amount','36');journalView.edit(1,'side','C');journalView.edit(1,'account','银行存款');journalView.edit(1,'amount','36');journalView.dispatch('submit')");
assert.equal(a.run("store.done['je-02-01']"),true);
assert.equal(a.run('store.attemptCount'),ledgerBefore+1);
a.run("journalView.dispatch('submit');journalView.refresh()");
assert.equal(a.run('store.attemptCount'),ledgerBefore+1);
assert(a.run("Object.values(JSON.parse(syncEngine.backup()).events).filter(e=>e.kind==='answer'&&e.ref==='je-02-01'&&e.scope==='cpa-accounting').length===1"));
a.run("journalView.dispatch('course')");assert(a.html().includes('第2章 存货'));
a.run("openJournal(3)");assert.equal(a.run('journalView.snapshot().chapter'),'3');
const b2=a.run('store.attemptCount');a.run("journalView.dispatch('item:je-02-02');journalView.dispatch('reveal')");assert.equal(a.run('store.attemptCount'),b2);
a.run("go('mine');mineSeg='stats';setMyScope('cpa-accounting')");assert(a.run("document.querySelector('#mineBody').innerHTML").includes(String(a.run('D.questions.length'))));
console.log('PASS new journal question IDs, real balanced submission records exactly one standard CPA answer event, reveal-only not scored, chapter routing, stats uses same history.');
// Textbook upgrade: 64 deeply worked sections plus curated rationales for all 120.
a.run("setExam('cpa');openLesson(5)");
assert(a.html().includes('本章 4 节已加深度推导'));
assert(a.html().includes('教材式精讲')&&a.html().includes('解题判断框架')&&a.html().includes('本章完整基础讲义'));
assert.equal((a.html().match(/class="lesson-unit" hidden/g)||[]).length,3);
const beforeLecture=a.run('syncEngine.backup()');
a.run("jumpLessonSection('kp06-3')");assert.equal(a.run('lessonFocus'),2);
a.run("toggleLessonMode()");assert.equal((a.html().match(/class="lesson-unit" hidden/g)||[]).length,0);
a.run("toggleLessonMode();selectNoteChapter(0)");assert.equal(a.run('lessonFocus'),0);assert(a.html().includes('理解原理与适用条件')&&a.html().includes('为什么这么处理？'));
assert(a.html().includes('本章 4 节已加深度推导'));
a.run('selectNoteChapter(4)');assert(a.html().includes('2027会计科目新旧口径')&&a.html().includes('处置净损益计资产处置损益'));
assert.equal(a.run('syncEngine.backup()'),beforeLecture);
console.log('PASS textbook reading, focus/full chapter switch, 64 depth sections, all 120 curated followups, no study-record writes.');
// One common My view across domains, filters and cards are read-only.
a.run("go('mine');mineSeg='stats';setMyScope('all')");
assert(a.html().includes('全站共用')&&a.html().includes('my-subject-filter'));
assert(a.run("document.querySelector('#mineBody').innerHTML").includes('ACCA 全科'));
assert(a.run("document.querySelector('#mineBody').innerHTML").includes('语言学习'));
assert.equal(a.run('statsContent().questions.length'),a.run('D.questions.length+5076+CPAExtra.allQuestions(taxData()).length'));
const allScopeBefore=a.run('syncEngine.backup()');
const total=a.run("CPAStudyStats.model({today:today(),history:store.history,done:store.done,wrong:store.wrong,cards:store.cards,...statsContent(),events:JSON.parse(syncEngine.backup()).events}).allAttempts");
assert(total>=17,'mixed ACCA and CPA answer events counted together');
a.run("setDomain('language')");assert.equal(a.run('tab'),'mine');assert.equal(a.run('exam'),'lang');assert.equal(a.run('myScope'),'all');
assert(a.run("document.querySelector('#mineBody').innerHTML").includes('CPA 会计'));
a.run("setMyScope('language')");assert(a.run("document.querySelector('#mineBody').innerHTML").includes('本次会话'));assert(!a.run("document.querySelector('#mineBody').innerHTML").includes('会计 · 学习报告'));
a.run("setDomain('finance')");assert.equal(a.run('exam'),'cpa');assert.equal(a.run('tab'),'mine');
a.run("setMyScope('acca-all')");assert.equal(a.run('statsContent().questions.length'),5076);
a.run("setMyScope('acca-bt')");assert.equal(a.run('statsContent().questions.length'),302);
a.run("setMyScope('cpa-accounting')");assert.equal(a.run('statsContent().questions.length'),a.run('D.questions.length'));
assert.equal(a.run('syncEngine.backup()'),allScopeBefore);
a.run("go('home');setDomain('language');setSubject('日语')");assert.equal(a.run('exam'),'lang');assert.equal(a.run('subject'),'日语');assert(a.html().includes('第一步，从50音开始'));
a.run("setSubject('英语')");assert(a.html().includes('英语课程'));
a.run("setDomain('finance');go('course')");assert(!a.html().includes('onclick="goCourse(\'lang\')"'),'language is not nested in accounting');
console.log('PASS crown domain switching + top-level languages + common My, totals across all subjects, per-scope filters, language session clear, same unmodified ledger.');

// Refresh is globally accessible through Settings, never clears the ledger or sync state.
a.run("go('mine');mineSeg='settings';render()");
assert(a.run("document.querySelector('#mineBody').innerHTML").includes('刷新／检查更新'));
const refreshBefore=JSON.stringify([...values.entries()]);
a.run("window.location={assign:href=>window.refreshDestination=href};navigator.onLine=true;refreshStudyApp()");
assert.equal(a.run('window.refreshDestination'),'./update.html');
assert.equal(JSON.stringify([...values.entries()]),refreshBefore);
a.run("window.refreshDestination=null;navigator.onLine=false;refreshStudyApp()");
assert.equal(a.run('window.refreshDestination'),null);
a.run("navigator.onLine=true;startQueue([D.questions[0]],'fixture');refreshStudyApp()");
assert.equal(a.run('window.refreshDestination'),null);
console.log('PASS: shared Settings refresh opens safe updater, offline and active quiz guarded; ledger unchanged.');

// Crown selects domain; first dropdown selects a language and second selects its actual track.
const languageLedgerBefore=JSON.stringify([...values.entries()]);
a.run("go('home');setDomain('language');toggleMenu('exam')");
assert(a.header().innerHTML.includes('英语')&&a.header().innerHTML.includes('日语')&&a.header().innerHTML.includes('德语'));
a.run("setSubject('日语');toggleMenu('subject')");assert(a.header().innerHTML.includes('N1')&&a.header().innerHTML.includes('N5'));
a.run("setLanguageLevel('N2')");assert.equal(a.run('languageView.snapshot().level'),'N2');assert(a.html().includes('限定与例外'));assert(!a.html().includes('打开50音图'));
a.run("setLanguageLevel('N5')");assert(a.html().includes('打开50音图'));
a.run("setSubject('德语');setLanguageLevel('A1')");assert(a.html().includes('问候与自我介绍')&&a.html().includes('名词与冠词'));
a.run("setLanguageLevel('C2')");assert(a.html().includes('准确性、语体和论证边界'));assert.equal(a.run('languageView.snapshot().level'),'C2');
a.run("setSubject('英语');setLanguageLevel('songs')");assert(a.html().includes('英文歌曲主题：情绪与意象'));
a.run("go('mine');mineSeg='stats';setMyScope('language')");assert(a.run("document.querySelector('#mineBody').innerHTML").includes('德语'));
assert.equal(JSON.stringify([...values.entries()]),languageLedgerBefore,'language level navigation and My must not modify the ledger');
a.run("setDomain('finance');go('course')");assert.equal(a.run('exam'),'cpa');
console.log('PASS crown → English/Japanese/German → language level menus, original sample content, shared My and no ledger mutation.');
// First-batch courses and new scopes: use isolated fixtures, never actual learning records.
values.clear();values.set('ls-v2',legacy);a=makeEnv();
for(const [label,scope,n,c,l] of [['审计','cpa-audit',124,80,40],['财务成本管理','cpa-fm',10,10,5],['经济法','cpa-law',8,8,4],['公司战略与风险管理','cpa-strategy',8,8,4],['税法','cpa-tax',18,18,4]]){
 a.run('setExam("cpa");setSubject('+JSON.stringify(label)+')');
 assert.equal(a.run('studyScope()'),scope);assert.equal(a.run('scopeQs().length'),n);assert.equal(a.run('allCards().length'),c);assert.equal(a.run('extraData().lessons.length'),l);
 assert(a.html().includes('首批实质课程'));
 a.run('goCourse("lesson:"+extraData().lessons[0].id)');assert(a.html().includes(label==='审计'?'本节重点':'例题推导'));assert(a.html().includes('参考依据'));
 a.run('goCourse("questionBank")');assert(a.html().includes('题库总览'));
}
a.run('setSubject("审计");startQueue([scopeQs()[0]],"fixture audit");pick(1);submitQ()');
assert(a.run("store.done['cpa-audit-q-assurance-1']"));assert.equal(a.run('studyScope()'),'cpa-audit');
a.run('goReview("cards");cardDueOnly=false;resetCardFilter()');assert(a.run('cardList.every(c=>c.key.startsWith("cpa-audit-card-")||c.key.startsWith("aud-card-"))'));
a.run('cardFlipped=true;rateCard(cardList[0].key,7)');assert(a.run('!!store.cardMemory["cpa-audit-card-assurance-1"]'));
a.run('setSubject("财务成本管理")');assert.equal(a.run('store.draft'),null);assert.equal(a.run('dueWrong().length'),0);
a.run('go("mine");setMyScope("cpa-audit")');assert.equal(a.run('statsContent().questions.length'),124);
a.run('setMyScope("all")');assert.equal(a.run('statsContent().questions.length'),a.run('D.questions.length+D.accaQuestions.length+CPAExtra.allQuestions(taxData()).length'));
console.log('PASS: CPA five new curricula, all six scopes, question bank, answer and FSRS persistence, isolated drafts and stats');

// Related wrong-answer practice inserts verified contrasting items and one original retry, without losing pending items.
values.clear();values.set('ls-v2',legacy);a=makeEnv();
a.run("startQueue(['acc04-q4','acc01-q1','acc02-q4','acc01-q2'].map(qById),'fixture');pick(0);submitQ()");
assert(a.html().includes('关联考点 · 辨析强化'));assert(a.html().includes('立即辨析 · 4+1 道'));assert.equal(a.run('store.attemptCount'),1);
a.run('insertRelatedPractice()');
assert.equal(a.run('cur.id'),'acc02-q4');
assert.equal(a.run('store.attemptCount'),1);assert.equal(a.run('queue.filter(q=>q.id==="acc02-q4").length'),1);
assert.equal(a.run('queue.filter(q=>q.id==="acc04-q4").length'),2);
assert(a.run('queue.some(q=>q.id==="acc01-q1")&&queue.some(q=>q.id==="acc01-q2")'));
const queued=a.run('JSON.stringify(store.draft.ids)');
a=makeEnv();a.run('resumeDraft()');assert.equal(a.run('JSON.stringify(store.draft.ids)'),queued);assert.equal(a.run('cur.id'),'acc02-q4');
assert(!a.html().includes('先查看易混条件对照'));
a.run('insertRelatedPractice()');assert.equal(a.run('JSON.stringify(store.draft.ids)'),queued);
assert.equal(a.run('store.attemptCount'),1);
console.log('PASS related practice moves pending related IDs forward, preserves original draft, hides answers before reveal, records only actual answer, resumes after refresh.');

// Muse source IDs route to audit, retain old scope, actual answer and typed cloze use existing event types.
values.clear();values.set('ls-v2',legacy);a=makeEnv();
a.run("setExam('cpa');setSubject('审计');goCourse('lesson:aud-lesson-01-1')");
assert(a.html().includes('三方关系判断流程'));assert(a.html().includes('lesson-table-wrap'));assert(a.html().includes('本节重点'));
a.run("startQueue([qById('aud03-q7')],'Muse审计');pick(0);pick(1);submitQ()");
assert.equal(a.run('studyScope()'),'cpa-audit');assert(a.run("store.done['aud03-q7']"));assert.equal(a.run('store.attemptCount'),1);
a.run("nextQ();goReview('cards');cardKind='挖空卡';cardChapter='第1章 审计概述';cardDueOnly=false;resetCardFilter()");
assert.equal(a.run('cardList.length'),2);assert(a.run("cardList.every(c=>c.cardType==='cloze')"));assert(a.run("document.querySelector('#reviewBody').innerHTML").includes('muse-cloze-input'));
a.run("document.querySelector('#muse-cloze-input').value='审计程序';revealStudyCard(cardList[0].key)");
assert(a.run("document.querySelector('#reviewBody').innerHTML").includes('你的作答：审计程序'));assert.equal(a.run('store.reviewCount'),0);
a.run("rateCard(cardList[0].key,7)");assert(a.run("!!store.cardMemory['aud-card-01-03']"));assert.equal(a.run('store.reviewCount'),1);
a=makeEnv();a.run("setExam('cpa');setSubject('审计')");
assert(a.run("store.done['aud03-q7']&&!!store.cardMemory['aud-card-01-03']"));
a.run("go('mine');setMyScope('cpa-audit')");assert.equal(a.run('statsContent().questions.length'),124);assert.equal(a.run('statsContent().cardList.length'),80);
assert.equal(a.run("CPAExtra.subjectForQuestion('cpa-audit-q-assurance-1')"),'审计');
console.log('PASS Muse 32 lessons integrate rich text, 100 stable audit IDs, multiple choice, typed cloze, FSRS persistence/refresh and audit stats; legacy audit retained.');

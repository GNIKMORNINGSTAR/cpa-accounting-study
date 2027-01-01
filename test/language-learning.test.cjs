const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const {COURSES,LEVELS,allCounts,shuffle,mount,JA_KANA,JA_VOCAB,JA_GRAMMAR,JA_PHRASE_GROUPS,romanizeKana}=require('../docs/language-learning.js');
assert.deepEqual(Object.keys(COURSES),['en','ja','de']);
const expected={en:18,ja:71,de:16},ids=new Set();
for(const [id,course] of Object.entries(COURSES)){
 const count=allCounts(course);
 assert.equal(count.lessons,expected[id]);assert.equal(count.questions,count.lessons*4);
 for(const l of course.lessons){
  assert(!ids.has(l.id));ids.add(l.id);
  assert(l.title&&l.objective&&l.tip&&l.phrases.length>=5);
  for(const p of l.phrases){
   assert(p.text&&p.meaning);
   assert(!/[<>]/.test(p.text));
   if(id==='ja')assert(p.reading);
  }
  for(const q of l.questions){
   assert(q.prompt&&q.answer&&q.why&&q.options.length===4);
   assert.equal(new Set(q.options).size,4);
   assert.equal(q.options.filter(a=>a===q.answer).length,1);
  }
 }
}
assert.equal(ids.size,105);
assert.deepEqual(shuffle(['a','b','c'],()=>0),['b','c','a']);
const source=fs.readFileSync(path.join(__dirname,'../docs/language-learning.js'),'utf8');
const blocked=()=>{throw new Error('language module must not read or write persistent state or network')};
const context=vm.createContext({console,localStorage:{getItem:blocked,setItem:blocked},fetch:blocked});
vm.runInContext(source,context);
let el={innerHTML:'',querySelectorAll:()=>[]},back=0,acca=0;
let app=mount(el,{random:()=>0,onBack:()=>back++,onAcca:()=>acca++});
assert(el.innerHTML.includes('英语')&&el.innerHTML.includes('日语')&&el.innerHTML.includes('不会保存或同步语言作答'));
app.dispatch('acca');assert.equal(acca,1);
app.dispatch('back');assert.equal(back,1);
app.dispatch('lang:ja');assert(el.innerHTML.includes('39 节')&&el.innerHTML.includes('片假名'));
app.dispatch('lesson:0');assert(el.innerHTML.includes('a i u e o')&&el.innerHTML.includes('学习要点'));
app.dispatch('start');assert.equal(app.snapshot().screen,'quiz');
assert(!el.innerHTML.includes('正确答案'));assert(!el.innerHTML.includes('あ 对应 a。'));
app.dispatch('submit');assert(!app.snapshot().revealed,'no answer before pick');
app.dispatch('next');assert.equal(app.snapshot().index,0,'no next before reveal');
app.dispatch('pick:0');assert.equal(app.snapshot().selected,0);
app.dispatch('submit');assert(app.snapshot().revealed);assert.equal(app.snapshot().wrong,1);
assert(el.innerHTML.includes('正确答案')&&el.innerHTML.includes('あ 对应 a。'));
app.dispatch('submit');assert.equal(app.snapshot().wrong,1,'duplicate grading blocked');
app.refresh();assert(app.snapshot().revealed,'sync rerender preserves language session');
app.dispatch('next');
for(let i=1;i<4;i++){
 app.dispatch('pick:3'); // Deterministic shuffle moved correct option to the end.
 app.dispatch('submit');assert.equal(app.snapshot().index,i);app.dispatch('next');
}
assert.equal(app.snapshot().screen,'result');assert.equal(app.snapshot().right,3);
assert(el.innerHTML.includes('75% 正确')&&el.innerHTML.includes('重练本轮错题（1）'));
app.dispatch('retry');assert.equal(app.snapshot().screen,'quiz');
assert(el.innerHTML.includes('あ')&&!el.innerHTML.includes('正确答案'));
app.dispatch('pick:3');app.dispatch('submit');app.dispatch('next');assert(el.innerHTML.includes('100% 正确'));
app.dispatch('path');assert(el.innerHTML.includes('本次已练习'));
app.dispatch('catalog');app.dispatch('lang:en');app.dispatch('lesson:7');
assert(el.innerHTML.includes('Assets equal liabilities plus equity.'));
const html=fs.readFileSync(path.join(__dirname,'../docs/index.html'),'utf8');
const sw=fs.readFileSync(path.join(__dirname,'../docs/sw.js'),'utf8');
for(const name of ['language-learning.js','language-learning.css']){
 assert(html.includes(name),name+' linked in page');assert(sw.includes(name),name+' precached offline')
}
assert(html.includes("CPALanguage.mount($('#view')"));
assert(html.includes("else languageView.refresh()")&&html.includes("exam==='lang'")&&html.includes("setDomain('language')"));
console.log('PASS: 105 original lessons / 420 practice questions; bilingual vocabulary, kana, input checks, reveal gating, single grading, transient retry and course switching; language files offline-precache linked.');


// Japanese beginner reference: complete modern kana, vocabulary and grammar.
assert.equal(JA_KANA.filter(x=>x.kind==='basic').length,46);
assert.equal(JA_KANA.filter(x=>x.kind==='voiced').length,25);
assert.equal(JA_KANA.filter(x=>x.kind==='yoon').length,33);
assert.equal(new Set(JA_KANA.map(x=>x.h)).size,104);
assert.equal(new Set(JA_KANA.map(x=>x.k)).size,104);
assert(JA_KANA.some(x=>x.h==='を'&&x.k==='ヲ'));
assert(JA_KANA.some(x=>x.h==='ぢ'&&x.k==='ヂ'&&x.r==='ji'));
assert(JA_KANA.some(x=>x.h==='ぱ'&&x.k==='パ'));
assert(JA_KANA.some(x=>x.h==='しゃ'&&x.k==='シャ'&&x.r==='sha'));
assert.equal(romanizeKana('がっこう'),'gakkou');
assert.equal(romanizeKana('きって'),'kitte');
assert.equal(romanizeKana('コーヒー'),'koohii');
assert.equal(romanizeKana('しんよう'),"shin'you");
assert.equal(romanizeKana('きゃく'),'kyaku');
assert.equal(romanizeKana('しゃしん'),'shashin');
assert(JA_VOCAB.reduce((n,g)=>n+g.entries.length,0)>=170);
for(const group of JA_VOCAB)for(const x of group.entries){assert(x.text&&x.reading&&x.meaning);assert(!/[^a-z'ー]/.test(romanizeKana(x.reading)),x.text+' '+romanizeKana(x.reading));}
assert.equal(JA_GRAMMAR.length,26);
assert.equal(JA_PHRASE_GROUPS.length,22);
assert(source.includes('Copyright (c) 2013 WaniKani Community Github')&&source.includes('Copyright (c) 2016 https://github.com/ilpoo/'));
app.dispatch('catalog');app.dispatch('lang:ja');assert(el.innerHTML.includes('50音图')&&el.innerHTML.includes('语法地图'));
app.dispatch('chart');assert.equal((el.innerHTML.match(/class="lg-kana-cell /g)||[]).length,46);
app.dispatch('kana:し');assert(el.innerHTML.includes('易混淆字形')&&el.innerHTML.includes('シ')&&el.innerHTML.includes('听平假名'));
app.dispatch('speak:0'); // no local voices in Node; fall back without network.
app.dispatch('script:kata');app.dispatch('romaji');assert(!el.innerHTML.includes('<small>shi</small>'));
app.dispatch('charttab:voiced');assert.equal((el.innerHTML.match(/class="lg-kana-cell /g)||[]).length,25);
app.dispatch('charttab:yoon');assert.equal((el.innerHTML.match(/class="lg-kana-cell /g)||[]).length,33);
app.dispatch('charttab:sounds');assert(el.innerHTML.includes('促音')&&el.innerHTML.includes('长音'));
app.dispatch('charttab:basic');app.dispatch('drill:kana');assert.equal(app.snapshot().screen,'quiz');assert(el.innerHTML.includes('1 / 12'));
for(let i=0;i<12;i++){app.dispatch('pick:3');app.dispatch('submit');app.dispatch('next')}
assert(el.innerHTML.includes('本轮练习完成'));assert(!app.snapshot().completed.includes('ja-drill'));app.dispatch('chart');assert(el.innerHTML.includes('50音图'));
app.dispatch('path');app.dispatch('vocab');assert(el.innerHTML.includes('人物与称呼')&&el.innerHTML.includes('会社員'));
app.dispatch('group:adjectives'); // unknown ID ignored, original group stays.
app.dispatch('group:adj');assert(el.innerHTML.includes('元気')&&el.innerHTML.includes('げんき'));
app.dispatch('hide:vocab');assert(el.innerHTML.includes('先在心中回忆'));app.dispatch('hide:vocab');assert(el.innerHTML.includes('有精神的'));
app.dispatch('drill:vocab');assert(el.innerHTML.includes('单词理解自测')&&el.innerHTML.includes('1 / 10'));
app.dispatch('study');assert.equal(app.snapshot().screen,'vocab');
app.dispatch('path');app.dispatch('grammar');assert(el.innerHTML.includes('动词て形')&&el.innerHTML.includes('许可与禁止'));
app.dispatch('path');app.dispatch('phrases');app.dispatch('group:travel');assert(el.innerHTML.includes('駅はどこですか。'));app.dispatch('drill:phrases');assert(el.innerHTML.includes('短句理解自测'));
console.log('PASS: 104 kana pairs, 46 basic/25 voiced/33 contracted; local MIT mapping, vocabulary/grammar/scenes, quiz generation and fallback without persistent writes or external voices.');

const calls=[],audioTarget={textContent:''};
const audioContext=vm.createContext({console,fetch:blocked,localStorage:{getItem:blocked,setItem:blocked},SpeechSynthesisUtterance:function(text){this.text=text;},speechSynthesis:{
 getVoices:()=>[{lang:'ja-JP',localService:false,name:'remote'},{lang:'en-US',localService:true,name:'english'},{lang:'ja-JP',localService:true,name:'local'}],
 speak:u=>calls.push(u),cancel:()=>{}
}});
vm.runInContext(source,audioContext);
const ae={innerHTML:'',querySelectorAll:()=>[],querySelector:()=>audioTarget};
const ap=audioContext.CPALanguage.mount(ae);
ap.dispatch('lang:ja');ap.dispatch('chart');ap.dispatch('kana:あ');ap.dispatch('speak:0');
assert.equal(calls.length,1);assert.equal(calls[0].voice.name,'local');assert.equal(calls[0].text,'あ');
audioContext.speechSynthesis.getVoices=()=>[{lang:'ja-JP',localService:false,name:'remote'}];
ap.dispatch('speak:1');assert.equal(calls.length,1);assert(audioTarget.textContent.includes('不会改用在线语音'));
console.log('PASS: TTS only uses explicit local Japanese voice; remote voices and other languages are never selected.');

// Every level has actual material; no overlap or dangling lesson IDs.
for(const [lang,levels] of Object.entries(LEVELS)){
 const enrolled=levels.flatMap(x=>x.ids);
 assert.deepEqual(new Set(enrolled),new Set(COURSES[lang].lessons.map(l=>l.id)));
 assert.equal(new Set(enrolled).size,enrolled.length);
 app.dispatch('lang:'+lang);
 for(const lv of levels){
  app.dispatch('level:'+lv.id);
  assert.equal(app.snapshot().level,lv.id);
  assert(el.innerHTML.includes(lv.label));
  assert.equal((el.innerHTML.match(/class="lg-path-item"/g)||[]).length,lv.ids.length);
  const n=COURSES[lang].lessons.findIndex(l=>l.id===lv.ids[0]);
  app.dispatch('lesson:'+n);
  assert.equal(app.snapshot().level,lv.id);
  app.dispatch('start');
  assert.equal(app.snapshot().screen,'quiz');
 }
}
app.dispatch('lang:en');app.dispatch('level:songs');
assert(el.innerHTML.includes('不提供歌曲、受保护歌词或音频'));
app.dispatch('lang:ja');app.dispatch('level:N1');assert(!el.innerHTML.includes('打开50音图'));
app.dispatch('level:N5');assert(el.innerHTML.includes('打开50音图'));
app.dispatch('lang:de');app.dispatch('level:C2');assert(el.innerHTML.includes('暂非完整考试课程'));
console.log('PASS: all 17 language levels route to real original lessons; Japanese N5 resources preserved; German and song-theme exercises with explicit scope.');

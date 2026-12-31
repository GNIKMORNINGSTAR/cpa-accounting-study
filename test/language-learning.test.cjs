const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const {COURSES,allCounts,shuffle,mount}=require('../docs/language-learning.js');
assert.deepEqual(Object.keys(COURSES),['en','ja']);
const expected={en:8,ja:11},ids=new Set();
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
assert.equal(ids.size,19);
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
app.dispatch('lang:ja');assert(el.innerHTML.includes('11 节')&&el.innerHTML.includes('片假名'));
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
assert(html.includes("if(languageView){languageView.refresh();return}"));
console.log('PASS: 19 original lessons / 76 practice questions; bilingual vocabulary, kana, input checks, reveal gating, single grading, transient retry and course switching; language files offline-precache linked.');

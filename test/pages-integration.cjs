const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{webcrypto}=require('node:crypto');
const root=path.resolve(__dirname,'../docs');
const data=JSON.parse(fs.readFileSync(path.join(root,'data.json'),'utf8'));
const source=fs.readFileSync(path.join(root,'index.html'),'utf8').split('<script>')[1].split('</script>')[0].split("fetch('data.json')")[0];
const legacy=JSON.stringify({done:{},wrong:{},cards:{},history:{},plan:[]}), values=new Map([['ls-v2',legacy]]);
const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)};
function makeEnv(){
 const elements=new Map(), listeners={};
 function element(){return {innerHTML:'',textContent:'',title:'',value:'',checked:true,disabled:false,classList:{add(){},remove(){},toggle(){}},addEventListener(){},querySelector(){return element()},scrollIntoView(){}}}
 const document={querySelector:s=>{if(!elements.has(s))elements.set(s,element());return elements.get(s)},addEventListener(name,fn){(listeners[name]||(listeners[name]=[])).push(fn)},removeEventListener(){},body:{classList:{toggle(){},add(){},remove(){}}}};
 const context={console,document,localStorage:storage,crypto:webcrypto,TextEncoder,TextDecoder,btoa,atob,JSON,Date,fetch:async()=>{throw Error('fixture blocks network')},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},navigator:{clipboard:{writeText:async()=>{}}},scrollTo(){},addEventListener(){},removeEventListener(){},testData:data};
 context.window=context;
 vm.createContext(context);
 for(const file of ['pages-sync.js','question-bank.js','annotate.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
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

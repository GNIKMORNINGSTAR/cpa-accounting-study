const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=process.argv[2]||path.join(__dirname,'../docs');
const A=require(path.join(dir,'annotate.js')),D=require(path.join(dir,'data.json'));
const all=[...D.questions,...D.accaQuestions];let covered=0,optionAware=0,red=0,anchors=0;
for(const q of all){
 const notes=A.build(q,D.knowledgePoints.find(k=>k.id===q.kpId),q.answerIndexes);
 const subsets=[A.mark(q.stem,notes,'stem'),...(q.options||[]).map((x,i)=>A.mark(x,notes,'option',i))];
 assert.equal(subsets.join('').match(/class="pa-mark/g)?.length||0,notes.length,q.id+' all anchors rendered');
 for(const n of notes){
  const original=n.target==='stem'?q.stem:q.options[n.option];
  assert(original.includes(n.text),q.id+' anchor literal');
  if(n.target==='option'&&n.tone==='trap'){
   assert(!q.answerIndexes.includes(n.option),q.id+' cannot mark answer key red');
   assert(/【逐项辨析】|【选项辨析】|【逐项解析】/.test(q.explanation),q.id+' red must have mapped explanation');
  }
  assert(n.detail.length>0);
 }
 if(notes.length)covered++;if(notes.some(n=>n.target==='option'))optionAware++;if(notes.some(n=>n.tone==='trap'))red++;anchors+=notes.length;
}
const q3=D.questions.find(q=>q.id==='acc01-q3');
let notes=A.build(q3,D.knowledgePoints.find(k=>k.id===q3.kpId),[0]);
assert(notes.some(n=>n.option===0&&n.tone==='trap'&&n.label==='错选定位'&&n.text.includes('秘密准备')));
assert(notes.some(n=>n.option===1&&n.label==='漏选定位'));
const negative={stem:'以下表述不正确的是（ ）',options:['全部按成本计量','可以分情况确认'],answerIndexes:[0],type:'single',explanation:'【逐项辨析】\n· A 全部按成本计量 ✓：不应全部如此。\n· B 可以分情况确认 ✗：表述正确。'};
assert(A.build(negative,null,[1]).every(n=>n.tone!=='trap'));
const sparse={stem:'资本成本是多少？',options:['1','2'],answerIndexes:[1],explanation:'正确答案2。'};
assert(!A.build(sparse,null,[]).some(n=>n.tone==='trap'));
const judge=D.questions.find(q=>q.id==='n02-j1');assert(A.build(judge,null,[0]).some(n=>n.tone==='trap'&&n.text==='超过'));
assert(!A.mark('<script>danger</script>',[], 'stem').includes('<script>'));
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const script=html.split('<script>')[1].split('</script>')[0].split("fetch('data.json')")[0];
let view={innerHTML:''};
const box={console,document:{querySelector:s=>view,addEventListener(){},body:{classList:{toggle(){}}}},localStorage:{getItem(){return null},setItem(){}},window:{CPAAnnot:A,scrollTo(){}},CPAAnnot:A,CPAAcca:require('../docs/acca-full.js'),testData:D,ex:q3};
vm.createContext(box);vm.runInContext(fs.readFileSync(path.join(dir,'cpa-subjects.js'),'utf8'),box);vm.runInContext(script,box);vm.runInContext('D=testData;renderTop=()=>{};cur=ex;queue=[ex];qi=0;revealed=false;sel=new Set([0]);renderQ()',box);
assert(!view.innerHTML.includes('pa-mark')&&!view.innerHTML.includes('手写感解析'),'before submit no spoiler');
vm.runInContext('revealed=true;renderQ()',box);assert(view.innerHTML.includes('pa-mark')&&view.innerHTML.includes('完整解析')&&view.innerHTML.includes('错选定位'),'after submit markers and full original analysis');
vm.runInContext('CPAAnnot.toggle(renderQ)',box);assert(!view.innerHTML.includes('pa-mark')&&view.innerHTML.includes('完整解析')&&view.innerHTML.includes('启用手写批注'),'plain analysis toggle');
vm.runInContext('CPAAnnot.toggle(renderQ);reviewItems=[{kind:"wrong",q:ex,title:ex.stem,meta:"fixture"}];reviewIdx=0;reviewRevealed=false;renderReviewRun()',box);
assert(!view.innerHTML.includes('pa-mark'));
vm.runInContext('reviewRevealed=true;renderReviewRun()',box);assert(view.innerHTML.includes('pa-mark')&&view.innerHTML.includes('完整解析'));
console.log(JSON.stringify({all:all.length,covered,optionAware,red,anchors,fallback:all.length-covered,fixture:'PASS: reveal gate, red sources, exact anchors, negative prompt, judge trap, toggle, wrong review, HTML escaping'},null,2));

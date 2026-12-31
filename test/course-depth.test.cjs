const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../docs'),D=JSON.parse(fs.readFileSync(root+'/data.json'));
const source=fs.readFileSync(root+'/course-depth.js','utf8');
const X=require(root+'/course-depth.js');
const expected=D.knowledgePoints.filter(k=>[2,3,6,13,14,17,19,27].includes(k.chapterNo));
assert.equal(expected.length,32);assert.equal(X.coverage.count,32);
assert.equal(X.coverage.wholeCourseCount,120);
assert.deepEqual(X.coverage.chapters,[2,3,6,13,14,17,19,27]);
let totalEntries=0;
for(const k of D.knowledgePoints)assert.equal(!!X.get(k.id),expected.some(q=>q.id===k.id),k.id+' coverage');
for(const k of expected){
 const x=X.get(k.id);
 assert.equal(x.id,k.id);assert.equal(x.chapterNo,k.chapterNo);
 assert(x.concept.length>=80,k.id+' concept');
 assert(x.framework.length>=3);assert(x.example.scenario.length>=40);
 assert(x.example.steps.length>=3);assert(x.boundary.length>=30);
 assert(x.selfCheck.question.length>12&&x.selfCheck.answer.length>12);
 assert(x.references.length&&x.references.every(r=>/^https:\/\/(?:[a-z0-9-]+\.)*mof\.gov\.cn\//i.test(r.url)));
 assert(Object.isFrozen(x)&&Object.isFrozen(x.example)&&Object.isFrozen(x.framework));
 for(const j of x.journal){
  assert(j.label&&j.debit.length&&j.credit.length);
  const sum=a=>a.reduce((s,l)=>s+l.amount,0);
  assert(j.debit.concat(j.credit).every(l=>l.account&&Number.isFinite(l.amount)&&l.amount>0));
  assert(Math.abs(sum(j.debit)-sum(j.credit))<0.00001,k.id+' '+j.label);
  totalEntries++;
 }
 if(!x.journal.length)assert(x.journalNote.includes('分录'));
 const html=X.sectionHTML(k.id);
 assert(html.includes('教材式精讲')&&html.includes('解题判断框架')&&html.includes('独立综合例题'));
 assert(html.includes('展开逐步推导、答案与分录')&&html.includes('展开自检答案'));
 assert(html.includes('边界辨析与易混情形')&&html.includes('准则参考'));
 assert(!/<details\b[^>]*\bopen\b/.test(html));
}
assert.equal(totalEntries,84);
assert.equal(X.sectionHTML('kp01-1'),'');assert.equal(X.get('__proto__'),null);assert.equal(X.sectionHTML('<script>'), '');
const abc=X.get('kp06-3');assert(abc.example.steps.join(' ').includes('287.4'));
const tax=X.get('kp19-3');assert(tax.example.steps.join(' ').includes('148'));
const inter=X.get('kp27-3');assert(inter.example.steps.join(' ').includes('税后未实现利润影响12'));
const context=vm.createContext({window:{},localStorage:{getItem(){throw Error('storage read')},setItem(){throw Error('storage write')}},fetch(){throw Error('network')}});
vm.runInContext(source,context);const y=context.window.CPACourseDepth;
assert.equal(y.coverage.count,32);
assert(y.sectionHTML('kp03-1').includes('预计负债'));
console.log('PASS 32 core sections / 8 complete chapters / 32 independent examples / 32 transfer questions / 84 balanced journal or consolidation entries; static browser branch, frozen content, no progress/network side effects; offline-friendly HTML with folded answers and official sources.');

const assert=require('node:assert/strict');
const isolated=require('./support/isolated-browser.cjs');
const D=require('../scripts/content.cjs').runtime();
require('../docs/related-practice.js');
require('../docs/content-batches.js');
CPAExtra.installAccounting(D,{});
const banks=[D,...CPAExtra.order.map(c=>CPAExtra.bank(CPAExtra.labels[c],CPATaxData))];
for(const b of banks){
 for(const q of b.questions.filter(q=>q.options?.length)){
  const plan=CPARelated.practice(q,b.questions,b.knowledgePoints);
  assert(plan.items.length,q.id);
  if(!plan.transfer)continue;
  const dest=plan.items[0].q;
  assert.equal(q.chapter,dest.chapter);
  assert(!CPARelated.practice(q,b.questions,b.knowledgePoints,[dest.id]).items.length);
  assert(!CPARelated.practice(q,[{...dest,chapter:'ACCA FR'}],[]).items.length);
 }
}
isolated('docs',async({url,page})=>{
 const p=await page(320,720);
 await p.goto(url);
 await p.waitForSelector('.hub-hero');
 const click=s=>p.locator(s).first().click();
 const results=await p.evaluate(()=>{
  const ids=[];
  for(const [label] of EXAMS.cpa.subjects){
   setSubject(label);
   const qs=scopeQs(),points=scopeKnowledge();
   for(const q of qs.filter(q=>q.options?.length)){
    const plan=CPARelated.practice(q,qs,points);
    if(!plan.items.length||plan.items.some(i=>i.q===q||!qs.includes(i.q)))throw Error(q.id);
    ids.push([q.id,!!plan.transfer]);
   }
  }
  return ids;
 });
 const expected=banks.flatMap(b=>b.questions.filter(q=>q.options?.length).map(q=>q.id));
 assert.equal(expected.length>=578,true);
 assert.deepEqual(results.map(([id])=>id).sort(),expected.sort());
 assert.equal(results.filter(x=>x[1]).length,21);
 for(const [subject,id,next] of [['税法','tax-new-vat-02','tax-new-vat-04'],['财务成本管理','cpa-fm-q-npv-2','cpa-fm-q-npv-1']]){
  await p.evaluate(({subject,id})=>{
   setSubject(subject);
   startQueue([qById(id)],'跨题型练习');
   pick(cur.options.findIndex((_,i)=>!cur.answerIndexes.includes(i)));
  },{subject,id});
  await click('.quiz-next');
  await click('[onclick="insertRelatedPractice()"]');
  assert.equal(await p.evaluate(()=>cur.id),next);
  await click('.quiz-next');
  await click('[onclick="selfRate(true)"]');
  assert.equal(await p.evaluate(()=>cur.id),id);
  assert.equal(await p.locator('.verdict').count(),0);
 }
 assert.equal(await p.evaluate(()=>store.attemptCount),4);
 console.log('PASS all '+results.length+' CPA objective items have an in-subject follow-up, 21 active curated transfers, tax and finance self-assessment then original retry');
}).catch(e=>{console.error(e);process.exitCode=1});

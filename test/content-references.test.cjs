const assert=require('node:assert/strict');
const {inventory,validate,runtime,check,verifyRelease,releaseFiles}=require('../scripts/content.cjs');
const {supplement,labels}=require('./support/content-fixtures.cjs');
const data=runtime();
assert.equal(data.accaQuestions.length,5076);
const journal=require('../docs/journal-entry.js').questions;
assert.equal(data.questions.length,require('../docs/data.json').questions.length+journal.length);
assert(journal.length>=104);
const index=inventory(data);
for(const q of [...journal,...data.accaQuestions])assert(index.seen.has(q.id));
const packs=Object.keys(labels).map(supplement);
check(packs);
const cases={'kp01-1':{scenario:'保留原案例',rule:'原规则'}};
CPAExtra.installAccounting(structuredClone(data),cases);
assert.equal(cases['kp01-1'].scenario,'保留原案例');
assert.equal(cases['kp01-1'].lectures.length,1);
globalThis.CPABatches=[];
function reject(mutate,re){
 const pack=supplement('accounting');
 mutate(pack);
 assert.throws(()=>validate(pack,structuredClone(index)),re);
}
for(const q of [journal[0],data.accaQuestions.at(-1),CPATaxData.questions[0],CPAMuseAudit.questions[0]])
 reject(p=>p.questions[0].stem=' '+q.stem+'　',/重复 stem/);
reject(p=>p.cards[0].kpId='aud-kp01-1',/card-supplement/);
reject(p=>p.lessons[0].concepts[0].id='kp02-1',/知识点/);
reject(p=>p.questions[0].kpId='kp01-2',/讲义关联/);
reject(p=>p.questions[0].id='cpa-accounting-q-'+ 'a'.repeat(221),/ID/);
for(const [front,back] of [['无空位','答案'],['【___】','答案'],['考点【___】','___'],['考点【___】与【___】','一个'],['考点【___】与【___】','一； ']]){
 reject(p=>Object.assign(p.cards[1],{front,back}),/挖空/);
}
const first=supplement('law'),point={...CPAMuseAudit.knowledgePoints[0],subject:'law',chapter:first.chapters[0],id:'cpa-law-kp-next'};
first.knowledgePoints.push(point);
first.lessons[0].concepts.push({id:point.id,name:point.title,body:point.summary});
validate(first,index);
const next=supplement('law');
next.batch++;
next.lessons=[];
next.cards=[];
next.questions=[{...next.questions[0],kpId:point.id,id:'cpa-law-q-new',stem:'第二批题目'}];
validate(next,index);
assert.throws(()=>validate(next,structuredClone(index)),/重复 cpa-law-q-new/);
next.questions[0].id+='-again';
assert.throws(()=>validate(next,structuredClone(index)),/重复 stem/);
const single=supplement('tax');
validate({...single,lessons:[],questions:[]},index);
validate({...single,questions:[],cards:[]},index);
const files=releaseFiles(packs);
const version=verifyRelease(files['docs/sw.js'],files['docs/index.html'],files['docs/update.html']);
assert.throws(()=>verifyRelease(files['docs/sw.js'],files['docs/index.html'],'const required=22;'),/版本/);
assert.throws(()=>verifyRelease(files['docs/sw.js'].replace("'course-ui.js',",''),files['docs/index.html'],files['docs/update.html']),/资源/);
console.log('PASS runtime identities, real journal and ACCA collisions, cloze answers, incremental references and release v'+version);

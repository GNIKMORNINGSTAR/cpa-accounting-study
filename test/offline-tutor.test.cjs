const assert=require('node:assert/strict');
const tutor=require('../docs/offline-tutor.js');
const {runtime}=require('../scripts/content.cjs');
const data=runtime();
global.window=global;
require('../docs/course-lessons.js');
require('../docs/content-batches.js');
const depth=require('../docs/course-depth.js');
const accounting={
 scope:'cpa-accounting',points:data.knowledgePoints,questions:data.questions,cards:[...data.presetCards,...data.clozeCards],
 notes:data.notes.chapters,cases:CPACourseLessons,depth:depth.get
};
const audit=CPAExtra.bank('审计',CPATaxData);
const ac=tutor.createIndex(accounting);
const au=tutor.createIndex({scope:'cpa-audit',points:audit.knowledgePoints,questions:audit.questions,cards:audit.cards,lessons:audit.lessons});
const mixed=new Map([...ac,...au]);
for(const [scope,query,key] of [
 ['cpa-accounting','长投为什么用权益法','point:kp06-3'],
 ['cpa-accounting','车间设备日常修理费为什么计管理费用','question:acc03-q3'],
 ['cpa-audit','审计完整性与发生如何区别','lesson:cpa-audit-lesson-dot2-direction']
]){
 const hits=tutor.search(mixed,scope,query);
 assert.equal(hits[0].key,key);
 assert(hits.every(x=>x.scope===scope && mixed.get(x.key)===x));
 assert.deepEqual(hits,tutor.search(mixed,scope,query));
}
assert.match(tutor.snippet(ac.get('question:acc03-q3'),'日常修理费'),/制造费用/);
assert.equal(tutor.search(ac,'cpa-accounting','kp06-3')[0].key,'point:kp06-3');
assert.equal(tutor.search(au,'cpa-audit','aud-kp03-2')[0].key,'point:aud-kp03-2');
for(const query of ['', ' ', '如何修理火星直升机', '审计完整性与发生如何区别','权益法超光速火箭']){
 assert.deepEqual(tutor.search(mixed,'cpa-accounting',query),[],query);
}
assert.deepEqual(tutor.search(mixed,'cpa-tax','长投为什么用权益法'),[]);
for(const code of CPAExtra.order.filter(code=>code!=='audit')){
 const name=CPAExtra.labels[code],scope='cpa-'+code;
 const bank=CPAExtra.bank(name,CPATaxData),index=tutor.createIndex({scope,points:bank.knowledgePoints,...bank});
 const id=bank.knowledgePoints[0].id;
 assert.equal(tutor.search(index,scope,id)[0].key,'point:'+id);
 assert(tutor.search(index,scope,id).every(x=>x.scope===scope));
}
assert(!tutor.hint('constructor'));
assert(!tutor.hint('unknown'));
assert(!/制造费用|管理费用|正确答案/.test(tutor.hint('acc03-q3')));
const testQ=data.questions.find(q=>q.id==='acc03-q3');
const second={...testQ,id:'repeat-test'};
const dup=tutor.createIndex({...accounting,questions:[testQ,testQ,second]});
assert.equal([...dup.values()].filter(x=>x.kind==='question').length,2);
assert.equal(tutor.search(dup,'cpa-accounting',testQ.stem).filter(x=>x.kind==='question').length,1);
const result=ac.get('question:acc03-q3');
const context={questions:[testQ,testQ],cards:[],done:Object.freeze({[testQ.id]:false}),wrong:Object.freeze({[testQ.id]:{}})};
assert.deepEqual(tutor.path(result,context),{next:'重练一道错题',answered:1,questions:1,missed:1,cards:0,reviewed:0,due:0});
assert.equal(tutor.stages(result,{prompt:tutor.hint(testQ.id)})[0].title,'先想一想');
assert.equal(tutor.stages(result,{prompt:tutor.hint(testQ.id)})[1].title,'关键条件与原因');
console.log('PASS three Chinese queries, scope and existing IDs, precise misses, duplicates, safe hint and read-only evidence');

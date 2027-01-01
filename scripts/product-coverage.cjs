// Counts use the same installation order as the Pages client, including reviewed batches.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../docs');
const context={};context.window=context;context.globalThis=context;vm.createContext(context);
for(const name of ['tax-data','content-batches','audit-muse-batch1','cpa-subjects','course-lessons','related-practice','followup-cards'])
 vm.runInContext(fs.readFileSync(path.join(root,name+'.js'),'utf8'),context);
const data=require('./content.cjs').runtime(),extra=context.CPAExtra,tax=context.CPATaxData;
extra.installAccounting(data,context.CPACourseLessons);
const cpaBanks=[{subject:'会计',...data,cards:[...data.presetCards,...data.clozeCards]},
 ...extra.order.map(k=>({subject:extra.labels[k],...extra.bank(extra.labels[k],tax)}))];
const distinct=(a,fn)=>new Set(a.map(fn)).size;
const unique=(a,fn)=>assert.equal(distinct(a,fn),a.length);
const cpa=cpaBanks.map(b=>{
 const choices=b.questions.filter(q=>q.options?.length);
 const points=new Set(b.knowledgePoints.map(p=>p.id));
 const cards=new Set(b.cards.map(c=>c.kpId));
 const linked=choices.map(q=>context.CPARelated.practice(q,b.questions,b.knowledgePoints));
 linked.forEach((plan,i)=>assert(plan.items.every(x=>x.q.id!==choices[i].id&&b.questions.includes(x.q))));
 return {subject:b.subject,chapters:b.chapters.length,lessons:b.lessons?.length??b.knowledgePoints.length,
  knowledge:points.size,questions:b.questions.length,objective:choices.length,related:linked.filter(x=>x.items.length).length,transfers:linked.filter(x=>x.transfer).length,
  withCard:b.questions.filter(q=>cards.has(q.kpId)).length,difficulty3:b.questions.filter(q=>q.difficulty===3).length,cards:b.cards.length};
});
const j=require('../docs/journal-entry.js'),items=j.ITEMS;
const journal={items:items.length,chapters:distinct(items,x=>x.chapter),lines:items.flatMap(x=>x.lines).length,
 balanced:items.filter(x=>j.totals(x.lines).balanced).length,
 titles:distinct(items,x=>x.title),withoutNumbers:distinct(items,x=>x.stem.replace(/[0-9.,，]+/g,'#')),
 accountPatterns:distinct(items,x=>x.lines.map(y=>y.side+y.account).join('/')),
 difficulty:[1,2,3].map(n=>items.filter(q=>q.level===n).length)};
assert.equal(journal.balanced,items.length);
const accaCourse=require('../docs/acca-course.js');
const acca=require('../docs/acca-full.js').subjects.map(([code])=>{
 const qs=data.accaQuestions.filter(x=>x.chapter==='ACCA '+code);
 const variants=qs.filter(x=>x.questionKind==='参数化变式').length,legacy=qs.filter(x=>!x.questionKind).length;
 return {code,questions:qs.length,independent:qs.length-variants-legacy,variants,legacy,cards:accaCourse.lesson(code).cards.length};
});
const allQs=cpaBanks.flatMap(b=>b.questions).concat(data.accaQuestions);
unique(allQs,q=>q.id);
unique(cpaBanks.flatMap(b=>b.cards).concat(acca.flatMap(u=>accaCourse.lesson(u.code).cards)),c=>c.key);
const L=require('../docs/language-learning.js');L.addDialogues(require('../docs/language-dialogues.js'));
const V=require('../docs/language-vocab.js');
const language=Object.fromEntries(Object.entries(L.COURSES).map(([code,c])=>[code,{...L.allCounts(c),
 vocabulary:V.CARDS.filter(v=>v.lang===code).length,levels:Object.fromEntries(L.LEVELS[code].map(l=>[l.id,l.ids.length]))}]));
const places=require('../docs/world-atlas-data.js').countries;
const atlas={entries:places.length,profiles:places.filter(x=>x.detail).length,japan:require('../docs/japan-atlas-data.js').prefectures.length};
const ks=require('../docs/course-depth.js').coverage;
console.log(JSON.stringify({questionIDs:allQs.length,cpa,deep:ks.count,journal,acca,language,atlas},null,2));

const assert=require('node:assert/strict');
require('../docs/cpa-subjects.js');require('../docs/tax-data.js');
const b=CPAExtra.groups(CPATaxData),data=require('../docs/data.json');
const ids=new Set(data.questions.map(q=>q.id)),keys=new Set([...data.presetCards,...data.clozeCards].map(c=>c.key));
let units=0,newQs=0,newCards=0;
for(const g of b){
 const x=CPAExtra.bank(g.subject,CPATaxData);
 units+=x.lessons.length;
 for(const l of x.lessons){assert(l.concepts.length>=2);assert(l.worked&&l.trap);assert(l.references.every(r=>/^https:\/\//.test(r[1])));assert(g.questions.filter(q=>q.lessonId===l.id).length>=2)}
 for(const q of g.questions){assert(!ids.has(q.id));ids.add(q.id);assert.equal(CPAExtra.subjectForQuestion(q.id),g.subject);assert(q.explanation&&q.standardAnswer);assert(q.answerIndexes.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length));if(!q.id.startsWith('tax-new-')){newQs++;assert(x.lessons.some(l=>l.id===q.lessonId));}}
 for(const c of g.cards){assert(!keys.has(c.key));keys.add(c.key);assert(c.front&&c.back);if(!c.key.startsWith('tax-card-')){newCards++;assert(x.knowledgePoints.some(k=>k.id===c.kpId));assert(/^https:\/\//.test(c.detail[3]))}}
}
assert.deepEqual([units,newQs,newCards],[25,58,50]);
assert.equal(CPAExtra.scope('会计'),'cpa-accounting');assert.equal(CPAExtra.scope('英语'),'other');
assert.deepEqual(b.find(g=>g.key==='cpa-tax').questions.slice(0,10),CPATaxData.questions);
assert.deepEqual(b.find(g=>g.key==='cpa-tax').cards.slice(0,10),CPATaxData.cards);
const q=CPAExtra.allQuestions(CPATaxData);
const ans=(id,n)=>assert(q.find(x=>x.id===id).standardAnswer.includes(n),id);
ans('cpa-audit-q-risk-1',String(4/0.5)+'%');
ans('cpa-audit-q-sampling-1',String(6/120*100)+'%');
ans('cpa-fm-q-tv-1',(133.1/1.1**3).toFixed(0));
ans('cpa-fm-q-tv-2',(55/1.1+55/1.1**2).toFixed(2));
ans('cpa-fm-q-capital-1',((.3*.08*.75+.7*.14)*100).toFixed(1)+'%');
ans('cpa-fm-q-npv-1',(55/1.1+60.5/1.1**2-95).toFixed(0));
ans('cpa-fm-q-cvp-1',String((12000+8000)/(35-15)));
ans('cpa-fm-q-cvp-2',String(45/(45-30)));
ans('cpa-fm-q-working-1',String(55+30-45));
ans('cpa-fm-q-working-2',String(Math.sqrt(2*10000*50/4)));
ans('cpa-law-q-contract-1',String(80*.2));
ans('cpa-tax-q-vat-basic-1',(226/1.13*.13-15).toFixed(0));
ans('cpa-tax-q-cit-basic-1',String((200+8)*.25));
ans('cpa-tax-q-cit-basic-2',String(500*.12));
ans('cpa-tax-q-iit-basic-1',String((120000-60000-30000)*.03));
ans('cpa-tax-q-ct-basic-1',String(80*.1+.5*40000/10000));
console.log('PASS 25 units, 58 original questions, 50 cards; IDs, old tax retained, references, 16 numeric checks');
// Simulate old v19 replay/merge in an isolated VM, with exact allowlist restored;
// old client edits accounting only. The new event and original patch must remain immutable.
const vm=require('node:vm'),fs=require('node:fs');
require('../docs/fsrs-day.js');require('../docs/pages-sync.js');
const old={console,TextEncoder,TextDecoder,crypto:require('node:crypto').webcrypto,btoa,atob,Date,JSON};old.globalThis=old;
vm.createContext(old);vm.runInContext(fs.readFileSync(require.resolve('../docs/fsrs-day.js'),'utf8'),old);
vm.runInContext(fs.readFileSync(require.resolve('../docs/pages-sync.js'),'utf8').replaceAll("['cpa-accounting','cpa-tax','cpa-audit','cpa-fm','cpa-law','cpa-strategy']","['cpa-accounting','cpa-tax']"),old);
const N=CpaPagesSync,O=old.CpaPagesSync,key='cpa-audit-card-assurance-1',day='2027-01-01',a=N.empty();
const rating=CPAFSRS.review(null,7,day);
a.events['e-new-audit']={uid:'e-new-audit',device:'new-device',scope:'cpa-audit',ts:1,day,kind:'review',ref:key,reviewKind:'card',rating:7,scheduler:CPAFSRS.VERSION,patch:{cards:{[key]:{due:rating.due,reps:1,lapses:0}}}};
const oldBefore=O.project(a,'old-device','cpa-accounting'),oldNext=JSON.parse(JSON.stringify(oldBefore));
oldNext.done['acc01-q1']=true;
const patch=O.patchBetween(oldBefore,oldNext);assert(!patch.cards);assert(!patch.draft);
const b2=O.empty();b2.events['e-old-accounting']={uid:'e-old-accounting',device:'old-device',scope:'cpa-accounting',ts:2,day,kind:'answer',ref:'acc01-q1',ok:true,patch};
const oldMerged=O.merge(a,b2);assert.equal(JSON.stringify(oldMerged.events['e-new-audit']),JSON.stringify(a.events['e-new-audit']));
const round=N.merge(a,JSON.parse(JSON.stringify(oldMerged))),state=N.project(round,'new-device','cpa-audit');
assert(state.done['acc01-q1']);assert(state.cardMemory[key]);assert.equal(state.cards[key].due,rating.due);assert.equal(state.cards[key].reps,1);
assert.equal(JSON.stringify(round.events['e-new-audit']),JSON.stringify(a.events['e-new-audit']));
console.log('PASS v19 old-client accounting edit roundtrip: unchanged new scope event and raw card patch, new client FSRS replay intact');

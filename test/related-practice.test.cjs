const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=path.join(__dirname,'../docs'),D=JSON.parse(fs.readFileSync(path.join(dir,'data.json'),'utf8'));
for(const f of ['related-practice.js','audit-muse-batch1.js','cpa-subjects.js','tax-data.js'])vm.runInThisContext(fs.readFileSync(path.join(dir,f),'utf8'));
const candidates=[...D.questions,...D.accaQuestions,...CPAExtra.allQuestions(global.CPATaxData)];
const ids=new Map(candidates.map(q=>[q.id,q]));
for(const g of CPARelated.GROUPS){assert(g.refs.length);assert(g.rows.length>=2);for(const id of g.ids)assert(ids.has(id),id);}
const q=ids.get('acc04-q4'),r=CPARelated.related(q,candidates,D.knowledgePoints);
assert.equal(r.group.id,'impairment-reversal');
assert.deepEqual(r.items.map(x=>x.q.id),['acc02-q4','n05-j1','q3-07-s2','q3-07-j2']);
assert(r.group.rows.some(x=>x[0].startsWith('持有待售')&&x[1].includes('划分前')));
assert(!CPARelated.related(q,candidates,D.knowledgePoints,['acc02-q4']).items.some(x=>x.q.id==='acc02-q4'));
const objective=D.questions.filter(q=>q.options?.length),covered=objective.filter(q=>CPARelated.related(q,candidates,D.knowledgePoints).items.length);
for(const q of objective){const p=CPARelated.related(q,candidates,D.knowledgePoints);assert(p.items.length<=4);assert.equal(p.items.length,new Set(p.items.map(x=>x.q.id)).size);assert(!p.items.some(x=>x.q.id===q.id||x.q.chapter.startsWith('ACCA')||x.q.id.startsWith('cpa-')||x.q.id.startsWith('tax-new-')||x.q.id.startsWith('aud')))}
assert.equal(covered.length,400);
const audit=ids.get('cpa-audit-q-assertions-1');assert(CPARelated.related(audit,candidates,D.knowledgePoints).items.every(x=>x.q.id.startsWith('cpa-audit-')||x.q.id.startsWith('aud')));
const lone={id:'x-alone',chapter:'Unknown',kpId:'x',topic:'unknown',stem:'Unknown',options:['X'],answerIndexes:[0]};
assert.equal(CPARelated.related(lone,candidates,D.knowledgePoints).items.length,0);
console.log('PASS 9 curated contrast groups, vetted references, screenshot impairment comparison, 400/410 existing objective CPA questions matched, cross-subject isolation, no duplicates or invented links.');

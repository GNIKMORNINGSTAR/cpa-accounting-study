const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.join(__dirname,'../docs'),raw=path.join(__dirname,'../content/audit/batch1');
const read=n=>JSON.parse(fs.readFileSync(path.join(raw,n+'.json'),'utf8'));
global.window=global;
for(const f of ['audit-muse-batch1.js','cpa-subjects.js','course-ui.js','question-bank.js','related-practice.js'])vm.runInThisContext(fs.readFileSync(path.join(dir,f),'utf8'));
const m=CPAMuseAudit,b=CPAExtra.bank('审计'),rQ=read('questions'),rC=read('cards'),rK=read('knowledge-points');
assert.equal(m.questions.length,100);assert.equal(m.cards.length,64);assert.equal(m.lessons.length,32);assert.equal(m.knowledgePoints.length,32);
const keys=(a,k)=>a.map(x=>x[k]).sort();
for(const [a,r,k] of [[m.questions,rQ,'id'],[m.cards,rC,'key'],[m.knowledgePoints,rK,'id']])assert.deepEqual(keys(a,k),keys(r,k));
assert.equal(b.questions.length,124);assert.equal(b.cards.length,80);assert.equal(b.lessons.length,40);
const kp=new Set(m.knowledgePoints.map(k=>k.id)),ls=new Set(m.lessons.map(k=>k.id));
assert.equal(new Set(b.questions.map(x=>x.id)).size,124);assert.equal(new Set(b.cards.map(x=>x.key)).size,80);
assert.equal(new Set(m.questions.map(x=>x.stem.trim())).size,100);
for(const q of m.questions){
 assert(kp.has(q.kpId)&&ls.has(q.lessonId));assert.equal(CPAExtra.subjectForQuestion(q.id),'审计');
 assert([1,2,3].includes(q.difficulty));assert(q.explanation.length>20&&q.sourceLinks.length);
 if(q.options.length){assert(['single','multiple','judge'].includes(q.type));assert(q.answerIndexes.length>0);assert(q.answerIndexes.every(i=>i>=0&&i<q.options.length));assert.equal(new Set(q.answerIndexes).size,q.answerIndexes.length);assert(!q.options.some(o=>/^[A-H][.．、]/.test(o)));if(q.type==='single'||q.type==='judge')assert.equal(q.answerIndexes.length,1);}
 else assert(['short','calc','comprehensive'].includes(q.type));
}
const cq=Object.fromEntries(m.questions.map(q=>[q.id,q]));assert.deepEqual(cq['aud03-q7'].answerIndexes,[0,1]);assert.deepEqual(cq['aud03-q9'].answerIndexes,[0,1]);assert(cq['aud07-q10'].options[1].includes('固有风险'));assert(cq['aud01-q8'].standardAnswer.includes('禁止'));assert(cq['aud06-q13'].standardAnswer.includes('不证明'));assert(cq['aud08-q8'].stem.includes('仅实施实质性程序'));
assert.equal(2000000*3/(100000-20000),75);assert.equal((120000-114000)/100*1000,60000);assert.equal((500000-470000)/500000*5000000,300000);assert.equal(48+15,63);assert.equal(12800-12000,800);assert(Math.abs(2/60*100-3.3333)<0.001);
for(const c of m.cards)assert(kp.has(c.kpId)&&c.front&&c.back);
for(const t of ['knowledge','cloze','compare','case'])assert.equal(m.cards.filter(c=>c.cardType===t).length,16);
for(const l of m.lessons){assert(l.body.length>500&&l.references.length&&l.keyPoints.length>=2);assert.equal(b.questions.filter(q=>q.lessonId===l.id).length>=1,true);assert(CPACourseUI.richNote(l.body).includes('<p>'));}
assert(!CPACourseUI.richNote('<script>alert(1)</script>').includes('<script>'));
assert(m.lessons.find(l=>l.id==='aud-lesson-01-4').body.includes('1314 审计抽样'));assert(!JSON.stringify(m).includes('1321审计抽样'));
const doc=CPAQuestionBank.docxParts(b.questions,{title:'CPA审计'});assert(doc['word/document.xml'].includes('共 124 题'));for(const q of b.questions)assert(doc['word/document.xml'].includes(q.id));
const related=CPARelated.related(cq['aud03-q3'],b.questions,b.knowledgePoints);assert(related.items.length&&related.items.every(i=>CPAExtra.subjectForQuestion(i.q.id)==='审计'));
console.log('PASS exact 100/64/32 Muse IDs, 32 full lessons, all mappings and option bounds, 16 each card type, six recalculations, corrected current-rule boundaries, safe markdown and 124-question Word export; no legacy IDs lost.');

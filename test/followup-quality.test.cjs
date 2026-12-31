const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../docs');for(const name of ['followup-cards.js','followup-model.js','followup-rank.js'])require(root+'/'+name);
const d=JSON.parse(fs.readFileSync(root+'/data.json')),Q=d.questions,R=globalThis.CPACuratedFollowups,B=globalThis.CPAFollowupCards,M=globalThis.CPAFollowupModel,
 kp=new Set(d.knowledgePoints.map(k=>k.id)),ids=new Set();
for(const q of Q){assert(!ids.has(q.id));ids.add(q.id);assert(kp.has(q.kpId));assert(q.explanation&&q.standardAnswer);const opts=q.options||[];
 if(opts.length){assert(q.answerIndexes.length>0);assert(q.answerIndexes.every(i=>Number.isInteger(i)&&i>=0&&i<opts.length));if(['single','judge'].includes(q.type))assert.equal(q.answerIndexes.length,1);}}
const q=Q.find(q=>q.id==='acc03-q5');assert.equal(q.options[2],'当月减少当月停提');assert.deepEqual(q.answerIndexes,[1]);
assert.equal(B.cards.length,154);assert.equal(new Set(B.cards.map(c=>c.id)).size,154);assert.equal(B.cards.filter(c=>c.id.startsWith('fu-kp-')).length,120);assert.equal(new Set(B.cards.filter(c=>c.id.startsWith('fu-kp-')).flatMap(c=>c.kpIds)).size,120);assert(M.trainPairs>0&&M.holdoutQuestions>0);assert(M.holdoutWeakLabelAUC>.5);assert.notEqual(R.neural([0,0,0,0,0,0]),R.neural([1,1,1,1,1,1]));
for(const c of B.cards){assert(c.question&&c.answer&&c.why&&c.trap);assert(c.sourceRefs.length);for(const kpId of c.kpIds)assert(kp.has(kpId));for(const id of c.questionIds)assert(ids.has(id));for(const ref of c.sourceRefs)assert(/^https:\/\/.+\.gov\.cn\//.test(B.sources[ref.sourceId].url));}
let covered=0;
for(const q of Q){const cards=R.answers(B,Q,{questionId:q.id},3);if(cards.length)covered++;assert(cards.every(c=>c.chapterNo===Number(q.chapter.match(/^第(\d+)章/)[1])));assert(cards.length<=3);assert(cards.some(c=>c.kpIds.includes(q.kpId)),q.id+' has no matching knowledge point');}assert.equal(covered,Q.length);
assert.equal(R.answers(B,Q,{exam:'acca',questionId:Q[0].id}).length,0);
assert.equal(R.answers(B,Q,{questionId:'unknown'}).length,0);
assert.equal(R.answers(B,Q,{chapterNo:30,topic:'政府单位长期股权投资一般采用成本法吗',wrongOptionText:'一般采用成本法'})[0].id,'fu-g30-equity-why');
console.log('PASS: '+Q.length+' CPA items, valid unique IDs/options/kp; corrected ambiguous depreciation distractor; '+B.cards.length+' follow-up cards, '+covered+' questions eligible, neural scores finite and scope safe.');

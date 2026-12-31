require('../docs/fsrs-day.js');require('../docs/pages-sync.js');
const assert=require('node:assert/strict'),F=global.CPAFSRS,S=global.CpaPagesSync,fixture=require('./fsrs-reference.json');
const near=(a,b)=>assert(Math.abs(a-b)<1e-5*Math.max(1,Math.abs(b)),a+' != '+b);
let rows=0;
for(const seq of fixture.cases){let state=null;for(const e of seq){const date=F.addDay('2026-01-01',e.day);state=F.memoryStep(state,e.g,date);near(state.stability,e.stability);near(state.difficulty,e.difficulty);rows++}}
assert.equal(F.retrievability(8,8),.9);
const initial=F.preview(null,'2026-12-31');assert.deepEqual([1,3,7,15].map(k=>initial[k].interval),[1,1,2,8]);
for(const seq of fixture.cases){let state=null;for(const e of seq){const ds=F.addDay('2026-01-01',e.day),p=F.preview(state,ds);assert([1,3,7,15].every(k=>p[k].interval>=1&&p[k].interval<=365));assert(p[1].interval<=p[3].interval&&p[3].interval<=p[7].interval&&p[7].interval<=p[15].interval);state=F.memoryStep(state,e.g,ds);}}
const key=S.LEGACY_KEYS[0],raw=JSON.stringify({done:{},wrong:{},cards:{card0:{due:'2027-03-01',reps:9,lapses:2}},history:{},plan:[]});
const doc=S.empty();doc.legacy['device-a']={device:'device-a',day:'2026-12-01',raw:{'ls-v2':raw}};
function event(uid,device,ts,day,rating,due,reps,lapses,scheduler){const v={uid,device,scope:'cpa-accounting',ts,day,kind:'review',ref:key,rating,reviewKind:'card',patch:{cards:{[key]:{due,reps,lapses}}}};if(scheduler)v.scheduler=scheduler;return v}
let a=S.project(doc,'device-a','cpa-accounting');assert.equal(a.cards[key].due,'2027-03-01');assert(!a.cardMemory[key]);assert.equal(a.cards[key].reps,9);
doc.events.old=event('old','device-a',1,'2026-12-03',7,'2026-12-10',10,2);
a=S.project(doc,'device-a','cpa-accounting');assert.equal(a.cards[key].due,'2026-12-10');assert.equal(a.cardMemory[key].reviews,1);
const p=F.review(a.cardMemory[key],7,'2026-12-10');const d1=S.merge(doc,S.empty()),d2=S.merge(doc,S.empty());
d1.events.a=event('a','device-a',2,'2026-12-10',7,p.due,11,2,F.VERSION);
const p2=F.review(a.cardMemory[key],1,'2026-12-10');d2.events.b=event('b','device-b',2,'2026-12-10',1,p2.due,11,3,F.VERSION);
const merged=S.merge(d1,d2),reverse=S.merge(d2,d1);
assert.deepEqual(merged,reverse);assert.deepEqual(S.merge(merged,merged),merged);
const aa=S.project(merged,'device-a','cpa-accounting'),bb=S.project(reverse,'device-b','cpa-accounting');
assert.deepEqual(aa.cards,bb.cards);assert.deepEqual(aa.cardMemory,bb.cardMemory);assert.equal(aa.cardMemory[key].reviews,3);assert.equal(aa.cards[key].reps,12);assert.equal(aa.cards[key].lapses,3);assert.equal(aa.reviewCount,3);
assert.equal(aa.cards[key].due,F.review(p.memory,1,'2026-12-10').due);
assert.equal(merged.legacy['device-a'].raw['ls-v2'],raw);assert.deepEqual(merged.events.old,doc.events.old);
assert.equal(aa.reviewHistory['2026-12-10'],2); // two genuine reviews, not a duplicate event
// Backward-compatible patch: old readers can show scheduled due without a new script; an unknown future marker remains untouched.
const model=global.CPAFSRS;delete global.CPAFSRS;
assert.equal(S.project(d1,'device-a','cpa-accounting').cards[key].due,p.due);
global.CPAFSRS=model;
const future=S.merge(d1,S.empty());future.events.f=event('f','device-a',3,'2026-12-12',7,'2027-09-01',12,2,'future-model');
assert.equal(S.project(future,'device-a','cpa-accounting').cards[key].due,'2027-09-01');
console.log('PASS: '+rows+' FSRS-6 reference transitions, day-only intervals, 90% forgetting curve, legacy dates untouched, real-event replay, concurrent same-card merge, UID idempotence, old-client patch and future-marker preservation.');

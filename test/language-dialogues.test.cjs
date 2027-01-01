const assert=require('node:assert/strict');
const L=require('../docs/language-learning.js'),extra=require('../docs/language-dialogues.js');
const baseline=structuredClone(L.COURSES);
L.addDialogues(extra);
L.addDialogues(extra);
assert.deepEqual(L.COURSES.ja,baseline.ja);
for(const code of ['en','de']){
 const lessons=L.COURSES[code].lessons;
 assert.deepEqual(lessons.slice(0,-4),baseline[code].lessons);
 assert.deepEqual(L.allCounts(L.COURSES[code]),code==='en'?{lessons:18,phrases:90,questions:72}:{lessons:16,phrases:80,questions:64});
 const ids=L.LEVELS[code].flatMap(l=>l.ids);
 assert.equal(new Set(ids).size,lessons.length);
 const el={innerHTML:'',querySelectorAll:()=>[]};
 const app=L.mount(el,{random:()=>0});
 app.dispatch('lang:'+code);
 for(const item of lessons.slice(-4)){
  const level=L.LEVELS[code].find(l=>l.ids.includes(item.id));
  app.dispatch('level:'+level.id);
  app.dispatch('lesson:'+lessons.indexOf(item));
  assert(el.innerHTML.includes(item.title));
  app.dispatch('start');
  for(const q of item.questions){
   assert(q.why&&q.options.includes(q.answer)&&new Set(q.options).size===4);
   app.dispatch('pick:3');app.dispatch('submit');assert(app.snapshot().revealed);
   app.dispatch('next');
  }
  assert.equal(app.snapshot().wrong,0);
 }
}
console.log('PASS 8 new dialogues, 40 expressions and 32 graded checks, 97 base lessons unchanged');

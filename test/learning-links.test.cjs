const assert=require('node:assert/strict');
const isolated=require('./support/isolated-browser.cjs');
isolated('docs',async({url,page})=>{
 const p=await page(390,844);
 const click=s=>p.locator(s).first().click();
 await p.goto(url);
 await p.waitForSelector('.hub-hero');
 for(const subject of ['会计','审计','财务成本管理','税法','经济法','公司战略与风险管理']){
  const fixture=await p.evaluate(name=>{
   setSubject(name);
   const cards=new Set(allCards().map(c=>c.kpId));
   const q=scopeQs().find(x=>x.options?.length&&cards.has(x.kpId));
   startQueue([q],'单题复核');
   return {id:q.id,kp:q.kpId,wrong:q.options.findIndex((_,i)=>!q.answerIndexes.includes(i)),scope:studyScope()};
  },subject);
  assert.equal(await p.locator('[data-study-link]').count(),0);
  await p.locator('.opt').nth(fixture.wrong).click();
  await click('.quiz-next');
  console.log(subject,fixture.id,fixture.kp,await p.evaluate(()=>[!!cur,typeof revealed==='boolean'&&revealed,document.querySelectorAll('[data-study-link]').length]));
  await click('[data-study-link=course]');
  assert(await p.evaluate(({kp,id})=>{
   const b=extraData();
   return store.draft.ids[0]===id&&store.draft.recorded&&
    (b?document.querySelector('[data-concept]')?.dataset.concept===kp||b.lessons.some(l=>courseSub==='lesson:'+l.id&&l.concepts.some(c=>c.id===kp)):
      courseSub==='notes'&&!!document.querySelector('.lesson-unit:not([hidden])'));
  },fixture),subject);
  await p.evaluate(()=>resumeDraft());
  await click('[data-study-link=card]');
  assert.equal(await p.evaluate(()=>cardList[cardIdx].kpId),fixture.kp);
  await click('[onclick*="revealStudyCard"]');
  await p.locator('#studyDock .rate button').nth(2).click();
  await p.evaluate(()=>resumeDraft());
  await click('.quiz-next');
  await p.evaluate(()=>goReview('wrong'));
  const search=p.getByPlaceholder('搜索错题…');
  await search.pressSequentially(fixture.id);
  assert.equal(await search.inputValue(),fixture.id);
  assert.equal(await p.locator('.wrong-card').count(),1);
  await click('#retry-mistakes');
  assert.deepEqual(await p.evaluate(()=>queue.map(q=>q.id)),[fixture.id]);
  await p.evaluate(scope=>{go('mine');setMyScope(scope)},fixture.scope);
  assert.equal(await p.locator('[data-stat-day]').count(),30);
  assert.equal(await p.locator('.stat-heat-summary b').nth(1).textContent(),'2');
  await click('[onclick="statRange=90;renderStats()"]');
  assert.equal(await p.locator('[data-stat-day]').count(),90);
  await p.evaluate(()=>{statRange=30;go('home')});
 }
 console.log('PASS six CPA subjects, exact lecture and card links, recorded draft, live error filters, per-scope heatmap by range');
}).catch(e=>{console.error(e);process.exitCode=1});

const assert=require('node:assert/strict');
const isolated=require('./support/isolated-browser.cjs');
const batch='../content/audit/batch2/';
const questions=require(batch+'questions.json'),cards=require(batch+'cards.json'),lessons=require(batch+'lessons.json');
const points=require(batch+'knowledge-points.json');
assert.deepEqual([questions.length,cards.length,lessons.length,points.length],[12,12,4,0]);
isolated('docs',async({page,url})=>{
 const p=await page(390,844);
 const click=s=>p.locator(s).first().click();
 await p.goto(url);
 await p.waitForFunction(()=>document.querySelector('#offline-label').textContent.includes('离线包已就绪'));
 await p.context().setOffline(true);
 await p.reload();
 await p.waitForSelector('.hub-hero');
 const result=await p.evaluate(ids=>{
  setSubject('审计');
  const bank=extraData();
  return {
   size:[bank.questions.length,bank.cards.length,bank.lessons.length,bank.knowledgePoints.length],
   links:ids.map(id=>{
    const q=scopeQs().find(q=>q.id===id);
    const {lesson,point,card}=studyTargets(q);
    return [lesson.id,point.id,card.key];
   })
  };
 },questions.map(q=>q.id));
 assert.deepEqual(result.size,[136,92,44,48]);
 assert.deepEqual(result.links,questions.map(q=>[q.lessonId,q.kpId,cards.find(c=>c.kpId===q.kpId).key]));
 const first=questions[0];
 await click('#bottomNav button:nth-child(2)');
 await click('[data-action="lesson:'+first.lessonId+'"]');
 assert.equal(await p.locator('#view h1').innerText(),lessons[0].title);
 await p.getByRole('button',{name:/练习 3 道/}).first().click();
 await p.locator('.opt').nth(first.answerIndexes[0]).click();
 await click('.quiz-next');
 await click('[data-study-link=course]');
 assert.equal(await p.locator('#view h1').innerText(),lessons[0].title);
 await p.evaluate(()=>resumeDraft());
 await click('[data-study-link=card]');
 assert.equal(await p.locator('.card-front').innerText(),cards[0].front);
 await click('[onclick*="revealStudyCard"]');
 await click('#studyDock .rate button:nth-child(3)');
 await p.reload();
 await p.waitForSelector('.hub-hero');
 const events=await p.evaluate(()=>Object.values(JSON.parse(syncEngine.backup()).events).filter(e=>e.kind!=='edit').map(e=>[e.scope,e.ref]));
 assert.deepEqual(events.sort(),[['cpa-audit',first.id],['cpa-audit',cards[0].key]].sort());
 console.log('PASS 12 Dot cases mapped to four supplemental lessons, same-batch cards, unchanged 48 points, offline lecture, graded answer, resume, FSRS persistence');
}).catch(e=>{console.error(e);process.exitCode=1});

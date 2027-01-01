const assert=require('node:assert/strict');
const isolated=require('./support/isolated-browser.cjs');
isolated('docs',async({page,url})=>{
 const p=await page(320,720);
 await p.addInitScript(()=>{
  const write=Storage.prototype.setItem;
  Storage.prototype.setItem=function(name,value){
   if(name==='ls-pages-ledger-v1'&&window.full)throw new DOMException('quota','QuotaExceededError');
   return write.call(this,name,value);
  };
 });
 const blocked=val=>p.evaluate(x=>{window.full=x},val);
 const click=selector=>p.locator(selector).first().click();
 await p.goto(url);
 await p.waitForSelector('.hub-hero');
 await p.evaluate(()=>startLearnQueue());
 await click('.opt');
 await p.reload();
 await click('.hub-hero .btn.full');
 assert.equal(await p.locator('.opt.sel').count(),1);
 await blocked(true);
 await click('.quiz-next');
 assert.equal(await p.locator('.verdict').count(),0);
 assert.deepEqual(await p.evaluate(()=>[qi,sessionDone,store.attemptCount,store.draft.recorded]),[0,0,0,false]);
 await blocked(false);
 await click('.quiz-next');
 await blocked(true);
 await click('.quiz-next');
 assert.deepEqual(await p.evaluate(()=>[qi,sessionDone,store.attemptCount,store.draft.qi]),[0,1,1,0]);
 await blocked(false);
 await click('.quiz-next');
 await p.reload();
 await click('.hub-hero .btn.full');
 assert.deepEqual(await p.evaluate(()=>[qi,sessionDone,store.attemptCount,store.draft.qi]),[1,1,1,1]);
 console.log('PASS Chromium refresh before submit, storage failure on submit/advance, one recorded answer and retry');
}).catch(e=>{console.error(e);process.exitCode=1});

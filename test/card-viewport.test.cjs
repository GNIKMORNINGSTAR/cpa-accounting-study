const assert=require('node:assert/strict');
const isolated=require('./support/isolated-browser.cjs');
isolated('docs',async({url,page})=>{
 for(const [width,height,theme] of [[320,720,'dark'],[390,844,'light'],[768,1024,'dark'],[1440,900,'light']]){
  const p=await page(width,height,theme);
  await p.goto(url);
  await p.locator('#bottomNav button').nth(2).click();
  await p.locator('[onclick*="reviewSeg="]').nth(2).click();
  async function visible(which){
   const box=await p.locator(which).evaluate(async el=>{
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    const {top,bottom}=el.getBoundingClientRect();
    const first=document.querySelector('#view').getBoundingClientRect().top;
    const last=document.querySelector('#studyDock').getBoundingClientRect().top;
    return {top,bottom,first,last};
   });
   assert(box.top>=box.first-1&&box.bottom<=box.last+1,JSON.stringify({width,which,...box}));
  }
  await visible('.card-front');
  const front=p.locator('.card-front'),first=await front.innerText();
  await p.locator('[onclick*="revealStudyCard"]').click();
  await visible('.card-back');
  await p.locator('#view').evaluate(el=>el.scrollTop=el.scrollHeight);
  if(width===320)assert(await p.locator('#view').evaluate(el=>el.scrollTop>0));
  await p.locator('#studyDock .rate button').nth(2).click();
  assert.notEqual(await front.innerText(),first);
  await visible('.card-front');
  await p.locator('#studyDock button').last().click();
  await visible('.card-front');
  await p.close();
  console.log('PASS card front, reveal, rate after reading details, skip',width,height,theme);
 }
}).catch(e=>{console.error(e);process.exitCode=1});

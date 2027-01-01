// Repeatable local-only captures, defaults to a disposable browser profile.
const isolated=require('../test/support/isolated-browser.cjs');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'docs');
const target=path.resolve(process.argv[3]||'screenshots');
fs.mkdirSync(target,{recursive:true});
isolated(root,async({url,page})=>{
 for(const [width,height] of [[390,844],[320,720],[768,1024],[1440,900]])for(const color of ['light','dark']){
  const p=await page(width,height,color);
  const nav=n=>p.locator('#bottomNav button').nth(n-1).click();
  const snap=async(name,controls)=>{
   await p.evaluate(()=>document.fonts.ready);
   const metrics=await p.evaluate(()=>{
    const nav=document.querySelector('#bottomNav').getBoundingClientRect(),dock=document.querySelector('#studyDock').getBoundingClientRect();
    return {over:document.documentElement.scrollWidth-innerWidth,dockBottom:dock.bottom,dockTop:dock.top,navTop:nav.top};
   });
   if(metrics.over>1||controls&&(metrics.dockTop<=0||metrics.dockBottom>metrics.navTop+1))console.log('REVIEW',width,color,name,metrics);
   if(process.env.STRICT_LAYOUT){
    assert(metrics.over<=1);
    if(controls)assert(metrics.dockTop>0&&metrics.dockBottom<=metrics.navTop+1);
   }
   await p.screenshot({path:path.join(target,[width,color,name].join('-')+'.png'),animations:'disabled'});
  };
  await p.goto(url);
  await p.locator('#bottomNav button').first().waitFor();await p.waitForFunction(()=>document.querySelector('#offline-label').textContent.includes('离线包已就绪'));
  await nav(1);await snap('home');
  await nav(2);await snap('course');
  if(await p.locator('.workshop-start').count()){
   await p.locator('.workshop-start').click();
   await p.locator('[data-case-tab="2"]').click();
   await p.locator('.workshop summary').first().click();
   await p.locator('[data-resale]').check();
   await p.locator('.trial').evaluate(el=>el.scrollIntoView({block:'center'}));
   await snap('workshop');
   await nav(2);
  }
  await p.locator('[onclick*="questionBank"]').first().click();await snap('bank');
  await nav(2);
  await p.locator('[onclick="startLearnQueue()"]').first().click();
  await snap('quiz',true);
  await p.locator('.opt').first().click();
  await p.locator('.quiz-next').click();
  await snap('answer',true);
  await nav(3);await snap('review');
  if(await p.locator('[onclick*="reviewSeg="]').count()>=3){
   await p.locator('[onclick*="reviewSeg="]').nth(2).click();
   await p.locator('[onclick*="revealStudyCard"]').click();
   await snap('cards',true);
  }
  await nav(4);await snap('stats');
  await nav(2);
  await p.locator('.capsule[onclick*="exam"]').click();
  await p.locator('.menu button[onclick*="acca"]').first().click();
  await nav(2);await snap('acca');
  await p.locator('.brand-icon').click();
  await p.locator('.menu button[onclick*="lang"]').first().click();
  await snap('languages');
  await p.context().close();console.log('Captured',width,height,color);
 }
}).catch(e=>{console.error(e);process.exitCode=1});

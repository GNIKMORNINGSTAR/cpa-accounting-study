const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const isolated=require('./support/isolated-browser.cjs');
const output=process.env.TUTOR_SCREENSHOTS;
if(output)fs.mkdirSync(output,{recursive:true});

isolated('docs',async({url,page})=>{
 for(const [width,height,theme] of [[320,720,'light'],[390,844,'dark'],[1280,900,'light']]){
  const p=await page(width,height,theme),context=p.context();
  const button=name=>p.getByRole('button',{name,exact:true});
  const course=()=>p.locator('#bottomNav button').nth(1).click();
  const backup=()=>p.evaluate(()=>syncEngine.backup());
  const snap=async name=>{
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflow');
   if(output)await p.screenshot({path:path.join(output,width+'-'+theme+'-'+name+'.png'),animations:'disabled'});
  };
  const dialog=p.locator('dialog.offline-tutor');
  const open=()=>button('离线学习导师 ›').first().click();
  const pickHit=()=>dialog.locator('.tutor-result').first();
  const search=async value=>{await dialog.getByRole('searchbox').fill(value);await dialog.getByRole('searchbox').press('Enter')};
  await p.goto(url);
  await p.locator('#offline-label').filter({hasText:'离线包已就绪'}).waitFor();
  await context.setOffline(true);
  await p.reload();
  await p.locator('#offline-label').filter({hasText:'离线学习中'}).waitFor();
  const blank=await backup();
  await course();
  await open();
  assert.equal(await dialog.getAttribute('aria-labelledby'),'tutor-title');
  assert(await button('关闭').evaluate(el=>document.activeElement===el));
  await button('长投为什么用权益法').click();
  assert.match(await pickHit().innerText(),/kp06-3/);
  await snap('accounting-search');
  await pickHit().getByRole('button',{name:'查看学习步骤'}).click();
  assert.equal(await dialog.locator('.tutor-step').count(),0);
  await button('先想一想 ›').click();
  assert.match(await dialog.locator('.tutor-step').first().innerText(),/重大影响/);
  await button('关键条件与原因 ›').click();
  await button('案例、步骤与易错点 ›').click();
  assert.match(await dialog.locator('.tutor-step').last().innerText(),/内部利润/);
  await button('打开考点讲义').click();
  assert(await p.locator('#lesson-kp06-3').isVisible());
  assert.equal(await backup(),blank);
  await open();
  await search('<img src=x onerror=alert(1)>修理外星灯<script>alert(1)</script>');
  assert.match(await dialog.getByRole('status').innerText(),/未找到明确匹配/);
  assert.equal(await dialog.locator('img,script,iframe').count(),0);
  if(width===390){
   await p.setViewportSize({width,height:505});
   assert(await dialog.getByRole('searchbox').isVisible());
   const bounds=await dialog.boundingBox();
   assert(bounds.y>=0&&bounds.y+bounds.height<=506);
   await p.setViewportSize({width,height});
  }
  await p.keyboard.press('Escape');
  await dialog.waitFor({state:'detached'});
  assert(await button('离线学习导师 ›').evaluate(el=>document.activeElement===el));
  await open();
  await button('车间设备日常修理费为什么计管理费用').click();
  assert.match(await pickHit().innerText(),/acc03-q3/);
  assert.match(await pickHit().innerText(),/制造费用/);
  await pickHit().getByRole('button',{name:'练习原题'}).click();
  assert.equal(await p.evaluate(()=>cur.id),'acc03-q3');
  assert.equal(await p.locator('.answer-box,.pa-analysis,[data-study-link]').count(),0);
  await p.getByText('先看提示',{exact:true}).click();
  assert.match(await p.locator('.tutor-inline').innerText(),/使用部门/);
  assert.doesNotMatch(await p.locator('.tutor-inline').innerText(),/制造费用|管理费用|正确答案/);
  await snap('hint-before-answer');
  const wrong=await p.evaluate(()=>cur.options.findIndex((_,i)=>!cur.answerIndexes.includes(i)));
  await p.locator('.opt').nth(wrong).click();
  await button('提交').click();
  assert.match(await p.locator('.verdict').innerText(),/回答错误/);
  await button('跟着导师分步看').click();
  await button('先想一想 ›').click();
  await button('关键条件与原因 ›').click();
  assert.match(await p.locator('#tutor-quiz-guide').innerText(),/制造费用/);
  const dock=await p.locator('#studyDock').boundingBox();
  const nav=await p.locator('#bottomNav').boundingBox();
  assert(dock.y>0&&dock.y+dock.height<=nav.y+1);
  await snap('quiz-guide');
  await button('完成本组').click();
  await p.locator('#bottomNav button').nth(2).click();
  await button('错题本').click();
  const wrongLedger=await backup();
  await button('分步复盘 ›').first().click();
  await button('先想一想 ›').click();
  await button('关键条件与原因 ›').click();
  await button('案例、步骤与易错点 ›').click();
  await button('相关练习 ›').click();
  assert(await dialog.getByText(/同知识点|同主题|同章/).count());
  assert.equal(await backup(),wrongLedger);
  await snap('wrong-guide');
  await button('开始错题关联辨析').click();
  assert.equal(await p.evaluate(()=>cur.id),'acc03-q3');
  assert(await p.evaluate(()=>queue.length>1 && queue.every(q=>CPAExtra.subjectForQuestion(q.id)==='会计')));
  await button('保存退出').click();
  await p.locator('button.capsule[onclick*="subject"]').click();
  await p.locator('.menu button[onclick*="审计"]').first().click();
  await course();await open();
  await search('长投为什么用权益法');
  assert.match(await dialog.getByRole('status').innerText(),/未找到明确匹配/);
  await button('审计完整性与发生如何区别').click();
  assert.match(await pickHit().innerText(),/cpa-audit-lesson-dot2-direction/);
  const auditLedger=await backup();
  await pickHit().getByRole('button',{name:'查看学习步骤'}).click();
  await button('先想一想 ›').click();
  await button('关键条件与原因 ›').click();
  assert.match(await dialog.locator('.tutor-step').last().innerText(),/错报方向/);
  await snap('audit-guide');
  await button('打开原讲义').click();
  assert.match(await p.locator('#view h1').innerText(),/发生、完整性与截止/);
  assert.equal(await backup(),auditLedger);
  if(width===320){
   const malicious='<img src=x onerror="document.documentElement.dataset.pwned=1">安全资料';
   await p.evaluate(title=>{
    const item={kind:'point',id:'test-escape',key:'point:test-escape',scope:'cpa-audit',
     chapter:'测试',title,kpIds:[],fields:{rule:[title]}};
    window.CPAOfflineTutorUI.open({
     scope:'cpa-audit',subject:'测试',search:q=>q?[item]:[],sourceLabel:()=> '原资料',
     progress:()=>({questions:[],cards:[]}),guide:()=>({})
    },document.querySelector('.tutor-entry'));
   },malicious);
   await search('安全资料');
   assert.match(await dialog.locator('.tutor-result h3').innerText(),/onerror/);
   await pickHit().getByRole('button',{name:'查看学习步骤'}).click();
   await button('关键条件与原因 ›').click();
   assert(await dialog.getByText(malicious,{exact:true}).count()>0);
   assert.equal(await dialog.locator('img').count(),0);
   assert(await p.evaluate(()=>!document.documentElement.dataset.pwned));
   await button('关闭').click();
  }
  await p.close();
  console.log('PASS Chromium '+width+'x'+height+' '+theme+' offline course/search, XSS, keyboard, hint, quiz, wrong practice and audit');
 }
}).catch(error=>{console.error(error);process.exitCode=1});

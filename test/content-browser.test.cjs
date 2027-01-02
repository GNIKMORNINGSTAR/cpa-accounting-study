// Real Chromium with an isolated profile, loopback-only server and disposable packs.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const {check,releaseFiles}=require('../scripts/content.cjs');
const {supplement,labels}=require('./support/content-fixtures.cjs');
const docs=path.resolve(__dirname,'../docs');
const scope='/cpa-accounting-study/';
const packs=Object.keys(labels).map(supplement);
const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
let changes={};
const server=http.createServer((req,res)=>{
 const name=new URL(req.url,'http://localhost').pathname.slice(scope.length)||'index.html';
 const file=path.join(docs,name);
 if(!req.url.startsWith(scope)||!/^[-\w.]+$/.test(name)||!fs.existsSync(file)||!types[path.extname(name)]){
  res.writeHead(404);res.end();return;
 }
 res.writeHead(200,{'Content-Type':types[path.extname(name)]+'; charset=utf-8','Cache-Control':'no-store'});
 res.end(changes['docs/'+name]??fs.readFileSync(file));
});
async function run(browser){
 const url='http://127.0.0.1:'+server.address().port+scope;
 const context=await browser.newContext({acceptDownloads:true});
 const errors=[];
 const page=await context.newPage();
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 page.setDefaultTimeout(8000);
 const click=selector=>page.locator(selector).click();
 const button=label=>page.getByRole('button',{name:label,exact:true}).click();
 const visible=async(selector,text)=>{
  const el=page.locator(selector).filter({hasText:text}).first();
  await el.waitFor({state:'visible'});
 };
 const course=()=>click('#bottomNav button:nth-child(2)');
 const state=()=>page.evaluate(()=>({
  old:localStorage.getItem('ls-v2'),device:localStorage.getItem('ls-pages-device-v1'),
  doc:JSON.parse(localStorage.getItem('ls-pages-ledger-v1'))
 }));
 await page.addInitScript(()=>{if(!localStorage.getItem('ls-v2'))localStorage.setItem('ls-v2','{"done":{},"cards":{}}')});
 await page.goto(url);
 await visible('#offline-label','离线包已就绪');
 await course();
 await click('[onclick="openCloze()"]');
 await click('.ch-grid button:first-child');
 await button('揭晓答案');
 await click('.cloze-rate button:nth-child(3)');
 const before=await state();
 assert(Object.values(before.doc.events).some(e=>e.kind==='review'));
 // Publish an in-memory release while a drill is active, and use the real update pathway.
 changes=releaseFiles(packs);
 await page.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update()});
 await visible('#offline-action','刷新新版');
 await click('#offline-action');
 await visible('#offline-detail','请先完成');
 assert(await page.locator('#cloze-response').isVisible());
 await course();
 await Promise.all([page.waitForEvent('load'),click('#offline-action')]);
 await visible('#offline-label','离线包已就绪');
 assert.deepEqual(await state(),before);
 const build=await page.locator('meta[name="study-build"]').getAttribute('content');
 assert(changes['docs/sw.js'].includes('-'+build+'-'));
 await page.goto(url+'update.html');
 await visible('#state',build);
 await Promise.all([page.waitForURL(url+'?v=cache-recovery'),click('#apply')]);
 await visible('#offline-label','离线包已就绪');
 assert.deepEqual(await state(),before);
 await context.setOffline(true);
 await page.reload();
 await visible('#offline-label','离线学习中');
 for(const pack of packs){
  const {subject,lessons:[lesson],cards:[card,cloze],questions:[question,related]}=pack;
  console.log('Chromium',labels[subject]);
  const accounting=subject==='accounting';
  if(!accounting){
   await click('button.capsule[onclick*="subject"]');
   await click('.menu button[onclick*="'+labels[subject]+'"]');
  }
  await course();
  await click(accounting?'[onclick*="questionBank"]':'[data-action=bank]');
  await page.locator('[data-qb-query]').fill(question.id);
  await visible('[data-qb-results]',question.stem);
  const [download]=await Promise.all([page.waitForEvent('download'),click('[data-qb-all]')]);
  assert.match(download.suggestedFilename(),/\.docx$/);
  const xml=execFileSync('python3',['-c','import sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); assert not z.testzip(); sys.stdout.buffer.write(z.read("word/document.xml"))',await download.path()],{encoding:'utf8',maxBuffer:10<<20});
  for(const p of packs)assert.equal(xml.includes(p.questions[0].id),p===pack);
  assert(xml.includes(question.stem)&&xml.includes(question.standardAnswer));
  await click('[data-qb-back]');
  await click(accounting?'[onclick="openCloze()"]':'[data-action=cloze]');
  await page.locator('.ch-grid button').filter({hasText:lesson.chapter.replace(/^第\d+章\s*/,'')}).first().click();
  for(let i=0;i<20&&!((await page.locator('.cloze-prompt').textContent()).includes(lesson.title));i++)await button('跳过');
  await visible('.cloze-prompt',lesson.title);
  assert.equal(await page.locator('.cloze-in').count(),2);
  await page.locator('.cloze-in').first().fill('第一空');
  await page.locator('.cloze-in').last().fill('第二空');
  await button('揭晓答案');
  await visible('.cloze-result',cloze.back);
  await visible('.cloze-result','第一空；第二空');
  await click('.cloze-rate button:nth-child(3)');
  await click('#bottomNav button:nth-child(3)');
  await click('.seg button[onclick*="cards"]');
  if(!await page.locator('.card-filter-panel').evaluate(e=>e.open))await page.locator('.card-filter-panel summary').click();
  await page.locator('#card-search').fill(card.front);
  await page.locator('#card-search').press('Enter');
  await visible('.card-front',card.front);
  await button('显示答案');
  await visible('.card-back',card.back);
  await page.getByText('关联知识点与理解',{exact:true}).click();
  await visible('.card-detail h4',lesson.concepts[0].name);
  await click('.rate button:nth-child(3)');
  await course();
  await click(accounting?'[onclick="continueLesson()"]':'[data-action="lesson:'+lesson.id+'"]');
  await visible('#view',lesson.body);
  if(accounting){
   await page.locator('#lesson-kp01-1 .lesson-case-label').filter({hasText:'原创案例 · 先思考，再看解析'}).waitFor();
   await page.locator('#lesson-kp01-1 [data-depth-kp="kp01-1"] .lesson-case-label').filter({hasText:'独立综合例题'}).waitFor();
  }
  await button(accounting?'练习补充讲义':'练习 2 道 · 已答 0');
  await visible('.qstem',question.stem);
  await click('[onclick="pick(1)"]');
  await button('提交');
  await visible('.verdict.bad','回答错误');
  await click('[onclick="insertRelatedPractice()"]');
  await visible('.qstem',related.stem);
  await click('[onclick="pick(0)"]');
  await button('提交');
  await visible('.verdict.ok','回答正确');
  await click('.quiz-exit');
  const events=Object.values((await state()).doc.events).filter(e=>e.scope==='cpa-'+subject);
  for(const x of [card.key,cloze.key,question.id,related.id])assert.equal(events.filter(e=>e.ref===x).length,1,x);
 }
 const finished=await state();
 await page.reload();
 await visible('#offline-label','离线学习中');
 await course();await button('继续上次');
 await visible('.qstem',packs[0].questions[1].stem);
 await visible('.verdict.ok','回答正确');
 assert.deepEqual(await state(),finished);
 // New multi-line entry: actual controls, offline, no duplicate award on reload.
 await click('.quiz-exit');
 await course();
 await click('[onclick="openJournal()"]');
 const journal=require('../docs/journal-entry.js'),item=journal.ITEMS.find(x=>x.id==='je-06-13');
 assert(item&&item.lines.length===7);
 await visible('.je-overview',String(journal.ITEMS.length));
 await page.locator('[data-je-filter=chapter]').selectOption(String(item.chapter));
 await click('[data-je-action="item:'+item.id+'"]');
 for(let i=2;i<item.lines.length;i++)await click('[data-je-action="add"]');
 for(const [i,line] of item.lines.entries()){
  await page.locator('[data-je-field="side"][data-je-row="'+i+'"]').selectOption(line.side);
  await page.locator('[data-je-field="account"][data-je-row="'+i+'"]').selectOption(line.account);
  await page.locator('[data-je-field="amount"][data-je-row="'+i+'"]').fill(String(line.amount));
 }
 await click('[data-je-action="submit"]');
 await visible('.je-answer-title','100 / 100');
 const journalDone=await state();
 assert.equal(Object.values(journalDone.doc.events).filter(e=>e.ref===item.id&&e.kind==='answer'&&e.ok===true).length,1);
 await page.reload();await visible('#offline-label','离线学习中');
 assert.deepEqual(await state(),journalDone);
 assert.deepEqual(errors,[]);
 console.log('PASS actual offline upgrade, preserved ledger and resume, six curricula, multi-blank drills, FSRS, related practice, seven-line journal entry and six DOCX downloads');
}
(async()=>{
 check(packs);
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  const executablePath=process.env.CHROMIUM_PATH||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
  browser=await chromium.launch({executablePath});
  await run(browser);
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

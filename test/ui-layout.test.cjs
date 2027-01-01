'use strict';
// Real browser, synthetic data only: check navigation hierarchy, layout and fixed controls.
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright');
const docs=path.resolve(__dirname,'../docs');
const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.join(docs,name);if(!/^[-\w.]+$/.test(name)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(name)]||'text/plain'});res.end(fs.readFileSync(f));});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
 try{
 b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 for(const [width,height,colorScheme] of [[320,720,'light'],[390,844,'light'],[768,1024,'light'],[1280,900,'dark']]){
  const c=await b.newContext({viewport:{width,height},colorScheme,isMobile:width<600,hasTouch:width<600,deviceScaleFactor:1});
  const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const nav=n=>p.locator('#bottomNav button:nth-child('+n+')').click();
  const within=async(selector)=>{const r=await p.locator(selector).first().boundingBox();assert(r&&r.y>=0&&r.y+r.height<=height+1,selector+' outside viewport '+JSON.stringify(r));};
  const layout=async(label)=>{const r=await p.evaluate(()=>({over:document.documentElement.scrollWidth-innerWidth,scroll:document.documentElement.scrollHeight}));assert(r.over<=1,label+' '+JSON.stringify(r));return r.scroll};
  await p.goto('http://127.0.0.1:'+server.address().port+'/');
  await p.locator('#bottomNav button').first().waitFor({state:'visible'});
  await nav(1);await within('.hub-hero .btn.full');const home=await layout('home');
  await nav(2);await within('.hub-course-main .btn');assert.equal(await p.locator('.hub-section .hub-tile').count(),6);const course=await layout('course');
  assert(await p.locator('.hub-fold').first().evaluate(x=>!x.open));await p.locator('.hub-fold summary').first().click();assert(await p.locator('[onclick="startPractice()"]').isVisible());await p.locator('.hub-fold summary').first().click();
  await nav(3);await within('.review-hero .btn, #view .btn.full');const review=await layout('review');
  await nav(4);const mine=await layout('mine');await p.locator('#view button').filter({hasText:'设置'}).first().click();assert(await p.getByRole('button',{name:'刷新／检查更新'}).isVisible());await layout('settings');
  await nav(2);await p.locator('[onclick="openJournal()"]').click();assert.equal(await p.locator('.je-listitem').count(),20);await layout('journal catalog');
  await p.locator('[data-je-action="page:next"]').click();assert.match(await p.locator('.je-pager').textContent(),/第 2 \/ 10 页/);
  await p.locator('[data-je-filter=chapter]').selectOption('25');assert.equal(await p.locator('.je-listitem').count(),3);await p.locator('[data-je-action="item:je-25-01"]').click();await layout('journal entry');
  await p.locator('[data-je-action="add"]').click();await p.locator('[data-je-action="reveal"]').click();await layout('journal answer');await within('[data-je-action="next"]');
  assert(await p.locator('[data-je-action="related"]').isVisible());await p.locator('[data-je-action="related"]').click();assert(!(await p.locator('.je-question h2').textContent()).includes('日后判决'));await layout('related exercise');
  await nav(2);await p.locator('[onclick="startLearnQueue()"]').click();await layout('quiz');await within('[data-study-actions]');await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await within('[data-study-actions]');
  await nav(1);await p.locator('button.capsule[onclick*="exam"]').click();await p.locator('.menu button[onclick*="acca"]').first().click();await nav(1);await within('.hub-hero .btn.full');await layout('ACCA home');await nav(2);await layout('ACCA course');
  await p.locator('.brand-icon').click();await p.locator('.menu button[onclick*="lang"]').first().click();await layout('language');
  assert.deepEqual(errors,[]);
  console.log('PASS UI '+width+'x'+height+' '+colorScheme+' home/course/review/mine='+[home,course,review,mine].join('/')+'; catalog pagination, same-point drill, quiz actions, ACCA and language');
  await c.close();
 }
 }finally{await b?.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

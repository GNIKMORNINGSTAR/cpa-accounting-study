// Additional release gate. Requires historical Git objects, no real account or Pages requests.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),scope='/cpa-accounting-study/';
const mime={html:'text/html',js:'text/javascript',json:'application/json',css:'text/css',png:'image/png',svg:'image/svg+xml',webmanifest:'application/manifest+json'};
const current=fs.readFileSync(path.join(root,'docs/index.html'),'utf8').match(/study-build" content="(v\d+)"/)[1];
async function verify(browser,base,version){
 let upgraded=false;
 const previous=new Map();
 const server=http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const name=pathname.slice(scope.length)||'index.html';
  const type=mime[name.split('.').pop()];
  if(!pathname.startsWith(scope)||!type||!/^[-\w.]+$/.test(name)){res.writeHead(404);res.end();return}
  try {
   if(!upgraded&&!previous.has(name))previous.set(name,execFileSync('git',['show',base+':docs/'+name],{cwd:root,maxBuffer:16<<20,stdio:['ignore','pipe','pipe']}));
   const bytes=upgraded?fs.readFileSync(path.join(root,'docs',name)):previous.get(name);
   res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});res.end(bytes);
  } catch{res.writeHead(404);res.end()}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://**',r=>r.abort());
  const click=s=>p.locator(s).first().click();
  const status=text=>p.locator('#offline-label').filter({hasText:text}).waitFor();
  const build=()=>p.locator('meta[name="study-build"]').getAttribute('content');
  const backup=()=>p.evaluate(()=>[localStorage.getItem('ls-v2'),localStorage.getItem('ls-pages-device-v1'),syncEngine.backup()]);
  await p.addInitScript(()=>{if(!localStorage.getItem('ls-v2'))localStorage.setItem('ls-v2',JSON.stringify({history:{'2026-12-30':2},cards:{},done:{}}))});
  await p.goto('http://127.0.0.1:'+server.address().port+scope);
  await status('离线包已就绪');
  assert.equal(await build(),version);
  await p.locator('#bottomNav button').nth(1).click();
  await click('[onclick="startLearnQueue()"]');
  await click('.opt');await click('.quiz-next');
  assert.equal(await p.evaluate(()=>store.attemptCount),1);
  await click('.quiz-next');
  const question=await p.evaluate(()=>cur.id);
  upgraded=true;
  await p.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update()});
  await p.locator('#offline-action').filter({hasText:/刷新新版|更新新版/}).waitFor();
  await click('#offline-action');
  await p.locator('#offline-detail').filter({hasText:'请先完成'}).waitFor();
  assert.equal(await p.evaluate(()=>cur.id),question);
  await click('.quiz-exit');
  const before=await backup();
  await Promise.all([p.waitForEvent('load'),click('#offline-action')]);
  await status('离线包已就绪');
  await p.waitForSelector('.hub-hero');
  assert.equal(await build(),current);
  assert.deepEqual(await backup(),before);
  await context.setOffline(true);
  await p.reload();
  await status('离线学习中');
  await click('[onclick="resumeDraft()"]');
  assert.equal(await p.evaluate(()=>cur.id),question);
  assert.deepEqual(await backup(),before);
  await click('.opt');await click('.quiz-next');
  assert.equal(await p.evaluate(()=>store.attemptCount),2);
  assert(await p.evaluate(()=>CPABatches.some(x=>x.subject==='audit'&&x.batch===2&&x.questions.length===12)));
  if(Number(current.slice(1))>=43){
   await click('.quiz-exit');
   await p.locator('#bottomNav button').nth(1).click();
   await click('.tutor-entry');
   await p.getByRole('button',{name:'长投为什么用权益法',exact:true}).click();
   assert.match(await p.locator('.tutor-result').first().innerText(),/kp06-3/);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS Chromium',version,'->',current,'active upgrade blocked, legacy snapshot, UID ledger and device intact, offline resume and 2 counted answers, audit batch 2 loaded');
 }finally{await context.close();server.close()}
}
(async()=>{
 const executablePath=process.env.CHROMIUM_PATH||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
 const bases=[['eaca49b','v37'],['f1a3d88','v38'],['278cb07','v42']];
 const only=process.argv[2];
 if(only)assert(bases.some(([,version])=>version===only),'Pass v37, v38 or v42');
 const browser=await chromium.launch({executablePath});
 try{for(const [base,v] of bases)if((!only||only===v)&&Number(v.slice(1))<Number(current.slice(1)))await verify(browser,base,v)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

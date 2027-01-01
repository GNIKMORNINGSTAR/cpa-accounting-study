const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const isolated=require('./support/isolated-browser.cjs'),build=require('../scripts/build-clients.cjs');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'study-host-'));
build(temp);
async function verify({page,url}){
 for(const platform of ['android','ios','windows']){
  const p=await page(platform==='windows'?1200:390,844,'dark');
  const ops=[];
  await p.exposeFunction('simulateHost',({op,name,base64})=>{
   ops.push(op);
   if(op==='export'){
    const bytes=Buffer.from(base64,'base64');
    if(name.endsWith('.docx'))assert.equal(bytes.toString('ascii',0,2),'PK');
    else assert.equal(JSON.parse(bytes).format,'cpa-pages-ledger');
   }
   return true;
  });
  await p.addInitScript(platform=>{
   let reply;
   const postMessage=async data=>{
    const {id,op,value,name,base64}=data;
    // The synthetic credential never leaves this browser context.
    if(op==='save'&&!value.startsWith('CPS1.'))throw Error('invalid fixture');
    const ok=await window.simulateHost({op,name,base64});
    (reply||window.StudyNativeReply)(id,ok,'');
   };
   if(platform==='android')window.StudyAndroid={postMessage:s=>postMessage(JSON.parse(s))};
   if(platform==='ios')window.webkit={messageHandlers:{study:{postMessage}}};
   if(platform==='windows')window.StudyWindows={postMessage,onReply:fn=>{reply=fn}};
  },platform);
  // No request, including synthetic auth, may reach the real private repository.
  await p.route('https://api.github.com/**',r=>r.fulfill({status:401,json:{}}));
  await p.goto(url);
  await p.locator('#bottomNav button').first().waitFor();
  assert.equal(await p.evaluate(async()=> (await navigator.serviceWorker.getRegistrations()).length),0);
  await p.evaluate(async()=>{
   const fake=syncEngine.generateCode('github_pat_'+crypto.randomUUID().replaceAll('-',''));
   if(await syncEngine.connect(fake,true,true))throw Error('unexpected connection');
   if(localStorage.getItem('ls-pages-sync-code-v1')||syncEngine.backup().includes(fake))throw Error('credential leak');
   await syncEngine.disconnect();
   exportData();
  });
  await p.locator('#bottomNav button').nth(1).click();
  await p.locator('[onclick*="questionBank"]').first().click();
  await p.locator('[data-qb-query]').fill('je-02-01');
  await p.locator('[data-qb-filtered]').click();
  await p.waitForFunction(()=>document.querySelector('[data-qb-status]')?.textContent.includes('已发起'));
  assert.deepEqual(ops,['load','save','clear','export','export']);
  assert(await p.evaluate(()=>window.StudyNativeBack()));
  await p.locator('[onclick="startLearnQueue()"]').click();
  await p.locator('.qstem').waitFor();
  assert(await p.evaluate(()=>window.StudyNativeBack()));
  await p.reload();
  await p.locator('#bottomNav button').first().waitFor();
  assert(await p.evaluate(()=>!!store.draft?.ids.length));
  await p.context().close();
  console.log('PASS bundled '+platform+' JS contract with mock host, no SW, secure store separation, DOCX, JSON and draft');
 }
}
isolated(temp,verify).catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(temp,{recursive:true,force:true}));

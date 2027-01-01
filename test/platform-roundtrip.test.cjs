// Exercise the real Pages engine and the three bundled adapters. Only encrypted envelopes
// reach this disposable mock store. No browser request to the private repository is made.
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const isolated=require('./support/isolated-browser.cjs'),build=require('../scripts/build-clients.cjs');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'platform-roundtrip-'));
build(dir);
let payload,revision=0,conflict=true,conflicts=0;
function repository({method,resource,body}){
 if(resource==='metadata')return [200,{private:true,full_name:'GNIKMORNINGSTAR/cpa-study-data',default_branch:'main'}];
 if(method==='GET')return payload?[200,{type:'file',sha:String(revision),encoding:'base64',content:payload}]:[404,{}];
 if(method!=='PUT'||!body?.content)return [403,{}];
 if(revision&&conflict){conflicts++;conflict=false;return [409,{}]}
 if(payload&&body.sha!==String(revision)){conflicts++;return [409,{}]}
 const envelope=Buffer.from(body.content,'base64').toString();
 if(envelope.includes('CPS1.')||envelope.includes('acc01-')||!JSON.parse(envelope).body)throw Error('bad envelope');
 payload=body.content;revision++;return [200,{}];
}
async function setup(surface,platform){
 const p=await surface.page(390,844);
 await p.context().route('https://**',r=>r.abort());
 await p.exposeFunction('mockCloud',repository);
 await p.addInitScript(platform=>{
  const local=window.fetch.bind(window);
  window.fetch=async(url,init={})=>{
   const u=new URL(url,location.href);
   if(u.origin===location.origin)return local(url,init);
   if(u.host!=='api.github.com'||!u.pathname.startsWith('/repos/GNIKMORNINGSTAR/cpa-study-data'))throw Error('unexpected origin');
   if(!navigator.onLine)throw new TypeError('offline');
   const [status,data]=await window.mockCloud({method:init.method,resource:u.pathname.endsWith('study.enc.json')?'file':'metadata',body:init.body&&JSON.parse(init.body)});
   return new Response(JSON.stringify(data),{status});
  };
  if(platform==='web')return;
  let stored='',reply;
  const postMessage=({op,id,value})=>{
   if(op==='save')stored=value;
   if(op==='clear')stored='';
   (reply||window.StudyNativeReply)(id,true,op==='load'?stored:'');
  };
  if(platform==='android')window.StudyAndroid={postMessage:s=>postMessage(JSON.parse(s))};
  if(platform==='ios')window.webkit={messageHandlers:{study:{postMessage}}};
  if(platform==='windows')window.StudyWindows={postMessage,onReply:fn=>{reply=fn}};
 },platform);
 await p.goto(surface.url);
 await p.waitForSelector('.hub-hero');
 return p;
}
const sync=p=>p.evaluate(()=>syncEngine.syncNow());
const totals=p=>p.evaluate(()=>[store.attemptCount,store.reviewCount,Object.keys(store.cardMemory).length]);
isolated('docs',web=>isolated(dir,async native=>{
 const a=await setup(web,'web');
 const credential=await a.evaluate(()=>syncEngine.generateCode('github_pat_'+crypto.randomUUID().replaceAll('-','')));
 assert(await a.evaluate(code=>syncEngine.connect(code,false,true),credential));
 const b=await setup(native,'android'),c=await setup(native,'ios'),d=await setup(native,'windows');
 for(const p of [b,c,d]){
  assert(await p.evaluate(code=>syncEngine.connect(code,true,false),credential));
  assert(await p.evaluate(()=>!localStorage.getItem('ls-pages-sync-code-v1')));
 }
 await b.context().setOffline(true);
 await b.evaluate(()=>{startLearnQueue();pick(0);submitQ()});
 await c.evaluate(()=>{selectAcca('FR');goReview('cards')});
 await c.locator('[onclick*="revealStudyCard"]').click();
 await c.locator('.rate button').nth(2).click();
 await d.evaluate(()=>{setSubject('审计');const q=scopeQs().find(q=>q.options?.length);startQueue([q],'审计');pick(0);submitQ()});
 assert.deepEqual(await totals(b),[1,0,0]);
 assert((await Promise.all([sync(c),sync(d)])).every(Boolean));
 await b.context().setOffline(false);
 await b.waitForFunction(()=>!syncEngine.status().pending,null,{timeout:30000});
 for(const p of [a,b,c,d])assert(await sync(p));
 const count=revision;
 for(const p of [a,b,c,d]){
  assert(await sync(p));assert.deepEqual(await totals(p),[2,1,1]);
  assert(await p.evaluate(()=>!!store.cardMemory['acca-fr-unit-01-card-1']));
 }
 assert.equal(revision,count);assert(conflicts>0);
 assert(await b.evaluate(()=>store.draft.recorded));
 assert(await a.evaluate(()=>!store.draft));
 const backups=await Promise.all([a,b,c,d].map(p=>p.evaluate(()=>syncEngine.backup())));
 assert(backups.every(x=>x===backups[0]));
 console.log('PASS four isolated browsers, simulated platform vaults, offline answer, online automatic recovery, SHA retry, identical encrypted ledger projections, FSRS replay, local drafts and idempotence');
})).catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));

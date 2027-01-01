const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const docs=path.resolve(__dirname,'../docs'),scope='https://example.test/cpa-accounting-study/';
const contents=new Map(fs.readdirSync(docs).map(f=>[f,fs.readFileSync(path.join(docs,f))]));
const manifest=JSON.parse(contents.get('manifest.webmanifest'));
assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.display,'standalone');
for(const icon of manifest.icons.filter(x=>x.type==='image/png')){
 const p=contents.get(icon.src);assert(p);assert.equal(p.readUInt32BE(16),parseInt(icon.sizes));assert.equal(p.readUInt32BE(20),parseInt(icon.sizes));
}
function harness(){
 const events={},databases=new Map(),network={online:true,failPath:null,invalid:false}; let claimed=0,calls=0,skipped=0;
 const asKey=r=>typeof r==='string'?r:r.url;
 const fetch=async request=>{
  calls++;const key=new URL(request.url).pathname.slice(new URL(scope).pathname.length);
  if(!network.online||key===network.failPath)throw Error('offline');
  if((key==='index.html'&&network.stalePage)||(key==='data.json'&&network.invalid)||(key==='content-batches.js'&&network.stale))return new Response('<html>bad CDN response</html>',{status:200});
  const v=contents.get(key);return v?new Response(v,{status:200}):new Response('missing',{status:404});
 };
 const caches={
   async open(name){
    if(!databases.has(name))databases.set(name,new Map());const d=databases.get(name);
    return {match:async r=>d.get(asKey(r))?.clone(),put:async(r,res)=>{d.set(asKey(r),res.clone())},
     addAll:async rs=>{const staged=await Promise.all(rs.map(async r=>{const res=await fetch(r);if(!res.ok)throw Error('bad response');return [asKey(r),res]}));for(const [key,res] of staged)d.set(key,res.clone())}};
   },
   keys:async()=>Array.from(databases.keys()),delete:async k=>databases.delete(k)
 };
 const self={registration:{scope},skipWaiting:async()=>{skipped++},clients:{claim:async()=>{claimed++}},addEventListener:(n,f)=>{events[n]=f}};
 const ctx=vm.createContext({crypto:require("node:crypto").webcrypto,self,caches,fetch,URL,Request,Response,AbortController,setTimeout,clearTimeout,console});
 vm.runInContext(contents.get('sw.js').toString(),ctx);
 const asyncEvent=(event,more={})=>{let promise;events[event]({...more,waitUntil:p=>{promise=p}});return promise};
 const get=(u,opt)=>{let reply;events.fetch({request:new Request(u,opt),respondWith:p=>{reply=p}});return reply};
 return {asyncEvent,get,caches,network,databases,calls:()=>calls,claimed:()=>claimed,skipped:()=>skipped};
}
(async()=>{
 const h=harness();
 await h.caches.open('chundai-untouched');
 await h.caches.open('cpa-accounting-study-shell-older');
 await h.asyncEvent('install');
 assert.equal(h.skipped(),1,'verified complete new package activates without waiting for other tabs');
 let status;
 await h.asyncEvent('message',{data:{type:'CPA_OFFLINE_STATUS'},ports:[{postMessage:x=>status=x}]});
 assert(status.ready);
 await h.asyncEvent('message',{data:{type:'CPA_APPLY_UPDATE'},source:{url:'https://example.test/chundai/live/'}});assert.equal(h.skipped(),1);
 await h.asyncEvent('message',{data:{type:'CPA_APPLY_UPDATE'},source:{url:scope+'?v=test'}});assert.equal(h.skipped(),2);
 await h.asyncEvent('activate');
 assert.equal(h.claimed(),1);assert((await h.caches.keys()).includes('chundai-untouched'));assert(!(await h.caches.keys()).includes('cpa-accounting-study-shell-older'));
 h.network.online=false;
 assert((await(await h.get(scope+'?v=old')).text()).includes('学习空间 · 学无止境'));
 for(const name of ['content-batches.js','audit-muse-batch1.js','cpa-subjects.js','fsrs-day.js','pages-sync.js','question-bank.js','annotate.js','annotate.css','followup-cards.js','followup-model.js','followup-rank.js','logo.svg','manifest.webmanifest','pwa.js','language-learning.js','language-learning.css','language-vocab.js','language-vocab.css','course-lessons.js','course-ui.js','course-ui.css','study-stats.css','study-stats.js','acca-full.js','acca-bank-pack.js','mobile-compact.css','journal-entry.js','journal-entry.css','course-depth.js','course-depth.css','icon-192.png','icon-512.png'])assert.equal((await h.get(scope+name)).status,200,name);
 assert((await(await h.get(scope+'language-learning.js')).text()).includes('日本語'),'language module served fully offline');
 const pack=await(await h.get(scope+'acca-bank-pack.js')).text();const decoded=JSON.parse(require('node:zlib').gunzipSync(Buffer.from(pack.match(/"([A-Za-z0-9+/=]+)";/)[1],'base64')));assert.equal(decoded.questions.length,5040,'all 5040 original exercises available offline');
 assert((await(await h.get(scope+'course-lessons.js')).text()).includes('kp30-4'),'all chapter cases available offline');
 const data=await(await h.get(scope+'data.json')).json();assert.equal(data.questions.length,566);assert.equal(data.accaQuestions.length,36);
 assert.equal(h.get('https://api.github.com/repos/GNIKMORNINGSTAR/cpa-study-data/contents/study.enc.json'),undefined);
 assert.equal(h.get('https://example.test/chundai/live/'),undefined);
 assert.equal(h.get(scope+'update.html'),undefined,'online recovery page is never intercepted by app cache');
 assert.equal(h.get(scope+'data.json',{headers:{Authorization:'Bearer fixture'}}),undefined);
 assert.equal(h.get(scope+'index.html',{method:'POST'}),undefined);
 h.network.online=true;h.network.invalid=true;
 assert.equal((await(await h.get(scope+'data.json')).json()).questions.length,566,'invalid HTTP 200 dataset must not overwrite cache');
 // Partial precache cannot activate or advertise offline readiness.
 for(const flag of ['stale','stalePage']){
  const stale=harness();stale.network[flag]=true;
  await assert.rejects(()=>stale.asyncEvent('install'),/incomplete offline shell/);
  let info;
  await stale.asyncEvent('message',{data:{type:'CPA_OFFLINE_STATUS'},ports:[{postMessage:x=>info=x}]});
  assert.equal(info.ready,false);
  await stale.asyncEvent('message',{data:{type:'CPA_APPLY_UPDATE'},source:{url:scope}});
  assert.equal(stale.skipped(),0);
 }
 const bad=harness();bad.network.failPath='content-batches.js';await assert.rejects(()=>bad.asyncEvent('install'));assert.equal(bad.skipped(),0,'partial install never activates');
 let badStatus;await bad.asyncEvent('message',{data:{type:'CPA_OFFLINE_STATUS'},ports:[{postMessage:x=>badStatus=x}]});assert.equal(badStatus.ready,false);
 await bad.asyncEvent('message',{data:{type:'CPA_APPLY_UPDATE'},source:{url:scope}});assert.equal(bad.skipped(),0);
 console.log('PASS: PWA manifest/icon dimensions, complete precache, offline cold navigation with query, 602 questions, six modules, private API/other site isolation, invalid data fallback, no partial install, scoped cache cleanup.');
})().catch(e=>{console.error(e);process.exit(1)});

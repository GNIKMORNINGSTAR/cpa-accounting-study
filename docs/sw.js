/* CPA Pages offline app shell only. No learning records, token or private API caching. */
'use strict';
const CACHE_PREFIX='cpa-accounting-study-shell-';
const CACHE=CACHE_PREFIX+'20270101-pwa-v23-content-0';
const CONTENT_SHA='89e3c5a4daa743f6418db5d10051bdcf73ed603a52710542144e6e34785f6a2d';
const ROOT=new URL(self.registration.scope);
const FILES=['index.html','data.json','fsrs-day.js','card-details.js','card-visuals.js','study-dock.js','tax-data.js','content-batches.js','audit-muse-batch1.js','cpa-subjects.js','cpa-subject-ui.js','related-practice.js','tax-archive.js','pages-sync.js','question-bank.js','annotate.js',
  'annotate.css','followup-cards.js','followup-model.js','followup-rank.js','logo.svg','apple-touch-icon.png','manifest.webmanifest','icon-192.png','icon-512.png','pwa.js','language-learning.js','language-learning.css','course-lessons.js','course-ui.js','course-ui.css','study-stats.js','study-stats.css','acca-full.js','acca-bank-pack.js','mobile-compact.css','journal-entry.js','journal-entry.css','course-depth.js','course-depth.css'];
const url=f=>new URL(f,ROOT).href;
const key=f=>url(f);
const DATA='data.json';
const VERSION=CACHE.slice(CACHE_PREFIX.length);
const requestFor=f=>new Request(url(f),{cache:'reload',credentials:'omit',redirect:'error'});
const fallback=()=>new Response('离线资源尚未准备完整，请联网后重新打开。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
async function verifyReady(){
 const cache=await caches.open(CACHE);
 const results=await Promise.all(FILES.map(f=>cache.match(key(f))));
 return results.every(r=>r&&r.ok);
}
async function install(){
 const cache=await caches.open(CACHE);
 // addAll is an atomic batch: no partial release is marked installed.
 await cache.addAll(FILES.map(requestFor));
 // Verify actual study dataset, not an HTML error document cached as HTTP 200.
 const data=await cache.match(key(DATA));
 if(!await validData(data))throw Error('invalid offline study data');
 const batches=await cache.match(key('content-batches.js'));
 const hash=await crypto.subtle.digest('SHA-256',await batches.arrayBuffer());
 if(Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')!==CONTENT_SHA)throw Error('incomplete CPA batches');
 const accaPack=await cache.match(key('acca-bank-pack.js'));
 const packText=await accaPack?.text();if(typeof packText!=='string'||packText.length<300000||!/^\s*\/\*/.test(packText)||!packText.includes('window.CPAAccaPack='))throw Error('incomplete ACCA pack');
 if(!await verifyReady())throw Error('incomplete offline shell');
 // Activate only a completely verified shell; do not reload any open page.
 // All static resources are verified and the learning ledger is untouched.
 // Activation lets a normal reload use the complete new shell even if other tabs remain open.
 await self.skipWaiting();
}
async function validData(response){
 if(!response?.ok || response.type==='opaque')return false;
 try{const d=await response.clone().json();return Array.isArray(d.questions)&&d.questions.length>0&&Array.isArray(d.knowledgePoints)&&Array.isArray(d.chapters)&&Array.isArray(d.presetCards)&&Array.isArray(d.clozeCards)&&Array.isArray(d.accaQuestions)}catch{return false}
}
self.addEventListener('install',e=>e.waitUntil(install()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Only this site's versioned shell; never remove localStorage or other projects' caches.
 for(const k of await caches.keys())if(k.startsWith(CACHE_PREFIX)&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
function fileFor(req){
 if(req.method!=='GET')return null;
 if(req.headers?.has('Authorization'))return null;
 const u=new URL(req.url);
 if(u.origin!==ROOT.origin || !u.pathname.startsWith(ROOT.pathname))return null;
 const leaf=u.pathname.slice(ROOT.pathname.length);
 if(leaf===''||leaf==='index.html')return 'index.html';
 return FILES.includes(leaf)?leaf:null;
}
async function shell(f){
 const cache=await caches.open(CACHE);
 const cached=await cache.match(key(f));
 if(cached?.ok)return cached;
 try{
  const response=await fetch(requestFor(f));
  if(response.ok&&response.type!=='opaque'){await cache.put(key(f),response.clone());return response;}
 }catch{}
 return fallback();
}
async function dataFile(){
 const cache=await caches.open(CACHE);
 const cached=await cache.match(key(DATA));
 const abort=new AbortController();const t=setTimeout(()=>abort.abort(),4000);
 try{
  const response=await fetch(requestFor(DATA),{signal:abort.signal});
  if(await validData(response)){await cache.put(key(DATA),response.clone());return response;}
 }catch{}finally{clearTimeout(t)}
 return cached?.ok?cached:fallback();
}
self.addEventListener('fetch',e=>{
 const f=fileFor(e.request);
 if(f===null)return; // Never intercept GitHub API, Chundai or authenticated/private requests.
 e.respondWith(f===DATA?dataFile():shell(f));
});
self.addEventListener('message',e=>{
 if(e.data?.type==='CPA_APPLY_UPDATE'){
  // A waiting worker may activate only after the complete package has been verified
  // and a page inside its own scope explicitly requests activation.
  try{const src=new URL(e.source?.url||'');if(src.origin!==ROOT.origin||!src.pathname.startsWith(ROOT.pathname))return;}catch{return}
  e.waitUntil(verifyReady().then(ready=>{if(ready)return self.skipWaiting()}));return;
 }
 if(e.data?.type!=='CPA_OFFLINE_STATUS'||!e.ports?.[0])return;
 const port=e.ports[0];
 e.waitUntil(verifyReady().then(ready=>port.postMessage({ready,version:VERSION})).catch(()=>port.postMessage({ready:false,version:VERSION})));
});

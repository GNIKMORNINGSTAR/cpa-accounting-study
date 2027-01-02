/* CPA Pages offline app shell only. No learning records, token or private API caching. */
'use strict';
const CACHE_PREFIX='cpa-accounting-study-shell-';
const CACHE=CACHE_PREFIX+'20270102-pwa-v43-content';
const CONTENT_SHA='23f14812d38692ac31ebd64a4a615b96983d9caf2d0aab2e4372b4a2a7323a4f';
const ROOT=new URL(self.registration.scope);
const FILES=['index.html','data.json','fsrs-day.js','card-details.js','card-visuals.js','study-dock.js','tax-data.js','content-batches.js','audit-muse-batch1.js','cpa-subjects.js','cpa-subject-ui.js','cpa-workshop.js','related-practice.js','offline-tutor.js','offline-tutor-ui.js','offline-tutor.css','tax-archive.js','pages-sync.js','question-bank.js','annotate.js',
  'annotate.css','focus.css','followup-cards.js','followup-model.js','followup-rank.js','logo.svg','apple-touch-icon.png','manifest.webmanifest','icon-192.png','icon-512.png','pwa.js','ja-stroke-data.js','ja-kanji-meta.js','ja-culture-stroke-data.js','ja-kanji-culture-data.js','language-learning.js','language-dialogues.js','language-learning.css','japan-atlas-data.js','japan-atlas.js','japan-atlas.css','world-atlas-data.js','world-atlas.js','world-atlas.css','language-vocab.js','language-vocab.css','course-lessons.js','course-ui.js','course-ui.css','study-stats.js','study-stats.css','acca-full.js','acca-course.js','acca-bank-pack.js','mobile-compact.css','journal-entry.js','journal-entry.css','course-depth.js','course-depth.css','glass-material.css','study-design.css','editorial-study.css'];
const url=f=>new URL(f,ROOT).href;
const key=f=>url(f);
const DATA='data.json';
const VERSION=CACHE.slice(CACHE_PREFIX.length);
const requestFor=f=>new Request(url(f),{cache:'reload',credentials:'omit',redirect:'error'});
const fallback=()=>new Response('离线资源尚未准备完整，请联网后重新打开。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
async function validReleaseFile(file,response){
 if(!response?.ok)return false;
 if(file==='index.html'){
  const build=VERSION.match(/-v(\d+)-/)[1];
  return (await response.text()).includes('<meta name="study-build" content="v'+build+'">');
 }
 if(file==='content-batches.js'){
  const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());
  return Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')===CONTENT_SHA;
 }
 return true;
}
async function verifyReady(){
 const cache=await caches.open(CACHE);
 const results=await Promise.all(FILES.map(async f=>validReleaseFile(f,await cache.match(key(f)))));
 return results.every(Boolean);
}
async function install(){
 const cache=await caches.open(CACHE);
 // addAll is an atomic batch: no partial release is marked installed.
 await cache.addAll(FILES.map(requestFor));
 // Verify actual study dataset, not an HTML error document cached as HTTP 200.
 const data=await cache.match(key(DATA));
 if(!await validData(data))throw Error('invalid offline study data');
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
  if(response.ok&&response.type!=='opaque'&&await validReleaseFile(f,response.clone())){await cache.put(key(f),response.clone());return response;}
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

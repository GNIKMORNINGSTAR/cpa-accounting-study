/* GitHub Pages only. No Worker, Muse or real credentials. */
(function(global){
'use strict';
// ACCA cards use the same versioned rating event and legacy-readable card patch.
const cardScope=(scope,key)=>['cpa-accounting','cpa-tax','cpa-audit','cpa-fm','cpa-law','cpa-strategy'].includes(scope)||
 (/^acca-(bt|ma|fa|lw|pm|tx|fr|aa|fm|sbl|sbr|afm|apm|atx|aaa|sds)$/.test(scope)&&
 typeof key==='string'&&key.startsWith(scope+'-unit-'));
const REPO='GNIKMORNINGSTAR/cpa-study-data', PATH='study.enc.json';
const K={device:'ls-pages-device-v1',doc:'ls-pages-ledger-v1',cred:'ls-pages-sync-code-v1',association:'ls-pages-sync-account-v1',init:'ls-pages-sync-init-v1'};
const LEGACY_KEYS=["acc-card-01","acc-card-02","acc-card-03","acc-card-04","acc-card-05","acc-card-06","acc-card-07","acc-card-08","acc-card-09","acc-card-10","acc-card-11","acc-card-12","acc-card-13","acc-card-14","acc-card-15","acc-card-16","acc-card-17","acc-card-18","cloze-01a","cloze-01b","cloze-02a","cloze-02b","cloze-03a","cloze-03b","cloze-04a","cloze-04b","cloze-05a","cloze-05b","cloze-06a","cloze-06b","cloze-07a","cloze-07b","cloze-08a","cloze-08b","cloze-09a","cloze-09b","cloze-10a","cloze-10b","cloze-11a","cloze-11b","cloze-12a","cloze-12b","cloze-13a","cloze-13b","cloze-14a","cloze-14b","cloze-15a","cloze-15b","cloze-16a","cloze-16b","cloze-17a","cloze-17b","cloze-18a","cloze-18b","cloze-19a","cloze-19b","cloze-20a","cloze-20b","cloze-21a","cloze-21b","cloze-22a","cloze-22b","cloze-23a","cloze-23b","cloze-24a","cloze-24b","cloze-25a","cloze-25b","cloze-26a","cloze-26b","cloze-27a","cloze-27b","cloze-28a","cloze-28b","cloze-29a","cloze-29b","cloze-30a","cloze-30b","cloze-n01","cloze-n02","cloze-n03","cloze-n04","cloze-n05","cloze-n06","cloze-n07","cloze-n08","cloze-n09","cloze-n10","cloze-n11","cloze-n12","cloze-n13","cloze-n14","cloze-n15","cloze-n16","cloze-n17","cloze-n18","cloze-n19","cloze-n20","cloze-n21","cloze-n22","cloze-n23","cloze-n24","cloze-n25","cloze-n26","cloze-n27","cloze-n28","cloze-n29","cloze-n30","cloze-p03-1","cloze-p05-1","cloze-p06-2","cloze-p06-4","cloze-p07-2","cloze-p07-3","cloze-p09-3","cloze-p10-4","cloze-p11-1","cloze-p12-3","cloze-p13-2","cloze-p13-4","cloze-p14-1","cloze-p14-4","cloze-p15-3","cloze-p16-4","cloze-p17-2","cloze-p17-4","cloze-p19-3","cloze-p20-3","cloze-p21-3","cloze-p23-2","cloze-p24-3","cloze-p24-4","cloze-p26-3","cloze-p26-4","cloze-p27-1","cloze-p27-2","cloze-p28-2","cloze-p29-2","cloze-q07-2","cloze-q22-1","cloze-q08-2","cloze-q10-2","cloze-q11-2","cloze-q11-3","cloze-q12-3","cloze-q15-2","cloze-q16-2","cloze-q20-2","cloze-q21-2","cloze-q23-3","cloze-q24-3","cloze-q25-1","cloze-q26-2","cloze-q26-3","cloze-q29-3","cloze-q03-1","cloze-q06-2","cloze-q07-4","cloze-q10-1","cloze-q11-1","cloze-q13-4","cloze-q14-4","cloze-q15-1","cloze-q16-4","cloze-q18-1","cloze-q21-1","cloze-q23-1","cloze-q24-2","cloze-q01-4","cloze-q04-4","cloze-q08-3","cloze-r08-4","cloze-r09-2","cloze-r09-3","cloze-r10-3","cloze-r10-4","cloze-r11-4","cloze-r12-2","cloze-r12-4","cloze-r14-1","cloze-r15-3","cloze-r15-4","cloze-r16-1","cloze-r16-3","cloze-r17-4","cloze-r18-3","cloze-r18-4","cloze-r19-4","cloze-r20-3","cloze-r20-4","cloze-r21-3","cloze-r21-4","cloze-r22-2","cloze-r22-3","cloze-r22-4","cloze-r23-2","cloze-r23-4","cloze-r24-1","cloze-r24-4","cloze-r25-2","cloze-r25-3","cloze-r25-4","cloze-r26-1","cloze-r26-4","cloze-r27-1","cloze-r27-4","cloze-r28-1","cloze-r28-2","cloze-r28-4","cloze-r29-1","cloze-r29-2","cloze-r29-4","cloze-r30-1","cloze-r30-2","cloze-r30-3","cloze-r30-4"]; // pinned 216-card order at 504019e; never derive from later ordering
const te=()=>new TextEncoder(), td=()=>new TextDecoder('utf-8',{fatal:true});
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const safeId=k=>typeof k==='string'&&/^[A-Za-z0-9_:-]{1,220}$/.test(k)&&!['__proto__','constructor','prototype'].includes(k);
const day=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x);
const clone=x=>JSON.parse(JSON.stringify(x));
const plain=()=>Object.create(null);
const parsed=s=>{try{return JSON.parse(s||'null')}catch{return null}};
const entries=o=>obj(o)?Object.entries(o).filter(([k])=>safeId(k)):[];
const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const dateNow=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function to64(bytes,url=false){let b='';for(let i=0;i<bytes.length;i+=0x4000)b+=String.fromCharCode(...bytes.subarray(i,i+0x4000));let s=btoa(b);return url?s.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''):s}
function from64(s,url=false){if(typeof s!=='string'||s.length>100000000)throw Error('文件格式无效');if(url){if(!/^[A-Za-z0-9_-]+$/.test(s))throw Error('同步码格式无效');s=s.replace(/-/g,'+').replace(/_/g,'/');s+='='.repeat((4-s.length%4)%4)}else s=s.replace(/\s/g,'');return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
const random=()=>to64(crypto.getRandomValues(new Uint8Array(16)),true);
function canonical(v){if(v===null||typeof v!=='object')return JSON.stringify(v);if(Array.isArray(v))return '['+v.map(canonical).join(',')+']';return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}'}
const eq=(a,b)=>canonical(a)===canonical(b);
function empty(){return {format:'cpa-pages-ledger',version:1,legacy:{},events:{}}}
function validate(doc){
 if(!obj(doc)||doc.format!=='cpa-pages-ledger'||doc.version!==1||!obj(doc.legacy)||!obj(doc.events))throw Error('未知同步文档格式；没有覆盖云端');
 if(Object.keys(doc.legacy).length>1000||Object.keys(doc.events).length>150000)throw Error('同步文档过大；请导出备份');
 for(const [k,v] of Object.entries(doc.legacy)){
  if(!safeId(k)||!obj(v)||v.device!==k||!obj(v.raw)||!day(v.day)||!['ls-v1','ls-v2','backup'].every(key=>!own(v.raw,key)||v.raw[key]===null||typeof v.raw[key]==='string'))throw Error('旧记录快照格式无效');
 }
 for(const [k,v] of Object.entries(doc.events)){
  if(!safeId(k)||!obj(v)||k!==v.uid||!safeId(v.device)||!safeId(v.scope)||!Number.isSafeInteger(v.ts)||v.ts<0||!day(v.day)||!['answer','review','edit'].includes(v.kind)||!obj(v.patch))throw Error('学习事件格式无效');
  if((v.kind==='answer'||v.kind==='review')&&!safeId(v.ref))throw Error('学习事件缺少合法标识');
  for(const key of Object.keys(v.patch))if(!['done','wrong','cards','draft','plan','examDate'].includes(key))throw Error('未知学习事件字段');
  for(const key of ['done','wrong','cards','plan'])if(own(v.patch,key)&&(!obj(v.patch[key])||Object.keys(v.patch[key]).some(k=>!safeId(k))))throw Error('学习事件字段格式无效');
 }
 return doc;
}
function merge(a,b){
 validate(a);validate(b);const out=empty();
 for(const key of ['legacy','events']){
  const all=plain();
  for(const src of [a[key],b[key]])for(const [id,item] of Object.entries(src)){
   if(own(all,id)&&!eq(all[id],item))throw Error('检测到相同记录ID但内容不一致；未覆盖任何记录');
   all[id]=item;
  }
  for(const id of Object.keys(all).sort())out[key][id]=all[id];
 }
 return out;
}
function scopeForDraft(d){const first=d?.ids?.[0]||'';return first.startsWith('acca-fr-')?'acca-fr':first.startsWith('acca-fm-')?'acca-fm':'cpa-accounting'}
function normalizeDraft(d){
 if(!obj(d)||!Array.isArray(d.ids)||!d.ids.length||d.ids.length>1000||!d.ids.every(safeId)||!Number.isInteger(d.qi)||d.qi<0||d.qi>=d.ids.length)return null;
 return {ids:d.ids.slice(),qi:d.qi,mode:typeof d.mode==='string'?d.mode.slice(0,200):'练习',revealed:d.revealed===true,recorded:d.recorded===true,sel:Array.isArray(d.sel)?d.sel.filter(i=>Number.isInteger(i)&&i>=0&&i<20):[],sessionDone:count(d.sessionDone),sessionRight:count(d.sessionRight)};
}
function normWrong(w,fallback){
 if(!obj(w))return null;return {due:day(w.due)?w.due:fallback,reps:count(w.reps)};
}
function normCard(w,fallback){
 if(!obj(w))return null;return {due:day(w.due)?w.due:fallback,reps:count(w.reps),lapses:count(w.lapses)};
}
function normPlan(p,id){if(!obj(p)||typeof p.title!=='string'||!day(p.date))return null;return {id,title:p.title.slice(0,500),date:p.date,done:p.done===true}}
function decodeLegacy(s){
 const raw=s.raw;
 if(raw.backup!==undefined)return parsed(raw.backup);
 const v2=parsed(raw['ls-v2']);if(obj(v2))return v2;
 const v1=parsed(raw['ls-v1']);if(!obj(v1))return null;
 const wrong=plain();for(const [k] of entries(v1.wrong))wrong[k]={due:s.day,reps:0};
 return {done:v1.done||{},wrong,cards:v1.cards||{},draft:v1.draft||null,history:v1.history||{},plan:v1.plan||[],examDate:v1.examDate||''};
}
function project(doc,device,scope){
 validate(doc);
 const state={done:plain(),wrong:plain(),cards:plain(),cardMemory:plain(),history:plain(),reviewHistory:plain(),plan:[],draft:null,examDate:'',attemptCount:0,reviewCount:0,legacyConflictCount:0,legacyDevices:0,legacyOrphanCards:0};
 const plans=plain(), drafts=plain(), conflicts=new Set();
 for(const [lid,snap] of Object.entries(doc.legacy).sort(([a],[b])=>a.localeCompare(b))){
  const v=decodeLegacy(snap);if(!obj(v))continue;state.legacyDevices++;
  for(const [id,ok] of entries(v.done))if(typeof ok==='boolean'){
   if(own(state.done,id)&&state.done[id]!==ok)conflicts.add(id);
   state.done[id]=own(state.done,id)?state.done[id]&&ok:ok; // unknown chronology: conservative
  }
  for(const [id,w] of entries(v.wrong)){let n=normWrong(w,snap.day);if(!n)continue;
   const old=state.wrong[id];state.wrong[id]=old?{due:old.due<n.due?old.due:n.due,reps:Math.min(old.reps,n.reps)}:n;
  }
  for(const [id,w] of entries(v.cards)){
   const match=/^card(\d+)$/.exec(id);const key=match?LEGACY_KEYS[+match[1]]:id;
   if(!key){state.legacyOrphanCards++;continue}
   const n=normCard(w,snap.day);if(!n)continue;const old=state.cards[key];
   state.cards[key]=old?{due:old.due<n.due?old.due:n.due,reps:Math.min(old.reps,n.reps),lapses:Math.max(old.lapses,n.lapses)}:n;
  }
  // Historical counts may overlap across devices. Keep originals in raw snapshots; show max, not invented events or a double count.
  for(const [d,n] of Object.entries(obj(v.history)?v.history:{}))if(day(d))state.history[d]=Math.max(state.history[d]||0,count(n));
  for(const p of Array.isArray(v.plan)?v.plan:[]){if(!p||!safeId(p.id))continue;const n=normPlan(p,p.id);if(n){const old=plans[p.id];plans[p.id]=old?{...old,done:old.done||n.done}:n}}
  const draft=normalizeDraft(v.draft);if(draft&&lid===device)drafts[device+':'+scopeForDraft(draft)]=draft;
  if(day(v.examDate)&&!state.examDate)state.examDate=v.examDate;
 }
 state.legacyConflictCount=conflicts.size;
 const events=Object.values(doc.events).sort((a,b)=>a.ts-b.ts||a.uid.localeCompare(b.uid));
 for(const e of events){
  const p=e.patch;
  for(const [id,v] of entries(p.done))if(typeof v==='boolean')state.done[id]=v;
  for(const [id,v] of entries(p.wrong)){if(v===null)delete state.wrong[id];else{const n=normWrong(v,e.day);if(n)state.wrong[id]=n}}
  // Replay only real, dated card rating events. Legacy snapshots have no review chronology.
  const fsrs=global.CPAFSRS,cardReview=e.kind==='review'&&e.reviewKind==='card'&&cardScope(e.scope,e.ref)&&safeId(e.ref)&&fsrs&&fsrs.validDay(e.day)&&[1,3,7,15].includes(e.rating);
  const cardBefore=cardReview?state.cards[e.ref]:null;
  let result=null;
  if(cardReview){
   result=fsrs.review(state.cardMemory[e.ref]||null,e.rating,e.day);
   if(result)state.cardMemory[e.ref]=result.memory;
  }
  for(const [id,v] of entries(p.cards)){if(v===null)delete state.cards[id];else{const n=normCard(v,e.day);if(n)state.cards[id]=n}}
  // Marked events are recomputed after all known prior events, not from stale device patches.
  // Old clients read the ordinary due/reps/lapses patch; old events preserve their original dates.
  if(result&&e.scheduler===fsrs.VERSION){
   const n=state.cards[e.ref]||{};
   state.cards[e.ref]={due:result.due,reps:Math.max(count(n.reps),count(cardBefore?.reps)+1),lapses:Math.max(count(n.lapses),count(cardBefore?.lapses)+(e.rating===1?1:0))};
  }
  for(const [id,v] of entries(p.plan)){if(v===null)delete plans[id];else{const n=normPlan(v,id);if(n)plans[id]=n}}
  if(own(p,'examDate')&&(day(p.examDate)||p.examDate===''))state.examDate=p.examDate;
  if(own(p,'draft'))drafts[e.device+':'+e.scope]=normalizeDraft(p.draft);
  if(e.kind==='answer'){state.attemptCount++;state.history[e.day]=(state.history[e.day]||0)+1}
  if(e.kind==='review'){state.reviewCount++;state.history[e.day]=(state.history[e.day]||0)+1;state.reviewHistory[e.day]=(state.reviewHistory[e.day]||0)+1}
 }
 state.plan=Object.values(plans);
 state.draft=drafts[device+':'+scope]||null; // device/subject-specific draft, avoid concurrent in-progress quiz overwrites
 return state;
}
function keyedPlan(a){const out=plain();for(const x of Array.isArray(a)?a:[])if(x&&safeId(x.id))out[x.id]=x;return out}
function diffMap(a,b){const out=plain();for(const k of new Set([...Object.keys(a||{}),...Object.keys(b||{})]))if(safeId(k)&&!eq(a?.[k],b?.[k]))out[k]=own(b||{},k)?clone(b[k]):null;return out}
function patchBetween(prev,next){
 const p={};for(const k of ['done','wrong','cards','plan']){const v=diffMap(k==='plan'?keyedPlan(prev.plan):prev[k],k==='plan'?keyedPlan(next.plan):next[k]);if(Object.keys(v).length)p[k]=v}
 if(!eq(prev.draft,next.draft))p.draft=normalizeDraft(next.draft);
 if(prev.examDate!==next.examDate)p.examDate=day(next.examDate)?next.examDate:'';
 return p;
}
function readCode(code){
 const input=String(code||'').trim();if(input.length>4096)throw Error('同步码格式不正确');const parts=input.split('.');
 if(parts[0]!=='CPS1'||parts.length!==2)throw Error('同步码格式不正确');
 let c;try{c=JSON.parse(td().decode(from64(parts[1],true)))}catch{throw Error('同步码格式不正确')}
 if(!obj(c)||Object.keys(c).sort().join(',')!=='key,repo,token,v'||c.v!==1||c.repo!==REPO||typeof c.token!=='string'||!/^github_pat_[A-Za-z0-9_]{20,300}$/.test(c.token)||typeof c.key!=='string'||from64(c.key,true).length!==32)throw Error('同步码与专用仓库不匹配，或令牌格式不正确');
 return {v:1,repo:REPO,token:c.token,key:c.key};
}
function encodeCode(c){return 'CPS1.'+to64(te().encode(JSON.stringify(c)),true)}
function generateCode(token){const code=encodeCode({v:1,repo:REPO,token:String(token||'').trim(),key:to64(crypto.getRandomValues(new Uint8Array(32)),true)});readCode(code);return code}
async function accountId(c){return to64(new Uint8Array(await crypto.subtle.digest('SHA-256',from64(c.key,true))),true)}
async function aes(c,op){return crypto.subtle.importKey('raw',from64(c.key,true),{name:'AES-GCM'},false,[op])}
async function zip(bytes,stream){const out=new Response(new Blob([bytes]).stream().pipeThrough(stream));return new Uint8Array(await out.arrayBuffer())}
async function seal(doc,c){
 validate(doc);let bytes=te().encode(canonical(doc)),codec='json';
 if(typeof CompressionStream==='function'){const z=await zip(bytes,new CompressionStream('gzip'));if(z.length<bytes.length){bytes=z;codec='gzip'}}
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te().encode('cpa-pages-v1:'+REPO+':'+codec)},await aes(c,'encrypt'),bytes);
 return JSON.stringify({v:1,alg:'A256GCM',codec,iv:to64(iv,true),body:to64(new Uint8Array(data),true)});
}
async function unseal(raw,c){
 const envelope=parsed(raw);
 if(!obj(envelope)||envelope.v!==1||envelope.alg!=='A256GCM'||!['json','gzip'].includes(envelope.codec)||typeof envelope.iv!=='string'||typeof envelope.body!=='string')throw Error('云端文件非本应用加密格式；未覆盖');
 let bytes;try{const iv=from64(envelope.iv,true);if(iv.length!==12)throw Error();bytes=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:te().encode('cpa-pages-v1:'+REPO+':'+envelope.codec)},await aes(c,'decrypt'),from64(envelope.body,true)));}catch{throw Error('解密失败：同步码密钥不匹配或文件损坏；未覆盖云端')}
 if(envelope.codec==='gzip'){if(typeof DecompressionStream!=='function')throw Error('浏览器不支持解压，请升级浏览器');bytes=await zip(bytes,new DecompressionStream('gzip'))}
 if(bytes.length>30*1024*1024)throw Error('学习文档过大；请导出备份');
 return validate(JSON.parse(td().decode(bytes)));
}
class ApiError extends Error{constructor(status,message){super(message);this.status=status}}
function apiFor(c,fetcher){
 const base='https://api.github.com/repos/'+REPO;
 const request=async (path,method='GET',body,accept='application/vnd.github+json')=>{
  const headers={'Authorization':'Bearer '+c.token,'Accept':accept,'X-GitHub-Api-Version':'2022-11-28'};
  if(body!==undefined)headers['Content-Type']='application/json';
  const res=await fetcher(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
  if(!res.ok){
   const msg=[401,403].includes(res.status)?'GitHub 令牌无权读取或写入专用仓库，或 API 达到限额':res.status===404?'尚未初始化同步文件，或无仓库内容权限':res.status===409||res.status===422?'云端版本发生变化':('GitHub 请求失败（'+res.status+'）');
   throw new ApiError(res.status,msg);
  }
  return res.json();
 };
 return {
  async metadata(){const r=await request('');if(r.private!==true||String(r.full_name).toLowerCase()!==REPO.toLowerCase())throw Error('拒绝向非专用私有仓库写入');if(typeof r.default_branch!=='string'||!r.default_branch)throw Error('专用仓库尚未初始化，请保留 README');return r.default_branch},
  async get(branch){let r;try{r=await request('/contents/'+PATH+'?ref='+encodeURIComponent(branch))}catch(e){if(e.status===404)return null;throw e}
   if(!r||r.type!=='file'||typeof r.sha!=='string')throw Error('云端路径格式异常；未覆盖');
   if(r.encoding!=='base64'||!r.content){const b=await request('/git/blobs/'+encodeURIComponent(r.sha));if(b.encoding!=='base64'||!b.content)throw Error('云端文件无法读取；未覆盖');r.content=b.content}
   return {sha:r.sha,raw:td().decode(from64(r.content))};
  },
  async put(branch,raw,sha){const body={message:'Update encrypted CPA learning ledger',branch,content:to64(te().encode(raw))};if(sha)body.sha=sha;await request('/contents/'+PATH,'PUT',body)}
 };
}
function open(opts={}){
 const storage=opts.storage||global.localStorage, fetcher=opts.fetcher||global.fetch.bind(global);
 const vault=opts.vault;
 const onChange=opts.onChange||(()=>{}), onStatus=opts.onStatus||(()=>{});
 let warning='', device, doc, association, code='', profile=null, status='本机模式', busy=null, timer=null, pending=false, lastStart=0, allowCreate=false, blocked=false, previous=null, currentScope='cpa-accounting', stopped=false, generation=0;
 let listeners=[],periodic=null;
 function get(k){
  try{return storage.getItem(k)}
  catch{throw Error('无法读取本机存储，已停止写入。请检查存储权限并重新打开。')}
 }
 function put(k,v){try{storage.setItem(k,v);return true}catch{warning='本机保存失败，关闭前请导出备份';return false}}
 function notify(){onStatus({status,pending,configured:!!profile,warning,busy:!!busy})}
 device=get(K.device);if(!safeId(device)){device='d-'+random();if(!put(K.device,device))throw Error(warning)}
 association=get(K.association);
 const rawDoc=get(K.doc);
 if(rawDoc!==null){
  try{doc=validate(JSON.parse(rawDoc))}catch{throw Error('原有学习记录无法识别。请先导出恢复备份。')}
 }
 else{
  doc=empty();const raw={'ls-v1':get('ls-v1'),'ls-v2':get('ls-v2')};
  if(raw['ls-v1']!==null||raw['ls-v2']!==null){doc.legacy[device]={device,day:dateNow(),raw}}
  if(!put(K.doc,canonical(doc)))throw Error(warning); // originals unchanged forever
 }
 function reread(){
  const s=get(K.doc);
  if(s===null)throw Error('本机记录已被移除，请检查后重新打开');
  doc=merge(doc,validate(JSON.parse(s)));
 }
 function persist(next=doc){
  reread();
  const combined=merge(doc,next);
  if(!put(K.doc,canonical(combined))){notify();throw Error(warning)}
  doc=combined;
  if(warning.startsWith('本机保存失败'))warning='';
  notify();
 }
 function view(scope=currentScope){currentScope=scope;previous=project(doc,device,scope);return clone(previous)}
 function changed(){onChange(view(currentScope));notify()}
 function addEvent(next,scope,meta){
  if(!previous||scope!==currentScope)view(scope);
  const patch=patchBetween(previous,next);
  const kind=meta?.kind||'edit';
  if(!Object.keys(patch).length&&kind==='edit')return view(scope);
  const uid='e-'+random(), ts=Object.values(doc.events).reduce((max,e)=>Math.max(max,e.ts+1),Date.now());
  const e={uid,device,scope,ts,day:dateNow(),kind,patch};
  if(kind==='answer'){e.ref=meta.ref;e.ok=!!meta.ok}
  if(kind==='review'){e.ref=meta.ref;e.rating=Number.isFinite(meta.rating)?meta.rating:null;e.reviewKind=meta.reviewKind||'wrong';if(e.reviewKind==='card'&&cardScope(scope,e.ref)&&global.CPAFSRS&&meta.scheduler===global.CPAFSRS.VERSION&&[1,3,7,15].includes(e.rating))e.scheduler=meta.scheduler}
  const local=empty();local.events[uid]=e;
  persist(local);pending=true;notify();schedule();return view(scope);
 }
 function schedule(delay=3000){
  if(stopped||!profile||blocked||opts.autoSync===false)return;
  if(timer!==null)clearTimeout(timer);
  const wait=Math.max(delay,10000-(Date.now()-lastStart));
  timer=setTimeout(()=>{timer=null;syncNow().catch(()=>{})},wait);
 }
 async function perform(c,epoch){
  // No write unless private dedicated repo verified, decryption succeeds, or explicit first-device initialization.
  const id=await accountId(c);if(association&&association!==id)throw Error('本机学习记录已绑定另一套加密密钥；请使用原同步码');
  const api=apiFor(c,fetcher),branch=await api.metadata();
  let lastError;
  for(let attempt=0;attempt<4;attempt++){
   if(stopped||epoch!==generation)throw Error('同步已停止');
   try{
    const remote=await api.get(branch);
    let rdoc;
    if(!remote){if(!allowCreate)throw new ApiError(404,'云端同步文件不存在；先在第一台设备完成初始化');rdoc=empty()}
    else rdoc=await unseal(remote.raw,c);
    if(stopped||epoch!==generation)throw Error('同步已停止');
    if(!put(K.association,id))throw Error(warning);association=id;persist(rdoc);
    const snap=doc;
    if(!remote||!eq(snap,rdoc)){
     const encrypted=await seal(snap,c);
     if(stopped||epoch!==generation)throw Error('同步已停止');
     await api.put(branch,encrypted,remote?.sha);
    }
    if(stopped||epoch!==generation)throw Error('同步已停止');
    allowCreate=false;try{storage.removeItem(K.init)}catch{}reread();doc=merge(doc,snap);pending=!eq(doc,snap);persist();changed();
    status='已同步 · '+new Date().toLocaleTimeString();if(pending)schedule();
    return true;
   }catch(e){
    lastError=e;
    if(e.status&&![409,422,408,429,500,502,503,504].includes(e.status))throw e;
    if(!(e instanceof TypeError)&&!e.status)throw e; // format/decryption failures must not overwrite
    if(attempt<3)await new Promise(r=>setTimeout(r,opts.retryMs??(400*(attempt+1))));
   }
  }
  throw lastError;
 }
 function syncNow(){
  if(busy)return busy;
  if(!profile)return Promise.resolve(false);
  blocked=false;
  const c=profile,epoch=generation;lastStart=Date.now();status='同步中…';
  busy=perform(c,epoch).catch(e=>{if(epoch===generation){status='未同步 · '+(e instanceof TypeError?'网络连接失败':e.message||'连接失败');pending=true;blocked=!(e instanceof TypeError)&&![408,409,422,429,500,502,503,504].includes(e.status)}return false}).finally(()=>{busy=null;notify()});
  notify();return busy;
 }
 async function connect(newCode,remember,initialize=false){
  if(busy)await busy;
  const c=readCode(newCode), id=await accountId(c);
  if(association&&association!==id)throw Error('本机学习记录已绑定另一套加密密钥；请使用原同步码，不能直接切换');
  if(vault){
   if(remember)await vault.save(encodeCode(c));
   else await vault.clear();
  }
  generation++;profile=c;code=encodeCode(c);allowCreate=initialize;pending=true;blocked=false;
  // User chose to remember this credential; remember first-init intent to recover an ambiguous response.
  if(remember){if(!vault)put(K.cred,code);if(initialize)put(K.init,'1');else try{storage.removeItem(K.init)}catch{}}
  else try{if(!vault)storage.removeItem(K.cred);storage.removeItem(K.init)}catch{warning='无法清除保存的同步码，请检查浏览器存储'}
  const ok=await syncNow();notify();return ok;
 }
 function disconnect(){
  generation++;profile=null;code='';allowCreate=false;blocked=false;if(timer!==null){clearTimeout(timer);timer=null}
  try{if(!vault)storage.removeItem(K.cred);storage.removeItem(K.init)}catch{warning='无法清除本机同步码，请检查浏览器存储'}
  status='本机模式 · 学习记录已保留';notify();
  if(vault)return vault.clear().catch(()=>{
   warning='系统未能移除保存的同步码，请重试退出';notify();
   throw Error(warning);
  });
 }
 function importBackup(raw){
  const x=JSON.parse(raw);let incoming;
  if(obj(x)&&x.format==='cpa-pages-ledger'){incoming=validate(x)}
  else if(obj(x)&&['done','wrong','cards','history'].some(k=>own(x,k))){
   const lid='backup-'+random(), snap=empty();snap.legacy[lid]={device:lid,day:dateNow(),raw:{backup:raw}};
   incoming=snap;
  }else throw Error('不是可识别的学习备份');
  persist(incoming);pending=true;changed();schedule();
 }
 function backup(){reread();return canonical(doc)}
 const saved=vault?opts.savedCredential:get(K.cred);
 if(opts.vaultError)warning='系统安全存储暂不可用，当前仅本机学习。解锁后请重新打开。';
 if(saved){try{profile=readCode(saved);code=saved;allowCreate=get(K.init)==='1';status='已记住设备 · 等待同步';pending=true}catch{status='保存的同步码无效，需重新连接'}}
 function start(){
  if(profile)schedule(0);notify();
  if(typeof global.addEventListener==='function'){
   const listen=(target,event,fn)=>{target.addEventListener(event,fn);listeners.push(()=>target.removeEventListener(event,fn))};
   listen(global,'online',()=>{if(profile)schedule(0)});
   listen(global,'storage',e=>{if(e.key===K.doc&&e.newValue){try{reread();changed();if(profile)schedule()}catch{status='本机数据版本冲突，请导出备份';notify()}}});
   if(global.document)listen(global.document,'visibilitychange',()=>{if(!global.document.hidden&&profile)schedule(0)});
  }
  if(opts.autoSync!==false)periodic=setInterval(()=>{if(profile&&(!global.document||!global.document.hidden))schedule(0)},60000);
 }
 function close(){stopped=true;generation++;if(timer!==null)clearTimeout(timer);if(periodic!==null)clearInterval(periodic);for(const off of listeners)off()}
 return {view,commit:addEvent,start,connect,disconnect,syncNow,backup,importBackup,copyCode:()=>code,generateCode,device,status:()=>({status,pending,configured:!!profile,warning,busy:!!busy}),close};
}
global.CpaPagesSync={open,empty,validate,merge,project,seal,unseal,generateCode,readCode,encodeCode,patchBetween,REPO,PATH,LEGACY_KEYS};
})(globalThis);

require('../docs/fsrs-day.js');
require('../docs/pages-sync.js');

const assert=require('node:assert/strict');
const S=global.CpaPagesSync;
const token='github_pat_'+ 'Z'.repeat(40);
const code=S.generateCode(token), c=S.readCode(code);
const makeStorage=(initial={})=>{const m=new Map(Object.entries(initial));return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),m}};
const json=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{'content-type':'application/json'}});
const gh={file:null,sha:0,writes:0,ambiguous:false,conflict:false,auth:true,priv:true};
async function mockFetch(url,opts){assert.ok(url.startsWith('https://api.github.com/repos/'+S.REPO));assert.equal(opts.headers.Authorization,'Bearer '+token);
 if(!gh.auth)return json({},401);
 const path=url.split(S.REPO)[1];if(path==='')return json({private:gh.priv,full_name:S.REPO,default_branch:'main'});
 if(path.startsWith('/contents/'+S.PATH)){
  if(opts.method==='GET'){if(!gh.file)return json({},404);return json({type:'file',sha:String(gh.sha),encoding:'base64',content:Buffer.from(gh.file).toString('base64')})}
  const b=JSON.parse(opts.body);assert.equal(b.branch,'main');if(gh.conflict){gh.conflict=false;return json({},409)}
  if(gh.file&&b.sha!==String(gh.sha)||!gh.file&&b.sha)return json({},409);
  gh.file=Buffer.from(b.content,'base64').toString();gh.sha++;gh.writes++;
  if(gh.ambiguous){gh.ambiguous=false;throw new TypeError('synthetic network failure after write')}
  return json({},200);
 }
 throw Error('Unexpected URL');
}
(async()=>{
 const old1=JSON.stringify({done:{'acc01-q1':true},wrong:{},cards:{card0:{due:'2027-01-03'}},history:{'2026-12-30':5},plan:[]});
 const old2=JSON.stringify({done:{'acc01-q1':false,'acc01-q2':true},wrong:{'acc01-q1':{due:'2027-01-01',reps:2}},cards:{card0:{due:'2027-01-02'}},history:{'2026-12-30':3},plan:[]});
 const a=makeStorage({'ls-v2':old1,'ls-v1':'{"untouched":true}'}),b=makeStorage({'ls-v2':old2});
 const options=storage=>({storage,fetcher:mockFetch,autoSync:false,retryMs:1});
 let A=S.open(options(a)), B=S.open(options(b));let p=A.view(), p2=B.view();
 assert.equal(p.cards[S.LEGACY_KEYS[0]].due,'2027-01-03');
 assert.equal(a.getItem('ls-v2'),old1);assert.equal(a.getItem('ls-v1'),'{"untouched":true}');
 assert.equal(await A.connect(code,true,true),true); assert.ok(gh.file&&!gh.file.includes('acc01-q1')&&!gh.file.includes(token));
 assert.equal(await B.connect(code,true,false),true);
 await A.syncNow();p=A.view();
 assert.equal(p.history['2026-12-30'],5);assert.equal(p.done['acc01-q1'],false);assert.equal(p.legacyConflictCount,1);assert.equal(p.cards[S.LEGACY_KEYS[0]].due,'2027-01-02');assert.equal(Object.keys(JSON.parse(A.backup()).legacy).length,2);
 let v=A.view();v.done['acc01-q3']=true;v.draft={ids:['acc01-q3'],qi:0,mode:'测试',revealed:true,recorded:true,sel:[1],sessionDone:1,sessionRight:1};A.commit(v,'cpa-accounting',{kind:'answer',ref:'acc01-q3',ok:true});
 v=B.view();v.done['acc01-q4']=false;v.wrong['acc01-q4']={due:'2027-01-01',reps:0};B.commit(v,'cpa-accounting',{kind:'answer',ref:'acc01-q4',ok:false});
 gh.conflict=true;gh.ambiguous=true;
 await Promise.all([A.syncNow(),B.syncNow()]);
 await A.syncNow();await B.syncNow();
 assert.equal(A.view().attemptCount,2);assert.equal(B.view().attemptCount,2);
 assert.equal(A.view().draft.recorded,true);assert.equal(B.view().draft,null);assert.equal(A.view('acca-fr').draft,null);
 const w=gh.writes;assert.equal(await A.syncNow(),true);assert.equal(gh.writes,w);
 // same code: real AES GCM encryption, successful decryption and rejection when wrong key or modified envelope
 const decoded=await S.unseal(gh.file,c);assert.equal(Object.keys(decoded.events).length,2);
 const wrong=S.readCode(S.generateCode(token));
 await assert.rejects(()=>S.unseal(gh.file,wrong),/解密失败/);
 let corrupt=JSON.parse(gh.file);corrupt.body=(corrupt.body[0]==='A'?'B':'A')+corrupt.body.slice(1);
 await assert.rejects(()=>S.unseal(JSON.stringify(corrupt),c),/解密失败/);
 // refresh remembers trusted device and data
 A.close();A=S.open(options(a));assert.equal(A.status().configured,true);assert.equal(A.view().attemptCount,2);assert.equal(A.view().draft.recorded,true);
 let prev=gh.file;gh.auth=false;assert.equal(await A.syncNow(),false);assert.equal(gh.file,prev);assert.equal(A.view().attemptCount,2);gh.auth=true;
 gh.priv=false;assert.equal(await A.syncNow(),false);assert.equal(gh.file,prev);gh.priv=true;
 // legacy imported twice preserves raw data while displayed old overlap still conservative
 A.importBackup(old1);A.importBackup(old1);assert.equal(A.view().history['2026-12-30'],5);
 const backup=JSON.parse(A.backup());assert.ok(!A.backup().includes(token));assert.equal(S.merge(backup,backup).events&&Object.keys(S.merge(backup,backup).events).length,2);
 // review events from two devices; append & merge 30 unique reviews
 for(let i=0;i<15;i++){let s=A.view();s.cards[S.LEGACY_KEYS[i]]={due:'2027-01-07',reps:1,lapses:0};A.commit(s,'cpa-accounting',{kind:'review',ref:S.LEGACY_KEYS[i],rating:7,reviewKind:'card'});}
 for(let i=15;i<30;i++){let s=B.view();s.cards[S.LEGACY_KEYS[i]]={due:'2027-01-07',reps:1,lapses:0};B.commit(s,'cpa-accounting',{kind:'review',ref:S.LEGACY_KEYS[i],rating:7,reviewKind:'card'});}
 await Promise.all([A.syncNow(),B.syncNow()]);await A.syncNow();await B.syncNow();
 assert.equal(A.view().reviewCount,30);assert.equal(B.view().reviewCount,30);
 assert.equal(A.view().attemptCount,2); assert.equal(B.view().attemptCount,2);
 // Two offline devices review the same existing card based on the same old state.
 const F=global.CPAFSRS,key=S.LEGACY_KEYS[0],d0=new Date(),date=d0.getFullYear()+'-'+String(d0.getMonth()+1).padStart(2,'0')+'-'+String(d0.getDate()).padStart(2,'0');
 const beforeCard=A.view().cards[key];assert.equal(beforeCard.due,'2027-01-07','old fixed due remains before next rating');
 for(const [engine,rating] of [[A,7],[B,1]]){
  const v=engine.view(),old=v.cards[key],p=F.review(v.cardMemory[key],rating,date);
  v.cards[key]={due:p.due,reps:old.reps+1,lapses:old.lapses+(rating===1?1:0)};
  engine.commit(v,'cpa-accounting',{kind:'review',ref:key,rating,reviewKind:'card',scheduler:F.VERSION});
 }
 gh.conflict=true;gh.ambiguous=true;
 await Promise.all([A.syncNow(),B.syncNow()]);await A.syncNow();await B.syncNow();
 assert.deepEqual(A.view().cards[key],B.view().cards[key]);assert.deepEqual(A.view().cardMemory[key],B.view().cardMemory[key]);
 assert.equal(A.view().cards[key].reps,beforeCard.reps+2);assert.equal(A.view().reviewCount,32);
 const cloud=await S.unseal(gh.file,c);assert.equal(Object.values(cloud.events).filter(e=>e.scheduler===F.VERSION).length,2);
 const lastWrites=gh.writes;await A.syncNow();assert.equal(gh.writes,lastWrites);
 console.log('PASS: FSRS concurrent same card ratings, real encrypted CAS merge, idempotent retry and convergent schedule.');
 const fresh=makeStorage();const C=S.open(options(fresh));
 const wrongCode=S.generateCode(token);const safeBefore=gh.file;
 assert.equal(await C.connect(wrongCode,true,false),false);assert.equal(gh.file,safeBefore);assert.equal(C.view().attemptCount,0);
 A.disconnect();assert.equal(a.getItem('ls-pages-sync-code-v1'),null);assert.equal(A.view().attemptCount,2);
 A.close();B.close();C.close();
 console.log('PASS: immutable legacy, conservative overlap, AES-GCM + corruption guard, CAS concurrent writes, ambiguous PUT, repeated sync, trusted reload, invalid auth/public repo refuse, backup import, per-device/subject draft, 30 unique reviews, logout retained progress');
})().catch(e=>{console.error(e);process.exit(1)});

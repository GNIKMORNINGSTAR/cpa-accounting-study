// Run from the repository root, with the verified v37 commit fetched.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const fromGit=path=>execFileSync('git',['show','eaca49b:'+path],{encoding:'utf8'});
const make=read=>{
 const ctx=vm.createContext({crypto,TextEncoder,TextDecoder,atob,btoa,fetch:async()=>{throw Error('network disabled')}});
 for(const name of ['docs/fsrs-day.js','docs/pages-sync.js'])vm.runInContext(read(name),ctx);
 return ctx;
};
const prev=make(fromGit),next=make(name=>fs.readFileSync(name,'utf8'));
const raw=JSON.stringify({done:{'acc01-q3':true},history:{'2026-12-30':1},cards:{}});
const origin=new Map([['ls-v2',raw]]);
const options={autoSync:false,storage:{getItem:k=>origin.get(k)??null,setItem:(k,v)=>origin.set(k,v),removeItem:k=>origin.delete(k)}};
const answer=(client,id)=>{
 const scope='cpa-accounting',v=client.view(scope);
 v.done[id]=true;client.commit(v,scope,{kind:'answer',ref:id,ok:true});
};
(async()=>{
 let old=prev.CpaPagesSync.open(options);
 answer(old,'acc01-q1');const before=JSON.parse(old.backup());old.close();
 const upgraded=next.CpaPagesSync.open(options),key='acca-fr-unit-01-card-1';
 const scope='acca-fr',v=upgraded.view(scope);
 v.cards[key]={reps:1,lapses:0,due:'2027-02-01'};
 upgraded.commit(v,scope,{kind:'review',reviewKind:'card',ref:key,rating:7,scheduler:next.CPAFSRS.VERSION});
 const snapshot=JSON.parse(upgraded.backup());
 const memory=JSON.stringify(upgraded.view(scope).cardMemory[key]);
 assert(memory);
 upgraded.close();
 const current=next.CpaPagesSync,earlier=prev.CpaPagesSync;
 const code=current.generateCode('github_pat_'+crypto.randomUUID().replaceAll('-',''));
 const encrypted=await current.seal(snapshot,current.readCode(code));
 assert(!encrypted.includes(key));
 const readByOld=await earlier.unseal(encrypted,earlier.readCode(code));
 assert.deepEqual(JSON.parse(JSON.stringify(readByOld)),snapshot);
 old=earlier.open(options);answer(old,'acc01-q2');
 const returned=await earlier.seal(JSON.parse(old.backup()),earlier.readCode(code));
 old.close();
 const latest=current.open(options);
 const verified=await current.unseal(returned,current.readCode(code));
 const roundtrip=JSON.parse(latest.backup());
 assert.deepEqual(JSON.parse(JSON.stringify(verified)),roundtrip);
 assert.deepEqual(before.legacy,roundtrip.legacy);
 for(const [id,e] of Object.entries(snapshot.events))assert.deepEqual(e,roundtrip.events[id]);
 assert.equal(origin.get('ls-v2'),raw);assert.equal(Object.keys(roundtrip.events).length,3);
 assert.equal(JSON.stringify(latest.view(scope).cardMemory[key]),memory);
 latest.close();
 console.log('PASS v37 answer -> candidate ACCA review -> v37 answer -> candidate. Bidirectional envelope, three UIDs, original legacy snapshot and FSRS replay preserved. No network.');
})().catch(e=>{process.exitCode=1;console.error(e.name,e.stack.split('\n').find(s=>s.includes('.cjs:')))});

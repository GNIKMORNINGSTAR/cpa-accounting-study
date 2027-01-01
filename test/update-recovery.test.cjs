const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
(async()=>{
 const html=fs.readFileSync(path.join(__dirname,'../docs/update.html'),'utf8'),source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 assert(!/\blocalStorage\b|\bsessionStorage\b|caches\.delete|\.unregister\(/.test(source),'no storage manipulation');
 function MessageChannel(){const port1={close(){}};this.port1=port1;this.port2={port1}}
 const els={},byId=id=>els[id]||(els[id]={textContent:'',disabled:true,hidden:false,addEventListener(n,cb){this[n]=cb}});
 const handlers={};let destination=null,old=true;
 const workerVersion=fs.readFileSync(path.join(__dirname,'../docs/sw.js'),'utf8').match(/CACHE_PREFIX\+'([^']+)'/)[1];
 const active={postMessage(x,ports){assert.equal(x.type,'CPA_OFFLINE_STATUS');queueMicrotask(()=>ports[0].port1.onmessage({data:{ready:true,version:old?'20270101-pwa-v23-content-0':workerVersion}}))}};
 const registration={active,waiting:null,update:async()=>{}};
 const serviceWorker={register:async()=>registration,addEventListener:(n,cb)=>handlers[n]=cb};
 const context=vm.createContext({document:{getElementById:byId},navigator:{serviceWorker},isSecureContext:true,MessageChannel,Date,setTimeout:()=>1,clearTimeout:()=>{},location:{replace:s=>{destination=s}}});
 vm.runInContext(source,context);await new Promise(r=>setImmediate(r));
 assert.equal(byId('apply').disabled,true,'stale worker does not satisfy recovery');
 old=false;
 vm.runInContext(source,context);await new Promise(r=>setImmediate(r));assert.equal(byId('apply').disabled,false);assert(byId('state').textContent.includes('新版已处于启用状态'));
 byId('apply').click();assert.equal(destination,'./?v=cache-recovery');
 console.log('PASS recovery page inspects complete version then opens new shell; does not touch a learning ledger, sync code or browser storage.');
})().catch(e=>{console.error(e);process.exit(1)})

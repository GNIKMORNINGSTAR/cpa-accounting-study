const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
 const handlers={},els={},calls=[];
 let safe=false,reloads=0,ready=true;
 function element(id){return els[id]||(els[id]={textContent:'',hidden:true,disabled:false,classList:{toggle(){}},addEventListener(n,fn){this[n]=fn}})}
 const waiting={postMessage(msg){calls.push(msg)}};
 const registration={waiting,installing:null,addEventListener(){}};
 function MessageChannel(){const p1={onmessage:null,close(){}};this.port1=p1;this.port2={p1};}
 const sw={controller:{postMessage(msg,ports){queueMicrotask(()=>ports[0].p1.onmessage({data:{ready}}))}},async register(){return registration},addEventListener(n,fn){handlers[n]=fn}};
 const window={isSecureContext:true,CPAAppCanReload:()=>safe,location:{reload(){reloads++}},addEventListener(n,fn){handlers[n]=fn}};
 const document={readyState:'complete',querySelector:element};
 const context=vm.createContext({navigator:{onLine:true,serviceWorker:sw},window,document,MessageChannel,setTimeout:()=>0,clearTimeout:()=>{},console});
 vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../docs/pwa.js'),'utf8'),context);
 await new Promise(resolve=>setImmediate(resolve));
 const button=element('#offline-action');assert.equal(button.textContent,'更新新版');
 await button.click();assert.equal(calls.length,0);assert(element('#offline-detail').textContent.includes('请先完成或退出'));
 safe=true;await button.click();assert.equal(calls[0].type,'CPA_APPLY_UPDATE');assert(button.disabled);
 handlers.controllerchange();assert.equal(reloads,1);
 console.log('PASS: user-triggered PWA update waits for quiet study screen, refuses active quiz, applies verified worker update and reloads only requesting tab.');
})().catch(e=>{console.error(e);process.exit(1)})

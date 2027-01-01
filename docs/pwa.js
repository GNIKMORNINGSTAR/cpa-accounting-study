/* PWA readiness reflects a controlled page plus verified cached resources. */
(()=>{
 'use strict';
 let registration=null,ready=false,pendingInstall=null,checking=false,preparing=false,error='',waiting=false,applying=false,newerActive=false;
 const $=s=>document.querySelector(s);
 function paint(){
  const label=$('#offline-label'),button=$('#offline-action'),details=$('#offline-detail');
  if(!label||!button)return;
  const online=navigator.onLine;
  label.textContent=applying?'正在切换新版…':newerActive?'新版已启用':waiting?'新版离线包已下载':ready?(online?'离线包已就绪':'离线学习中'):(preparing?'正在准备离线包…':online?'离线包尚未就绪':'尚无完整离线包');
  label.classList.toggle('ready',ready);
  button.textContent=applying?'更新中…':newerActive?'刷新新版':waiting?'更新新版':pendingInstall?'安装应用':ready?'离线使用说明':'准备离线';
  button.disabled=applying;
  if(details)details.textContent=error||(newerActive?'新版已启用，请在退出当前练习后刷新。':waiting?'新版资源已验证。退出当前练习后点「更新新版」；不需要清理缓存或重输同步码。':'首次联网等待离线包就绪；随后可关闭网页再断网打开。Windows 浏览器菜单可安装应用；iPhone 请用 Safari 分享菜单「添加到主屏幕」，从主屏幕首次打开时联网准备、检查同步。');
 }
 async function status(){
  if(checking)return;
  const sw=navigator.serviceWorker?.controller;
  if(!sw){ready=false;paint();return;}
  checking=true;
  try{
   const result=await new Promise(resolve=>{
    const ch=new MessageChannel();const t=setTimeout(()=>{ch.port1.close();resolve(null)},2500);
    ch.port1.onmessage=e=>{clearTimeout(t);ch.port1.close();resolve(e.data)};
    sw.postMessage({type:'CPA_OFFLINE_STATUS'},[ch.port2]);
   });
   const appVersion=Number(document.querySelector('meta[name=study-build]')?.content?.match(/v(\d+)/)?.[1]||0),workerVersion=Number(String(result?.version||'').match(/-v(\d+)-/)?.[1]||0);
   ready=result?.ready===true&&workerVersion>=appVersion;
   newerActive=ready&&appVersion>0&&workerVersion>appVersion;
   if(ready){preparing=false;error=''}
  }catch{ready=false}finally{checking=false;paint()}
 }
 function watch(reg){
  waiting=!!reg.waiting;paint();
  const observe=worker=>{if(!worker)return;worker.addEventListener('statechange',()=>{
   if(worker.state==='activated'){preparing=false;status();}
   if(worker.state==='installed'&&navigator.serviceWorker.controller){waiting=!!reg.waiting;paint()}
   if(worker.state==='redundant'&&!ready){preparing=false;error='离线包未完整下载，请联网后点「准备离线」重试。';paint()}
  });};
  observe(reg.installing);reg.addEventListener('updatefound',()=>{preparing=true;paint();observe(reg.installing)});
 }
 async function prepare(manual=false){
  if(!('serviceWorker' in navigator)||!window.isSecureContext){preparing=false;error='当前浏览器不支持离线应用，请使用普通的 Chrome、Edge 或 Safari。';paint();return}
  if(!navigator.onLine&&!navigator.serviceWorker.controller){preparing=false;paint();return}
  preparing=!ready;error='';paint();
  try{
   if(!registration){registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});watch(registration)}
   else if(manual&&navigator.onLine){await registration.update();waiting=!!registration.waiting;}
   if(manual&&navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
   await status();
   if(!ready&&!registration.installing&&!registration.waiting){preparing=false;paint()}
  }catch{preparing=false;error='暂未准备好，请在网络正常时再试；学习记录不会被清除。';paint()}
 }
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pendingInstall=e;paint()});
 window.addEventListener('appinstalled',()=>{pendingInstall=null;paint()});
 window.addEventListener('online',()=>{paint();prepare()});
 window.addEventListener('offline',()=>{paint();status()});
 navigator.serviceWorker?.addEventListener('controllerchange',()=>{if(applying){window.location.reload();return}waiting=!!registration?.waiting;status()});
 window.addEventListener('pageshow',()=>status());
 function init(){
  const button=$('#offline-action'),help=$('#offline-help');if(!button)return;
  button.addEventListener('click',async()=>{
   if(applying)return;
   if(newerActive){if(window.CPAAppCanReload&&!window.CPAAppCanReload()){error='请先完成或退出当前学习，再刷新。';if(help)help.hidden=false;paint();return}window.location.reload();return}
   if(waiting){
    if(window.CPAAppCanReload&&!window.CPAAppCanReload()){error='请先完成或退出当前学习，再更新。学习进度会保留。';if(help)help.hidden=false;paint();return}
    if(!registration?.waiting){waiting=false;paint();return}
    applying=true;error='';paint();
    try{registration.waiting.postMessage({type:'CPA_APPLY_UPDATE'});setTimeout(()=>{if(applying){applying=false;error='切换仍在等待；可以关闭所有学习空间窗口再打开，不要清除站点数据。';if(help)help.hidden=false;paint()}},12000)}catch{applying=false;error='无法自动切换，请关闭所有学习空间窗口再打开。';paint()}
    return;
   }
   if(pendingInstall){const p=pendingInstall;pendingInstall=null;try{await p.prompt()}catch{}paint();return}
   if(help)help.hidden=!help.hidden;
   if(!ready)await prepare(true);
  });
  paint();prepare();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

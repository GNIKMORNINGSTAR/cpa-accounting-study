// Only packaged in the bundled clients. Never register a service worker here.
(() => {
 'use strict';
 const pending=new Map();
 let serial=0;
 function reply(id,ok,value){
  const job=pending.get(id);
  if(!job)return;
  clearTimeout(job.timer);pending.delete(id);
  if(ok===true)job.resolve(typeof value==='string'?value:'');
  else job.reject(new Error('系统操作未完成，请检查设备权限或重试'));
 }
 window.StudyNativeReply=reply;
 window.StudyWindows?.onReply(reply);
 function call(op,data={}){
  return new Promise((resolve,reject)=>{
   const id=++serial, message={id,op,...data};
   const timer=setTimeout(()=>reply(id,false),op==='export'?120000:8000);
   pending.set(id,{resolve,reject,timer});
   try{
    if(window.StudyAndroid)window.StudyAndroid.postMessage(JSON.stringify(message));
    else if(window.StudyWindows)window.StudyWindows.postMessage(message);
    else if(window.webkit?.messageHandlers?.study)window.webkit.messageHandlers.study.postMessage(message);
    else reply(id,false);
   }catch{reply(id,false)}
  });
 }
 // The sync engine receives an explicit vault even when native storage is unavailable.
 // Never retry with Web Storage, and never pass a credential to the console.
 const vault={
  load:()=>call('load'),
  save:value=>call('save',{value}),
  clear:()=>call('clear')
 };
 async function exportFile(name,bytes){
  const chunks=[];
  for(let i=0;i<bytes.length;i+=24576)
   chunks.push(btoa(String.fromCharCode(...bytes.subarray(i,i+24576))));
  await call('export',{name:name.replace(/[\\/:*?"<>|]/g,'-'),base64:chunks.join('')});
 }
 window.StudyHost=Object.freeze({vault,exportFile});
 document.addEventListener('click',event=>{
  const a=event.target.closest('a[href]');
  if(!a||a.getAttribute('href').startsWith('#'))return;
  event.preventDefault();
  if(a.protocol==='https:')call('open',{value:a.href}).catch(()=>toast('未能打开外部浏览器'));
 },true);
 window.StudyNativeBack=()=>{
  if(document.activeElement?.matches('input,textarea,select')){document.activeElement.blur();return true}
  if(typeof D==='undefined'||!D)return false;
  if(menuOpen){menuOpen=null;renderTop();return true}
  if(cur){if(saveDraft()){cur=null;render()}return true}
  if(tab==='course'&&courseSub){goCourse(null);return true}
  if(tab!=='home'){go('home');return true}
  return false;
 };
 const label=document.querySelector('#offline-label');
 label.textContent='已内置离线课程';
 label.classList.add('ready');
 const action=document.querySelector('#offline-action');
 action.textContent='更新说明';
 action.onclick=()=>toast('通过同一来源安装新版。请勿卸载或清除应用数据。');
})();

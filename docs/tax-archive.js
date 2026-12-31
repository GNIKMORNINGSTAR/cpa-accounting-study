(function(root){
'use strict';
const STORE='cpa-tax-private-archive-v1',FORMAT='cpa-tax-archive-v1';
function validate(p){
 if(!p||p.format!==FORMAT||!Array.isArray(p.questions)||p.questions.length>5000)throw Error('不是受支持的税法历史导入包');
 const ids=new Set();
 for(const q of p.questions){
  if(!q||!/^tax-hist-[a-z0-9-]+$/.test(q.id)||ids.has(q.id)||typeof q.stem!=='string'||!q.stem.length||q.stem.length>100000||!Array.isArray(q.options)||q.options.length>12||!q.options.every(o=>typeof o==='string')||typeof q.explanation!=='string'||typeof q.standardAnswer!=='string'||typeof q.chapter!=='string'||typeof q.policyNote!=='string'||q.gradable!==false)throw Error('历史包题目格式有误；本机旧包保留');
  ids.add(q.id);
 }
 return p.questions;
}
function read(){try{const raw=localStorage.getItem(STORE);return raw?validate(JSON.parse(raw)):[]}catch{return []}}
function importPack(raw){
 if(raw.length>8*1024*1024)throw Error('导入文件超过 8MB');
 const incoming=validate(JSON.parse(raw)),existing=read(),map=new Map(existing.map(q=>[q.id,q]));
 for(const q of incoming){const old=map.get(q.id);if(old&&JSON.stringify(old)!==JSON.stringify(q))throw Error('历史题编号冲突；未覆盖原数据');map.set(q.id,q)}
 localStorage.setItem(STORE,JSON.stringify({format:FORMAT,questions:[...map.values()]}));
 return {total:map.size,added:map.size-existing.length};
}
root.CPATaxArchive=Object.freeze({read,importPack,validate});
})(globalThis);

/* ACCA content adapter. All new original exercise IDs and original legacy FR/FM IDs preserved. */
(function(root){
'use strict';
const subjects=[['BT','商业与技术'],['MA','管理会计'],['FA','财务会计'],['LW','公司法与商法（ENG）'],['PM','业绩管理'],['TX','税务（UK）'],['FR','财务报告'],['AA','审计与鉴证'],['FM','财务管理'],['SBL','战略商业领袖'],['SBR','战略商业报告'],['AFM','高级财务管理'],['APM','高级业绩管理'],['ATX','高级税务（UK）'],['AAA','高级审计与鉴证'],['SDS','数据科学专业（改革预习）']];
const codes=new Set(subjects.map(x=>x[0]));
const code=s=>String(s||'').replace(/^ACCA /,'').split(' ')[0].toUpperCase();
const label=c=>subjects.find(x=>x[0]===c)?.join(' ')||'FR 财务报告';
const official=c=>'https://www.accaglobal.com/gb/en/student/exam-support-resources.html';
function convert(q,sources){
 if(!q||typeof q.id!=='string'||!codes.has(q.code)||!q.stem||!q.answer||!Array.isArray(q.steps))throw Error('ACCA题目格式无效');
 const options=q.options||[],indexes=q.answerIndexes||[];
 if(options.length&&(!Array.isArray(options)||indexes.length!==1||!Number.isInteger(indexes[0])||indexes[0]<0||indexes[0]>=options.length))throw Error('ACCA题目选项格式无效');
 const sourceLinks=(q.refs||[]).map(k=>sources?.[k]).filter(x=>Array.isArray(x)&&/^https:\/\/(?:[a-z0-9-]+\.)*accaglobal\.com\//.test(x[1])).map(x=>({title:x[0],url:x[1]}));
 const table=q.table?.length?'\n\n'+q.table.map(row=>row.join(' ｜ ')).join('\n'):'';
 const batch=q.batch==='同考点变式'?'参数化变式':q.batch==='高阶综合挑战'?'独立高阶综合':'独立原创案例';
 const caution=['TX','ATX','LW'].includes(q.code)?'\n【适用口径】按题设法域与假设作答；考试以相应考季官方大纲及税法版本为准。':q.code==='SDS'?'\n【2027改革预习】非现行考试科目，不代表官方题型或完整大纲。':'';
 const explanation=['【解题步骤】\n'+q.steps.map((x,i)=>(i+1)+'. '+x).join('\n'),q.why?'【原理】'+q.why:'',q.trap?'【易错点】'+q.trap:'',q.terms?'【术语】'+q.terms:'',caution].filter(Boolean).join('\n\n');
 return {id:q.id,chapter:'ACCA '+q.code,topic:q.category+' · '+q.title,category:q.category,stem:q.stem+table+'\n\n'+q.ask,type:options.length?'single':'comprehensive',difficulty:q.batch==='高阶综合挑战'?3:2,options,answerIndexes:indexes,standardAnswer:q.answer,explanation,questionKind:batch,family:q.family||null,marks:q.marks||null,kpId:'',sourceLinks};
}
function install(data,pack){
 if(pack?.format!=='acca-original-study-kit-v4'||!Array.isArray(pack.questions)||pack.questions.length!==5040)throw Error('ACCA题库不完整');
 const extra=pack.questions.map(q=>convert(q,pack.sources)),existing=data.accaQuestions||[],seen=new Set(existing.map(q=>q.id));
 for(const q of extra){if(seen.has(q.id))throw Error('ACCA题号冲突');seen.add(q.id)}
 if(extra.reduce((n,q)=>n+(q.questionKind==='参数化变式'),0)!==4898)throw Error('ACCA题族计数不一致');
 data.accaQuestions=[...existing,...extra];data.accaPackMeta={count:extra.length,independent:142,variants:4898,links:pack.links||{},transition:pack.transition||{},note:pack.note};
 return data;
}
async function decode(encoded){
 if(typeof encoded!=='string'||!encoded.length||typeof DecompressionStream!=='function')throw Error('浏览器暂不支持全科题库解包');
 const bytes=Uint8Array.from(atob(encoded),x=>x.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 return JSON.parse(await new Response(stream).text());
}
const api={subjects,codes,code,label,convert,install,decode,official};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CPAAcca=api;
})(typeof window!=='undefined'?window:globalThis);

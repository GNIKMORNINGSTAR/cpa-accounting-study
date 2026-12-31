/* Offline CPA curated followups: no third-party dependency, no account data, no storage.
 * This is a deterministic ranking of verified curated answer cards, not an AI that predicts user intent.
 * Pass original CPA question array (or Map), independent followup bundle, selectedIndexes or chosenIndex.
 */
(function(root){
'use strict';
function norm(s){return String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');}
function chapnum(s){const m=String(s??'').match(/^第(\d+)章/);return m?Number(m[1]):null;}
function contextFor(questions,request={}){
 const exam=String(request.exam??'cpa').toLowerCase();
 if(!['cpa','accounting'].includes(exam)) return null;
 const qid=request.questionId;
 if(typeof qid==='string'&&qid.toLowerCase().startsWith('acca-')) return null;
 const bank=questions instanceof Map?questions:new Map((questions||[]).map(q=>[q.id,q]));
 const q=bank.get(qid);
 let chapter,kp,topic,stem,wrong;
 if(q){
  chapter=chapnum(q.chapter);kp=q.kpId||'';topic=q.topic||'';stem=q.stem||'';
  const idxs=Array.isArray(request.selectedIndexes)?[...request.selectedIndexes]:[];
  if(Number.isInteger(request.chosenIndex))idxs.push(request.chosenIndex);
  wrong=[...new Set(idxs.filter(Number.isInteger))].sort((a,b)=>a-b).filter(i=>i>=0&&i<(q.options||[]).length&&!(q.answerIndexes||[]).includes(i)).map(i=>q.options[i]).join(' ');
 }else{
  chapter=Number.isInteger(request.chapterNo)?request.chapterNo:chapnum(request.chapter);
  kp=request.kpId||'';topic=request.topic||'';stem=request.stem||'';wrong=request.wrongOptionText||'';
  const combined=norm([stem,topic,wrong,request.query||''].join(' '));
  if(!chapter){
   if(['政府会计','政府单位','事业单位','政府投资准则','政府财务报告','公共受托责任'].some(w=>combined.includes(norm(w))))chapter=30;
   else if(['企业长投','企业长期股权投资','企业母公司','联营企业','合营企业'].some(w=>combined.includes(norm(w))))chapter=6;
  }
  if(!chapter)return null;
 }
 return {questionId:q?q.id:null,matchedQuestion:Boolean(q),chapterNo:chapter,kpId:kp,scope:chapter===30?'government':'enterprise',stem,topic,wrong,query:request.query||''};
}
function features(c,ctx){
 const stem=norm([ctx.stem,ctx.topic,ctx.query].join(' ')),wrong=norm(ctx.wrong);
 const direct=c.questionIds.includes(ctx.questionId),samekp=Boolean(ctx.kpId&&c.kpIds.includes(ctx.kpId));
 const keys=c.keywords.map(norm).filter(Boolean);
 const shits=keys.filter(k=>stem.includes(k)),whits=keys.filter(k=>wrong.includes(k));
 const specific=(c.wrongTriggers||[]).filter(k=>wrong.includes(norm(k)));
 const st=shits.reduce((a,k)=>a+Math.min(12,[...k].length*2),0);
 const wr=whits.reduce((a,k)=>a+Math.min(18,[...k].length*3),0);
 return {direct,samekp,shits,whits,specific,
  x:[Number(samekp),Math.min(shits.length/5,1),Math.min(whits.length/4,1),Math.min(st/48,1),Math.min(wr/48,1),Number(specific.length>0)]};
}
function neural(x,model=root.CPAFollowupModel){
 if(!model||model.inputs!==x.length)return .5;
 const h=model.w1.map((row,i)=>Math.max(0,model.b1[i]+row.reduce((a,w,j)=>a+w*x[j],0)));
 const z=model.b2+model.w2.reduce((a,w,j)=>a+w*h[j],0);
 return 1/(1+Math.exp(-Math.max(-30,Math.min(30,z))));
}
function rank(bundle,questions,request={},limit=3){
 const ctx=contextFor(questions,request);if(!ctx)return [];
 const stem=norm([ctx.stem,ctx.topic,ctx.query].join(' ')),wrong=norm(ctx.wrong),matches=[];
 for(const c of bundle.cards||[]){
  if(c.scope!==ctx.scope||c.chapterNo!==ctx.chapterNo)continue;
  const f=features(c,ctx),{direct,samekp,shits,whits,specific}=f;
  if(c.requiredAny?.length&&!direct&&!c.requiredAny.some(k=>stem.includes(norm(k))||wrong.includes(norm(k))))continue;
  if(!direct&&!samekp&&!shits.length&&!whits.length&&!specific.length)continue;
  const base=(direct?100:0)+(samekp?24:0)+shits.reduce((a,k)=>a+Math.min(12,[...k].length*2),0)+whits.reduce((a,k)=>a+Math.min(18,[...k].length*3),0)+(specific.length?45:0);
  if(base<12)continue;
  // Neural ranking only reranks already-curated, scope-checked candidates; never generates answers.
  const nn=neural(f.x),score=base+16*nn;
  const reasons=[];
  if(specific.length)reasons.push('当前错选项对应的概念误解');
  if(direct)reasons.push('关联到原题');
  if(samekp)reasons.push('同知识点');
  if(whits.length)reasons.push('命中错选项：'+whits.join('/'));
  if(shits.length)reasons.push('题干/追问命中：'+shits.join('/'));
  matches.push({id:c.id,score,reasons,nn});
 }
 matches.sort((a,b)=>b.score-a.score||(a.id<b.id?-1:a.id>b.id?1:0));
 return matches.slice(0,Math.max(0,Math.min(10,limit)));
}
function answers(bundle,questions,request={},limit=3){
 const byId=new Map((bundle.cards||[]).map(c=>[c.id,c]));
 return rank(bundle,questions,request,limit).map(r=>({...byId.get(r.id),relevance:{score:r.score,reasons:r.reasons},
 references:byId.get(r.id).sourceRefs.map(ref=>({...bundle.sources[ref.sourceId],loc:ref.loc}))}));
}
root.CPACuratedFollowups=Object.freeze({contextFor,features,neural,rank,answers});
})(typeof globalThis!=='undefined'?globalThis:window);

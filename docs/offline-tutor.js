/* Local retrieval and progressive reading over existing CPA content. */
(function(root){
'use strict';
const validId = /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,100}$/;
const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const nonempty = value => typeof value === 'string' && value.trim();
const list = values => (values || []).filter(nonempty);
const typeNames = {point:'考点与例题',lesson:'分节讲义',note:'开源笔记',question:'题库原题',card:'记忆卡',followup:'原有追问'};
const prompts = {
 'acc03-q3':'先圈出设备的使用部门和支出的性质，分别判断是否形成固定资产、是否由产品受益。',
 'je-03-07':'先识别设备的使用部门，再区分维持正常运行与改善未来效益。',
 'cpa-audit-q-dot2-direction-01':'圈出未入账的交易。比较两种抽样起点各自能看见哪些记录。',
 'cpa-audit-q-assertions-1':'先判断可能错报的是已经记录的交易，还是本应记录却没有记录的交易。',
 'cpa-audit-lesson-dot2-direction':'面对一笔未记账的年末交付和一笔未交付却入账的销售，分别先查哪类记录？'
};

// Preferred sources for a small set of reviewed question phrasings. A match still
// requires the current subject and source, and is checked before displaying it.
const examples = {
 'cpa-accounting':[
  {query:'长投为什么用权益法', forms:['长投为什么用权益法','长投为何采用权益法','长期股权投资为什么用权益法','长期股权投资为什么采用权益法'],key:'point:kp06-3'},
  {query:'车间设备日常修理费为什么计管理费用', forms:['车间设备日常修理费为什么计管理费用','车间设备日常维修为什么计管理费用','生产车间设备日常修理费计入什么科目'],key:'question:acc03-q3'}
 ],
 'cpa-audit':[
  {query:'审计完整性与发生如何区别', forms:['审计完整性与发生如何区别','完整性与发生如何区别','发生和完整性怎么区分','审计发生与完整性如何区分'],key:'lesson:cpa-audit-lesson-dot2-direction'}
 ]
};

function paragraphs(text){
 return String(text || '').split(/\n+/).map(line=>line.trim()).filter(Boolean);
}
function marked(text, pattern){
 return paragraphs(text).filter(line=>pattern.test(line));
}
function createIndex({scope,points=[],lessons=[],questions=[],cards=[],notes=[],cases={},depth,followups=[]}){
 const entries = new Map();
 const known = new Map(points.map(point=>[point.id,point]));
 function add(kind,id,chapter,title,kpIds,fields,terms=[],target={kind,id}){
  const key = kind+':'+id;
  if(!validId.test(id) || !nonempty(title) || entries.has(key))return;
  const refs = [...new Set(kpIds)].filter(ref=>known.get(ref)?.chapter===chapter);
  if(!refs.length)return;
  const words = list([title,...terms]).map(normalize).filter(Boolean);
  const body = list(Object.values(fields).flat()).map(normalize).join(' ').slice(0,16000);
  entries.set(key,{key,kind,id,scope,chapter,title,kpIds:refs,fields,target,words,body});
 }
 for(const p of points){
  const example=cases[p.id], deep=depth?.(p.id);
  add('point',p.id,p.chapter,p.title||p.name,[p.id],{
   prompt:deep?.example?.scenario || example?.scenario,
   rule:list([deep?.concept,example?.rule,p.summary||p.body]),
   steps:list([deep?.example?.scenario,...(deep?.example?.steps||[]),example?.scenario,example?.solution]),
   trap:list([deep?.boundary,example?.trap,p.extension])
  },p.keywords);
 }
 for(const l of lessons){
  const refs=l.concepts.map(c=>c.id);
  const title=l.title;
  add('lesson',l.id,l.chapter,title,refs,{
   prompt:hint(l.id),
   rule:list(l.keyPoints?.length?l.keyPoints:l.concepts.map(c=>c.body)),
   steps:list([l.worked,...marked(l.body,/^【(?:原创综合案例|判断表|案例|实务)/)]),
   trap:list([l.trap,...marked(l.body,/^【(?:常见误区|易错)/)]),
   excerpt:l.body
  },l.concepts.map(c=>c.name));
 }
 for(const q of questions){
  const p=known.get(q.kpId);
  add('question',q.id,q.chapter,q.topic||p?.title||q.id,[q.kpId],{
   rule:list(marked(q.explanation,/^【(?:正确答案|为什么|准则依据|政策演变)】/)),
   steps:list(marked(q.explanation,/^【(?:具体案例|解题步骤|计算过程)】/)),
   trap:list(marked(q.explanation,/^【(?:逐项辨析|易错[^】]*)】/)),
   excerpt:q.explanation||q.standardAnswer
  },[q.stem,...(p?.keywords||[])]);
 }
 for(const card of cards){
  add('card',card.key,card.topic,card.front,[card.kpId],{
   rule:list([card.back]),
   steps:list([card.detail?.[1]]),
   trap:list([card.detail?.[2]])
  },[known.get(card.kpId)?.title]);
 }
 // Use the chapter's first existing point as a stable destination for the original note.
 for(const note of notes){
  const point=points.find(p=>p.chapter===note.chapter);
  if(!point || !nonempty(note.layers?.basic))continue;
  add('note',point.id,note.chapter,note.chapter+' · 开源基础讲义',[point.id],{
   excerpt:note.layers.basic
  },[],{kind:'note',id:point.id});
 }
 for(const f of followups){
  const point=known.get(f.kpIds[0]);
  if(!point)continue;
  add('followup',f.id,point.chapter,f.question,f.kpIds,{
   rule:list([f.answer,f.why]),steps:list([f.example]),trap:list([f.trap])
  },f.keywords,{kind:'point',id:point.id});
 }
 return entries;
}

function queryTerms(raw){
 const value=String(raw ?? '').slice(0,180).normalize('NFKC').toLowerCase()
  .replace(/长期股权投资|长投/g,'长期股权投资')
  .replace(/维修|修理/g,'修理')
  .replace(/为什么|怎么区分|如何区别|怎么|如何|是什么|有什么区别|请问|解释一下|请解释|和|与|的/g,' ');
 return value.split(/[^\p{L}\p{N}]+/u).map(normalize).filter(term=>term.length>=2);
}
function grams(term){
 return [...new Set(Array.from({length:Math.max(0,term.length-1)},(_,i)=>term.slice(i,i+2)))];
}
function search(index,scope,raw,{limit=6,reuseFollowups=[]}={}){
 const strict=normalize(String(raw ?? '').slice(0,180));
 const external=Object.entries(examples).some(([other,items])=>other!==scope &&
  items.some(item=>item.forms.some(form=>normalize(form)===strict)));
 if(external)return [];
 const terms=queryTerms(raw);
 if(strict.length<2 || (!terms.length && !validId.test(strict)))return [];
 const reviewed=examples[scope]?.find(item=>item.forms.some(form=>normalize(form)===strict));
 const hits=[];
 for(const item of index.values()){
  if(item.scope!==scope)continue;
  const direct=strict===normalize(item.id) || item.kpIds.some(id=>strict===normalize(id));
  const selected=reviewed?.key===item.key;
  const metadata=item.words.join(' ').replaceAll('维修','修理');
  const full=metadata+' '+item.body.replaceAll('维修','修理');
  let score=0;
  if(!direct && !selected){
   if(!terms.length)continue;
   for(const term of terms){
    if(metadata.includes(term)){score+=10+Math.min(16,term.length*2);continue}
    if(full.includes(term)){score+=7;continue}
    const parts=grams(term);
    const matches=parts.filter(part=>full.includes(part)).length;
    if(term.length<4 || matches/parts.length<0.72){score=0;break}
    // Related character pairs must also occur together in at least one passage.
    if(!full.split(' ').some(passage=>parts.filter(part=>passage.includes(part)).length/parts.length>=0.60)){
     score=0;break;
    }
    score+=matches;
   }
   if(!score)continue;
  }
  const rerank=reuseFollowups.indexOf(item.id);
  score+=selected?200:direct?(strict===normalize(item.id)?120:65):0;
  score+=({point:6,lesson:6,note:0,question:2,card:1,followup:4})[item.kind];
  if(rerank>=0)score+=Math.max(1,4-rerank);
  hits.push({item,score});
 }
 const fingerprints=new Set();
 return hits.sort((a,b)=>b.score-a.score || (a.item.key<b.item.key?-1:1)).filter(({item})=>{
  // Preserve distinct lesson stages but show each repeated question only once.
  const fingerprint=item.kind==='question'?'question:'+(item.words[1]||item.body):item.kind+':'+normalize(item.title)+':'+item.body;
  if(fingerprints.has(fingerprint))return false;
  fingerprints.add(fingerprint);
  return true;
 }).slice(0,limit).map(hit=>hit.item);
}

function snippet(item,query){
 const parts=paragraphs(item.fields.excerpt);
 const terms=queryTerms(query);
 const matching=parts.filter(line=>terms.some(term=>normalize(line).replaceAll('维修','修理').includes(term)));
 const excerpt=item.kind==='note'?(matching[0]||''):item.fields.rule?.[0]||matching[0]||parts[0]||'';
 return excerpt.length>175?excerpt.slice(0,175)+'…':excerpt;
}
function hint(id){
 return Object.hasOwn(prompts,id)?prompts[id]:'';
}
function path(item,{questions,cards,done={},memory={},wrong={},today}){
 const kpIds=new Set(item.kpIds);
 const scopedQuestions=[...new Map(questions.filter(q=>kpIds.has(q.kpId)).map(q=>[q.id,q])).values()];
 const scopedCards=[...new Map(cards.filter(c=>kpIds.has(c.kpId)).map(c=>[c.key,c])).values()];
 const dueCards=scopedCards.filter(c=>memory[c.key]?.due && memory[c.key].due<=today);
 const missedQuestions=scopedQuestions.filter(q=>Object.hasOwn(wrong,q.id));
 const unanswered=scopedQuestions.find(q=>!Object.hasOwn(done,q.id));
 return {
  next:missedQuestions.length?'重练一道错题':dueCards.length?'复习到期卡片':unanswered?'做一道未答练习':'回看原资料',
  answered:scopedQuestions.filter(q=>Object.hasOwn(done,q.id)).length,
  questions:scopedQuestions.length,
  missed:missedQuestions.length,
  cards:scopedCards.length,
  reviewed:scopedCards.filter(c=>memory[c.key]?.reps>0).length,
  due:dueCards.length
 };
}

function stages(item,{prompt='',related=[]}={}){
 const {rule=[],steps=[],trap=[],excerpt}=item.fields;
 const groups=[];
 if(prompt || item.fields.prompt)groups.push({title:'先想一想',text:[prompt || item.fields.prompt]});
 if(rule.length)groups.push({title:'关键条件与原因',text:rule});
 if(steps.length || trap.length || (excerpt && item.kind!=='note')){
  groups.push({title:'案例、步骤与易错点',text:[...steps,...trap,...(steps.length||trap.length?[]:paragraphs(excerpt))]});
 }
 if(related.length)groups.push({title:'相关练习',text:[],related});
 return groups;
}
const api=Object.freeze({createIndex,search,snippet,hint,path,stages,examples,typeNames});
root.CPAOfflineTutor=api;
if(typeof module!=='undefined')module.exports=api;
})(globalThis);

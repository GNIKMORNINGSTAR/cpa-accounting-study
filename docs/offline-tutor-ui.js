/* Uses the app's existing scope, destinations and practice actions. */
(function(root){
'use strict';
const tutor=root.CPAOfflineTutor;
const make=(tag,text,className)=>{
 const node=document.createElement(tag);
 if(text)node.textContent=text;
 if(className)node.className=className;
 return node;
};
function button(text,act,className='btn ghost'){
 const node=make('button',text,className);
 node.type='button';
 node.addEventListener('click',act);
 return node;
}
function sourceLine(item){
 return tutor.typeNames[item.kind]+' · '+item.id+' · '+item.chapter;
}
function evidence(item,context){
 const counts=tutor.path(item,context.progress());
 const paragraph=make('p','同考点 · 已答 '+counts.answered+'/'+counts.questions+' 题 · 错题 '+counts.missed+
  ' 道 · 已评分 '+counts.reviewed+'/'+counts.cards+' 张 · 到期 '+counts.due+' 张。下一步：'+counts.next,'tutor-evidence');
 return paragraph;
}
function guide(host,item,context){
 const history=make('div',null,'tutor-stages');
 const steps=tutor.stages(item,context.guide(item));
 const next=button('',()=>{
  const step=steps.shift();
  if(!step)return;
  const panel=make('section',null,'tutor-step');
  const heading=make('h4',step.title);
  heading.tabIndex=-1;
  panel.append(heading);
  for(const paragraph of new Set(step.text))panel.append(make('p',paragraph));
  for(const exercise of step.related||[]){
   panel.append(make('p',exercise.reason+' · '+exercise.id,'tutor-meta'));
   panel.append(make('p',exercise.stem));
  }
  if(step.related)panel.append(button(context.practiceLabel||'开始相关练习',()=>context.practice(item,step.related),'btn'));
  history.append(panel);
  heading.focus();
  if(steps.length)next.textContent=steps[0].title+' ›';
  else next.remove();
 });
 host.append(make('p',sourceLine(item),'tutor-meta'),evidence(item,context),history);
 if(steps.length){
  next.textContent=steps[0].title+' ›';
  host.append(next);
 }
 host.append(button(context.sourceLabel(item),()=>context.source(item),'tutor-source'));
}

function open(context,starter){
 const dialog=make('dialog',null,'offline-tutor');
 dialog.setAttribute('aria-labelledby','tutor-title');
 const top=make('div',null,'tutor-top');
 const title=make('h2','离线学习导师');
 title.id='tutor-title';
 const close=button('关闭',()=>dialog.close());
 close.autofocus=true;
 top.append(title,close);
 const body=make('div',null,'tutor-body');
 dialog.append(top,body);
 const renderGuide=item=>{
  body.replaceChildren();
  if(!context.onlyGuide)body.append(button('‹ 返回检索',renderSearch,'tutor-source'));
  const heading=make('h3',item.title);
  heading.tabIndex=-1;
  body.append(heading);
  guide(body,item,{
   ...context,
   source:entry=>{dialog.close();context.source(entry)},
   practice:(entry,related)=>context.practice(entry,related,()=>dialog.close())
  });
  if(dialog.open)heading.focus();
 };
 let query='';
 function renderSearch(){
  body.replaceChildren();
  const label=make('label',context.subject+' · 搜索课程资料');
  label.htmlFor='tutor-query';
  const form=make('form',null,'tutor-form');
  const input=make('input');
  input.id='tutor-query';
  input.type='search';
  input.maxLength=180;
  input.autocomplete='off';
  input.enterKeyHint='search';
  input.placeholder='输入疑问、术语或资料 ID';
  input.value=query;
  const submit=make('button','查找','btn');
  submit.type='submit';
  form.append(input,submit);
  const samples=make('div',null,'tutor-samples');
  const status=make('p',null,'tutor-meta');
  status.setAttribute('role','status');
  const results=make('div',null,'tutor-results');
  const run=()=>{
   query=input.value.trim();
   const hits=context.search(query);
   results.replaceChildren();
   status.textContent=!query?'输入关键词即可离线查找。':hits.length?
    '展示 '+hits.length+' 项资料 · 摘录需结合原文条件':'本科资料未找到明确匹配。可换术语或直接输入资料 ID。';
   for(const item of hits){
    const card=make('article',null,'tutor-result');
    const heading=make('h3',item.title);
    card.append(heading,make('p',sourceLine(item),'tutor-meta'));
    if(item.kind==='note')card.append(make('p','原笔记 · '+context.noteCredit,'tutor-meta'));
    const excerpt=tutor.snippet(item,query);
    if(excerpt)card.append(make('p',excerpt));
    if(item.kind!=='note')card.append(button('查看学习步骤',()=>renderGuide(item),'tutor-source'));
    card.append(button(context.sourceLabel(item),()=>{dialog.close();context.source(item)},'tutor-source'));
    results.append(card);
   }
  };
  form.addEventListener('submit',event=>{event.preventDefault();run()});
  for(const sample of tutor.examples[context.scope]||[]){
   samples.append(button(sample.query,()=>{input.value=sample.query;run()},'tutor-sample'));
  }
  body.append(make('p','从本科现有材料检索，离线显示来源摘录。','tutor-meta'),label,form,samples,status,results);
  if(context.initial && !query)body.insertBefore(button('学习本节 · '+context.initial.title,()=>renderGuide(context.initial)),status);
  run();
  if(dialog.open){label.tabIndex=-1;label.focus()}
 }
 dialog.addEventListener('keydown',event=>{
  if(event.key==='Escape'){event.preventDefault();dialog.close()}
 });
 dialog.addEventListener('close',()=>{dialog.remove();if(starter?.isConnected)starter.focus({preventScroll:true})},{once:true});
 if(context.onlyGuide && context.initial)renderGuide(context.initial);
 else renderSearch();
 document.body.append(dialog);
 dialog.showModal();
}
root.CPAOfflineTutorUI=Object.freeze({open,guide});
})(globalThis);

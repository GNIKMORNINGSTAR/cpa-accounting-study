// Local-only regression packs. Every lecture supplements a shipped knowledge point.
const labels={accounting:'会计',...CPAExtra.labels};
function supplement(subject){
 const bank=subject==='accounting'?require('../../docs/data.json'):CPAExtra.bank(labels[subject],CPATaxData);
 const kp=bank.knowledgePoints[0],name=kp.title||kp.name,chapter=kp.chapter;
 const prefix='cpa-'+subject+'-',title=labels[subject]+'补充讲义',id=prefix+'lesson-supplement';
 const [ref,url,date]=CPAMuseAudit.lessons[0].references[0];
 const lesson={id,title,chapter,muse:true,body:'补充内容 '+name,keyPoints:[name],
  concepts:[{id:kp.id,name,body:kp.summary}],references:[[ref,url,date]]};
 const questions=[1,2].map(i=>({id:prefix+'q-supplement-'+i,subject,chapter,kpId:kp.id,lessonId:id,
  type:'single',difficulty:1,topic:title,stem:title+'例题'+i+' 请选择本节考点。',options:[name,'其他考点'],
  answerIndexes:[0],standardAnswer:'A. '+name,explanation:kp.summary,sourceLinks:[{title:ref,url}]}));
 const card={key:prefix+'card-supplement',topic:chapter,kpId:kp.id,cardType:'knowledge',front:title+'复习',back:name};
 const cloze={...card,key:card.key+'-fill',cardType:'cloze',front:title+'所属科目【___】，主题【___】。',back:labels[subject]+'；'+name};
 return {subject,batch:101,origin:'b'.repeat(40),sources:[ref],chapters:[chapter],knowledgePoints:[],lessons:[lesson],questions,cards:[card,cloze]};
}
module.exports={supplement,labels};

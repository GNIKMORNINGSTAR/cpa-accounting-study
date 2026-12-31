const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../docs');
require(root+'/followup-cards.js');require(root+'/followup-rank.js');
const Q=JSON.parse(fs.readFileSync(root+'/data.json')).questions, cards=globalThis.CPAFollowupCards.cards,R=globalThis.CPACuratedFollowups,pairs=[];
for(const q of Q){
 const stemCtx=R.contextFor(Q,{questionId:q.id});
 if(!stemCtx)continue;
 const scopeCards=cards.filter(c=>c.scope===stemCtx.scope&&c.chapterNo===stemCtx.chapterNo);
 for(const c of scopeCards){const f=R.features(c,stemCtx);pairs.push({qid:q.id,cid:c.id,x:f.x,y:Number(f.direct)});}
 for(let i=0;i<(q.options||[]).length;i++){
  if(q.answerIndexes.includes(i))continue;
  const ctx=R.contextFor(Q,{questionId:q.id,selectedIndexes:[i]});
  for(const c of scopeCards){const f=R.features(c,ctx);
   pairs.push({qid:q.id,cid:c.id,x:f.x,y:Number(f.direct||f.specific.length>0)});
  }
 }
}
console.log(JSON.stringify(pairs));

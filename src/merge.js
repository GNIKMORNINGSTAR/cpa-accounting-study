// 双向同步合并规则（与 Muse 空间侧完全一致）
// attempts/reviewEvents 只增不改按 uid 去重；wrong/cards/chapters/lessonProgress
// 以 updatedAt 较新为准（cards 的 reps 取较大者防回退）；sessions 按 uid、
// seconds 取最大值。禁止删除对方数据，禁止重复计数。
export function emptyDoc(){return {version:1,updatedAt:0,attempts:[],wrong:[],cards:[],sessions:[],chapters:[],lessonProgress:[],reviewEvents:[],quizDraft:null};}
function byKey(list,key){const m=new Map();for(const x of list||[]){if(x&&x[key]!=null)m.set(String(x[key]),x);}return m;}
export function mergeDoc(a,b){
  a=a||emptyDoc(); b=b||emptyDoc();
  const out=emptyDoc();
  const union=(la,lb)=>{const m=byKey(la,'uid');for(const x of lb||[]){if(x&&x.uid!=null&&!m.has(String(x.uid)))m.set(String(x.uid),x);}return [...m.values()];};
  out.attempts=union(a.attempts,b.attempts).sort((x,y)=>(x.ts||0)-(y.ts||0));
  out.reviewEvents=union(a.reviewEvents,b.reviewEvents).sort((x,y)=>(x.ts||0)-(y.ts||0));
  const newer=(la,lb,key,fix)=>{const m=byKey(la,key);for(const x of lb||[]){if(!x||x[key]==null)continue;const k=String(x[key]);const cur=m.get(k);
    if(!cur||(x.updatedAt||0)>=(cur.updatedAt||0)){m.set(k,fix?fix(cur,x):x);}else if(fix){m.set(k,fix(x,cur));}}return [...m.values()];};
  out.wrong=newer(a.wrong,b.wrong,'uid');
  out.cards=newer(a.cards,b.cards,'key',(oldC,newC)=>oldC?{...newC,reps:Math.max(oldC.reps||0,newC.reps||0),lapses:Math.max(oldC.lapses||0,newC.lapses||0)}:newC);
  out.chapters=newer(a.chapters,b.chapters,'title');
  out.lessonProgress=newer(a.lessonProgress,b.lessonProgress,'lessonId');
  const sm=byKey(a.sessions,'uid');
  for(const x of b.sessions||[]){if(!x||x.uid==null)continue;const k=String(x.uid);const cur=sm.get(k);
    if(!cur)sm.set(k,x);else sm.set(k,{...((x.updatedAt||0)>=(cur.updatedAt||0)?x:cur),seconds:Math.max(cur.seconds||0,x.seconds||0)});}
  out.sessions=[...sm.values()].sort((x,y)=>(x.startedAt||0)-(y.startedAt||0));
  const da=a.quizDraft,db2=b.quizDraft; out.quizDraft=!da?db2||null:!db2?da:((db2.updatedAt||0)>=(da.updatedAt||0)?db2:da);
  out.updatedAt=Math.max(a.updatedAt||0,b.updatedAt||0,Date.now());
  return out;
}
export function docCounts(d){d=d||emptyDoc();return {attempts:(d.attempts||[]).length,wrong:(d.wrong||[]).length,cards:(d.cards||[]).length,sessions:(d.sessions||[]).length,totalSeconds:(d.sessions||[]).reduce((s,x)=>s+(x.seconds||0),0)};}

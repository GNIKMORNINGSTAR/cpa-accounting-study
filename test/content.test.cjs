const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFileSync}=require('node:child_process');
const {validate,check}=require('../scripts/content.cjs');
const sample=CPAMuseAudit;
function fixture(subject){
 const prefix='cpa-'+subject+'-',chapter='第1章 总论';
 const id=subject==='accounting'?'kp01-99':prefix+'kp-test';
 const point={...sample.knowledgePoints[0],id,chapter,subject};
 const lesson={...sample.lessons[0],chapter,id:prefix+'lesson-test',concepts:[{id,name:point.title,body:point.summary}]};
 const question={...sample.questions[0],id:prefix+'q-test',subject,chapter,kpId:id,lessonId:lesson.id,stem:subject+' 校验样题'};
 const card={...sample.cards[0],topic:chapter,key:prefix+'card-test',kpId:id};
 return {subject,batch:2,origin:'a'.repeat(40),sources:['中注协'],chapters:[chapter],lessons:[lesson],knowledgePoints:[point],questions:[question],cards:[card]};
}
const packs=['accounting',...CPAExtra.order].map(fixture);
check(packs);
for(const p of packs){
 const data=structuredClone(require('../docs/data.json')),cases={};
 CPAExtra.installAccounting(data,cases);
 if(p.subject==='accounting'){
  require('../docs/course-ui.js');
  assert(CPACourseUI.sectionHTML(p.knowledgePoints[0],0,cases['kp01-99'],1).includes(p.lessons[0].title));
  assert(data.presetCards.some(c=>c.key===p.cards[0].key));
 }
 for(const s of CPAExtra.order){
  const b=CPAExtra.bank(CPAExtra.labels[s],CPATaxData);
  for(const field of ['lessons','questions','cards','knowledgePoints'])
   assert.equal(b[field].filter(x=>x===p[field][0]).length,Number(p.subject===s));
 }
}
for(const mutate of [
 p=>p.questions[0].policySource='invalid',p=>p.questions[0].stem=' ',p=>p.questions[0].subject='fm',
 p=>p.questions[0].answerIndexes=[4],p=>p.questions[0].answerIndexes=[0,0],
 p=>p.questions[0].answerIndexes=[1],p=>p.questions[0].options[0]='A. 重复标签',
 p=>p.questions[0].sourceLinks=[],p=>p.lessons[0].references[0][1]='https://www.cicpa.org.cn.invalid/x',
 p=>p.cards[0].kpId='other',p=>p.cards.push(p.cards[0]),
 p=>p.questions.push({...p.questions[0],id:'cpa-law-q-new',stem:' '+p.questions[0].stem}),
 p=>p.knowledgePoints[0].id='kp01-1',p=>p.questions[0].lessonId='missing'
]){
 const p=structuredClone(fixture('law'));
 mutate(p);
 assert.throws(()=>validate(p));
}
// Exercise git show, dry run, real writes and replay outside the developer's checkout.
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'content-test-'));
const run=(cmd,...args)=>execFileSync(cmd,args,{cwd:tmp,env:{...process.env,CONTENT_BASE:''},encoding:'utf8',stdio:'pipe'});
const git=(...a)=>run('git',...a);
const commit=()=>{git('add','.');git('-c','user.name=Fixture','-c','user.email=test@example.invalid','commit','-qm','fixture');};
try{
 for(const file of ['docs','scripts/content.cjs'])fs.cpSync(path.resolve(__dirname,'..',file),path.join(tmp,file),{recursive:true});
 fs.writeFileSync(path.join(tmp,'docs/content-batches.js'),'globalThis.CPABatches = [];\n');
 const sw=path.join(tmp,'docs/sw.js');
 const empty=require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(tmp,'docs/content-batches.js'))).digest('hex');
 fs.writeFileSync(sw,fs.readFileSync(sw,'utf8').replace(/const CONTENT_SHA='[a-f0-9]+';/,"const CONTENT_SHA='"+empty+"';"));
 git('init','-q','-b','trunk');commit();
 git('switch','-qc','lessons');
 const dir=path.join(tmp,'content/law/batch2');
 fs.mkdirSync(dir,{recursive:true});
 const {subject,chapters,lessons,knowledgePoints,questions,cards}=fixture('law');
 const manifest={subject,chapters,batch:2,sections:1,knowledgePoints:1,questions:1,cards:1,sources:['中注协']};
 for(const [file,value] of Object.entries({manifest,lessons,'knowledge-points':knowledgePoints,questions,cards}))
  fs.writeFileSync(path.join(dir,file+'.json'),JSON.stringify(value));
 commit();git('switch','-q','trunk');
 const cli=(...args)=>run(process.execPath,'scripts/content.cjs','lessons','law','2',...args);
 cli();assert.equal(git('status','--porcelain'),'');
 cli('--apply');
 assert.deepEqual(git('diff','--name-only').trim().split('\n'),['docs/content-batches.js','docs/index.html','docs/sw.js','docs/update.html']);
 const diff=git('diff');
 cli('--apply');assert.equal(git('diff'),diff);
 commit();
 git('restore','--source=HEAD~1','docs/sw.js');
 fs.writeFileSync(path.join(tmp,'docs/content-batches.js'),'globalThis.CPABatches = [];\n');
 assert.throws(()=>cli());
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log('PASS six subjects, invalid inputs, branch import, replay, cache bump and historical deletion guard');

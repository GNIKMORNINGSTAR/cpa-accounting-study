const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const git = (...args) => execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:32<<20});
const digest = packs => require('node:crypto').createHash('sha256').update(encode(packs)).digest('hex');
const registry = 'docs/content-batches.js';
const encode = packs => 'globalThis.CPABatches = '+JSON.stringify(packs,null,2)+';\n';
const fields = {lessons:'sections',knowledgePoints:'knowledgePoints',questions:'questions',cards:'cards'};
const list = a => Array.isArray(a) && a.length>0;
const str = s => typeof s==='string' && !!s.trim();
const norm = s => s.normalize('NFKC').replace(/\s+/g,'').toLowerCase();
function source(url){
 const u = new URL(url);
 assert(u.protocol==='https:' && !u.username && !u.password && u.pathname!=='/' &&
   /\.(gov\.cn|cicpa\.org\.cn|csrc\.gov\.cn|npc\.gov\.cn)$/.test(u.hostname),'非官方来源 '+url);
}
const allowed = {
 lessons:'id chapter title body keyPoints followups concepts references muse subject',
 knowledgePoints:'id subject chapter chapterNo title level summary extension keywords',
 questions:'id chapter topic difficulty type stem options answerIndexes standardAnswer explanation kpId subject lessonId sourceLinks',
 cards:'key kpId topic cardType front back detail subject'
};
function only(obj,keys){
 for(const key of Object.keys(obj))assert(keys.split(' ').includes(key),'未知字段 '+key);
}
function validate(p,seen=new Set(),legacy=false){
 const {subject:s,chapters}=p;
 assert(['accounting','audit','tax','fm','law','strategy'].includes(s),'科目');
 assert(list(chapters)&&chapters.every(str)&&new Set(chapters).size===chapters.length,'章节');
 const prefix='cpa-'+s+'-';
 function add(key){
  assert(!seen.has(key),'重复 '+key);
  seen.add(key);
 }
 for(const [field,tag] of Object.entries({lessons:'lesson',knowledgePoints:'kp',questions:'q',cards:'card'})){
  assert(list(p[field]),field);
  for(const x of p[field]){
   only(x,allowed[field]);
   const id=field==='cards'?x.key:x.id;
   assert(str(id)&&/^[a-z0-9-]+$/.test(id),field+' ID');
   assert(x.subject===undefined||x.subject===s,id+' 科目');
   if(!legacy){
    if(s==='accounting'&&tag==='kp'){
     const n=require('../docs/data.json').chapters.indexOf(x.chapter)+1;
     assert(n&&x.chapterNo===n&&new RegExp('^kp'+String(n).padStart(2,'0')+'-[1-9][0-9]*$').test(id),id);
    }else assert(id.startsWith(prefix+tag+'-')&&id.length>prefix.length+tag.length+1,id+' 前缀');
   }
   add(id);
   if(field!=='cards')assert(chapters.includes(x.chapter),id+' 章节');
  }
 }
 const kp=new Map(p.knowledgePoints.map(k=>[k.id,k]));
 for(const k of kp.values())assert(k.subject===s&&str(k.title)&&str(k.summary)&&str(k.extension)&&
   list(k.keywords)&&k.keywords.every(str)&&Number.isInteger(k.chapterNo)&&k.chapterNo>0&&
   ['normal','key','hard','basic','core','important'].includes(k.level),k.id);
 const links=new Map();
 for(const l of p.lessons){
  assert(str(l.title)&&str(l.body)&&list(l.keyPoints)&&l.keyPoints.every(str)&&list(l.concepts)&&list(l.references),l.id);
  if(l.followups)assert(Array.isArray(l.followups)&&l.followups.every(str),l.id);
  for(const r of l.references){
   assert(Array.isArray(r)&&r.length===3&&r.every(str),l.id+' 依据');
   source(r[1]);
  }
  for(const c of l.concepts){
   only(c,'id name body');
   assert(kp.get(c.id)?.chapter===l.chapter&&!links.has(c.id)&&str(c.name)&&str(c.body),l.id+' 知识点');
   links.set(c.id,l);
  }
 }
 assert.equal(links.size,kp.size,'孤立知识点');
 for(const q of p.questions){
  const l=links.get(q.kpId);
  assert(l&&l.id===q.lessonId&&l.chapter===q.chapter&&q.subject===s,q.id+' 关联');
  assert([q.topic,q.stem,q.standardAnswer,q.explanation].every(str)&&[1,2,3].includes(q.difficulty),q.id);
  add('stem:'+norm(q.stem));
  assert(list(q.sourceLinks)&&q.sourceLinks.every(x=>l.references.some(([t,u])=>t===x.title&&u===x.url)),q.id+' 来源');
  for(const link of q.sourceLinks)only(link,'url title');
  const {options:o,answerIndexes:a,type:t}=q;
  assert(Array.isArray(o)&&Array.isArray(a),q.id);
  if(['single','multiple','judge'].includes(t)){
   assert(o.length>=2&&o.length<=8&&(t!=='judge'||o.length===2)&&
    o.every(x=>str(x)&&!/^\s*[A-H][.．、]/i.test(x))&&new Set(o.map(norm)).size===o.length,q.id+' 选项');
   assert((t==='multiple'?a.length>=2:a.length===1)&&new Set(a).size===a.length&&
    a.every(i=>Number.isInteger(i)&&i>=0&&i<o.length),q.id+' 索引');
   assert.equal(q.standardAnswer,a.map(i=>t==='judge'?o[i]:String.fromCharCode(65+i)+'. '+o[i]).join('；'),q.id+' 答案');
  }else assert(['short','calc','comprehensive'].includes(t)&&!o.length&&!a.length,q.id+' 题型');
 }
 for(const l of p.lessons)assert(p.questions.some(q=>q.lessonId===l.id),l.id+' 无练习');
 for(const c of p.cards){
  if(c.detail!==undefined)assert(Array.isArray(c.detail)&&c.detail.every(x=>typeof x==='string'),c.key);
  assert(kp.has(c.kpId)&&kp.get(c.kpId).chapter===c.topic&&str(c.front)&&str(c.back)&&
  ['knowledge','compare','case','cloze'].includes(c.cardType),c.key);
 }
}
function load(ref,subject,batch){
 assert(/^(audit|accounting|tax|law|fm|strategy)$/.test(subject)&&/^[1-9]\d*$/.test(batch));
 const origin=git('rev-parse','--verify','--end-of-options',ref+'^{commit}').trim();
 const dir='content/'+subject+'/batch'+batch+'/';
 const get=name=>git('show',origin+':'+dir+name+'.json');
 const m=JSON.parse(get('manifest'));
 assert.equal(m.subject,subject);
 assert.equal(m.batch,Number(batch));
 assert(list(m.sources)&&m.sources.every(str),'manifest.sources');
 const muse=subject==='audit'&&batch==='1';
 const p={subject,batch:m.batch,origin,chapters:m.chapters,sources:m.sources};
 for(const name of ['manifest','lessons','knowledge-points','questions','cards']){
  const raw=get(name);
  if(muse)assert.equal(raw===read(dir+name+'.json'),true,'审计原稿变动 '+name);
  else if(name!=='manifest')p[name==='knowledge-points'?'knowledgePoints':name]=JSON.parse(raw,(key,v)=>{
   assert(!['__proto__','constructor','prototype'].includes(key),'非法字段');
   return v;
  });
 }
 if(muse){
  assert.equal(origin===CPAMuseAudit.origin||git('rev-parse',origin+':'+dir.slice(0,-1)).trim()===git('rev-parse','HEAD:'+dir.slice(0,-1)).trim(),true,'样本树不一致');
  const tmp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'muse-'));
  try{
   fs.cpSync(path.join(root,'content/audit'),path.join(tmp,'content/audit'),{recursive:true});
   fs.mkdirSync(path.join(tmp,'docs'));
   execFileSync('python3',['content/audit/review_batch1.py'],{cwd:tmp});
   assert(fs.readFileSync(path.join(tmp,'docs/audit-muse-batch1.js'),'utf8')===read('docs/audit-muse-batch1.js'),'审校产物漂移');
   Object.assign(p,globalThis.CPAMuseAudit);
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
 }else for(const l of p.lessons)l.muse=true;
 for(const [k,n] of Object.entries(fields))assert.equal(p[k].length,m[n],n);
 assert.deepEqual(p.chapters,m.chapters);
 return p;
}
function check(packs){
 globalThis.CPABatches=[];
 const d=require('../docs/data.json');
 const seen=new Set();
 for(const b of [d,...CPAExtra.order.map(k=>CPAExtra.bank(CPAExtra.labels[k],CPATaxData))]){
  for(const k of [...Object.keys(fields),'presetCards','clozeCards','accaQuestions'])
   for(const x of b[k]||[]){
    seen.add(x.key||x.id);
    if(x.stem)seen.add('stem:'+norm(x.stem));
   }
 }
 validate({subject:'audit',...CPAMuseAudit},new Set(),true);
 for(const p of packs){
  assert(Number.isSafeInteger(p.batch)&&p.batch>0&&/^[0-9a-f]{40}$/.test(p.origin)&&list(p.sources)&&p.sources.every(str),'批次来源');
  assert(!(p.subject==='audit'&&p.batch===1),'审计第一批已内置');
  const key=p.subject+':'+p.batch;
  assert(!seen.has(key),'重复批次 '+key);
  seen.add(key);
  validate(p,seen);
 }
 globalThis.CPABatches=packs;
 const data=structuredClone(d);
 CPAExtra.installAccounting(data,{});
 for(const [subject,b] of [['会计',data],...CPAExtra.order.map(k=>[CPAExtra.labels[k],CPAExtra.bank(CPAExtra.labels[k],CPATaxData)])]){
  const xml=CPAQuestionBank.docxParts(b.questions,{title:subject})['word/document.xml'];
  for(const q of b.questions){
   assert.equal(CPAExtra.subjectForQuestion(q.id),subject,q.id);
   assert(xml.includes(q.id),q.id+' Word');
  }
  console.log(subject,b.questions.length,'Word / 科目通过');
 }
}
const decode = text => JSON.parse(text.slice('globalThis.CPABatches = '.length,-2));
function main(args){
 const packs=decode(read(registry));
 assert.equal(encode(packs)===read(registry),true);
 const sw=read('docs/sw.js');
 assert(sw.includes("'content-batches.js'")&&read('docs/index.html').includes('src="content-batches.js"'));
 assert(sw.includes("const CONTENT_SHA='"+digest(packs)+"';"),'离线包摘要不匹配');
 for(const base of new Set(['HEAD',process.env.CONTENT_BASE].filter(Boolean))){
  const sha=git('rev-parse','--verify','--end-of-options',base+'^{commit}').trim();
  if(!git('ls-tree',sha,registry))continue;
  const old=decode(git('show',sha+':'+registry));
  assert.deepEqual(packs.slice(0,old.length),old,'历史批次变动');
  if(packs.length>old.length)assert(!git('show',sha+':docs/sw.js').includes(sw.match(/const CACHE=.*;/)[0]),'未升级缓存');
 }
 const apply=args.at(-1)==='--apply';
 if(apply)args.pop();
 assert(args.length===3||(!args.length&&!apply),'node scripts/content.cjs [ref subject batch [--apply]]');
 let changed=false;
 if(args.length){
  const p=load(...args);
  console.log(p.origin,p.subject,p.batch,Object.keys(fields).map(k=>[k,p[k].length]));
  if(!(p.subject==='audit'&&p.batch===1)){
   const old=packs.find(x=>x.subject===p.subject&&x.batch===p.batch);
   if(old)assert.deepEqual({...p,origin:old.origin},old,'已发布批次不可替换');
   else {packs.push(p);changed=true;}
  }
 }
 check(packs);
 if(apply&&changed){
  const next=sw.replace(/-content-(\d+)'/,(m,n)=>"-content-"+(+n+1)+"'");
  assert(next!==sw,'缓存版本格式');
  fs.writeFileSync(path.join(root,registry),encode(packs));
  fs.writeFileSync(path.join(root,'docs/sw.js'),next.replace(/const CONTENT_SHA='[a-f0-9]+';/,"const CONTENT_SHA='"+digest(packs)+"';"));
 }
 console.log(changed?(apply?'已追加':'预检通过'):'无需变更');
}
for(const f of ['audit-muse-batch1','tax-data','cpa-subjects','question-bank'])require('../docs/'+f+'.js');
module.exports={validate,check};
if(require.main===module)main(process.argv.slice(2));

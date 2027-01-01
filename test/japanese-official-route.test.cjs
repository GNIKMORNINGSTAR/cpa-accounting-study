'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path'),crypto=require('node:crypto');
const {chromium}=require('playwright');
const L=require('../docs/language-learning.js');
const fields=['COURSES','LEVELS','JA_KANA','JA_VOCAB','JA_GRAMMAR','JA_PHRASE_GROUPS','JA_LISTEN','JA_READ','JA_LEVEL_SKILLS'];
assert.equal(crypto.createHash('sha256').update(JSON.stringify(fields.map(k=>L[k]))).digest('hex'),'8140a90c13ac9b4f60e0fc2a32832a8706bbe096132921936ee37583393316a1','v29 course data must be preserved');
assert.equal(L.JA_OFFICIAL.length,15);
assert(L.JA_OFFICIAL.every(x=>/^https:\/\//.test(x[2])));
const flat=Object.entries(L.JA_EXAM).flatMap(([level,sections])=>{
 assert.equal(L.JA_ROUTE[level].length,4);
 assert.equal(Object.keys(sections).length,4);
 return Object.entries(sections).flatMap(([section,qs])=>{
  assert.equal(qs.length,3);for(const q of qs){assert.equal(q.level,level);assert.equal(q.section,section);assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(a=>a===q.answer).length,1);assert(q.why&&q.prompt&&q.id);if(section==='read')assert(q.passage&&q.translation);if(section==='listen')assert(q.audio&&q.translation)}return qs;
 });
});
assert.equal(flat.length,60);assert.equal(new Set(flat.map(q=>q.id)).size,60);assert.equal(new Set(flat.map(q=>q.prompt+'\n'+(q.audio||q.passage||''))).size,60);
const docs=path.resolve(__dirname,'../docs'),scope='/cpa-accounting-study/';
const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://localhost').pathname.slice(scope.length)||'index.html',f=path.join(docs,n);if(!req.url.startsWith(scope)||!/^[-\w.]+$/.test(n)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(n)]||'text/plain'});res.end(fs.readFileSync(f));});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
try{
 b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 for(const [w,h,colorScheme] of [[320,720,'light'],[390,844,'light'],[1280,900,'dark']]){
  const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600,colorScheme});const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const click=s=>p.locator(s).click();const layout=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=1));
  const enter=async()=>{await click('.brand-icon');await p.locator('.menu button[onclick*="lang"]').first().click();await click('[data-la="lang:ja"]')};
  const ledger=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(x=>x.startsWith('ls-')||x.startsWith('study-language-')).sort().map(k=>[k,localStorage.getItem(k)])));
  await p.goto('http://127.0.0.1:'+server.address().port+scope);await p.locator('#offline-label').filter({hasText:'离线包已就绪'}).waitFor();const before=await ledger();await enter();
  for(const level of Object.keys(L.JA_EXAM)){
   await click('[data-la="level:'+level+'"]');await click('[data-la="exam"]');await layout();assert.equal(await p.locator('.lg-exam-tile').count(),4);assert.match(await p.locator('.lg-title h1').textContent(),new RegExp(level));await click('.lg-official summary');assert.equal(await p.locator('.lg-resource-list a').count(),15);assert.deepEqual((await p.locator('.lg-resource-list a').evaluateAll(a=>a.map(x=>x.href))).sort(),L.JA_OFFICIAL.map(x=>x[2]).sort());assert.equal(await p.locator('.lg-resource-group').count(),6);assert.equal(await p.locator('.lg-resource-guide').textContent(),L.JA_RESOURCE_GUIDE[level]);await layout();
   await click('[data-la="examdrill:vocab"]');assert.match(await p.locator('.lg-quiz-head').textContent(),/1 \/ 3/);await click('[data-la="study"]');await click('[data-la="examdrill:mixed"]');
   const qs=Object.values(L.JA_EXAM[level]).flat();
   for(let i=0;i<qs.length;i++){
    const q=qs[i];assert.equal(await p.locator('.lg-question h2').textContent(),q.prompt);
    if(q.audio){assert.equal(await p.locator('.lg-transcript').count(),0);if(i===9){await click('[data-la="transcript"]');assert.equal(await p.locator('.lg-transcript').textContent(),q.audio)}}
    const choice=i===0?q.options[1]:q.answer;await p.locator('.lg-option').filter({has:p.getByText(choice,{exact:true})}).click();await click('[data-la="submit"]');assert.equal(await p.locator('.lg-correct').count(),1);await click('[data-la="next"]');
   }
   assert.match(await p.locator('.lg-result').textContent(),/答对 11 \/ 12/);assert.match(await p.locator('.lg-result').textContent(),/1 题借助原文/);
   assert.equal(await p.locator('.lg-exam-breakdown>div').count(),4);assert.match(await p.locator('.lg-exam-breakdown>div').first().textContent(),/2 \/ 3/);
   await click('[data-la="retry"]');assert.match(await p.locator('.lg-quiz-head').textContent(),/1 \/ 1/);await click('[data-la="study"]');await click('[data-la="path"]');await layout();
  }
  assert.deepEqual(await ledger(),before);await c.setOffline(true);await p.reload();await p.locator('#offline-label').filter({hasText:'离线学习中'}).waitFor();await enter();await click('[data-la="exam"]');await click('[data-la="examdrill:grammar"]');assert.equal(await p.locator('.lg-question h2').textContent(),L.JA_EXAM.N5.grammar[0].prompt);assert.deepEqual(await ledger(),before);assert.deepEqual(errors,[]);await c.close();
  console.log('PASS JLPT route '+w+'x'+h+': five levels, 60 answered items, correct/wrong retry, transcript marking, external resource entries, offline and no storage writes');
 }
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});

'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');const {chromium}=require('playwright');const L=require('../docs/language-learning.js');
const groups=L.JA_CONTRASTS,qs=groups.flatMap(g=>g.questions),levels=['N5','N4','N3','N2','N1'];
assert.equal(groups.length,25);assert.equal(qs.length,50);assert.equal(groups.reduce((n,g)=>n+g.examples.length,0),75);
assert.equal(new Set(groups.map(g=>g.id)).size,25);assert.equal(new Set(qs.map(q=>q.id)).size,50);
for(const level of levels)assert.equal(groups.filter(g=>g.level===level).length,5);
for(const g of groups){assert(g.title&&g.patterns&&g.rule&&g.trap&&L.JA_GRAMMAR_SOURCES[g.source]);assert.equal(g.questions.length,2);for(const [ja,zh] of g.examples)assert(ja&&zh);for(const q of g.questions){assert.equal(q.grammarId,g.id);assert.equal(q.level,g.level);assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(x=>x===q.answer).length,1);assert(q.why)}}
const fields=['COURSES','LEVELS','JA_KANA','JA_VOCAB','JA_GRAMMAR','JA_PHRASE_GROUPS','JA_LISTEN','JA_READ','JA_LEVEL_SKILLS','JA_EXAM','JA_OFFICIAL','JA_ROUTE','JA_RESOURCE_GUIDE'];
assert.equal(crypto.createHash('sha256').update(JSON.stringify(fields.map(k=>L[k]))).digest('hex'),'7825d96088e95de5790d0348986a57862248b904e08ae60ab48cf169bc24c22c');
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
  for(const level of levels){
   await click('[data-la="level:'+level+'"]');await click('[data-la="grammar"]');assert.equal(await p.locator('.lg-contrast').count(),5);
   const subset=groups.filter(g=>g.level===level);
   for(const g of subset){
    const row=p.locator('[data-grammar-id="'+g.id+'"]');if(!(await row.evaluate(x=>x.open)))await row.locator('summary').click();assert.equal(await row.locator('.lg-contrast-examples>div').count(),3);assert.equal(await row.locator('.lg-contrast-rule p').textContent(),g.rule);assert(await row.locator('.lg-contrast-body').isVisible());await layout();
    await click('[data-la="grammarquiz:'+g.id+'"]');
    for(let i=0;i<2;i++){const q=g.questions[i];assert.equal(await p.locator('.lg-question h2').textContent(),q.prompt);const choice=i===0?q.options[1]:q.answer;await p.locator('.lg-option').filter({has:p.getByText(choice,{exact:true})}).click();await click('[data-la="submit"]');assert.equal(await p.locator('.lg-correct').count(),1);await click('[data-la="next"]')}
    assert.match(await p.locator('.lg-result').textContent(),/答对 1 \/ 2/);
    await click('[data-la="grammarrevisit"]');assert.match(await p.locator('.lg-quiz-head').textContent(),/1 \/ 2/);assert.equal(await p.locator('.lg-question h2').textContent(),g.questions[0].prompt);await click('[data-la="study"]');assert.equal(await row.evaluate(x=>x.open),true);
   }
   await click('[data-la="path"]');
  }
  await click('[data-la="grammar"]');await p.locator('#lg-query').fill('自他动词');await p.locator('[data-lg-search] button[type="submit"]').click();assert.equal(await p.locator('.lg-contrast').count(),1);assert.match(await p.locator('.lg-contrast').textContent(),/N4/);await layout();
  await click('[data-la="grammarclear"]');await click('[data-la="grammarlevel:all"]');assert.equal(await p.locator('.lg-contrast').count(),25);await click('[data-la="grammarquiz:filtered"]');assert.match(await p.locator('.lg-quiz-head').textContent(),/1 \/ 20/);await click('[data-la="study"]');assert.deepEqual(await ledger(),before);
  await c.setOffline(true);await p.reload();await p.locator('#offline-label').filter({hasText:'离线学习中'}).waitFor();await enter();await click('[data-la="grammar"]');await click('[data-la="grammarlevel:N2"]');assert.equal(await p.locator('.lg-contrast').count(),5);assert.deepEqual(await ledger(),before);assert.deepEqual(errors,[]);await c.close();
  console.log('PASS grammar '+w+'x'+h+': 25 contrast sets, 50 answered items, cross-grade search, group retry, capped mixed quiz, offline, no storage writes');
 }
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});

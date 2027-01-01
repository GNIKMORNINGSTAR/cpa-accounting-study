'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path'),crypto=require('node:crypto');const {chromium}=require('playwright');
const L=require('../docs/language-learning.js'),V=require('../docs/language-vocab.js');require('../docs/ja-stroke-data.js');require('../docs/ja-kanji-meta.js');
const S=global.CPAJaStrokePaths,M=global.CPAJaKanjiMeta;
assert.equal(M.length,112);assert.equal(Object.keys(S).length,204);assert.equal(Object.values(S).reduce((n,x)=>n+x.length,0),915);
assert.deepEqual(Object.keys(S).filter(x=>x==='一'),['一']);assert.equal(S['一'].length,1);assert.equal(S['日'].length,4);assert.equal(S['あ'].length,3);assert.equal(S['ア'].length,2);
for(const k of L.JA_KANA.filter(x=>x.kind==='basic'))assert(S[k.h]&&S[k.k]);
for(const x of M)assert(S[x.char]&&x.group&&x.word&&x.reading&&x.translation);
for(const paths of Object.values(S))for(const d of paths)assert(/^[MmLlHhVvCcSsQqTtAaZz0-9., +\-eE]+$/.test(d));
assert(fs.readFileSync(path.join(__dirname,'../docs/ja-stroke-data.js'),'utf8').includes('d95a97627fd9fe5b2c8d06ca81e38149609c0c1e'));
const ja=V.CARDS.filter(c=>c.lang==='ja');
for(const level of ['N5','N4','N3','N2','N1']){
 const l=L.LEVELS.ja.find(x=>x.id===level);
 assert.equal(l.ids.length,level==='N5'?39:8);
 assert.equal(ja.filter(c=>(c.level||'N5')===level).length,level==='N5'?273:20);
 if(level!=='N5'){for(const a of Object.values(L.JA_LEVEL_SKILLS[level])){assert.equal(a.length,2);for(const q of a){assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(x=>x===q.answer).length,1);assert(q.translation&&q.why)}}}
}
const old=[...ja.slice(0,61),...V.CARDS.filter(c=>c.lang==='en'),...V.CARDS.filter(c=>c.lang==='de')];
assert.equal(crypto.createHash('sha256').update(JSON.stringify(old)).digest('hex'),'ff56a082269cdff21c366220e3c64be8cad6b58f7e1b6685846604f99267d142');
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
 const ledger=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(x=>x.startsWith('ls-')).sort().map(k=>[k,localStorage.getItem(k)])));
 await p.goto('http://127.0.0.1:'+server.address().port+scope);await p.locator('#offline-label').filter({hasText:'离线包已就绪'}).waitFor();const before=await ledger();await enter();
 await click('[data-la="kanji"]');await layout();await click('[data-la="kanjigroup:time"]');await click('[data-la="kanjiitem:日"]');
 assert.equal(await p.locator('.lg-stroke-bg').count(),4);await click('[data-la="strokestep"]');assert.equal(await p.locator('.lg-stroke:not(.lg-stroke-bg)').count(),1);await click('[data-la="strokestep"]');assert.equal(await p.locator('.lg-stroke:not(.lg-stroke-bg)').count(),2);await click('[data-la="strokeback"]');assert.equal(await p.locator('.lg-stroke:not(.lg-stroke-bg)').count(),1);
 await click('[data-la="strokeplay"]');assert.equal(await p.locator('.lg-stroke-anim').count(),4);assert.equal(await p.locator('.lg-stroke-anim').first().evaluate(x=>getComputedStyle(x).animationName),'lg-pen');await p.emulateMedia({reducedMotion:'reduce'});assert.equal(await p.locator('.lg-stroke-anim').first().evaluate(x=>getComputedStyle(x).animationName),'none');await layout();
 await click('[data-la="skilldrill:kanji"]');assert(await p.locator('.lg-question').isVisible());await click('[data-la="study"]');await click('[data-la="path"]');
 await click('[data-la="chart"]');await click('[data-la="kana:あ"]');assert.equal(await p.locator('.lg-stroke-bg').count(),3);await click('[data-la="kanastroke:kata"]');assert.equal(await p.locator('.lg-stroke-bg').count(),2);await layout();await click('[data-la="path"]');
 for(const level of ['N4','N3','N2','N1']){await click('[data-la="level:'+level+'"]');assert.equal(await p.locator('.lg-path-item').count(),8);await click('[data-la="skills"]');await click('[data-la="skilldrill:reading"]');assert.equal(await p.locator('.lg-skill-material').textContent(),L.JA_LEVEL_SKILLS[level].read[0].passage);await click('[data-la="study"]');await click('[data-la="path"]');await layout()}
 await click('[data-la="flashcards"]');assert.match(await p.locator('.lv-heading').textContent(),/N1/);assert.match(await p.locator('.lv-heading').textContent(),/本级 20 张/);await click('[data-vocab-action="start:new"]');assert.equal(await p.locator('.lv-word').textContent(),'いかん');await click('[data-vocab-action="reveal"]');await layout();await click('[data-vocab-action="grade:7"]');
 const data=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),V.KEY);assert(data.records['lv-ja-ikann']);assert.deepEqual(await ledger(),before);
 await c.setOffline(true);await p.reload();await p.locator('#offline-label').filter({hasText:'离线学习中'}).waitFor();await enter();await click('[data-la="kanji"]');assert.equal(await p.locator('.lg-stroke-bg').count(),1);assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),V.KEY),data);assert.deepEqual(await ledger(),before);assert.deepEqual(errors,[]);console.log('PASS strokes + level path '+w+'x'+h+': 112 kanji / 92 kana, step/play/reduced motion, level-specific reading and vocabulary, offline, no ledger mutation');await c.close();
}
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});

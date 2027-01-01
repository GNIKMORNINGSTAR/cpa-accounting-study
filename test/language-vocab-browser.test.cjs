'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright');
const {CARDS,KEY}=require('../docs/language-vocab.js');
const docs=path.resolve(__dirname,'../docs'),scope='/cpa-accounting-study/';
const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const name=new URL(req.url,'http://localhost').pathname.slice(scope.length)||'index.html',f=path.join(docs,name);if(!req.url.startsWith(scope)||!/^[-\w.]+$/.test(name)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(name)]||'text/plain'});res.end(fs.readFileSync(f));});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
 try{
  b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
  for(const [width,height] of [[320,720],[390,844],[1280,900]]){
   const c=await b.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,deviceScaleFactor:1});
   const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'ja-JP',localService:true},{lang:'en-US',localService:true},{lang:'de-DE',localService:true}],speak:u=>{window.lastSpeech=u},cancel:()=>{window.lastSpeech?.onend?.()}}})});
   const click=s=>p.locator(s).click(),enter=async code=>{
    await click('.brand-icon');await p.locator('.menu button[onclick*="lang"]').first().click();
    await click('[data-la="lang:'+code+'"]');await click('[data-la="flashcards"]');
   };
   const layout=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=1));
   const ledger=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(x=>x.startsWith('ls-')).sort().map(k=>[k,localStorage.getItem(k)])));
   await p.goto('http://127.0.0.1:'+server.address().port+scope);
   await p.locator('#offline-label').filter({hasText:'离线包已就绪'}).waitFor();
   const before=await ledger();await enter('ja');await layout();
   await click('[data-vocab-action="start:mixed"]');await layout();
   assert.equal(await p.locator('.lv-example').count(),0);assert.equal(await p.locator('.lv-rate').count(),0);
   await click('[data-vocab-speak="word"]');await p.evaluate(()=>lastSpeech.onstart());assert.equal(await p.locator('[data-vocab-speak="word"]').getAttribute('data-audio-phase'),'playing');
   await click('[data-vocab-action="reveal"]');assert(await p.locator('.lv-example').isVisible());assert(await p.locator('.lv-mnemonic').isVisible());assert.equal(await p.locator('.lv-grade').count(),4);await layout();
   const grades=await p.locator('.lv-rate').boundingBox();assert(grades&&grades.y>=0&&grades.y+grades.height<=height-51,'rating buttons visible above navigation');
   await click('[data-vocab-speak="example"]');await p.evaluate(()=>lastSpeech.onstart());assert.equal(await p.locator('[data-vocab-speak="example"]').getAttribute('data-audio-phase'),'playing');await p.evaluate(()=>lastSpeech.onend());
   assert.equal(await p.locator('[data-vocab-speak="example"]').getAttribute('data-audio-phase'),'idle');
   await click('[data-vocab-action="grade:7"]');
   const data=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);const ids=Object.keys(data.records);assert.equal(ids.length,1);assert(CARDS.find(x=>x.id===ids[0]&&x.lang==='ja'));assert.equal(data.records[ids[0]].memory.reviews,1);assert.deepEqual(await ledger(),before);
   await c.setOffline(true);await p.reload();await p.locator('#offline-label').filter({hasText:'离线学习中'}).waitFor();
   await enter('ja');await layout();assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY),data);assert.deepEqual(await ledger(),before);
   await click('[data-vocab-action="back"]');await click('[data-la="catalog"]');await click('[data-la="lang:en"]');await click('[data-la="flashcards"]');assert.match(await p.locator('.lv-heading').textContent(),/英语/);await layout();
   await click('[data-vocab-action="back"]');await click('[data-la="catalog"]');await click('[data-la="lang:de"]');await click('[data-la="flashcards"]');assert.match(await p.locator('.lv-heading').textContent(),/德语/);await layout();assert.deepEqual(errors,[]);
   console.log('PASS vocabulary '+width+'x'+height+': real mobile/desktop paths, front reveal, word/example speech, FSRS grade, offline refresh persistence, separate CPA ledger, EN/DE switching.');
   await c.close();
  }
 }finally{await b?.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

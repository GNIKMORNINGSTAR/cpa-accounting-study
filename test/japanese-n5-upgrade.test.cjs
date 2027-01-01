'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path'),crypto=require('node:crypto');
const {chromium}=require('playwright'),L=require('../docs/language-learning.js'),V=require('../docs/language-vocab.js');
const ja=V.CARDS.filter(c=>c.lang==='ja');
assert.equal(ja.length,353);assert.equal(new Set(ja.map(c=>c.word)).size,353);
const old=[...ja.slice(0,61),...V.CARDS.filter(c=>c.lang==='en'),...V.CARDS.filter(c=>c.lang==='de')];
assert.equal(crypto.createHash('sha256').update(JSON.stringify(old)).digest('hex'),'ff56a082269cdff21c366220e3c64be8cad6b58f7e1b6685846604f99267d142');
assert(L.JA_VOCAB.flatMap(g=>g.entries).every(x=>ja.some(c=>c.word===x.text)));
assert.equal(L.LEVELS.ja[0].ids.length,39);assert.equal(L.JA_GRAMMAR.length,26);
assert.equal(L.JA_LISTEN.length,12);assert.equal(L.JA_READ.length,12);
for(const q of [...L.JA_LISTEN,...L.JA_READ]){assert(q.audio||q.passage);assert(q.why&&q.translation);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(o=>o===q.answer).length,1)}
const docs=path.resolve(__dirname,'../docs'),scope='/cpa-accounting-study/';
const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://localhost').pathname.slice(scope.length)||'index.html',f=path.join(docs,n);if(!req.url.startsWith(scope)||!/^[-\w.]+$/.test(n)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(n)]||'text/plain'});res.end(fs.readFileSync(f));});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
 try{
 b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 for(const [width,height] of [[320,720],[390,844],[1280,900]]){
 const c=await b.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,deviceScaleFactor:1});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.SpeechSynthesisUtterance=function(text){this.text=text};window.localJapaneseVoice=true;Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.localJapaneseVoice?[{lang:'ja-JP',localService:true}]:[],speak:u=>{window.lastSpeech=u},cancel:()=>{window.lastSpeech?.onend?.()}}})});
 const click=s=>p.locator(s).click(),layout=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=1)),ledger=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(x=>x.startsWith('ls-')).sort().map(k=>[k,localStorage.getItem(k)])));
 const enter=async()=>{await click('.brand-icon');await p.locator('.menu button[onclick*="lang"]').first().click();await click('[data-la="lang:ja"]')};
 await p.goto('http://127.0.0.1:'+server.address().port+scope);
 await p.locator('#offline-label').filter({hasText:'离线包已就绪'}).waitFor();const before=await ledger();await enter();await layout();
 assert.equal(await p.locator('.lg-stage-group').count(),9);assert.equal(await p.locator('.lg-stage-group[open]').count(),1);
 await p.locator('.lg-stage-group summary').nth(7).click();await p.locator('.lg-path-item').filter({hasText:'综合短文'}).click();assert(await p.getByRole('heading',{name:'综合短文：一天的安排'}).isVisible());await click('[data-la="path"]');
 await click('[data-la="vocab"]');await click('[data-la="group:question"]');const card=p.locator('.lg-content-card').filter({hasText:'何を食べますか。'});await card.locator('summary').click();assert(await card.getByText('你要吃什么？',{exact:true}).isVisible());await click('[data-la="path"]');
 await click('[data-la="skills"]');await click('[data-la="skilldrill:listening"]');assert.equal(await p.locator('.lg-transcript').count(),0);const speaker=p.locator('.lg-audio').first();assert.equal(await speaker.getAttribute('aria-label'),'播放听力');await speaker.click();await p.evaluate(()=>lastSpeech.onstart());assert.equal(await speaker.getAttribute('data-audio-phase'),'playing');await p.evaluate(()=>lastSpeech.onend());
 // With no local voice, the fallback is honest and the transcript remains opt-in.
 await p.evaluate(()=>localJapaneseVoice=false);await speaker.click();assert.match(await p.locator('[data-lg-audio-status]').textContent(),/暂无可用/);assert.equal(await p.locator('.lg-transcript').count(),0);
 await click('[data-la="transcript"]');assert.equal(await p.locator('.lg-transcript').textContent(),L.JA_LISTEN[0].audio);
 for(let i=0;i<L.JA_LISTEN.length;i++){const q=L.JA_LISTEN[i];await p.locator('.lg-option').filter({hasText:q.answer}).filter({has:p.locator('span', {hasText:new RegExp('^'+q.answer+'$')})}).first().click();await click('[data-la="submit"]');assert(await p.locator('.lg-feedback').getByText('答对了！',{exact:true}).isVisible());await click('[data-la="next"]');if(i<11)assert.equal(await p.locator('.lg-transcript').count(),0)}
 assert.match(await p.locator('.lg-result').textContent(),/100% 正确.*1 题借助原文/);
 await click('[data-la="skills"]');await click('[data-la="skilldrill:reading"]');assert(await p.locator('.lg-transcript').isVisible());await p.locator('.lg-option').filter({hasText:'星期一'}).click();await click('[data-la="submit"]');assert(await p.getByText('答对了！',{exact:true}).isVisible());await click('[data-la="study"]');await click('[data-la="path"]');
 // Seed a due word on yesterday; theme filter must not hide it or exceed the daily cap.
 await p.evaluate(k=>{const d=new Date();d.setDate(d.getDate()-1);const y=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');const r=CPAFSRS.review(null,1,y);localStorage.setItem(k,JSON.stringify({version:1,records:{'lv-ja-mizu':{memory:r.memory,due:r.due,firstDay:y}}}))},V.KEY);
 await click('[data-la="flashcards"]');await p.locator('[data-vocab-theme]').selectOption('question');await click('[data-vocab-action="start:mixed"]');assert.equal(await p.locator('.lv-word').textContent(),'水');await click('[data-vocab-action="reading"]');assert.equal(await p.locator('.lv-reading').textContent(),'读音已隐藏');await click('[data-vocab-action="reveal"]');assert.match(await p.locator('.lv-reading').textContent(),/みず/);await click('[data-vocab-action="grade:7"]');assert.equal(await p.locator('.lv-word').textContent(),'何');await click('[data-vocab-action="reveal"]');await layout();await click('[data-vocab-action="grade:7"]');
 const data=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),V.KEY);assert.equal(Object.keys(data.records).length,2);assert(data.records['lv-ja-nani']);assert.deepEqual(await ledger(),before);
 await c.setOffline(true);await p.reload();await p.locator('#offline-label').filter({hasText:'离线学习中'}).waitFor();await enter();await click('[data-la="skills"]');await layout();assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),V.KEY),data);assert.deepEqual(await ledger(),before);assert.deepEqual(errors,[]);console.log('PASS N5 '+width+'x'+height+': grouped courses, examples, 12 listening responses with simulated TTS/fallback, reading, theme due-first FSRS, hidden pronunciation, offline and unchanged accounting ledger');await c.close();
 }
 }finally{await b?.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

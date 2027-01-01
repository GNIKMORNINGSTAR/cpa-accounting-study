'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const {createAudioPlayer}=require('../docs/language-learning.js');
const sounds=[],messages=[],tags=[];
const fakeButton=(text,label='听读')=>({dataset:{lgAudioText:text,lgAudioLabel:label},setAttribute:(k,v)=>tags.push([k,v]),classList:{toggle(){}},innerHTML:''});
global.SpeechSynthesisUtterance=function(text){this.text=text};
global.speechSynthesis={getVoices:()=>[{lang:'ja-JP',localService:true},{lang:'en-US',localService:false},{lang:'de-DE',localService:true}],speak:u=>sounds.push(u),cancel(){}};
const player=createAudioPlayer(x=>messages.push(x)),a=fakeButton('あ'),b=fakeButton('ア');
player.speak('あ','ja',a);assert.equal(a.dataset.audioPhase,'pending');sounds[0].onstart();assert.equal(a.dataset.audioPhase,'playing');
player.speak('ア','ja',b);assert.equal(a.dataset.audioPhase,'idle');assert.equal(b.dataset.audioPhase,'pending');sounds[0].onend();assert.equal(b.dataset.audioPhase,'pending');
sounds[1].onstart();sounds[1].onpause();assert.equal(b.dataset.audioPhase,'paused');sounds[1].onresume();assert.equal(b.dataset.audioPhase,'playing');
const c=fakeButton('ア');player.rebind(c);assert.equal(c.dataset.audioPhase,'playing');sounds[1].onend();assert.equal(c.dataset.audioPhase,'idle');assert(messages.at(-1).includes('完成'));
player.speak('Hello','en',a);assert.equal(sounds.length,2);assert(messages.at(-1).includes('不会改用在线语音'));
player.speak('Hallo','de',a);sounds[2].onerror();assert.equal(a.dataset.audioPhase,'idle');assert(messages.at(-1).includes('朗读失败'));
player.speak('あ','ja',a);sounds[3].onstart();player.speak('あ','ja',a);assert.equal(a.dataset.audioPhase,'idle');sounds[3].onend();assert(messages.at(-1).includes('停止'));
delete global.SpeechSynthesisUtterance;delete global.speechSynthesis;
const docs=path.resolve(__dirname,'../docs'),types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.join(docs,n);if(!/^[-\w.]+$/.test(n)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(n)]||'text/plain'});res.end(fs.readFileSync(f));});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
 browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await page.addInitScript(()=>{
  window.SpeechSynthesisUtterance=function(text){this.text=text};
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'ja-JP',localService:true},{lang:'en-US',localService:true},{lang:'de-DE',localService:true}],speak:u=>{window.lastSpeech=u},cancel:()=>{window.lastSpeech?.onend?.()}}});
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('.brand-icon').click();await page.locator('.menu button[onclick*="lang"]').first().click();
 // select Japanese, then N5 lesson.
 await page.locator('[data-la="lang:ja"]').click();await page.locator('[data-la="lesson:0"]').click();
 const first=page.locator('.lg-audio').first(),second=page.locator('.lg-audio').nth(1);
 await first.click();assert.equal(await first.getAttribute('data-audio-phase'),'pending');
 await page.evaluate(()=>lastSpeech.onstart());assert.equal(await first.getAttribute('data-audio-phase'),'playing');
 assert.equal(await first.locator('i').first().evaluate(e=>getComputedStyle(e).animationName),'lg-wave');
 await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await first.locator('i').first().evaluate(e=>getComputedStyle(e).animationName),'none');
 await second.click();assert.equal(await first.getAttribute('data-audio-phase'),'idle');
 await page.evaluate(()=>lastSpeech.onstart());assert.equal(await second.getAttribute('data-audio-phase'),'playing');
 await page.evaluate(()=>lastSpeech.onend());assert.equal(await second.getAttribute('data-audio-phase'),'idle');
 await first.click();await page.evaluate(()=>lastSpeech.onstart());await first.click();assert.equal(await first.getAttribute('data-audio-phase'),'idle');
 await first.click();await page.evaluate(()=>lastSpeech.onstart());await page.locator('#bottomNav button:nth-child(4)').click();
 await page.locator('#bottomNav button:nth-child(2)').click();assert.equal(await page.locator('.lg-audio.lg-playing').count(),0);
 console.log('PASS audio lifecycle, local voices, start/end/error/cancel, real mobile DOM wave and reduced-motion, navigation stops playback (browser speech events simulated).');
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

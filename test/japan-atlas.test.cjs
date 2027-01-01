'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');const {chromium}=require('playwright');const D=require('../docs/japan-atlas-data.js'),A=require('../docs/japan-atlas.js');
assert.equal(D.prefectures.length,47);assert.equal(new Set(D.prefectures.map(p=>p.id)).size,47);assert.equal(new Set(D.prefectures.map(p=>p.tourismURL)).size,47);assert.equal(new Set(D.prefectures.map(p=>p.foodURL)).size,47);
assert.deepEqual(A.REGIONS.map(([r])=>D.prefectures.filter(p=>p.region===r).length),[1,6,7,9,7,5,4,7,1]);
assert.match(D.meta.boundaryLicense,/CC BY 4.0/);
for(const p of D.prefectures){assert(/^JP-\d\d$/.test(p.id)&&p.ja&&p.zh&&p.kana&&p.capital&&p.capitalKana&&p.culture&&p.cultureKana&&p.cultureNote&&p.food&&p.foodKana&&p.foodNote);assert(/^M[-0-9.,MLZ]+$/.test(p.path));assert(p.label.every(Number.isFinite));assert(p.tourismURL.startsWith('https://www.japan.travel/')&&p.foodURL.startsWith('https://www.maff.go.jp/'))}
const counts={capital:0,culture:0};for(const kind of Object.keys(counts))for(const [r] of A.REGIONS){const qs=A.questions(kind,r,()=>.42);counts[kind]+=qs.length;for(const q of qs){assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(x=>x===q.answer).length,1);assert(q.why&&q.prefectureId)}}assert.deepEqual(counts,{capital:47,culture:47});
const docs=path.resolve(__dirname,'../docs'),scope='/cpa-accounting-study/';
const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://localhost').pathname.slice(scope.length)||'index.html',f=path.join(docs,n);if(!req.url.startsWith(scope)||!/^[-\w.]+$/.test(n)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(n)]||'text/plain'});res.end(fs.readFileSync(f));});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
try{
 b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 for(const [w,h,colorScheme] of [[320,720,'light'],[390,844,'light'],[1280,900,'dark']]){
  const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600,colorScheme});const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const click=s=>p.locator(s).click();const layout=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=1));
  const enter=async()=>{await click('.brand-icon');await p.locator('.menu button[onclick*="lang"]').first().click();await click('[data-la="lang:ja"]');await click('[data-la="atlas"]')};
  const ledger=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(x=>x.startsWith('ls-')||x.startsWith('study-language-')).sort().map(k=>[k,localStorage.getItem(k)])));
  await p.goto('http://127.0.0.1:'+server.address().port+scope);await p.locator('#offline-label').filter({hasText:'离线包已就绪'}).waitFor();const before=await ledger();await enter();await layout();
  assert.equal(await p.locator('.ja-pref').count(),47);assert.equal(await p.locator('.ja-atlas-listitem').count(),47);assert.match(await p.locator('.ja-detail-title').textContent(),/東京都/);
  if(process.env.ATLAS_SCREENSHOTS)await p.screenshot({path:'/tmp/atlas-'+w+'.png',fullPage:true});
  const vb=()=>p.locator('[data-atlas-map]').getAttribute('viewBox');const full=await vb();await click('[data-atlas-act="zoomIn"]');assert.notEqual(await vb(),full);await click('[data-atlas-act="reset"]');assert.equal(await vb(),full);
  // Select a real interior point of Hokkaido using the projected map transform.
  await p.locator('[data-atlas-map]').scrollIntoViewIfNeeded();
  const loc=await p.evaluate(pt=>{const s=document.querySelector('[data-atlas-map]'),v=s.createSVGPoint();v.x=pt[0];v.y=pt[1];const t=v.matrixTransform(s.getScreenCTM());return {x:t.x,y:t.y}},D.prefectures[0].label);
  await p.mouse.click(loc.x,loc.y);assert.match(await p.locator('.ja-detail-title').textContent(),/北海道/);
  await click('[data-atlas-act="zoomIn"]');const zoomed=await vb();
  // Real mouse drag on the sea after zooming; on mobile the touch pointer gestures are additionally simulated.
  await p.locator('[data-atlas-map]').scrollIntoViewIfNeeded();const rect=await p.locator('[data-atlas-map]').boundingBox();
  const cx=rect.x+rect.width*.45,cy=rect.y+rect.height*.40;
  await p.mouse.move(cx,cy);await p.mouse.down();await p.mouse.move(cx+30,cy+20,{steps:5});await p.mouse.up();assert.notEqual(await vb(),zoomed);assert.match(await p.locator('.ja-detail-title').textContent(),/北海道/);
  await click('[data-atlas-act="reset"]');
  if(w<600){
   const b0=await p.locator('[data-atlas-map]').boundingBox();const xx=b0.x+b0.width/2,yy=b0.y+b0.height/2;
   await p.evaluate(({xx,yy})=>{const s=document.querySelector('[data-atlas-map]');for(const [type,id,x] of [['pointerdown',12,xx-25],['pointerdown',13,xx+25],['pointermove',13,xx+65],['pointerup',13,xx+65],['pointerup',12,xx-25]])s.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:id,pointerType:'touch',clientX:x,clientY:yy,buttons:type==='pointerup'?0:1}))},{xx,yy});assert.notEqual(await vb(),full);await click('[data-atlas-act="reset"]');
  }
  await p.locator('[data-atlas-query]').fill('おきなわ');assert.equal(await p.locator('.ja-atlas-listitem').count(),1);await click('[data-atlas-pick="JP-47"]');assert.match(await p.locator('.ja-detail-title').textContent(),/沖縄県/);assert.match(await p.locator('.ja-atlas-detail').textContent(),/琉球舞踊/);assert.notEqual(await vb(),full);await layout();
  // Every directory entry selects exactly its prefecture and switches culture and sources.
  await p.locator('[data-atlas-query]').fill('');
  if(w===1280)for(const pref of D.prefectures){await click('[data-atlas-pick="'+pref.id+'"]');assert.match(await p.locator('.ja-detail-title h2').textContent(),new RegExp(pref.ja));assert((await p.locator('.ja-atlas-detail').textContent()).includes(pref.food))}
  await click('[data-atlas-region="四国"]');assert.equal(await p.locator('.ja-atlas-listitem').count(),4);await click('[data-atlas-act="mapquiz"]');assert.equal(await p.locator('[data-atlas-directory]').isVisible(),false);assert.equal(await p.locator('.ja-map-label:visible').count(),0);
  const answerName=await p.locator('[data-atlas-question] b span').textContent();const correct=D.prefectures.find(x=>x.ja===answerName);const wrong=D.prefectures.find(x=>x.region==='四国'&&x.id!==correct.id);
  await p.locator('[data-atlas-pid="'+wrong.id+'"]').dispatchEvent('click');assert.equal(await p.locator('.ja-answer-right').count(),1);assert.equal(await p.locator('.ja-answer-wrong').count(),1);await click('[data-atlas-act="quizlocate"]');await click('[data-atlas-act="quiznext"]');await click('.ja-atlas-mode [data-atlas-act="browse"]');assert.equal(await p.locator('[data-atlas-directory]').isVisible(),true);
  await click('[data-atlas-act="capital"]');assert.match(await p.locator('.lg-quiz-head').textContent(),/1 \/ 4/);await click('[data-la="study"]');assert.equal(await p.locator('.ja-pref').count(),47);assert.equal(await p.locator('.ja-atlas-listitem').count(),4);
  await click('[data-atlas-act="culture"]');assert.match(await p.locator('.lg-question h2').textContent(),/代表性文化/);await click('[data-la="study"]');await click('[data-atlas-act="back"]');assert(await p.locator('[data-la="atlas"]').isVisible());
  assert.deepEqual(await ledger(),before);await c.setOffline(true);await p.reload();await p.locator('#offline-label').filter({hasText:'离线学习中'}).waitFor();await enter();assert.equal(await p.locator('.ja-pref').count(),47);await click('[data-atlas-region="冲绳"]');assert.equal(await p.locator('.ja-atlas-listitem').count(),1);assert.deepEqual(await ledger(),before);assert.deepEqual(errors,[]);await c.close();
  console.log('PASS Japan atlas '+w+'x'+h+': actual map click, 47 regions, zoom/drag, mobile pinch, search, quizzes, offline and no storage writes');
 }
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});

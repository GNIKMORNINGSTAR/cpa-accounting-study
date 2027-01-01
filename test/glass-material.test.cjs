'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');const {chromium}=require('playwright');
const docs=path.resolve(__dirname,'../docs'),scope='/cpa-accounting-study/';
const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://localhost').pathname.slice(scope.length)||'index.html',f=path.join(docs,n);if(!req.url.startsWith(scope)||!/^[-\w.]+$/.test(n)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(n)]||'text/plain'});res.end(fs.readFileSync(f));});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
try{
 b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 for(const [w,h,colorScheme] of [[320,720,'light'],[390,844,'dark'],[768,1024,'light'],[1280,900,'dark']]){
  const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600,colorScheme});const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const click=s=>p.locator(s).click();const layout=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth<=1));const ledger=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(x=>x.startsWith('ls-')||x.startsWith('study-language-')).sort().map(k=>[k,localStorage.getItem(k)])));
  const css=async sel=>p.locator(sel).first().evaluate(x=>{const s=getComputedStyle(x);return {bg:s.backgroundColor,img:s.backgroundImage,shadow:s.boxShadow,blur:s.backdropFilter,color:s.color}});
  const material=async(sel,focal=false)=>{const st=await css(sel);assert.match(st.bg,/rgba\(/);assert.match(st.img,/linear-gradient/);assert.match(st.shadow,/inset/);if(focal)assert.match(st.blur,/blur/);return st};
  const flat=async(sel)=>{const st=await css(sel);assert.equal(st.img,'none',sel);assert.equal(st.blur,'none',sel);assert.equal(st.shadow,'none',sel)};
  await p.goto('http://127.0.0.1:'+server.address().port+scope);await p.locator('#offline-label').filter({hasText:'离线包已就绪'}).waitFor();const before=await ledger();assert.match(await p.locator('body').evaluate(x=>getComputedStyle(x).backgroundImage),/linear-gradient/);await material('.hub-hero',true);await material('.topbar',true);await material('.bottomnav',true);await p.locator('.bottomnav button').filter({hasText:'课程'}).click();await material('.hub-tile');await p.locator('.bottomnav button').filter({hasText:'我的'}).click();await material('.stat-panel');await layout();
  await p.locator('.bottomnav button').filter({hasText:'复习'}).click();await p.locator('.seg button').filter({hasText:'记忆卡'}).click();assert(await p.locator('.study-card').isVisible());await material('.study-card',true);await layout();await p.getByRole('button',{name:'显示答案',exact:true}).click();assert(await p.locator('.card-back').isVisible());assert(await p.locator('#studyDock').isVisible());await material('#studyDock',true);await layout();
  if(process.env.GLASS_PREVIEW)await p.screenshot({path:'/tmp/glass-study-'+w+'.png'});
  await click('.brand-icon');await p.locator('.menu button[onclick*="lang"]').first().click();
  await material('.lg-lang');await click('[data-la="lang:ja"]');await material('.lg-ja-hero');await material('.lg-path-item');await layout();
  await click('[data-la="flashcards"]');await click('[data-vocab-action="start:new"]');const front=await material('.lv-flash',true);assert(await p.locator('.lv-word').isVisible());
  if(process.env.GLASS_PREVIEW)await p.screenshot({path:'/tmp/glass-word-'+w+'.png'});
  // Revealing still works; a rating is intentionally not submitted so prior learning is unchanged.
  await click('[data-vocab-action="reveal"]');assert(await p.locator('.lv-reveal').isVisible());assert.equal(await p.locator('.lv-grade').count(),4);await layout();
  await p.emulateMedia({contrast:'more',reducedMotion:'reduce'});assert(await p.evaluate(()=>matchMedia('(prefers-contrast: more)').matches));await flat('.topbar');await flat('.bottomnav');const solid=await css('.lv-flash');assert.equal(solid.img,'none');assert.equal(solid.blur,'none');assert.equal(solid.shadow,'none');assert.notEqual(solid.bg,front.bg);await layout();
  await p.emulateMedia({contrast:'no-preference',reducedMotion:'no-preference'});await material('.lv-flash',true);
  await click('[data-vocab-action="home"]');await click('[data-vocab-action="back"]');await click('[data-la="catalog"]');await click('[data-la="worldatlas"]');await material('.wa-detail',true);await click('.wa-quick [data-world-pick="JPN"]');await click('[data-world-act="japan"]');await material('.ja-atlas-detail',true);await layout();await click('[data-atlas-quick-pick="JP-26"]');assert.match(await p.locator('.ja-detail-title').textContent(),/京都府/);
  if(process.env.GLASS_PREVIEW)await p.screenshot({path:'/tmp/glass-map-'+w+'.png',fullPage:true});
  assert.deepEqual(await ledger(),before);await c.setOffline(true);await p.reload();await p.locator('#offline-label').filter({hasText:'离线学习中'}).waitFor();await click('.brand-icon');await p.locator('.menu button[onclick*="lang"]').first().click();await material('.lg-lang');assert.deepEqual(await ledger(),before);assert.deepEqual(errors,[]);await c.close();
  console.log('PASS glass material '+w+'x'+h+' '+colorScheme+': real CPA recall and fixed controls, global monochrome material, frosted recall, navigation and atlas surfaces, contrast fallback, offline/no progress changes');
 }
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});

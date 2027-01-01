'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright'),docs=path.resolve(__dirname,'../docs'),scope='/cpa-accounting-study/';
const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://localhost').pathname.slice(scope.length)||'index.html',f=path.join(docs,n);if(!req.url.startsWith(scope)||!/^[-\w.]+$/.test(n)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(n)]||'text/plain'});res.end(fs.readFileSync(f));});
const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
const lum=s=>rgb(s).reduce((a,v,i)=>{const c=v/255;return a+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4)},0);
const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
try{
 b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 for(const [w,h,colorScheme] of [[320,720,'light'],[390,844,'light'],[768,1024,'dark'],[1280,900,'dark']]){
 const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600,colorScheme,deviceScaleFactor:1});const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const ledger=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(x=>x.startsWith('ls-')||x.startsWith('study-language-')).sort().map(k=>[k,localStorage.getItem(k)])));
 const inspect=async(domain,preview=true)=>{assert.equal(await p.locator('body').getAttribute('data-exam'),domain);assert.equal(await p.locator('#bottomNav .nav-graphic').count(),4);assert.equal(await p.locator('#bottomNav [aria-current=page]').count(),1);
 const r=await p.evaluate(()=>{const s=getComputedStyle(document.body),el=document.createElement('div');document.body.append(el);const resolve=v=>{el.style.color='var('+v+')';return getComputedStyle(el).color};const d={over:document.documentElement.scrollWidth-document.documentElement.clientWidth,bg:resolve('--bg'),s:resolve('--surface'),ink:resolve('--ink'),muted:resolve('--muted'),main:resolve('--main'),on:resolve('--on-main'),success:resolve('--success'),successbg:resolve('--success-soft'),red:resolve('--red'),redbg:resolve('--red-soft')};el.remove();return d;});
 assert(r.over<=1,domain+' overflow '+r.over);for(const [fg,bg] of [[r.ink,r.bg],[r.muted,r.bg],[r.muted,r.s],[r.main,r.on],[r.success,r.successbg],[r.red,r.redbg]])assert(contrast(fg,bg)>=4.5,domain+' contrast '+fg+' / '+bg+' '+contrast(fg,bg).toFixed(2));
 if(preview&&process.env.DESIGN_PREVIEW)await p.screenshot({path:'/tmp/design-'+domain+'-'+w+'.png'});return r;};
 await p.goto('http://127.0.0.1:'+server.address().port+scope);await p.locator('#offline-label').filter({hasText:'离线包已就绪'}).waitFor();const before=await ledger();
 const cpa=await inspect('cpa');assert.equal(await p.locator('.hub-next.qitem').first().evaluate(x=>getComputedStyle(x).boxShadow),'none');
 await p.locator('button.capsule[onclick*="exam"]').click();await p.locator('.menu button[onclick*="acca"]').first().click();const acca=await inspect('acca');
 await p.locator('.brand-icon').click();await p.locator('.menu button[onclick*="lang"]').first().click();const lang=await inspect('lang');assert.equal(new Set([cpa.main,acca.main,lang.main]).size,1);for(const x of [cpa,acca,lang])for(const k of ['bg','s','ink','muted','main','on'])assert.equal(new Set(rgb(x[k])).size,1,k+' must be achromatic');assert.equal(new Set([cpa.success,acca.success,lang.success]).size,1);assert.equal(new Set([cpa.red,acca.red,lang.red]).size,1);
 await p.locator('[data-la="lang:ja"]').click();await p.locator('[data-la="flashcards"]').click();await p.locator('[data-vocab-action="start:new"]').click();await p.locator('[data-vocab-action="reveal"]').click();assert.equal(await p.locator('.lv-grade').count(),4);await inspect('lang',false);
 if(process.env.DESIGN_PREVIEW)await p.screenshot({path:'/tmp/design-vocab-'+w+'.png'});
 assert.deepEqual(await ledger(),before);assert.deepEqual(errors,[]);await c.close();console.log('PASS design '+w+'x'+h+' '+colorScheme+': shared achromatic palette, 4.5:1 contrast, nav, language recall, no data edits');
 }
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});

'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright');
const raw=require('../content/accounting/batch1/questions.json'),base=require('../docs/data.json');
require('../docs/content-batches.js');
const allAccounting=globalThis.CPABatches.filter(x=>x.subject==='accounting').flatMap(x=>x.questions);
const total=base.questions.length+require('../docs/journal-entry.js').questions.length+allAccounting.length;
const advanced=base.questions.concat(allAccounting).filter(q=>q.id.startsWith('adv26-')||q.id.startsWith('cpa-accounting-q-adv')).length;
const pack=globalThis.CPABatches.find(x=>x.subject==='accounting'&&x.batch===1);
a.deepEqual(pack.questions,raw);
a.equal(raw.length,36);a.equal(raw.filter(q=>q.difficulty===3).length,26);
a.equal(new Set(raw.map(q=>q.kpId)).size>=20,true);
const vals={
1:480+(240-120/6-40*.5)*.25-40*.25,
3:1600*.3,4:300+155-420+18,5:1060-(1000+200*(1-.25))*.8,
11:500-450+30,12:400+(600+160)/8,
22:700-Math.max(620,650),28:250-5-(360-100-40)
};
for(const [n,value] of Object.entries(vals))a.ok(raw[n-1].options[raw[n-1].answerIndexes[0]].includes(value+'万元'),n);
const pairs={6:[800*.7+60,650-(800*.7+60)],7:[(400-80*.25)*.25,(400-80*.25)*.75],14:[(840-140)*.06,840*.06],16:[880-25*.88,120-25*.12],17:[600+50-15+10+25,600],18:[560*.4-500*.4,500*.6-(560*.6-310)],25:[180-180/5*3/12,80+100+20+180/5*3/12],30:[(1000+20+40-60)*.25,(1000+20+40-60)*.25+60*.25-40*.25],31:[300*.2,75-300*.2],32:[100-80,80*.25]};
for(const [n,nums] of Object.entries(pairs)){
 const s=raw[n-1].options[raw[n-1].answerIndexes[0]];
 for(const value of nums)a.ok(s.includes(Number(value.toFixed(2))+'万元'),n+': '+s);
}
for(const q of raw){a.ok(base.knowledgePoints.some(k=>k.id===q.kpId&&k.chapter===q.chapter));a.ok(q.explanation.includes('【进一步追问】')&&q.explanation.includes('【逐项辨析】'));a.ok(q.sourceLinks.length);}
a.equal(raw.filter(q=>q.stem.includes('新列报专题')).length,4);
const docs=path.resolve(__dirname,'../docs'),types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.join(docs,name);if(!/^[-\w.]+$/.test(name)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(name)]||'text/plain'});res.end(fs.readFileSync(f));});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
 try{
 b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.locator('#bottomNav button:nth-child(2)').click();
 await p.locator('[onclick*="goCourse(\'advanced\')"]').click();a.equal(await p.locator('.ch-grid .ch-card').count(),12);
 a.ok((await p.locator('.qb-pager').textContent()).includes(advanced+' 题'));
 await p.locator('.ch-grid .ch-card').filter({hasText:raw[0].topic}).click();
 a.ok(await p.getByText(raw[0].stem,{exact:false}).first().isVisible());
 await p.locator('.opt').first().click();await p.getByRole('button',{name:'提交',exact:true}).click();
 a.ok((await p.locator('#view').textContent()).includes('进一步追问'));
 const info=await p.evaluate(id=>({n:D.questions.length,advanced:advancedQs().length,ok:store.done[id],old:D.questions.filter(q=>q.id==='acc01-q1').length,overflow:document.documentElement.scrollWidth-innerWidth}),raw[0].id);
 a.deepEqual(info,{n:total,advanced,ok:true,old:1,overflow:0});
 await p.locator('#bottomNav button:nth-child(2)').click();await p.locator('[onclick*="questionBank"]').click();
 await p.locator('[data-qb-query]').fill(raw[35].id);a.equal(await p.locator('[data-qb-count]').textContent(),'符合 1 / '+total+' 题');
 a.deepEqual(errors,[]);await c.close();
 console.log('PASS 36 original cases, 26 high difficulty, 18 independent calculations, stable knowledge-point mapping, actual mobile quiz, 46 paginated advanced cases and full catalog.');
 }finally{await b?.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright');
const types={js:'text/javascript',css:'text/css',json:'application/json',html:'text/html',svg:'image/svg+xml',png:'image/png',webmanifest:'application/manifest+json'};
module.exports=async function isolated(root,test){
 const server=http.createServer((req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
  const file=path.join(root,name),mime=types[name.split('.').pop()];
  if(!/^[-\w.]+$/.test(name)||!mime||!fs.existsSync(file)){res.writeHead(404);return res.end()}
  res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store'});res.end(fs.readFileSync(file));
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  const executablePath=process.env.CHROMIUM_PATH||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
  browser=await chromium.launch({executablePath});
  const url='http://127.0.0.1:'+server.address().port+'/';
  const failures=[];
  async function page(width,height,colorScheme='light'){
   const ctx=await browser.newContext({viewport:{width,height},hasTouch:width<900,isMobile:width<600,colorScheme,reducedMotion:'reduce'});
   const p=await ctx.newPage();
   p.setDefaultTimeout(30000);
   p.on('pageerror',err=>failures.push(err.message));
   return p;
  }
  await test({page,url});
  assert.deepEqual(failures,[]);
 }finally{await browser?.close();server.close()}
};

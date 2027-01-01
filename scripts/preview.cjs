// Personal preview only. Serve a fixed snapshot from the release allowlist, with no sync UI or remote API.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../docs');
const sw=fs.readFileSync(path.join(dir,'sw.js'),'utf8');
const list=JSON.parse(sw.match(/const FILES=(\[[^;]+\]);/)[1].replaceAll("'",'"'));
const mime={js:'text/javascript',css:'text/css',json:'application/json',html:'text/html',svg:'image/svg+xml',png:'image/png',webmanifest:'application/manifest+json'};
const files=new Map();
for(const name of [...list,'sw.js','update.html']){
 assert(/^[a-z0-9-]+\.[a-z]+$/.test(name)&&mime[name.split('.').pop()]);
 let bytes=fs.readFileSync(path.join(dir,name));
 if(name==='index.html'){
  const text=bytes.toString().replace(/<h3>学习同步<\/h3>[\s\S]*?<h3>备份与恢复<\/h3>/,
    '<h3>仅供预览</h3><p>记录保存在当前浏览器。此预览已关闭远端同步，请勿导入个人数据。</p><h3>备份与恢复</h3>')
   .replace(/(font-size:10px">v\d+)<\/span>/,'$1 · 预览</span>')
   .replace('CpaPagesSync.open({...credentials,','CpaPagesSync.open({...credentials,autoSync:false,fetcher:async()=>{throw Error("预览已关闭同步")},');
  assert(text.includes('预览已关闭同步')&&!text.includes('id="sync-code"'));
  bytes=Buffer.from(text);
 }
 files.set('/'+name,bytes);
}
http.createServer((req,res)=>{
 const key=req.url.split('?')[0],name=key==='/'?'/index.html':key;
 if(!['HEAD','GET'].includes(req.method)||!files.has(name)){res.writeHead(404);return res.end()}
 const bytes=files.get(name);
 res.writeHead(200,{'content-type':mime[name.split('.').pop()],'content-length':bytes.length,'cache-control':'no-store',
  'x-content-type-options':'nosniff','referrer-policy':'no-referrer',
  'content-security-policy':"connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"});
 res.end(req.method==='HEAD'?undefined:bytes);
}).listen(3000,'0.0.0.0');

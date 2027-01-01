// Package only the reviewed public PWA inventory, never a repository or user directory.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
function build(target=path.join(root,'clients/dist')){
 const read=file=>fs.readFileSync(path.join(root,'docs',file),'utf8');
 const sw=read('sw.js'),index=read('index.html');
 const version=sw.match(/-pwa-(v\d+)-/)[1];
 assert(index.includes('name="study-build" content="'+version+'"'));
 const files=JSON.parse(sw.match(/const FILES=(\[[^;]+\]);/)[1].replaceAll("'",'"'));
 const keep=files.filter(f=>!['manifest.webmanifest','pwa.js','index.html'].includes(f));
 const js='native-adapter.js';
 const html=index.replace('<script src="pwa.js" defer></script>','<script src="'+js+'"></script>')
  .replace('<link rel="manifest" href="manifest.webmanifest">','')
  .replace('<html lang="zh-CN">','<html lang="zh-CN" data-bundled="true">')
  .replace('首次联网等待顶部显示「离线包已就绪」','应用已内置静态资源')
  .replace('刷新／检查更新','查看更新方式')
  .replace(/<p class="muted small">iPhone 主屏幕和电脑均可.*?<\/p>/,'<p class="muted small">安装同一来源的新版可保留本机记录。升级前建议同步并导出备份。</p>');
 assert(html.includes('src="'+js+'"')&&!html.includes('src="pwa.js"'));
 for(const [,file] of html.matchAll(/(?:src|href)="([\w.-]+\.(?:js|css|png|svg))"/g))assert(file===js||keep.includes(file),file);
 fs.mkdirSync(target,{recursive:true});
 for(const file of keep){
  assert(/^[a-z0-9-]+\.(js|css|json|png|svg)$/.test(file),file);
  fs.copyFileSync(path.join(root,'docs',file),path.join(target,file));
 }
 fs.copyFileSync(path.join(root,'clients/shared',js),path.join(target,js));
 fs.writeFileSync(path.join(target,'index.html'),html);
 assert.deepEqual(fs.readdirSync(target).sort(),[...keep,js,'index.html'].sort(),'Unexpected files in staging directory');
 return {version,files:keep.length+2};
}
if(require.main===module)console.log(build());
module.exports=build;

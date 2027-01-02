const assert=require('node:assert/strict'),{chromium}=require('playwright');
// Run with scripts/preview.cjs serving the isolated preview on local port 3000.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const output=fs.mkdtempSync(path.join(os.tmpdir(),'study-exports-'));
const inspect=`from pathlib import Path
import sys,json,zipfile,xml.etree.ElementTree as ET
folder=Path(sys.argv[1])
files=sorted(folder.glob('*.docx'))
assert len(files)==6
all_ids=set()
for file in files:
 with zipfile.ZipFile(file) as z:
  assert not z.testzip()
  tree=ET.fromstring(z.read('word/document.xml'))
  ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
  headers=[p for p in tree.findall('.//w:p',ns) if p.find('w:pPr/w:pStyle[@w:val="Heading2"]',ns) is not None]
  ids=[''.join(p.itertext()).rsplit('｜',1)[-1] for p in headers]
  expected=json.loads(file.with_suffix('.json').read_text(encoding='utf8'))
  assert len(ids)==len(set(ids)) and ids==expected, file.name
  assert not all_ids.intersection(ids),file.name
  all_ids.update(ids)
  print('PASS',file.name,len(ids),'ordered question IDs, no duplicates, ZIP CRC and XML')
print('PASS',len(all_ids),'unique IDs across six files')`;
(async()=>{
 const executablePath=process.env.CHROMIUM_PATH||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
 const b=await chromium.launch({executablePath});
 try{
  const p=await b.newPage({acceptDownloads:true,viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://**',r=>r.abort());
  await p.goto('http://127.0.0.1:3000/');
  await p.waitForFunction(()=>document.querySelector('#offline-label').textContent.includes('离线包已就绪'));
  assert(await p.locator('.offline-banner').innerText().then(x=>x.includes('预览')));
  await p.evaluate(()=>openSync());
  assert(!await p.locator('#sync-code').count());
  await p.context().setOffline(true);
  await p.reload();
  await p.waitForSelector('.hub-hero');
  const base=await p.evaluate(()=>syncEngine.backup());
  for(const [i,label] of ['会计','审计','财务成本管理','税法','经济法','公司战略与风险管理'].entries()){
   if(i)await p.evaluate(label=>setSubject(label),label);
   await p.locator('#bottomNav button').nth(1).click();
   await p.locator('[onclick*="questionBank"],[data-action="bank"]').first().click();
   // Word follows the visible chapter order, preserving source order within a chapter.
   const ids=await p.evaluate(()=>{
    const chapters=Array.from(document.querySelector('[data-qb-chapter]').options).slice(1).map(o=>o.value);
    const qs=scopeQs();
    const expected=chapters.flatMap(ch=>qs.filter(q=>q.chapter===ch).map(q=>q.id));
    if(expected.length!==qs.length)throw Error('Missing chapter');
    return expected;
   });
   const [download]=await Promise.all([p.waitForEvent('download'),p.locator('[data-qb-all]').click()]);
   assert(!await download.failure());
   const filename=path.join(output,label);
   await download.saveAs(filename+'.docx');
   fs.writeFileSync(filename+'.json',JSON.stringify(ids));
   assert.equal(await p.evaluate(()=>syncEngine.backup()),base);
   console.log('PASS',label,ids.length,'questions, offline Word download, ledger unchanged');
  }
  assert.deepEqual(errors,[]);
  execFileSync('python3',['-c',inspect,output],{stdio:'inherit'});
  console.log('Documents saved in',output);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

// Starts Electron itself with a disposable OS profile. No real credentials or sync repository.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { _electron: electron } = require('playwright');
const temp = fs.mkdtempSync(path.join(os.tmpdir(),'study-desktop-'));
const folder = path.join(temp,'application');
const env = {...process.env, STUDY_SMOKE_PROFILE:temp, HOME:temp, XDG_CONFIG_STUDY_SMOKE_PROFILE:temp, HOME:temp, APPDATA:temp, LOCALAPPDATA:temp};
const screenshot = process.argv[2];
async function run() {
  fs.mkdirSync(folder);
  for (const file of ['package.json','policy.cjs','preload.cjs','main.cjs'])
    fs.copyFileSync(path.join(__dirname,file),path.join(folder,file));
  fs.cpSync(path.join(__dirname,'../dist'),path.join(folder,'web'),{recursive:true});
  const launch = () => electron.launch({
    executablePath: process.env.ELECTRON_PATH, args:[folder], env, timeout:20000
  });
  const errors = [];
  let app = await launch();
  try {
    const win = await app.firstWindow({timeout:12000});
    win.setDefaultTimeout(10000);
    win.on('pageerror', e => errors.push(e.message));
    win.on('console', m => { if (m.type()==='error') errors.push(m.text().slice(0,120)); });
    await win.waitForSelector('#bottomNav button');
    assert.equal(win.url(),'study://app/index.html');
    const checks = await win.evaluate(async () => ({
      secure:isSecureContext, webcrypto:!!crypto.subtle, node:typeof require, host:typeof StudyWindows,
      load:await StudyHost.vault.load(), acca:D.accaQuestions.length, cpa:D.questions.length,
      scripts:[...document.scripts].every(s=>!s.src || s.src.startsWith('study://app/'))
    }));
    assert(checks.secure && checks.webcrypto && checks.scripts);
    assert.equal(checks.node,'undefined');
    assert.equal(checks.host,'object');
    assert.equal(checks.load,'');
    assert.equal(checks.acca,5076);
    assert(checks.cpa >= 766);
    await win.click('#bottomNav button:nth-child(2)');
    await win.click('[onclick="openCloze()"]');
    await win.click('.ch-grid button:first-child');
    await win.getByRole('button',{name:'揭晓答案',exact:true}).click();
    await win.click('.cloze-rate button:nth-child(3)');
    const history = () => JSON.parse(localStorage.getItem('ls-pages-ledger-v1')).events;
    const previous = await win.evaluate(history);
    assert.equal(Object.values(previous).filter(e=>e.kind==='review').length,1);
    await win.keyboard.press('Alt+ArrowLeft');
    await win.waitForSelector('[onclick="openCloze()"]');
    if (screenshot) await win.screenshot({path:screenshot});
    await app.close();
    app = await launch();
    const second = await app.firstWindow({timeout:12000});
    await second.waitForSelector('#bottomNav button',{timeout:10000});
    assert.deepEqual(await second.evaluate(history),previous);
    assert.deepEqual(errors,[]);
    console.log('PASS Electron',process.platform,checks.cpa,'CPA',checks.acca,'ACCA, isolated preload, secure origin, offline review, back shortcut and persisted restart.');
  } finally { await app.close(); }
}
run().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>fs.rmSync(temp,{recursive:true,force:true}));

'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {randomBytes} = require('node:crypto');
const {localResource, permitted, external, exportFile, vault} = require('../clients/windows/policy.cjs');

async function test() {
  assert.equal(localResource('study://app/index.html').name,'index.html');
  assert.equal(localResource('study://app/course-ui.js').type,'text/javascript; charset=utf-8');
  for (const url of ['file:///secret','study://app@other/index.html','study://app/%2fdata.json',
    'study://app/subdir/other.js','study://app/main.cjs','study://other/index.html']) {
    assert.equal(localResource(url),null);
  }
  const base='https://api.github.com/repos/GNIKMORNINGSTAR/cpa-study-data';
  assert(permitted(base,'GET'));
  assert(permitted(base+'/contents/study.enc.json?ref=main','GET'));
  assert(permitted(base+'/contents/study.enc.json','PUT'));
  assert(permitted(base+'/git/blobs/'+'a'.repeat(40),'GET'));
  for (const url of [base+'/contents/other',base+'-other',base.replace('api.github.com','api.github.com.test'),
    'https://example.org/data.json','http://127.0.0.1','file:///secret']) assert(!permitted(url,'GET'));
  assert(!permitted(base,'PUT'));
  assert(!permitted('study://app/index.html','POST'));
  assert(external('https://www.mof.gov.cn/'));
  for (const url of ['file:///a','data:','https://127.0.0.1/','https://login@example.org','http://example.org']) assert(!external(url));
  const base64=Buffer.from('{}').toString('base64');
  assert.equal(exportFile({name:'备份.json',base64}).bytes.toString(),'{}');
  for (const name of ['../file.json','bad.exe','D:bad.json','export.docx','foo\\bar.json'])
    assert.throws(()=>exportFile({name,base64}));
  const folder=await fs.mkdtemp(path.join(os.tmpdir(),'windows-storage-'));
  try {
    const fixture='CPS1.'+randomBytes(24).toString('base64url');
    const sealed=randomBytes(48);
    // Simulate OS key storage through an opaque handle, never create a usable credential.
    const store={
      isAsyncEncryptionAvailable:async()=>true,
      encryptStringAsync:async input=>{assert.equal(input,fixture);return sealed;},
      decryptStringAsync:async bytes=>{assert.deepEqual(bytes,sealed);return {result:fixture};}
    };
    const access=vault(folder,store,'win32');
    assert.equal(await access('load'),'');
    await assert.rejects(access('save','not a profile'));
    await assert.rejects(vault(folder,store,'linux')('save',fixture));
    assert.deepEqual(await fs.readdir(folder),[]);
    await access('save',fixture);
    assert.equal(await access('load'),fixture);
    assert.deepEqual(await fs.readFile(path.join(folder,'study-credential.dat')),sealed);
    store.isAsyncEncryptionAvailable=async()=>false;
    await assert.rejects(access('save',fixture));
    await assert.rejects(access('load'));
    store.isAsyncEncryptionAvailable=async()=>true;
    await Promise.all([access('save',fixture),access('clear')]);
    assert.deepEqual(await fs.readdir(folder),[]);
    console.log('PASS Windows URL boundaries, constrained exports, serialized OS credential storage and unavailable-vault refusal');
  } finally { await fs.rm(folder,{recursive:true,force:true}); }
}
test().catch(error=>{console.error(error);process.exitCode=1;});

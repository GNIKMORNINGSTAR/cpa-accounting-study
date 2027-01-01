const assert=require('node:assert/strict');
require('../docs/pages-sync.js');
const key='ls-pages-ledger-v1',S=CpaPagesSync;
const original=JSON.stringify(S.empty()), map=new Map([[key,original]]);
let denyRead=true,denyWrite=false;
const storage={
 getItem(k){if(denyRead&&k===key)throw Error('denied');return map.get(k)??null},
 setItem(k,v){if(denyWrite&&k===key)throw Error('quota');map.set(k,v)},
 removeItem(k){map.delete(k)}
};
const options={storage,autoSync:false,fetcher:async()=>{throw Error('no test network')}};
assert.throws(()=>S.open(options),/无法读取/);
assert.equal(map.get(key),original);
denyRead=false;
map.set(key,'');assert.throws(()=>S.open(options),/无法识别/);
assert.equal(map.get(key),'');
map.set(key,original);
const engine=S.open(options);
const old=engine.view(),answer={kind:'answer',ref:'a',ok:false};
const attempt=()=>engine.commit({...old,done:{a:false}},'cpa-accounting',answer);
denyWrite=true;
assert.throws(attempt,/保存失败/);
assert.throws(()=>engine.importBackup('{"done":{"old":true}}'),/保存失败/);
assert.equal(engine.view().attemptCount,0);
assert.equal(engine.view().done.old,undefined);
assert.equal(map.get(key),original);
denyWrite=false;
assert.equal(attempt().attemptCount,1);
assert.equal(S.open(options).view().attemptCount,1);
console.log('PASS unreadable or empty ledger, quota failure, atomic import and one successful retry');

import assert from 'node:assert/strict';
import vm from 'node:vm';
import {gzipSync} from 'node:zlib';
import worker from '../src/worker.js';
import {HTML} from '../src/html.js';
import {docCounts, emptyDoc} from '../src/merge.js';

// All data and credentials below are isolated test fixtures, never production.
const fixture={
  chapters:['测试章'],
  knowledgePoints:[{id:'kp-fixture',chapter:'测试章',title:'测试知识点'}],
  questions:[{id:'q-fixture',kpId:'kp-fixture',chapter:'测试章',topic:'测试',
    type:'single',stem:'模拟题',options:['正确','错误'],answerIndexes:[0],standardAnswer:'正确',explanation:'模拟解析'}],
  accaQuestions:[{id:'acca-fixture',chapter:'ACCA FR',topic:'IAS 1',type:'single',stem:'Q?',options:['A','B'],answerIndexes:[0],standardAnswer:'A',explanation:'解析'}],
  presetCards:[],clozeCards:[{key:'card-fixture',front:'测试卡',back:'答案',topic:'测试章',kpId:'kp-fixture'}]
};
const tables={auth:null,sessions:new Map(),state:null,syncdoc:null};
const packed=gzipSync(JSON.stringify(fixture)).toString('base64');
const packedNotes=gzipSync(JSON.stringify({source:'fixture',license:'CC BY-NC-SA 4.0',chapters:[{chapter:'第1章 总论',layers:{basic:'商誉测试'}}]})).toString('base64');
function stmt(sql){return {args:[],bind(...a){this.args=a;return this},
  async all(){if(sql.includes('appdata_notes'))return {results:[{chunk:packedNotes}]};assert.match(sql,/FROM appdata/);return {results:[{chunk:packed}]}},
  async first(){
    if(sql.includes('FROM auth'))return tables.auth;
    if(sql.includes('FROM sessions')){const expires=tables.sessions.get(this.args[0]);return expires?{expires}:null}
    if(sql.includes('FROM syncdoc'))return tables.syncdoc;
    if(sql.includes('FROM state'))return tables.state;
    return null;
  },
  async run(){
    if(sql.startsWith('INSERT INTO auth'))tables.auth={id:1,salt:this.args[0],hash:this.args[1]};
    if(sql.startsWith('INSERT INTO sessions'))tables.sessions.set(this.args[0],this.args[1]);
    if(sql.startsWith('DELETE FROM sessions'))tables.sessions.delete(this.args[0]);
    if(sql.startsWith('INSERT INTO syncdoc'))tables.syncdoc={json:this.args[0],updated_at:this.args[1]};
    return {success:true};
  }
}}
const env={DB:{prepare:stmt,batch:async()=>[]},
  SETUP_CODE:crypto.randomUUID(),SYNC_TOKEN:crypto.randomUUID()};
const password=crypto.randomUUID();
const call=async(path,opts={})=>worker.fetch(new Request('https://mock.invalid'+path,opts),env);
const json=async(path,opts)=>{const r=await call(path,opts);return {status:r.status,body:await r.json(),cookie:r.headers.get('set-cookie')}};
const post=(body,headers={})=>({method:'POST',headers,body:JSON.stringify(body)});
const put=(body,headers={})=>({method:'PUT',headers,body:JSON.stringify(body)});
assert.deepEqual((await json('/api/status')).body,{setup:false,authed:false,questions:1,accaQuestions:1,knowledgePoints:1,clozeCards:1,version:3});
assert.equal((await json('/api/doc')).status,401);
assert.equal((await json('/api/sync')).status,401);
assert.equal((await json('/api/setup',post({code:'wrong',password}))).status,403);
const setup=await json('/api/setup',post({code:env.SETUP_CODE,password}));
assert.equal(setup.status,200);
const cookie=setup.cookie.split(';')[0], auth={cookie};
assert.equal((await json('/api/status',{headers:auth})).body.authed,true);
assert.deepEqual((await json('/api/data',{headers:auth})).body,fixture);
assert.equal((await json('/api/login',post({password:'wrong'}))).status,401);
assert.equal((await json('/api/login',post({password}))).status,200);
console.log('PASS: v2 data, setup, login, and protected API behavior');

const bearer={authorization:'Bearer '+env.SYNC_TOKEN};
const historical={uid:'historical-session',seconds:37,startedAt:1,endedAt:37001,updatedAt:37001,activity:'答题'};
const seeded={...emptyDoc(),sessions:[historical],attempts:[{uid:'existing-attempt',questionId:'q-fixture',correct:true}]};
assert.equal((await json('/api/sync',put({doc:seeded},bearer))).status,200);
const repeat=await json('/api/sync',put(seeded,bearer));
assert.deepEqual(repeat.body.counts,docCounts(seeded));
assert.deepEqual((await json('/api/doc',{headers:auth})).body.doc.sessions,[historical]);
console.log('PASS: repeat sync preserves historical session, no duplicate counts');

// Execute actual inline browser script with an isolated DOM/API harness.
const app={innerHTML:'',textContent:''};
let scheduled=null;
const fakeDocument={
  querySelector(){return app},
  addEventListener(name){assert.notEqual(name,'visibilitychange','timer must not subscribe to visibility changes')}
};
const context=vm.createContext({
  console,window:{},document:fakeDocument,location:{reload(){}},
  fetch:async(path,opts={})=>call(path,{...opts,headers:{...opts.headers,cookie}}),
  setTimeout(fn){scheduled=fn;return 1},clearTimeout(){scheduled=null},
  setInterval(){throw new Error('timer interval must not run')},clearInterval(){throw new Error('timer interval must not run')}
});
const script=HTML.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/\bboot\(\);\s*$/,'');
vm.runInContext(script,context);
const run=s=>vm.runInContext(s,context);
async function flush(){const fn=scheduled;scheduled=null;if(fn)await fn()}
await run('boot()');await flush();
assert.doesNotMatch(app.innerHTML,/累计学习|学习时长|本次 .*秒/);
run('window.startQuiz()');run('window.pick(0)');run('window.submitQ()');await flush();
run("window.go('cards')");run('window.flip()');run("window.gradeCard('card-fixture',3)");await flush();
run("window.go('stats')");assert.doesNotMatch(app.innerHTML,/学习时长/);
const result=await json('/api/doc',{headers:auth});
assert.equal(result.body.doc.attempts.length,2);
assert.equal(result.body.doc.reviewEvents.length,1);
assert.deepEqual(result.body.doc.sessions,[historical]);
assert.equal(result.body.counts.totalSeconds,37);
assert.equal(result.body.doc.cards.find(c=>c.key==='card-fixture').reps,1);
console.log('PASS: quiz, card review, and navigation create no sessions; existing 37 seconds preserved');
assert.equal((await json('/api/logout',post({},auth))).status,200);
assert.equal((await json('/api/doc',{headers:auth})).status,401);
console.log('PASS: logout invalidates login session');

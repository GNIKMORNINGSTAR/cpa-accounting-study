import worker from '../src/worker.js';
const tables={auth:null,sessions:new Map(),state:null};
function stmt(sql){return {args:[],bind(...a){this.args=a;return this},
 async first(){ if(sql.includes('FROM auth'))return tables.auth; if(sql.includes('FROM sessions')){const e=tables.sessions.get(this.args[0]);return e?{expires:e}:null} if(sql.includes('FROM state'))return tables.state; return null},
 async run(){ if(sql.startsWith('INSERT INTO auth'))tables.auth={salt:this.args[0],hash:this.args[1]};
  if(sql.startsWith('INSERT INTO sessions'))tables.sessions.set(this.args[0],this.args[1]);
  if(sql.startsWith('DELETE FROM sessions'))tables.sessions.delete(this.args[0]);
  if(sql.startsWith('INSERT INTO state'))tables.state={json:this.args[0],updated_at:this.args[1]};
  return {success:true}}}}
const env={DB:{prepare:stmt,batch:async()=>[]},SETUP_CODE:'test-code-123'};
const call=async(path,opts={})=>{const r=await worker.fetch(new Request('https://x'+path,opts),env);return {status:r.status,body:await r.json().catch(()=>null),cookie:r.headers.get('set-cookie')}};
console.log('status',await call('/api/status'));
console.log('unauth state', (await call('/api/state')).status);
console.log('bad setup', (await call('/api/setup',{method:'POST',body:JSON.stringify({code:'wrong',password:'password123'})})).status);
const setup=await call('/api/setup',{method:'POST',body:JSON.stringify({code:'test-code-123',password:'password123'})});
console.log('setup',setup.status, !!setup.cookie);
const cookie=setup.cookie.split(';')[0];
console.log('questions',(await call('/api/questions',{headers:{cookie}})).body.questions.length);
console.log('put state',(await call('/api/state',{method:'PUT',headers:{cookie},body:JSON.stringify({state:{attempts:[1],seconds:42}})})).status);
console.log('get state',(await call('/api/state',{headers:{cookie}})).body);
console.log('bad login',(await call('/api/login',{method:'POST',body:JSON.stringify({password:'nope-nope'})})).status);
console.log('good login',(await call('/api/login',{method:'POST',body:JSON.stringify({password:'password123'})})).status);
const home=await worker.fetch(new Request('https://x/'),env); console.log('home',home.status,(await home.text()).includes('继续'));

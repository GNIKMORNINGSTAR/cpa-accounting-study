import { QUESTIONS } from './questions.js';
import { HTML } from './html.js';

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function sha256(s){ return hex(await crypto.subtle.digest('SHA-256', enc.encode(s))); }
async function hashPassword(password, salt){
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash:'SHA-256'}, key, 256);
  return hex(bits);
}
const json = (obj, status=200, headers={}) => new Response(JSON.stringify(obj), {status, headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...headers}});
async function ensureSchema(db){
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS auth (id INTEGER PRIMARY KEY CHECK(id=1), salt TEXT NOT NULL, hash TEXT NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, expires INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY CHECK(id=1), json TEXT NOT NULL, updated_at INTEGER NOT NULL)`)
  ]);
}
function cookie(req, name){
  const c = req.headers.get('cookie')||'';
  for (const part of c.split(';')){ const [k,...v]=part.trim().split('='); if(k===name) return v.join('='); }
  return null;
}
async function authed(req, db){
  const t = cookie(req,'session'); if(!t) return false;
  const row = await db.prepare(`SELECT expires FROM sessions WHERE token_hash=?`).bind(await sha256(t)).first();
  return !!row && row.expires > Date.now();
}
async function newSession(db){
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  await db.prepare(`INSERT INTO sessions(token_hash, expires) VALUES(?,?)`).bind(await sha256(token), Date.now()+1000*60*60*24*30).run();
  return `session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${60*60*24*30}`;
}
export default {
  async fetch(req, env){
    const url = new URL(req.url);
    const db = env.DB;
    if (!url.pathname.startsWith('/api/')){
      return new Response(HTML, {headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});
    }
    await ensureSchema(db);
    if (url.pathname === '/api/status'){
      const a = await db.prepare(`SELECT id FROM auth WHERE id=1`).first();
      return json({setup: !!a, authed: await authed(req, db), questions: QUESTIONS.length});
    }
    if (url.pathname === '/api/setup' && req.method==='POST'){
      const {code, password} = await req.json().catch(()=>({}));
      const a = await db.prepare(`SELECT id FROM auth WHERE id=1`).first();
      if (a) return json({error:'已完成初始化，请直接登录'}, 409);
      if (!env.SETUP_CODE || code !== env.SETUP_CODE) return json({error:'初始化码不正确'}, 403);
      if (!password || password.length < 8) return json({error:'密码至少 8 位'}, 400);
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      await db.prepare(`INSERT INTO auth(id,salt,hash) VALUES(1,?,?)`).bind(salt, await hashPassword(password, salt)).run();
      return json({ok:true}, 200, {'set-cookie': await newSession(db)});
    }
    if (url.pathname === '/api/login' && req.method==='POST'){
      const {password} = await req.json().catch(()=>({}));
      const a = await db.prepare(`SELECT salt,hash FROM auth WHERE id=1`).first();
      if (!a) return json({error:'尚未初始化'}, 409);
      if (!password || await hashPassword(password, a.salt) !== a.hash) return json({error:'密码不正确'}, 401);
      return json({ok:true}, 200, {'set-cookie': await newSession(db)});
    }
    if (url.pathname === '/api/logout' && req.method==='POST'){
      const t = cookie(req,'session');
      if (t) await db.prepare(`DELETE FROM sessions WHERE token_hash=?`).bind(await sha256(t)).run();
      return json({ok:true}, 200, {'set-cookie':'session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'});
    }
    if (!(await authed(req, db))) return json({error:'未登录'}, 401);
    if (url.pathname === '/api/questions') return json({questions: QUESTIONS});
    if (url.pathname === '/api/state' && req.method==='GET'){
      const row = await db.prepare(`SELECT json, updated_at FROM state WHERE id=1`).first();
      return json(row ? {state: JSON.parse(row.json), updatedAt: row.updated_at} : {state:null, updatedAt:0});
    }
    if (url.pathname === '/api/state' && req.method==='PUT'){
      const body = await req.json().catch(()=>null);
      if (!body || typeof body.state !== 'object') return json({error:'数据格式错误'}, 400);
      const now = Date.now();
      await db.prepare(`INSERT INTO state(id,json,updated_at) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET json=excluded.json, updated_at=excluded.updated_at`)
        .bind(JSON.stringify(body.state), now).run();
      return json({ok:true, updatedAt: now});
    }
    return json({error:'not found'}, 404);
  }
};

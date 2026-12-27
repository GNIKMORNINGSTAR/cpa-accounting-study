let DATA=null,NOTES=null;
async function loadNotes(db){ if(NOTES) return NOTES; const r=await db.prepare(`SELECT chunk FROM appdata_notes ORDER BY id`).all();
  const b64=r.results.map(x=>x.chunk).join(''); const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
  const text=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  NOTES=JSON.parse(text); return NOTES; }
async function loadData(db){ if(DATA) return DATA; const r=await db.prepare(`SELECT chunk FROM appdata ORDER BY id`).all();
  const b64=r.results.map(x=>x.chunk).join(''); const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
  const text=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  DATA=JSON.parse(text); return DATA; }
import { HTML } from './html.js';
import { mergeDoc, emptyDoc, docCounts } from './merge.js';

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
    db.prepare(`CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY CHECK(id=1), json TEXT NOT NULL, updated_at INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS syncdoc (id INTEGER PRIMARY KEY CHECK(id=1), json TEXT NOT NULL, updated_at INTEGER NOT NULL)`)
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
async function readDoc(db){
  const row = await db.prepare(`SELECT json, updated_at FROM syncdoc WHERE id=1`).first();
  return row ? JSON.parse(row.json) : emptyDoc();
}
async function writeDoc(db, doc){
  const now = Date.now(); doc.updatedAt = Math.max(doc.updatedAt||0, now);
  await db.prepare(`INSERT INTO syncdoc(id,json,updated_at) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET json=excluded.json, updated_at=excluded.updated_at`)
    .bind(JSON.stringify(doc), now).run();
  return doc;
}
function syncAuthed(req, env){
  const h = req.headers.get('authorization')||'';
  return !!env.SYNC_TOKEN && h === `Bearer ${env.SYNC_TOKEN}`;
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
      const d=await loadData(db); return json({setup: !!a, authed: await authed(req, db), questions: d.questions.length, accaQuestions: (d.accaQuestions||[]).length, knowledgePoints: d.knowledgePoints.length, clozeCards: d.clozeCards.length, version: 3});
    }
    // 双向同步 API：Bearer 令牌鉴权（令牌只存 Worker Secret）
    if (url.pathname === '/api/sync'){
      if (!syncAuthed(req, env)) return json({error:'同步令牌不正确'}, 401);
      if (req.method === 'GET'){ const doc = await readDoc(db); return json({doc, counts: docCounts(doc)}); }
      if (req.method === 'PUT'){
        const body = await req.json().catch(()=>null);
        const incoming = body && typeof body.doc === 'object' ? body.doc : body;
        if (!incoming || typeof incoming !== 'object' || !Array.isArray(incoming.attempts)) return json({error:'数据格式错误'}, 400);
        const merged = await writeDoc(db, mergeDoc(await readDoc(db), incoming));
        return json({ok:true, doc: merged, counts: docCounts(merged)});
      }
      return json({error:'method not allowed'}, 405);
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
    if (url.pathname === '/api/data') return json(await loadData(db));
    if (url.pathname === '/api/notes') return json(await loadNotes(db));
    if (url.pathname === '/api/doc' && req.method==='GET'){
      const doc = await readDoc(db); return json({doc, counts: docCounts(doc)});
    }
    if (url.pathname === '/api/doc' && req.method==='PUT'){
      const body = await req.json().catch(()=>null);
      const incoming = body && typeof body.doc === 'object' ? body.doc : body;
      if (!incoming || typeof incoming !== 'object' || !Array.isArray(incoming.attempts)) return json({error:'数据格式错误'}, 400);
      const merged = await writeDoc(db, mergeDoc(await readDoc(db), incoming));
      return json({ok:true, doc: merged, counts: docCounts(merged)});
    }
    // 旧版兼容
    if (url.pathname === '/api/questions') return json({questions: (await loadData(db)).questions});
    if (url.pathname === '/api/state' && req.method==='GET'){
      const doc = await readDoc(db); return json({state: doc, updatedAt: doc.updatedAt||0});
    }
    return json({error:'not found'}, 404);
  }
};

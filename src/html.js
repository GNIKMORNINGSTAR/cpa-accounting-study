export const HTML = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>CPA《会计》学习空间</title>
<style>
:root{--bg:#f7f7f5;--card:#fff;--text:#1d1d1f;--muted:#6e6e73;--line:#e8e8e6;--accent:#3a7d5c;--accent-soft:#e8f2ec;--bad:#b3402e;--bad-soft:#f9ece9;--radius:18px}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:640px;margin:0 auto;padding:28px 20px 110px}
h1{font-size:28px;font-weight:700;letter-spacing:-.02em;margin:8px 0 4px}h2{font-size:19px;margin:26px 0 10px}
.sub{color:var(--muted);font-size:14px}.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:20px;margin:14px 0}
.btn{display:block;width:100%;padding:16px;border:0;border-radius:14px;background:var(--accent);color:#fff;font-size:17px;font-weight:600;cursor:pointer;min-height:54px}
.btn:active{opacity:.85}.btn.ghost{background:var(--accent-soft);color:var(--accent)}.btn.plain{background:none;color:var(--muted);font-size:15px}
.row{display:flex;gap:12px}.row>*{flex:1}.stat{text-align:center}.stat b{font-size:24px;display:block}.stat span{color:var(--muted);font-size:13px}
.opt{display:block;width:100%;text-align:left;padding:15px 16px;margin:10px 0;border:1.5px solid var(--line);border-radius:14px;background:#fff;font-size:16px;cursor:pointer;min-height:52px}
.opt.sel{border-color:var(--accent);background:var(--accent-soft)}.opt.right{border-color:var(--accent);background:var(--accent-soft)}.opt.wrong{border-color:var(--bad);background:var(--bad-soft)}
input,textarea,select{width:100%;padding:14px;border:1.5px solid var(--line);border-radius:12px;font-size:16px;background:#fff;margin:8px 0}
.tag{display:inline-block;padding:3px 10px;border-radius:99px;background:var(--accent-soft);color:var(--accent);font-size:12px;margin-right:6px}
.explain{background:var(--bg);border-radius:12px;padding:14px;font-size:15px;line-height:1.6;margin:12px 0;white-space:pre-wrap}
nav{position:fixed;left:0;right:0;bottom:0;background:rgba(255,255,255,.92);backdrop-filter:blur(12px);border-top:1px solid var(--line);display:flex;justify-content:center}
nav button{flex:1;max-width:160px;background:none;border:0;padding:12px 0 calc(12px + env(safe-area-inset-bottom));font-size:13px;color:var(--muted);cursor:pointer}
nav button.on{color:var(--accent);font-weight:700}.progress{height:6px;background:var(--line);border-radius:99px;overflow:hidden;margin:10px 0}
.progress i{display:block;height:100%;background:var(--accent);border-radius:99px;transition:width .3s}
.listitem{padding:14px 2px;border-bottom:1px solid var(--line);font-size:15px}.hidden{display:none}
@media(min-width:900px){.wrap{max-width:680px;padding-top:48px}}
</style></head><body><div class="wrap" id="app"></div>
<nav id="nav" class="hidden">
<button data-v="home" class="on">今日</button><button data-v="study">学习</button><button data-v="review">复习</button><button data-v="me">我的</button>
</nav>
<script>
const $=s=>document.querySelector(s); const app=$('#app');
let QUESTIONS=[], state=null, view='home', quiz=null;
const TYPE={single:'单选题',multiple:'多选题',truefalse:'判断题',calc:'计算填空',journal:'分录题',short:'简答题',case:'案例分析'};
function defaultState(){return {attempts:[],wrong:{},cards:{},seconds:0,byDay:{},updatedAt:0}}
async function api(path,opts={}){const r=await fetch(path,{headers:{'content-type':'application/json'},...opts});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'请求失败');return d}
let saveTimer=null;
function save(){state.updatedAt=Date.now();clearTimeout(saveTimer);saveTimer=setTimeout(()=>api('/api/state',{method:'PUT',body:JSON.stringify({state})}).catch(()=>{}),600)}
// 自动计时：页面可见且在学习/答题/复习时累计
let lastTick=Date.now();
setInterval(()=>{const now=Date.now();const dt=Math.round((now-lastTick)/1000);lastTick=now;
 if(state&&!document.hidden&&view!=='home'&&dt>0&&dt<10){state.seconds+=dt;const d=new Date().toISOString().slice(0,10);state.byDay[d]=(state.byDay[d]||0)+dt;if(state.seconds%15===0)save();const el=$('#timer');if(el)el.textContent=fmt(state.byDay[new Date().toISOString().slice(0,10)]||0)}},1000);
document.addEventListener('visibilitychange',()=>{lastTick=Date.now();if(document.hidden&&state)save()});
function fmt(s){return s<60?s+' 秒':Math.floor(s/60)+' 分 '+(s%60)+' 秒'}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function boot(){
 try{const st=await api('/api/status');
  if(!st.setup)return renderSetup();
  if(!st.authed)return renderLogin();
  QUESTIONS=(await api('/api/questions')).questions;
  const s=await api('/api/state'); state=s.state||defaultState();
  $('#nav').classList.remove('hidden'); render();
 }catch(e){app.innerHTML='<div class="card">加载失败：'+esc(e.message)+'</div>'}
}
function renderSetup(){app.innerHTML='<h1>CPA《会计》</h1><p class="sub">首次使用：输入初始化码并设置你的登录密码。之后在手机和电脑用同一密码登录，学习数据自动同步。</p><div class="card"><input id="code" placeholder="初始化码" autocomplete="off"><input id="pw" type="password" placeholder="设置密码（至少 8 位）" autocomplete="new-password"><button class="btn" id="go">开始学习</button><p class="sub" id="err"></p></div>';
 $('#go').onclick=async()=>{try{await api('/api/setup',{method:'POST',body:JSON.stringify({code:$('#code').value.trim(),password:$('#pw').value})});boot()}catch(e){$('#err').textContent=e.message}}}
function renderLogin(){app.innerHTML='<h1>CPA《会计》</h1><p class="sub">输入密码继续学习。</p><div class="card"><input id="pw" type="password" placeholder="密码" autocomplete="current-password"><button class="btn" id="go">登录</button><p class="sub" id="err"></p></div>';
 const go=async()=>{try{await api('/api/login',{method:'POST',body:JSON.stringify({password:$('#pw').value})});boot()}catch(e){$('#err').textContent=e.message}};
 $('#go').onclick=go;$('#pw').onkeydown=e=>{if(e.key==='Enter')go()}}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{view=b.dataset.v;quiz=null;render()});
function render(){document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
 if(quiz)return renderQuiz();
 ({home:renderHome,study:renderStudy,review:renderReview,me:renderMe})[view]()}
function todayKey(){return new Date().toISOString().slice(0,10)}
function stats(){const a=state.attempts;const today=a.filter(x=>x.day===todayKey());
 return {total:a.length,correct:a.filter(x=>x.correct).length,today:today.length,todaySec:state.byDay[todayKey()]||0,wrong:Object.keys(state.wrong).length}}
function renderHome(){const s=stats();const due=Object.values(state.cards).filter(c=>c.due<=todayKey()).length;
 app.innerHTML='<p class="sub">CPA《会计》</p><h1>今天，继续往前一步</h1>'+
 '<div class="card"><div class="row"><div class="stat"><b>'+s.today+'</b><span>今日做题</span></div><div class="stat"><b id="timer">'+fmt(s.todaySec)+'</b><span>今日学习</span></div><div class="stat"><b>'+due+'</b><span>待复习卡</span></div></div></div>'+
 '<button class="btn" id="cont">继续学习</button>'+
 (s.wrong?'<button class="btn ghost" id="wrongBtn" style="margin-top:12px">错题重练（'+s.wrong+'）</button>':'')+
 '<p class="sub" style="margin-top:16px">题库共 '+QUESTIONS.length+' 道原创题 · 学习时长与做题记录自动保存并多端同步</p>';
 $('#cont').onclick=()=>startQuiz(QUESTIONS.filter(q=>!state.attempts.some(a=>a.qid===q.id)).slice(0,10).length?QUESTIONS.filter(q=>!state.attempts.some(a=>a.qid===q.id)).slice(0,10):shuffle(QUESTIONS).slice(0,10));
 const w=$('#wrongBtn');if(w)w.onclick=()=>startQuiz(QUESTIONS.filter(q=>state.wrong[q.id]))}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function renderStudy(){const chapters=[...new Set(QUESTIONS.map(q=>q.chapter))];
 app.innerHTML='<h1>学习</h1><p class="sub">按章节、题型或难度专项练习，或随机组卷。</p><div class="card">'+
 '<select id="ch"><option value="">全部章节</option>'+chapters.map(c=>'<option>'+esc(c)+'</option>').join('')+'</select>'+
 '<select id="ty"><option value="">全部题型</option>'+Object.entries(TYPE).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select>'+
 '<select id="df"><option value="">全部难度</option><option value="1">基础</option><option value="2">进阶</option><option value="3">综合</option></select>'+
 '<button class="btn" id="go">开始练习</button><button class="btn ghost" id="rand" style="margin-top:10px">随机组卷（10 题）</button></div>'+
 '<h2>章节进度</h2>'+chapters.map(c=>{const qs=QUESTIONS.filter(q=>q.chapter===c);const done=qs.filter(q=>state.attempts.some(a=>a.qid===q.id)).length;
  return '<div class="listitem">'+esc(c)+' <span class="sub">'+done+' / '+qs.length+'</span><div class="progress"><i style="width:'+(qs.length?done/qs.length*100:0)+'%"></i></div></div>'}).join('');
 $('#go').onclick=()=>{let qs=QUESTIONS.filter(q=>(!$('#ch').value||q.chapter===$('#ch').value)&&(!$('#ty').value||q.type===$('#ty').value)&&(!$('#df').value||q.difficulty==+$('#df').value));
  if(!qs.length){alert('没有符合条件的题目');return}startQuiz(shuffle(qs).slice(0,10))};
 $('#rand').onclick=()=>startQuiz(shuffle(QUESTIONS).slice(0,10))}
function startQuiz(qs){if(!qs.length)return;quiz={qs,i:0,sel:[],checked:false,correct:0};view='study';render()}
function answerText(q){if(q.type==='single')return 'ABCD'[q.answer]+'. '+q.options[q.answer];
 if(q.type==='multiple')return q.answer.map(i=>'ABCD'[i]).join('、');
 if(q.type==='truefalse')return q.answer?'正确':'错误';return String(q.answer)}
function renderQuiz(){const q=quiz.qs[quiz.i];
 let body='';
 if(q.type==='single'||q.type==='multiple')body=q.options.map((o,i)=>'<button class="opt'+(quiz.sel.includes(i)?' sel':'')+'" data-i="'+i+'">'+'ABCD'[i]+'. '+esc(o)+'</button>').join('');
 else if(q.type==='truefalse')body=['正确','错误'].map((o,i)=>'<button class="opt'+(quiz.sel.includes(i===0)?' sel':'')+'" data-tf="'+(i===0)+'">'+o+'</button>').join('');
 else if(q.type==='calc')body='<input id="ans" inputmode="decimal" placeholder="输入数值（万元）">';
 else body='<textarea id="ans" rows="4" placeholder="写下你的作答，再对照标准答案自评"></textarea>';
 app.innerHTML='<p class="sub">'+(quiz.i+1)+' / '+quiz.qs.length+' · 今日学习 <span id="timer">'+fmt(state.byDay[todayKey()]||0)+'</span></p>'+
 '<div class="progress"><i style="width:'+(quiz.i/quiz.qs.length*100)+'%"></i></div>'+
 '<div><span class="tag">'+esc(q.chapter)+'</span><span class="tag">'+TYPE[q.type]+'</span><span class="tag">'+esc(q.point)+'</span></div>'+
 '<h2 style="line-height:1.5">'+esc(q.stem)+'</h2>'+body+'<div id="fb"></div>'+
 '<button class="btn" id="main" style="margin-top:16px">'+(quiz.checked?(quiz.i+1<quiz.qs.length?'下一题':'完成'):'提交')+'</button>'+
 '<button class="btn plain" id="quit">退出练习</button>';
 app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(quiz.checked)return;
  if(b.dataset.i!==undefined){const i=+b.dataset.i;quiz.sel=q.type==='single'?[i]:(quiz.sel.includes(i)?quiz.sel.filter(x=>x!==i):[...quiz.sel,i])}
  else quiz.sel=[b.dataset.tf==='true'];renderQuiz()});
 $('#quit').onclick=()=>{quiz=null;view='home';save();render()};
 $('#main').onclick=()=>{if(quiz.checked){quiz.i++;quiz.sel=[];quiz.checked=false;
   if(quiz.i>=quiz.qs.length){const c=quiz.correct,n=quiz.qs.length;quiz=null;view='home';save();render();alert('本组完成：答对 '+c+' / '+n)}else renderQuiz();return}
  check(q)}}
function check(q){let correct=null;
 if(q.type==='single')correct=quiz.sel[0]===q.answer;
 else if(q.type==='multiple')correct=JSON.stringify([...quiz.sel].sort())===JSON.stringify([...q.answer].sort());
 else if(q.type==='truefalse')correct=quiz.sel[0]===q.answer;
 else if(q.type==='calc'){const v=parseFloat($('#ans').value);correct=isFinite(v)&&Math.abs(v-q.answer)<0.01}
 if(correct===null){ // 分录/简答/案例：对照自评
  $('#fb').innerHTML='<div class="explain"><b>标准答案</b>\\n'+esc(answerText(q))+'\\n\\n<b>解析</b>\\n'+esc(q.explanation)+'</div><div class="row"><button class="btn ghost" id="ok">我掌握了</button><button class="btn" id="no" style="background:var(--bad)">还没掌握</button></div>';
  $('#main').classList.add('hidden');
  $('#ok').onclick=()=>finish(q,true);$('#no').onclick=()=>finish(q,false);return}
 finish(q,correct)}
function finish(q,correct){quiz.checked=true;if(correct)quiz.correct++;
 state.attempts.push({qid:q.id,correct,day:todayKey(),at:Date.now()});
 if(!correct){state.wrong[q.id]={at:Date.now(),count:(state.wrong[q.id]?.count||0)+1};
  if(!state.cards[q.id])state.cards[q.id]={front:q.stem,back:'答案：'+answerText(q)+'\\n'+q.explanation,due:todayKey(),interval:0,topic:q.chapter+' · '+q.point}}
 else if(state.wrong[q.id])delete state.wrong[q.id];
 save();renderQuiz();
 $('#fb').innerHTML='<div class="explain" style="background:'+(correct?'var(--accent-soft)':'var(--bad-soft)')+'"><b>'+(correct?'答对了':'答错了，已加入错题本')+'</b>\\n正确答案：'+esc(answerText(q))+'\\n\\n'+esc(q.explanation)+'</div>'}
function renderReview(){const due=Object.entries(state.cards).filter(([,c])=>c.due<=todayKey());
 const wrongQs=QUESTIONS.filter(q=>state.wrong[q.id]);
 app.innerHTML='<h1>复习</h1><p class="sub">到期记忆卡 '+due.length+' 张 · 错题 '+wrongQs.length+' 道</p><div id="cardArea"></div>'+
 (wrongQs.length?'<button class="btn ghost" id="rw">错题重练</button>':'')+
 '<h2>错题本</h2>'+(wrongQs.length?wrongQs.map(q=>'<div class="listitem"><span class="tag">'+esc(q.chapter)+'</span>'+esc(q.stem)+'</div>').join(''):'<p class="sub">暂无错题，继续保持。</p>');
 const rw=$('#rw');if(rw)rw.onclick=()=>startQuiz(wrongQs);
 const area=$('#cardArea');
 if(due.length){const [id,c]=due[0];
  area.innerHTML='<div class="card"><p class="sub">'+esc(c.topic||'')+'</p><p style="font-size:17px;line-height:1.6">'+esc(c.front)+'</p><div id="back"></div><button class="btn" id="show">显示答案</button></div>';
  $('#show').onclick=()=>{$('#back').innerHTML='<div class="explain">'+esc(c.back)+'</div><div class="row"><button class="btn" id="again" style="background:var(--bad)">忘了</button><button class="btn ghost" id="good">记住了</button></div>';$('#show').classList.add('hidden');
   const grade=ok=>{c.interval=ok?Math.max(1,(c.interval||0)*2||1):0;const d=new Date();d.setDate(d.getDate()+(ok?c.interval:1));c.due=d.toISOString().slice(0,10);save();renderReview()};
   $('#again').onclick=()=>grade(false);$('#good').onclick=()=>grade(true)}}}
function renderMe(){const s=stats();const rate=s.total?Math.round(s.correct/s.total*100):0;
 const weak={};state.attempts.filter(a=>!a.correct).forEach(a=>{const q=QUESTIONS.find(x=>x.id===a.qid);if(q)weak[q.chapter+' · '+q.point]=(weak[q.chapter+' · '+q.point]||0)+1});
 const weakList=Object.entries(weak).sort((a,b)=>b[1]-a[1]).slice(0,5);
 app.innerHTML='<h1>我的</h1><div class="card"><div class="row"><div class="stat"><b>'+s.total+'</b><span>累计做题</span></div><div class="stat"><b>'+rate+'%</b><span>正确率</span></div><div class="stat"><b>'+fmt(state.seconds)+'</b><span>累计学习</span></div></div></div>'+
 '<h2>薄弱知识点</h2>'+(weakList.length?weakList.map(([k,v])=>'<div class="listitem">'+esc(k)+' <span class="sub">错 '+v+' 次</span></div>').join(''):'<p class="sub">暂无，做题后自动生成。</p>')+
 '<button class="btn plain" id="out" style="margin-top:30px">退出登录</button>';
 $('#out').onclick=async()=>{save();await api('/api/logout',{method:'POST',body:'{}'});location.reload()}}
boot();
</script></body></html>`;

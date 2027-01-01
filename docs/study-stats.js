/* Read-only statistics. Never mutates the ledger or synthesizes dated attempts. */
(function(root){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const number=v=>Number.isFinite(v)&&v>0?Math.floor(v):0;
const percent=(n,d)=>d?Math.round(n/d*100):null;
function model({today,history={},done={},wrong={},cards={},questions=[],cardList=[],chapters=[],events={},scope,range=30,chapter='',filterActivity=false}) {
 // Totals retain all legacy daily counts. Filtered views only count attributable events.
 if(filterActivity){
  const index=new Map([...questions.map(q=>[q.id,q]),...cardList.map(c=>[c.key,c])]);
  history=Object.create(null);
  for(const e of Object.values(events)){
   if(e.kind!=='answer'&&e.kind!=='review')continue;
   const item=index.get(e.ref);
   if(!item||e.scope!==(item.statScope||scope))continue;
   if(chapter&&(item.chapter||item.topic)!==chapter)continue;
   history[e.day]=(history[e.day]||0)+1;
  }
 }
 const span=filterActivity?range:365;
 const heat=Array.from({length:span},(_,i)=>{const date=day(today,i-span+1);return {date,count:number(history[date])}});
 const daysActive=heat.filter(d=>d.count>0).length, total=heat.reduce((s,d)=>s+d.count,0), peak=Math.max(0,...heat.map(d=>d.count));
 const questionsById=new Map(questions.map(q=>[q.id,q]));
 const isWrong=q=>String(q.statScope||scope).startsWith('acca-')?done[q.id]===false:!!wrong[q.id];
 const filtered=questions.filter(q=>!chapter||q.chapter===chapter);
 const selectedCards=cardList.filter(c=>!chapter||c.topic===chapter);
 const due={overdue:0,today:0,new:0,days:Array.from({length:range},(_,i)=>({date:day(today,i+1),wrong:0,card:0}))};
 const buckets=new Map(due.days.map(x=>[x.date,x]));
 const add=(date,type)=>{if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date))return;if(date<today)due.overdue++;else if(date===today)due.today++;else if(buckets.has(date))buckets.get(date)[type]++};
 filtered.forEach(q=>{if(wrong[q.id])add(wrong[q.id].due,'wrong')});
 selectedCards.forEach(c=>{if(cards[c.key])add(cards[c.key].due,'card');else due.new++});
 const accuracy=Array.from({length:range},(_,i)=>({date:day(today,i-range+1),total:0,right:0}));
 const byDay=new Map(accuracy.map(d=>[d.date,d]));
 let allAttempts=0, allRight=0;
 for(const e of Object.values(events)){
  if(e.kind!=='answer'||!questionsById.has(e.ref)||typeof e.ok!=='boolean')continue;
  const expectedScope=questionsById.get(e.ref).statScope||scope;if(expectedScope!=='all'&&e.scope!==expectedScope)continue;
  if(chapter&&questionsById.get(e.ref).chapter!==chapter)continue;
  allAttempts++;if(e.ok)allRight++;
  const row=byDay.get(e.day);if(row){row.total++;if(e.ok)row.right++;}
 }
 const progress=chapters.filter(c=>!chapter||chapter===c).map(ch=>{
  const qs=questions.filter(q=>q.chapter===ch), answered=qs.filter(q=>Object.hasOwn(done,q.id)), right=answered.filter(q=>done[q.id]===true).length;
  return {ch,total:qs.length,answered:answered.length,right,wrong:qs.filter(isWrong).length};
 });
 const types=Object.create(null);
 filtered.forEach(q=>{if(isWrong(q))types[q.type]=(types[q.type]||0)+1});
 const answered=filtered.filter(q=>Object.hasOwn(done,q.id)),right=answered.filter(q=>done[q.id]===true).length;
 return {heat,filterActivity,daysActive,total,peak,due,accuracy,allAttempts,allRight,progress,types,answered:answered.length,right,questionTotal:filtered.length,wrongCount:filtered.filter(isWrong).length,cardTotal:selectedCards.length};
}
function heatHTML(m,today){
 const start=new Date(m.heat[0].date+'T12:00:00').getDay(),offset=(start+6)%7;
 const slots=Array.from({length:offset},()=>null).concat(m.heat),weeks=[];
 for(let p=0;p<slots.length;p+=7)weeks.push(slots.slice(p,p+7));
 const level=n=>!n?0:n<=2?1:n<=5?2:n<=15?3:4;
 let lastMonth='';
 return '<div class="stat-heat-toolbar"><button type="button" class="stat-filter stat-heat-zoom" data-stat-zoom aria-pressed="false">放大查看</button></div><div class="stat-heat-scroll" tabindex="0" aria-label="学习活动热力图，可左右滑动"><div class="stat-heat-grid"><div class="stat-heat-labels"><span></span>'+['一','','三','','五','','日'].map(x=>'<span>'+x+'</span>').join('')+'</div>'+weeks.map(w=>{
 const month=w.find(Boolean)?.date.slice(0,7)||'',label=month!==lastMonth?month.slice(5)+'月':'';lastMonth=month;
 return '<div class="stat-heat-week"><span class="stat-month">'+label+'</span>'+Array.from({length:7},(_,i)=>{const d=w[i];return d?'<button type="button" class="stat-heat-cell h'+level(d.count)+(d.date===today?' is-today':'')+'" data-stat-day="'+d.date+'" data-stat-count="'+d.count+'" aria-label="'+d.date+'：'+d.count+' 项" title="'+d.date+'：'+d.count+' 项"></button>':'<span></span>'}).join('')+'</div>';
 }).join('')+'</div></div><div class="stat-legend">少 '+[0,1,2,3,4].map(n=>'<i class="stat-heat-cell h'+n+'"></i>').join('')+' 多 <span>点按查看当天，左右滑动浏览</span></div><p class="stat-selected" aria-live="polite" id="stat-heat-detail">'+today+' · '+m.heat.at(-1).count+' 项</p>';
}
function dueHTML(m,range){
 const days=m.due.days, group=range===365?30:range===90?7:1, bins=[];
 for(let i=0;i<days.length;i+=group){const rows=days.slice(i,i+group);bins.push({label:rows[0].date.slice(5)+(group>1?'~'+rows.at(-1).date.slice(5):''),wrong:rows.reduce((s,d)=>s+d.wrong,0),card:rows.reduce((s,d)=>s+d.card,0)})}
 const max=Math.max(1,...bins.map(b=>b.wrong+b.card)),sum=bins.reduce((s,b)=>s+b.wrong+b.card,0);
 return '<div class="stat-mini"><div><b class="stat-overdue">'+m.due.overdue+'</b><span>已逾期</span></div><div><b>'+m.due.today+'</b><span>今天到期</span></div><div><b>'+m.due.new+'</b><span>未学新卡</span></div><div><b>'+sum+'</b><span>未来'+range+'天</span></div></div><div class="stat-bars" role="group" aria-label="未来复习到期量">'+bins.map((b,i)=>'<button type="button" class="stat-bar" data-stat-due="'+esc(b.label+'：错题 '+b.wrong+'，记忆卡 '+b.card)+'" title="'+esc(b.label)+'"><span class="stat-bar-fill"><i style="height:'+100*b.card/max+'%"></i><i class="stat-wrong" style="height:'+100*b.wrong/max+'%"></i></span><small>'+((i===0||i===bins.length-1||i===Math.floor(bins.length/2))?b.label.slice(0,5):'')+'</small></button>').join('')+'</div><div class="stat-legend"><i class="stat-dot"></i>记忆卡 <i class="stat-dot stat-wrong"></i>错题 · '+(group===1?'按天':group===7?'每7天':'每30天')+'</div><p class="stat-selected" id="stat-due-detail" aria-live="polite">明天到期 '+(days[0].wrong+days[0].card)+' 项；点击柱子查看明细。</p>';
}
function trendHTML(m,range){
 const group=range===365?30:range===90?7:1, bins=[];
 for(let i=0;i<m.accuracy.length;i+=group){let rows=m.accuracy.slice(i,i+group);bins.push({label:rows[0].date.slice(5)+(group>1?'~'+rows.at(-1).date.slice(5):''),total:rows.reduce((s,d)=>s+d.total,0),right:rows.reduce((s,d)=>s+d.right,0)})}
 const n=bins.reduce((s,b)=>s+b.total,0),r=bins.reduce((s,b)=>s+b.right,0);
 const text=n?percent(r,n)+'% · '+n+' 次答题':'暂无有日期的答题记录';
 return '<p class="stat-sub">'+text+'；空白日期不是0分。仅计入有独立流水的新答题。</p><div class="stat-bars stat-accuracy">'+bins.map((b,i)=>'<button type="button" class="stat-bar" data-stat-accuracy="'+esc(b.label+'：'+(b.total?b.right+'/'+b.total+' 正确（'+percent(b.right,b.total)+'%）':'无记录'))+'"><span class="stat-bar-fill">'+(b.total?'<i style="height:'+Math.max(2,percent(b.right,b.total))+'%"></i>':'')+'</span><small>'+((i===0||i===bins.length-1||i===Math.floor(bins.length/2))?b.label.slice(0,5):'')+'</small></button>').join('')+'</div><p class="stat-selected" id="stat-accuracy-detail" aria-live="polite">点按柱子查看实际答题数。</p>';
}
function html(m,{today,range,chapter,chapters,subject,typeName}){
 const tabs=[30,90,365].map((n,i)=>'<button type="button" class="stat-filter '+(n===range?'on':'')+'" onclick="statRange='+n+';renderStats()">'+['1个月','3个月','1年'][i]+'</button>').join('');
 const select=chapters.length>1?'<select aria-label="统计章节" onchange="statChapter=this.value;renderStats()"><option value="">全部章节</option>'+chapters.map(c=>'<option '+(chapter===c?'selected ':'')+'value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select>':'';
 return '<div class="stat-section-title"><b>'+esc(subject)+' · 学习报告</b>'+select+'</div><div class="stat-panel-grid"><section class="card stat-panel stat-wide"><div class="stat-heading"><h3>学习活动热力图</h3><span>近 '+m.heat.length+' 天 · '+(m.filterActivity?'当前筛选':'全科')+'</span></div><div class="stat-mini stat-heat-summary"><div><b>'+m.daysActive+'</b><span>学习天数</span></div><div><b>'+m.total+'</b><span>累计学习项</span></div><div><b>'+m.peak+'</b><span>单日最高</span></div></div>'+heatHTML(m,today)+'<p class="stat-sub">'+(m.filterActivity?'仅统计能定位到当前科目和章节的答题与复习。旧版每日汇总保留在全科视图。':'含答题、复习和旧版每日汇总。选择科目可按时间和章节查看。')+'</p></section><section class="card stat-panel"><div class="stat-heading"><h3>未来到期</h3><span>错题 &amp; 记忆卡</span></div><div class="stat-filters">'+tabs+'</div>'+dueHTML(m,range)+'<p class="stat-sub">逾期与未学新卡分开显示，预测基于当前计划；不代表每天必须完成的数量。</p></section><section class="card stat-panel"><div class="stat-heading"><h3>正确率趋势</h3><span>真实答题流水</span></div><div class="stat-filters">'+tabs+'</div>'+trendHTML(m,range)+'</section><section class="card stat-panel stat-wide"><div class="stat-heading"><h3>章节掌握度</h3><span>最近一次答题状态</span></div><div class="stat-chapters">'+m.progress.map(p=>'<div class="stat-chapter"><div><b>'+esc(p.ch)+'</b><small>'+p.answered+'/'+p.total+' · '+(p.answered?percent(p.right,p.answered)+'% 正确':'未开始')+'</small></div><div class="stat-track"><i style="width:'+(percent(p.right,p.total)||0)+'%"></i><i class="stat-wrong" style="width:'+(percent(p.answered-p.right,p.total)||0)+'%"></i></div></div>').join('')+'</div><div class="stat-legend"><i class="stat-dot"></i>已答正确 <i class="stat-dot stat-wrong"></i>已答错误 <i class="stat-dot stat-empty"></i>未答</div></section><section class="card stat-panel stat-wide"><div class="stat-heading"><h3>错题题型分布</h3><span>'+m.wrongCount+' 道</span></div>'+(m.wrongCount?Object.entries(m.types).map(([type,n])=>'<div class="stat-chapter"><div><b>'+esc(typeName[type]||type)+'</b><small>'+n+' 道</small></div><div class="stat-track"><i class="stat-wrong" style="width:'+percent(n,m.wrongCount)+'%"></i></div></div>').join(''):'<p class="stat-sub">当前没有错题记录。</p>')+'</section></div>';
}
function bind(el){if(!el?.addEventListener)return;el.querySelectorAll?.('[data-stat-day]').forEach(btn=>btn.addEventListener('click',()=>{const target=el.querySelector('#stat-heat-detail');if(target)target.textContent=btn.dataset.statDay+' · '+btn.dataset.statCount+' 项学习记录'}));for(const [attr,id] of [['due','stat-due-detail'],['accuracy','stat-accuracy-detail']])el.querySelectorAll?.('[data-stat-'+attr+']').forEach(btn=>btn.addEventListener('click',()=>{const target=el.querySelector('#'+id);if(target)target.textContent=btn.dataset['stat'+attr[0].toUpperCase()+attr.slice(1)]}));const scroll=el.querySelector?.('.stat-heat-scroll');if(scroll&&Number.isFinite(scroll.scrollWidth))scroll.scrollLeft=scroll.scrollWidth;const zoom=el.querySelector?.('[data-stat-zoom]');if(zoom&&scroll)zoom.addEventListener('click',()=>{const active=scroll.classList.toggle('stat-zoomed');zoom.textContent=active?'查看全年':'放大查看';zoom.setAttribute('aria-pressed',String(active));scroll.scrollLeft=scroll.scrollWidth})}
const api={model,html,bind,day};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CPAStudyStats=api;
})(typeof window!=='undefined'?window:globalThis);

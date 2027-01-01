/* Course presentation helpers, no storage or network side effects. */
(function(global){
'use strict';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=s=>escape(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');
function richNote(raw){
 const lines=String(raw||'（本层暂无内容）').split(/\r?\n/),out=[];
 let i=0;
 const heading=/^(#{1,6})\s+(.+)$/;
 while(i<lines.length){
  const s=lines[i].trim();if(!s){i++;continue}
  const h=s.match(heading);
  if(h){const level=Math.min(5,h[1].length+1);out.push('<h'+level+'>'+inline(h[2])+'</h'+level+'>');i++;continue}
  if(/^\|.*\|$/.test(s)){
   const rows=[];while(i<lines.length&&/^\|.*\|$/.test(lines[i].trim())){const row=lines[i++].trim().slice(1,-1).split('|').map(x=>x.trim());if(!row.every(x=>/^:?-+:?$/.test(x)))rows.push(row)}
   if(rows.length){out.push('<div class="lesson-table-wrap" tabindex="0" role="region" aria-label="讲义表格"><table><thead><tr>'+rows[0].map(c=>'<th>'+inline(c)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(1).map(r=>'<tr>'+r.map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>')}continue;
  }
  if(/^[-*+]\s+/.test(s)||/^\d+\.\s+/.test(s)){
   const ordered=/^\d+\.\s+/.test(s),matcher=ordered?/^\d+\.\s+/:/^[-*+]\s+/;
   const a=[];while(i<lines.length&&matcher.test(lines[i].trim()))a.push('<li>'+inline(lines[i++].trim().replace(matcher,''))+'</li>');
   out.push('<'+(ordered?'ol':'ul')+'>'+a.join('')+'</'+(ordered?'ol':'ul')+'>');continue;
  }
  if(/^>\s?/.test(s)){out.push('<blockquote>'+inline(s.replace(/^>\s?/,''))+'</blockquote>');i++;continue}
  if(/^---+$/.test(s)){out.push('<hr>');i++;continue}
  if(/^\x60\x60\x60/.test(s)){
   const a=[];i++;while(i<lines.length&&!/^\x60\x60\x60/.test(lines[i].trim()))a.push(lines[i++]);if(i<lines.length)i++;
   out.push('<pre class="lesson-code">'+escape(a.join('\n'))+'</pre>');continue
  }
  out.push('<p>'+inline(s)+'</p>');i++;
 }
 return out.join('');
}
const levels={normal:{label:'基础',className:'foundation'},key:{label:'重点',className:'key'},hard:{label:'难点',className:'hard'}};
function explainCard(k,bundle){
 const card=(bundle?.cards||[]).find(c=>c.id==='fu-kp-'+k.id.slice(2)&&c.kpIds.includes(k.id))||(bundle?.cards||[]).find(c=>c.kpIds.includes(k.id));
 if(!card)return '';
 const refs=(card.sourceRefs||[]).map(r=>({source:bundle.sources?.[r.sourceId],loc:r.loc})).filter(r=>r.source&&/^https:\/\/(?:[a-z0-9-]+\.)*mof\.gov\.cn\//i.test(r.source.url));
 return '<div class="lesson-deep-question"><div class="lesson-overline">理解原理与适用条件</div><h3>'+escape(card.question)+'</h3><p>'+escape(card.answer)+'</p><div class="lesson-reason"><b>为什么这么处理？</b><p>'+escape(card.why)+'</p></div>'+(card.example?'<div class="lesson-example-2"><b>换一个场景</b><p>'+escape(card.example)+'</p></div>':'')+'<div class="lesson-trap"><b>条件边界 / 易混淆点</b><p>'+escape(card.trap)+'</p></div>'+(refs.length?'<details class="lesson-refs"><summary>准则出处与阅读依据</summary><ul>'+refs.map(r=>'<li><a href="'+escape(r.source.url)+'" target="_blank" rel="noopener noreferrer">'+escape(r.source.title)+'</a> · '+escape(r.loc)+'</li>').join('')+'</ul><p class="muted small">原理解释是原创教学推演，并非准则制定机关的原话。</p></details>':'')+'</div>';
}
function sectionHTML(k,i,example,n,visualHTML,extra={}){
 const lv=levels[k.level]||levels.normal,cleanId=/^kp\d{2}-\d+$/.test(k.id)?k.id:'';
 if(!cleanId)return '';
 let content='<article id="lesson-'+cleanId+'" class="lesson-section '+lv.className+'"><div class="lesson-section-head"><div class="lesson-number">'+(i+1).toString().padStart(2,'0')+'</div><div><span class="lesson-label">'+lv.label+'</span><h2>'+escape(k.title)+'</h2></div></div>';
 content+='<div class="lesson-rule"><b>核心规则</b><p>'+escape(example?.rule||k.summary)+'</p></div>';
 if(k.extension)content+='<div class="lesson-understanding"><b>理解与延伸</b><p>'+escape(k.extension.replace(/^延[申伸]：/,''))+'</p></div>';
 if(extra.depthHTML)content+='<div class="lesson-deep-original">'+extra.depthHTML+'</div>';
 const question=explainCard(k,extra.bundle);
 if(question)content+=extra.depthHTML?'<details class="lesson-more-why"><summary>进一步追问与准则依据</summary>'+question+'</details>':question;
 for(const l of example?.lectures||[]){
  content+='<h3>'+escape(l.title)+'</h3>'+richNote(l.body)+'<ul>'+l.references.map(([name,url,date])=>'<li><a rel="noopener noreferrer" target="_blank" href="'+escape(url)+'">'+escape(name)+'</a> · '+escape(date)+'</li>').join('')+'</ul>';
  if(extra.practiceIds?.has(l.id))content+='<button class="btn outline" onclick="practiceSection(\''+cleanId+'\',\''+escape(l.id)+'\')">练习补充讲义</button>';
 }
 if(example?.scenario){
  content+='<div class="lesson-trap"><b>易错提醒</b><p>'+escape(example.trap)+'</p></div>';
  content+='<div class="lesson-case"><div class="lesson-case-label">原创案例 · 先思考，再看解析</div><p>'+escape(example.scenario)+'</p><details class="lesson-answer"><summary>展开解题过程与会计处理</summary><p>'+escape(example.solution)+'</p></details></div>';
 }
 if(visualHTML)content+='<details class="lesson-visual"><summary>展开图解 · 从规则到应用</summary>'+visualHTML+'</details>';
 if(n>0)content+='<div class="lesson-section-foot"><button class="btn outline" onclick="practiceSection(\''+cleanId+'\')">练本节 '+n+' 题 ›</button>'+(extra.journal?'<button class="btn ghost" onclick="openJournal('+k.chapterNo+')">练本章分录</button>':'')+'<span class="muted small">复用原题库与历史记录</span></div>';
 return content+'</article>';
}
global.CPACourseUI={richNote,sectionHTML,escape,levels,explainCard};
})(typeof window!=='undefined'?window:globalThis);

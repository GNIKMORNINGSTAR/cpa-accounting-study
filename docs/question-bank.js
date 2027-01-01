/* Standalone question bank and OOXML .docx exporter for the GitHub Pages site.
 * No network requests, credentials, storage or study-record writes.
 */
(function(root){
'use strict';
const types={single:'单选',multiple:'多选',judge:'判断',calc:'计算',entry:'分录',short:'简答',comprehensive:'综合'};
const difficultyNames={1:'基础',2:'进阶',3:'较难'};
const PAGE_SIZE=20;
function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function xml(value){
 // XML 1.0 permits tabs, LF, CR, and normal Unicode characters.
 return String(value??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
}
function bank(data,exam){
 const acca=exam==='acca';
 const questions=Array.isArray(acca?data.accaQuestions:data.questions)?(acca?data.accaQuestions:data.questions):[];
 const chapters=acca?Array.from(new Set(questions.map(q=>q.chapter))):Array.from(new Set([...(data.chapters||[]),...questions.map(q=>q.chapter)]));
 const rank=new Map(chapters.map((chapter,i)=>[chapter,i]));
 return {title:acca?'ACCA 全科':(data.title||'CPA《会计》'),questions:questions.slice().sort((a,b)=>(rank.get(a.chapter)??999)-(rank.get(b.chapter)??999)),chapters};
}
function filtered(questions,filters={}){
 const words=String(filters.query||'').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
 return questions.filter(q=>{
  if(filters.progress){
   const done=filters.done||{};
   const state=!(q.id in done)?'new':done[q.id]?'right':'wrong';
   if(state!==filters.progress)return false;
  }
  if(filters.chapter&&q.chapter!==filters.chapter)return false;
  if(filters.type&&q.type!==filters.type)return false;
  if(filters.difficulty&&String(q.difficulty)!==String(filters.difficulty))return false;
  const haystack=[q.id,q.chapter,q.topic,q.kpId,q.stem,...(Array.isArray(q.options)?q.options:[])].join(' ').toLocaleLowerCase();
  return words.every(word=>haystack.includes(word));
 });
}
function answer(q){return q.standardAnswer||((q.answerIndexes||[]).map(i=>String.fromCharCode(65+Number(i))+'. '+(q.options||[])[i]).join('；'))||'见解析';}
function optionText(q){return (q.options||[]).map((o,i)=>String.fromCharCode(65+i)+'. '+o);}
function diffLabel(q){return difficultyNames[q.difficulty]||('难度 '+(q.difficulty??'未标注'));}
function prettyDate(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function p(text,style='Normal'){
 const parts=String(text??'').replace(/\r\n?/g,'\n').split('\n');
 return '<w:p><w:pPr><w:pStyle w:val="'+style+'"/></w:pPr><w:r>'+parts.map(t=>'<w:t xml:space="preserve">'+xml(t)+'</w:t>').join('<w:br/>')+'</w:r></w:p>';
}
const xmlHead='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const pkg='http://schemas.openxmlformats.org/package/2006/relationships';
const officeRel='http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
const style=(id,name,size,color,bold=false,outline=null)=>'<w:style w:type="paragraph" w:styleId="'+id+'"'+(id==='Normal'?' w:default="1"':'')+'><w:name w:val="'+name+'"/>'+(id==='Normal'?'':'<w:basedOn w:val="Normal"/>')+'<w:pPr>'+((id==='Heading1'||id==='Heading2')?'<w:keepNext/>':'')+'<w:spacing w:before="'+(id==='Heading1'?300:0)+'" w:after="'+(id==='Title'?280:id==='Heading1'?160:100)+'"/>'+(outline===null?'':'<w:outlineLvl w:val="'+outline+'"/>')+'</w:pPr><w:rPr>'+ (bold?'<w:b/>':'') +'<w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/><w:szCs w:val="'+size+'"/></w:rPr></w:style>';
function docxParts(questions,options={}){
 if(!questions.length)throw new Error('没有可导出的题目');
 const includeAnswers=options.includeAnswers!==false;
 const title=(options.title||'CPA《会计》')+' · 题库'+(includeAnswers?'（含答案与解析）':'（练习版）');
 const body=[p(title,'Title'),p('共 '+questions.length+' 题 · '+(options.scope||'全部题目')+' · '+(options.date||prettyDate()),'Subtitle'),p('原创题库 · 仅供个人学习。题号沿用网站原始 ID；按章节排列。','Subtitle')];
 let chapter=null;
 questions.forEach((q,i)=>{
  if(q.chapter!==chapter){chapter=q.chapter;body.push(p(chapter,'Heading1'));}
  body.push(p((i+1)+'. '+(types[q.type]||q.type||'题目')+'｜'+diffLabel(q)+'｜'+q.id,'Heading2'));
  if(q.topic)body.push(p('考点：'+q.topic,'Meta'));
  if(q.questionKind)body.push(p(q.questionKind+(q.marks?' · '+q.marks+'分':''),'Meta'));
  body.push(p(q.stem));
  optionText(q).forEach(line=>body.push(p(line)));
  if(includeAnswers){
   body.push(p('标准答案：'+answer(q),'Answer'));
   if(q.explanation)body.push(p('解析：'+q.explanation,'Explain'));
  }
 });
 const document=xmlHead+'<w:document xmlns:w="'+W+'"><w:body>'+body.join('')+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>';
 const styles=xmlHead+'<w:styles xmlns:w="'+W+'"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="等线" w:cs="Calibri"/><w:lang w:val="en-US" w:eastAsia="zh-CN"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'+[
  style('Normal','Normal',22,'202020'),style('Title','Title',34,'1E5C46',true),style('Subtitle','Subtitle',20,'666666'),style('Heading1','heading 1',28,'1E5C46',true,0),style('Heading2','heading 2',22,'202020',true,1),style('Meta','Meta',20,'666666'),style('Answer','Answer',22,'1E5C46',true),style('Explain','Explain',21,'303030')
 ].join('')+'</w:styles>';
 const content=xmlHead+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>';
 return {
  '[Content_Types].xml':content,
  '_rels/.rels':xmlHead+'<Relationships xmlns="'+pkg+'"><Relationship Id="rId1" Type="'+officeRel+'officeDocument" Target="word/document.xml"/></Relationships>',
  'word/document.xml':document,
  'word/styles.xml':styles,
  'word/_rels/document.xml.rels':xmlHead+'<Relationships xmlns="'+pkg+'"><Relationship Id="rId1" Type="'+officeRel+'styles" Target="styles.xml"/></Relationships>'
 };
}
function utf8(s){
 if(typeof TextEncoder==='function')return new TextEncoder().encode(String(s));
 const out=[];for(const char of String(s)){let c=char.codePointAt(0);if(c>=0xD800&&c<=0xDFFF)c=0xFFFD;
  if(c<128)out.push(c);
  else if(c<2048)out.push(0xC0|(c>>6),0x80|(c&63));
  else if(c<65536)out.push(0xE0|(c>>12),0x80|((c>>6)&63),0x80|(c&63));
  else out.push(0xF0|(c>>18),0x80|((c>>12)&63),0x80|((c>>6)&63),0x80|(c&63));
 }return Uint8Array.from(out);
}
const crcTable=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let j=0;j<8;j++)c=(c&1)?0xEDB88320^(c>>>1):c>>>1;return c>>>0;});
function crc32(bytes){let c=0xFFFFFFFF;for(const v of bytes)c=crcTable[(c^v)&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0;}
function zip(parts){
 // ZIP "stored" method, UTF-8 names, valid CRC32, central directory + EOCD.
 // A 592-question bank is comfortably below ZIP32 size limits.
 const local=[],central=[];let offset=0,centralSize=0;
 for(const [name,value] of Object.entries(parts)){
  const n=utf8(name),bytes=utf8(value),crc=crc32(bytes);
  const l=new Uint8Array(30+n.length),ld=new DataView(l.buffer);
  ld.setUint32(0,0x04034B50,true);ld.setUint16(4,20,true);ld.setUint16(6,0x0800,true);ld.setUint16(12,33,true);
  ld.setUint32(14,crc,true);ld.setUint32(18,bytes.length,true);ld.setUint32(22,bytes.length,true);ld.setUint16(26,n.length,true);
  l.set(n,30);local.push(l,bytes);
  const c=new Uint8Array(46+n.length),cd=new DataView(c.buffer);
  cd.setUint32(0,0x02014B50,true);cd.setUint16(4,20,true);cd.setUint16(6,20,true);cd.setUint16(8,0x0800,true);cd.setUint16(14,33,true);
  cd.setUint32(16,crc,true);cd.setUint32(20,bytes.length,true);cd.setUint32(24,bytes.length,true);cd.setUint16(28,n.length,true);cd.setUint32(42,offset,true);c.set(n,46);
  central.push(c);centralSize+=c.length;offset+=l.length+bytes.length;
 }
 const end=new Uint8Array(22),ed=new DataView(end.buffer);ed.setUint32(0,0x06054B50,true);ed.setUint16(8,central.length,true);ed.setUint16(10,central.length,true);ed.setUint32(12,centralSize,true);ed.setUint32(16,offset,true);
 const result=new Uint8Array(offset+centralSize+22);let pos=0;for(const part of [...local,...central,end]){result.set(part,pos);pos+=part.length;}return result;
}
function buildDocx(questions,options){return zip(docxParts(questions,options));}
function download(questions,options){
 const bytes=buildDocx(questions,options);
 const name=options.title+'-'+(options.includeAnswers?'含答案解析':'练习版')+'-'+questions.length+'题-'+prettyDate()+'.docx';
 if(root.StudyHost)return root.StudyHost.exportFile(name,bytes);
 const blob=new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
 const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;
 link.download=name;
 document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function mount(host,data,options={}){
 const selected=bank(data,options.exam);
 const total=selected.questions.length;
 const chapterInitial=options.exam==='acca'?(String(options.subject||'').trim()?'ACCA '+String(options.subject).split(' ')[0]:''):'';
 host.innerHTML='<div class="qb-shell"><button class="btn outline qb-back" data-qb-back>‹ 返回课程</button><div class="title-row"><h1>题库总览</h1><span class="badge">'+esc(selected.title)+'</span></div>'+
 (options.exam==='acca'?'<p class="muted small">全库 '+total+' 道原创题与变式，其中参数化变式 '+selected.questions.filter(x=>x.questionKind==='参数化变式').length+' 道。练习限当前科目。</p>':'')+
 '<div class="card qb-controls"><div class="qb-filter-grid"><label><input data-qb-query aria-label="搜索题干、考点或题号" type="search" placeholder="搜索题干、考点或题号" autocomplete="off"></label>'+
 '<label><select aria-label="章节" data-qb-chapter><option value="">全部章节</option>'+selected.chapters.map(ch=>'<option value="'+esc(ch)+'"'+(ch===chapterInitial?' selected':'')+'>'+esc(ch)+'</option>').join('')+'</select></label>'+
 '<label><select aria-label="题型" data-qb-type><option value="">全部题型</option>'+Object.entries(types).filter(([type])=>selected.questions.some(q=>q.type===type)).map(([type,name])=>'<option value="'+type+'">'+name+'</option>').join('')+'</select></label>'+
 '<label><select aria-label="难度" data-qb-diff><option value="">全部难度</option>'+Object.entries(difficultyNames).map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select></label>'+
 '<label><select data-qb-progress aria-label="练习状态"><option value="">全部状态</option><option value="new">未做</option><option value="wrong">上次答错</option><option value="right">上次答对</option></select></label></div>'+
 '<div class="row qb-meta"><span data-qb-count role="status" aria-live="polite" class="badge"></span><button class="btn ghost" data-qb-reset>重置</button><button class="btn" data-qb-run>练习本页</button></div>'+
 '<div class="section qb-export"><label class="qb-check"><input data-qb-answers type="checkbox" checked> Word 含答案和解析</label><div class="row"><button class="btn" data-qb-filtered>导出筛选题</button><button class="btn outline" data-qb-all>导出全部</button></div><div class="muted small" data-qb-status role="status" aria-live="polite"></div></div></div>'+
 '<div class="section" data-qb-results></div><div class="row qb-pager"><button class="btn outline" data-qb-prev>上一页</button><span class="muted small" data-qb-page></span><button class="btn outline" data-qb-next>下一页</button></div></div>';
 const q=s=>host.querySelector(s),query=q('[data-qb-query]'),ch=q('[data-qb-chapter]'),ty=q('[data-qb-type]'),diff=q('[data-qb-diff]'),answers=q('[data-qb-answers]'),results=q('[data-qb-results]'),prev=q('[data-qb-prev]'),next=q('[data-qb-next]'),filteredBtn=q('[data-qb-filtered]'),allBtn=q('[data-qb-all]'),status=q('[data-qb-status]');
 const progress=q('[data-qb-progress]'),run=q('[data-qb-run]');
 let page=0,current=[];
 const pageItems=()=>current.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE);
 run.addEventListener('click',()=>{if(!run.disabled)options.onPractice(pageItems())});
 function draw(){
  current=filtered(selected.questions,{query:query.value,chapter:ch.value,type:ty.value,difficulty:diff.value,progress:progress.value,done:options.progress});
  const pages=Math.max(1,Math.ceil(current.length/PAGE_SIZE));page=Math.max(0,Math.min(page,pages-1));
  q('[data-qb-count]').textContent='符合 '+current.length+' / '+total+' 题';
  q('[data-qb-page]').textContent=current.length?(page+1)+' / '+pages+' 页':'无结果';
  prev.disabled=!current.length||page===0;next.disabled=!current.length||page>=pages-1;
  filteredBtn.disabled=!current.length;allBtn.disabled=!total;
  const activeSubject=options.exam!=='acca'||pageItems().every(item=>item.chapter===chapterInitial);
  run.disabled=!options.onPractice||!current.length||!activeSubject;
  run.textContent=activeSubject?'练习本页':'请选当前科目';
  results.innerHTML=current.length?pageItems().map((item,i)=>
    '<article class="card qb-question"><div class="qb-qhead"><span class="badge">'+esc(types[item.type]||item.type)+'</span><span class="badge grey">'+esc(diffLabel(item))+'</span>'+(item.questionKind?'<span class="badge grey">'+esc(item.questionKind)+'</span>':'')+'<span class="muted small">#'+esc(item.id)+'</span></div><p class="muted small qb-chapter">'+esc(item.chapter)+' · '+esc(item.topic||'')+'</p><div class="qb-stem"><b>'+(page*PAGE_SIZE+i+1)+'.</b> '+esc(item.stem)+'</div>'+
    (optionText(item).length?'<ul class="qb-options">'+optionText(item).map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul>':'')+
    '<details class="qb-detail"><summary>查看标准答案与解析</summary><p class="qb-answer"><b>标准答案：</b>'+esc(answer(item))+'</p><div class="qb-explanation">'+esc(item.explanation||'暂无解析')+'</div></details></article>').join(''):'<div class="card empty"><b>没有匹配题目</b><p>试试调整搜索词或重置筛选。</p></div>';
 }
 const refilter=()=>{page=0;draw();};
 query.addEventListener('input',refilter);[ch,ty,diff,progress].forEach(el=>el.addEventListener('change',refilter));
 q('[data-qb-reset]').addEventListener('click',()=>{query.value=ch.value=ty.value=diff.value=progress.value='';refilter();});
 q('[data-qb-back]').addEventListener('click',()=>{if(options.onBack)options.onBack();});
 prev.addEventListener('click',()=>{page--;draw();results.scrollIntoView({block:'start'});});
 next.addEventListener('click',()=>{page++;draw();results.scrollIntoView({block:'start'});});
 async function doExport(all){
  const items=all?selected.questions:current;const scope=all?'全部题目':(['筛选',ch.value,ty.value?types[ty.value]:'',diff.value?difficultyNames[diff.value]:'',query.value?'搜索：'+query.value:''].filter(Boolean).join(' · '));
  try{await download(items,{title:selected.title,includeAnswers:answers.checked,scope});status.textContent='已发起 '+items.length+' 题 Word 文件下载，请在浏览器下载列表查看。';}
  catch(e){status.textContent='导出失败：请重试或减少筛选题量。';if(options.onNotice)options.onNotice('Word 导出失败');}
 }
 filteredBtn.addEventListener('click',()=>doExport(false));allBtn.addEventListener('click',()=>doExport(true));draw();
}
root.CPAQuestionBank=Object.freeze({bank,filtered,docxParts,buildDocx,crc32,utf8,mount});
})(typeof globalThis!=='undefined'?globalThis:window);


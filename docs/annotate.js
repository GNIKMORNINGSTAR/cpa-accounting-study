/* Teacher-style annotations, strictly derived from the existing question and authored explanation.
   No generated facts, no network, no user writes or persistent state. */
(function (root) {
  'use strict';
  const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clean = s => String(s ?? '').trim();
  const firstSection = (text, names) => {
    for (const name of names) {
      const m = String(text || '').match(new RegExp('【'+name+'】([\\s\\S]*?)(?=【|$)'));
      if (m && clean(m[1])) return clean(m[1]);
    }
    return '';
  };
  // Extract the author's exact first meaningful sentence, never paraphrase or invent.
  function excerpt(s, max=115) {
    const t = clean(s).replace(/^\s*[·•－-]\s*/, '');
    if (t.length <= max) return t;
    const fence = Math.max(t.lastIndexOf('。',max),t.lastIndexOf('；',max),t.lastIndexOf('！',max),t.lastIndexOf('？',max));
    return fence >= max * .42 ? t.slice(0,fence+1) : t.slice(0,max)+'…';
  }
  function choicesFromExplanation(explanation) {
    const block = firstSection(explanation,['逐项辨析','选项辨析','逐项解析']);
    if (!block) return {};
    // Option labels at line/sentence boundaries only. “A设备”等题干引用不应被识别为选项。
    const re = /(?:^|[\n。；;])\s*(?:[·•●]\s*)?(?:选项\s*)?([A-H])(?=[\s.、:：．)）]|[\u4e00-\u9fa5])/g;
    const matches = Array.from(block.matchAll(re));
    const out = {};
    matches.forEach((m,i)=>{
      const part = clean(block.slice(m.index + m[0].length, matches[i+1]?.index ?? block.length)).replace(/^[\s.、:：．)）]+/,'');
      // Require authored rationale beyond the label; ambiguous duplicate labels are ignored.
      if (part.length < 4 || out[m[1]]) { out[m[1]] = null;return; }
      const split=part.match(/^([\s\S]*?)(?:\s*[✓✗√×]\s*[:：]?|[:：])\s*([\s\S]+)$/);
      out[m[1]] = {raw:part,lead:split?clean(split[1]):'',reason:split?clean(split[2]):part};
    });
    // Reject entire mappings that aren't in strictly increasing order (e.g. A设备, B设备).
    const letters=matches.map(m=>m[1].charCodeAt(0));
    if(letters.some((n,i)=>i&&n<=letters[i-1])) return {};
    return out;
  }
  const generic = /^(?:正确|错误|下列|各项|下述|表述|处理|可以|应当|企业|公司|本题|万元|元|选项|符合|一个|属于|以下|有关|关于|进行|发生|相关|是否|采用|没有|需要)$/;
  const qualifiers = ['一律','均应','全部','所有','必然','任何','只有','只能','不需要','无需','不得','不能','可以','不确认','不计提','不包括','不考虑','无需处理','永远','一定','无论','不变','提前','次年','次月','当月','年末','月末','下月','期初','期末','未履约','超过','可转回','不转回','转回','追溯调整','追溯重述','未来适用'];
  function candidates(original, evidence, others=[]) {
    if(!original || !evidence) return [];
    const found = new Map();
    function add(v, bonus=0) {
      const s=clean(v);
      if(s.length<2 || s.length>18 || generic.test(s) || !/[\u4e00-\u9fff0-9a-zA-Z]/.test(s))return;
      if(!original.includes(s) || !evidence.includes(s)) return;
      if(/[\n。；，、！？:：()（）【】「」"“”]/.test(s)) return;
      // Entire malformed partial numbers/ASCII words are not meaningful anchors.
      if(/^[0-9a-zA-Z]+$/i.test(s) && !/^[A-Za-z]{3,}$|^\d+[.]?\d*$/.test(s))return;
      if (/^\s|\s$/.test(s)) return;
      const overlap=others.filter(o=>o.includes(s)).length;
      const explicitContrast = new RegExp('(?:不是|而非|不应|不得|不能|禁止|错在|误把|误以为|而不是)\\s*[「“]?'+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(evidence);
      const score = Math.min(s.length,8) + bonus - overlap*3 - (s.length>11?4:0) + (explicitContrast?18:0);
      if(!found.has(s)||found.get(s).score<score) found.set(s,{text:s,score});
    }
    const eb = evidence.matchAll(/[「“‘"『]([^」”’"』]{2,18})[」”’"』]/g);
    for(const m of eb) add(m[1],12);
    for(const q of qualifiers) add(q,10);
    const segments=original.match(/[\u4e00-\u9fff0-9A-Za-z .%]+/g)||[];
    for (const segment of segments) {
      for (let n=Math.min(16,segment.length);n>=3;n--) {
        // Character matches are exact by construction; trim only whitespace. Reject accidental
        // overlaps with generic prose by requiring a meaningful length or full word.
        for(let i=0;i+n<=segment.length;i++){
          const s=segment.slice(i,i+n);
          if(n<=3&&!/[\u4e00-\u9fff]{3}|[A-Za-z]{3}|\d.*[年月日%]/.test(s))continue;
          if (/^[0-9]+$/.test(s)&&n<4)continue;
          if (/^[a-z ]+$/i.test(s) && /[A-Za-z]/.test(segment[i-1]||'') || /^[a-z ]+$/i.test(s)&&/[A-Za-z]/.test(segment[i+n]||'')) continue;
          add(s);
        }
      }
    }
    return Array.from(found.values()).sort((a,b)=>b.score-a.score||b.text.length-a.text.length||original.indexOf(a.text)-original.indexOf(b.text));
  }
  const negativePrompt = /不正确|错误的|错误有|不恰当|不符合|不属于|不应|不得|不能|不包括|不属于|incorrect|not true|except/i;
  function build(q, kp, selected) {
    if(!q||!clean(q.explanation)) return [];
    const options = Array.isArray(q.options)?q.options:[];
    const answers = Array.isArray(q.answerIndexes)?q.answerIndexes:[];
    const selectedSet = selected ? new Set(selected) : null;
    const notes=[];
    const expl=String(q.explanation);
    const why=firstSection(expl,['为什么对','为什么这样算','解题思路','计算过程','解析']) || expl;
    const point=firstSection(expl,['考点定位']);
    const reminder=firstSection(expl,['易错提醒']);
    const judge=q.type==='judge';
    // Gold stem conditions. Red judgment anchor only when the authored explanation explicitly
    // rejects the whole proposition and quotes the exact phrase or cites its absolute qualifier.
    const judgeFalse=judge&&answers.some(i=>/错误|false/i.test(options[i]||''));
    const stemSource = (point+'\n'+why+'\n'+reminder).trim();
    let stemOptions=candidates(q.stem, stemSource);
    const words=[q.topic,...(kp?.keywords||[])].filter(w=>w&&w.length>=3&&!generic.test(w));
    for (const word of words) if(q.stem.includes(word)&&stemSource.includes(word)&&word.length>=2&&word.length<=16)
      stemOptions.push({text:word,score:19});
    stemOptions.sort((a,b)=>b.score-a.score||b.text.length-a.text.length);
    for(const candidate of stemOptions){
      const phrase=candidate.text;
      const start=q.stem.indexOf(phrase),end=start+phrase.length;
      if(notes.some(n=>n.target==='stem'&&q.stem.indexOf(n.text)<end&&q.stem.indexOf(n.text)+n.text.length>start))continue;
      const related=[point,why,reminder].find(e=>e&&e.includes(phrase));
      if(!related) continue;
      let raw=related.split(/(?<=[。；！?？\n])/).find(s=>s.includes(phrase))||related;
      // Keep the source clause containing the phrase, plus its preceding clause when useful.
      if(raw.length<12)raw=related;
      const quoted=new RegExp('[「“‘"『]'+phrase.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[」”’"』]').test(related);
      const rejecting=judgeFalse&&(quoted||qualifiers.includes(phrase))&&/错误|错在|误以为|误把|不能|不应|不允许|禁止|反例|并非|不是/.test(raw);
      notes.push({target:'stem',text:phrase,tone:rejecting?'trap':'key',label:rejecting?'判断辨析':'题干条件',detail:excerpt(raw),source:'原解析'});
      if(notes.filter(n=>n.target==='stem').length>=2)break;
    }
    // Choice notes use only letter-specific rationale in the authored “逐项辨析” section.
    // The official answer marks selection, not necessarily factual truth (negative questions).
    const parsed=choicesFromExplanation(expl);
    if(!judge)options.forEach((option,i)=>{
      const entry=parsed['ABCDEFGH'[i]];
      if(!entry) return;
      const evidence=entry.raw;
      const best=candidates(option,evidence,options.filter((_,idx)=>i!==idx))[0];
      if(!best) return;
      const expected=answers.includes(i);
      const wrongPick=selectedSet&&selectedSet.has(i)!==expected;
      const label=expected?(wrongPick?'漏选定位':'应选依据'):(wrongPick?'错选定位':'不选辨析');
      // Red marks 'not the answer for this item' and is never used on a selected-key choice
      // that is a false proposition in a negative prompt. In negative questions use neutral gold.
      const tone=negativePrompt.test(q.stem)?'key':expected?'support':'trap';
      notes.push({target:'option',option:i,text:best.text,tone,label,detail:excerpt(entry.reason),source:'逐项辨析'});
    });
    // Remove duplicate spans; give a stable visual number to each note.
    const seen=new Set();
    return notes.filter(n=>{
      const k=n.target+'|'+(n.option??'')+'|'+n.text;
      if(seen.has(k))return false;
      seen.add(k);return true;
    }).map((n,i)=>({...n,n:i+1}));
  }
  function mark(original, notes, target, option) {
    const s=String(original??'');
    const spans=notes.filter(n=>n.target===target&&(target!=='option'||n.option===option)).map(n=>({...n,start:s.indexOf(n.text),end:s.indexOf(n.text)+n.text.length})).filter(n=>n.start>=0).sort((a,b)=>a.start-b.start);
    let end=0,out='';
    for(const n of spans) {
      if(n.start<end)continue;
      out+=escape(s.slice(end,n.start))+'<span class="pa-mark pa-'+escape(n.tone)+'" title="批注 '+n.n+'：'+escape(n.label)+'">'+escape(n.text)+'<sup aria-label="批注 '+n.n+'">'+n.n+'</sup></span>';
      end=n.end;
    }
    return out+escape(s.slice(end));
  }
  function panel(notes) {
    if(!notes.length) return '<p class="pa-empty">本题暂无可精确定位的原解析词句，保留完整解析，不自动猜测。</p>';
    return '<ol class="pa-notes">'+notes.map(n=>'<li class="pa-note pa-'+escape(n.tone)+'"><span class="pa-index">'+n.n+'</span><div><span class="pa-label">'+escape(n.label)+(n.target==='option'?' · '+'ABCDEFGH'[n.option]+' 项':'')+'</span><strong>「'+escape(n.text)+'」</strong><p>'+escape(n.detail)+'</p><small>↳ '+escape(n.source)+'原文截取</small></div></li>').join('')+'</ol>';
  }
  let enabled=true;
  function toggle(render){enabled=!enabled; if(typeof render==='function')render();}
  function heading(notes, callbackName) {
    const callback=callbackName==='renderReviewRun'?'renderReviewRun':'renderQ';
    return '<div class="pa-toolbar"><div><h3>手写感解析</h3><small>圈画原题 · 批注来自已有原解析</small></div><button type="button" class="btn ghost" onclick="CPAAnnot.toggle('+callback+')" aria-pressed="'+enabled+'">'+(enabled?'切换普通解析':'启用手写批注')+'</button></div>'+(enabled?panel(notes):'');
  }
  root.CPAAnnot={build,mark,panel,heading,toggle,get enabled(){return enabled;}};
  if(typeof module!=='undefined'&&module.exports)module.exports=root.CPAAnnot;
})(typeof window!=='undefined'?window:globalThis);

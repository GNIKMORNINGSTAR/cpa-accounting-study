const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const src=path.resolve(__dirname,'../docs'),data=JSON.parse(fs.readFileSync(path.join(src,'data.json'),'utf8'));
const ctx={window:null};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['course-lessons.js','course-ui.js'])vm.runInContext(fs.readFileSync(path.join(src,f),'utf8'),ctx);
const cases=ctx.CPACourseLessons,ui=ctx.CPACourseUI;
assert.equal(Object.keys(cases).length,120);
assert.deepEqual(Object.keys(cases).sort(),data.knowledgePoints.map(k=>k.id).sort());
assert.equal(new Set(Object.values(cases).map(x=>x.scenario)).size,120);
for(const chapter of data.chapters){
 const kp=data.knowledgePoints.filter(k=>k.chapter===chapter);assert.equal(kp.length,4);
 for(const [i,k] of kp.entries()){
  const e=cases[k.id];for(const f of ['rule','trap','scenario','solution'])assert(e[f].length>=8,k.id+' '+f);
  const related=data.questions.filter(q=>q.kpId===k.id);assert(related.length>0);
  const h=ui.sectionHTML(k,i,e,related.length,'');
  assert(h.includes('id="lesson-'+k.id+'"'));
  assert(h.includes('核心规则')&&h.includes('易错提醒')&&h.includes('原创案例')&&h.includes('展开解题过程'));
  assert(h.includes('练本节 '+related.length+' 题'));
  assert(!h.includes('<details class="lesson-answer" open'),k.id);
 }
}
const sample=ui.richNote('# 标题\n\n**重点**\n\n|项目|金额|\n|---|---|\n|A|20|\n\n- 条件\n> 重要\n<script>alert(1)</script>');
assert(sample.includes('<h2>标题</h2>')&&sample.includes('<strong>重点</strong>')&&sample.includes('<table>')&&sample.includes('<li>条件</li>')&&sample.includes('<blockquote>重要</blockquote>'));
assert(sample.includes('&lt;script&gt;')&&!sample.includes('<script>'));
assert(cases['kp23-2'].solution.includes('旧口径')&&cases['kp30-3'].solution.includes('新制度'));
const baseline=JSON.parse(fs.readFileSync(path.join(src,'data.json'),'utf8'));assert.equal(baseline.questions.length,566);assert.equal(baseline.clozeCards.length,198);assert.equal(baseline.knowledgePoints.length,120);
console.log('PASS: all 30 × 4 existing KP IDs, 120 distinct original scenarios, case concealment, linked exercises, safe rich-text and transition notes.');

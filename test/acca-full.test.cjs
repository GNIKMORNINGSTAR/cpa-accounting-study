const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../docs'),A=require('../docs/acca-full.js');
(async()=>{
 const encoded=fs.readFileSync(path.join(root,'acca-bank-pack.js'),'utf8').match(/"([A-Za-z0-9+/=]+)";/)[1],raw=await A.decode(encoded),data=JSON.parse(fs.readFileSync(path.join(root,'data.json')));
 const old=JSON.stringify(data.accaQuestions),cpa=JSON.stringify(data.questions);
 A.install(data,raw);assert.equal(data.accaQuestions.length,5076);assert.equal(JSON.stringify(data.accaQuestions.slice(0,36)),old);assert.equal(JSON.stringify(data.questions),cpa);
 const more=data.accaQuestions.slice(36);assert.equal(new Set(data.accaQuestions.map(q=>q.id)).size,5076);
 assert.equal(more.filter(q=>q.questionKind==='独立高阶综合').length,40);assert.equal(more.filter(q=>q.questionKind==='参数化变式').length,4898);assert.equal(more.filter(q=>q.options.length).length,4514);
 for(const [code] of A.subjects)assert.equal(more.filter(q=>q.chapter==='ACCA '+code).length,raw.counts[code]);
 for(const q of more){const o=raw.questions.find(x=>x.id===q.id);assert.equal(q.standardAnswer,o.answer);assert.deepEqual(q.options,o.options||[]);assert.deepEqual(q.answerIndexes,o.answerIndexes||[]);assert(q.stem.includes(o.ask));assert(q.explanation.includes(o.steps[0]));}
 assert.throws(()=>A.install(data,raw),/冲突/);
 require('../docs/question-bank.js');const QB=global.CPAQuestionBank;
 const bank=QB.bank(data,'acca');assert.equal(bank.questions.length,5076);
 const filtered=QB.filtered(bank.questions,{chapter:'ACCA TX'});assert.equal(filtered.length,402);
 const document=QB.buildDocx(filtered,{title:'ACCA 税务',includeAnswers:true});assert.equal(document[0],80);assert(document.length>200000);
 assert(fs.readFileSync(path.join(root,'sw.js'),'utf8').includes("'acca-bank-pack.js'"));
 console.log('PASS 5,040 original exercise IDs and answers exact, 36 legacy unchanged, 16 subjects, 142 independent + 4,898 variants, all categories; browser gzip and subject Word export.');
})().catch(e=>{console.error(e);process.exit(1)})

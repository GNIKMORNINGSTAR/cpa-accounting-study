import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../docs/question-bank.js';
const api=globalThis.CPAQuestionBank;
const data=JSON.parse(fs.readFileSync(process.argv[2]||new URL('../docs/data.json',import.meta.url),'utf8'));
const cpa=api.bank(data,'cpa'),acca=api.bank(data,'acca');
assert.equal(cpa.questions.length,556);assert.equal(acca.questions.length,36);assert.equal(cpa.chapters.length,30);
assert.equal(new Set(cpa.questions.map(q=>q.id)).size,cpa.questions.length);
assert(api.filtered(cpa.questions,{query:'附追索权 商业汇票'}).length>0);
const f=api.filtered(cpa.questions,{chapter:'第2章 存货',type:'calc',difficulty:'2'});
assert(f.length>0&&f.every(q=>q.chapter==='第2章 存货'&&q.type==='calc'&&q.difficulty===2));
const document=api.docxParts(cpa.questions,{includeAnswers:true})['word/document.xml'];
const practice=api.docxParts(cpa.questions,{includeAnswers:false})['word/document.xml'];
assert(document.includes('标准答案：'));assert(!practice.includes('标准答案：'));
assert(cpa.questions.every(q=>document.includes(q.id)&&practice.includes(q.id)));
function independentCrc(bytes){let n=0xFFFFFFFF;for(const v of bytes){n^=v;for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xEDB88320:0)}return (n^0xFFFFFFFF)>>>0}
function verifyZip(doc){
 const v=new DataView(doc.buffer);const end=doc.length-22;assert.equal(v.getUint32(end,true),0x06054B50);
 let p=v.getUint32(end+16,true);const count=v.getUint16(end+10,true);assert.equal(count,5);
 for(let i=0;i<count;i++){assert.equal(v.getUint32(p,true),0x02014B50);const size=v.getUint32(p+24,true),off=v.getUint32(p+42,true);assert.equal(v.getUint32(off,true),0x04034B50);const start=off+30+v.getUint16(off+26,true)+v.getUint16(off+28,true);assert.equal(independentCrc(doc.subarray(start,start+size)),v.getUint32(p+16,true));p+=46+v.getUint16(p+28,true)+v.getUint16(p+30,true)+v.getUint16(p+32,true);}
 assert.equal(p,end);
}
const full=api.buildDocx(cpa.questions,{title:cpa.title,includeAnswers:true});verifyZip(full);
const noAnswers=api.buildDocx(cpa.questions,{title:cpa.title,includeAnswers:false});verifyZip(noAnswers);
function fakeElement(){return {value:'',checked:true,disabled:false,innerHTML:'',textContent:'',events:{},addEventListener(n,fn){this.events[n]=fn},scrollIntoView(){}}}
const fields={},host={innerHTML:'',querySelector(s){return fields[s]||(fields[s]=fakeElement())}};api.mount(host,data,{exam:'cpa',subject:'会计'});
const ref=x=>fields['[data-qb-'+x+']'];
assert.equal(ref('count').textContent,'符合 556 / 556 题');assert.equal((ref('results').innerHTML.match(/class="card qb-question"/g)||[]).length,20);assert.equal((ref('results').innerHTML.match(/<details/g)||[]).length,20);
ref('next').events.click();assert.equal(ref('page').textContent,'2 / 28 页');
ref('query').value='存货';ref('query').events.input();assert(ref('page').textContent.startsWith('1 /'));
ref('chapter').value='第2章 存货';ref('type').value='calc';ref('diff').value='2';ref('diff').events.change();assert.equal(ref('count').textContent,'符合 1 / 556 题');
ref('query').value='xxxxxxxxxxx';ref('query').events.input();assert(ref('filtered').disabled&&!ref('all').disabled);
ref('reset').events.click();assert.equal(ref('count').textContent,'符合 556 / 556 题');
if(process.argv[3]){
 fs.writeFileSync(process.argv[3]+'/CPA-会计-全部题库-含答案解析.docx',full);
 fs.writeFileSync(process.argv[3]+'/CPA-会计-筛选练习示例.docx',api.buildDocx(f,{title:cpa.title,includeAnswers:false,scope:'第2章 存货 · 计算 · 进阶'}));
}
console.log('PASS: 556 CPA + 36 ACCA, combined filters, 20-question pagination, correct stable IDs, answer switch, ZIP central directory/CRCs, '+full.length+'-byte full DOCX');


'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto');
const J=require('../docs/journal-entry.js');
const all=J.ITEMS,items=all.slice(44,104),byId=new Map(all.map(q=>[q.id,q]));
// Immutable base content, computed from the published 7189bd6 44-item bank.
assert.equal(crypto.createHash('sha256').update(JSON.stringify(all.slice(0,44))).digest('hex'),'d814f0c65ee21cb8a37502be8ebcb00bf66fb4daaf2c5032f23d920eb55e711b');
assert.equal(items.length,60);
for(const n of [6,13,14,17,19,27])assert.equal(items.filter(q=>q.chapter===n).length,10,n);
assert.equal(items.reduce((n,q)=>n+q.lines.length,0),154);
assert.equal(new Set(items.map(q=>q.title)).size,60);
const round=v=>Math.round(v*100)/100;
// Independent recalculations from the original scenario inputs, rather than from answer lines.
const amounts={
 '06-06':[310+6,310+6],
 '06-07':[Math.min(80,55+12+5),55,Math.min(80-55,12),Math.min(80-55-12,5)],
 '06-08':[Math.min(22-8,12),22-8-12,22-8],
 '06-09':[(100-(80-60))*.3,(100-(80-60))*.3],
 '06-10':[(70+20*.75)*.3,(70+20*.75)*.3],
 '06-11':[60*.3,60*.3],
 '06-12':[20*.3,20*.3],
 '06-13':[190,8,10,180,12,5,190-(180-8+12+5-10)],
 '06-14':[8,8],
 '06-15':[50,45,50-45],
 '13-06':[75-3,3,.5,75+.5],
 '13-07':[112,100,6,112-(100+6)],
 '13-08':[40,40],
 '13-09':[1000,8,1000-(948-8+2),948+2],
 '13-10':[1000*.04,940*.05-1000*.04,940*.05],
 '13-11':[18-6,18-6],
 '13-12':[100-94,100-94],
 '13-13':[7-2,7-2],
 '13-14':[7,7],
 '13-15':[12,12],
 '14-04':[120+12-4+2+8,150-120,150,12-4,2,8],
 '14-05':[42,42],
 '14-06':[112-100,(140-112)-(125-100),140-125],
 '14-07':[100*.25,30*.25,20*.25,100*.25,((100-20)-(100-30))*.25],
 '14-08':[100-94,(94-72)-(100-80),80-72],
 '14-09':[90-70,90-70],
 '14-10':[3,3],
 '14-11':[20,(20+30+40)/3-20,(20+30+40)/3],
 '14-12':[(200-20)/6,(200-20)/6],
 '14-13':[240*.05,240*.05],
 '17-05':[30,80-30,80],
 '17-06':[300*70/200-45,300*70/200-45],
 '17-07':[55,55],
 '17-08':[80*.2-2,80-(80*.2-2),80],
 '17-09':[110,110*100/(100+25),110*25/(100+25)],
 '17-10':[120,12,120-12],
 '17-11':[100,round(100*100/120),100-round(100*100/120)],
 '17-12':[20*250/1000,20*250/1000],
 '17-13':[9,9],
 '17-14':[6,6],
 '19-04':[30*.25,30*.25],
 '19-05':[16*.25,16*.25],
 '19-06':[15-9,15-9],
 '19-07':[80*.25-16,80*.25-16],
 '19-08':[25*.25-5,25*.25-5],
 '19-09':[Math.min(60,40)*.25,Math.min(60,40)*.25],
 '19-10':[10-(40-30)*.25,10-(40-30)*.25],
 '19-11':[(200+10-8-12)*.25,(200+10-8-12)*.25],
 '19-12':[(140-100)*.25-5,(140-100)*.25-5],
 '19-13':[100*.25,100*.25],
 '27-05':[6,6],
 '27-06':[4,4],
 '27-07':[10,10],
 '27-08':[50,50*.4,50*.6],
 '27-09':[100-70,100-70],
 '27-10':[30/5,30/5],
 '27-11':[12+6,12,6],
 '27-12':[(100-70)*.25,(100-70)*.25],
 '27-13':[30*.25,30*.25],
 '27-14':[90,120-90,120]
};
assert.equal(Object.keys(amounts).length,60);
for(const item of items){
 assert.deepEqual(item.lines.map(l=>l.amount),amounts[item.id.slice(3)].map(round),item.id+' independently recalculated');
 // Valid credit/debit but wrong same-sized alternative account must not grade perfect.
 const wrong=item.lines.map((l,i)=>i===0?{...l,account:J.accounts.find(x=>!item.lines.some(y=>y.account===x))}:l);
 const wrongGrade=J.grade(item,wrong);assert(wrongGrade.ready&&wrongGrade.balanced&&!wrongGrade.correct,item.id+' wrong account');
 const flip=item.lines.map(l=>({...l,side:l.side==='D'?'C':'D'}));assert(!J.grade(item,flip).correct,item.id+' reversed');
 assert(J.grade(item,item.lines.slice().reverse()).correct,item.id+' reordered valid entry');
}
const line=(id,account,side,amount)=>assert(byId.get('je-'+id).lines.some(l=>l.account===account&&l.side===side&&l.amount===amount),id+' '+side+' '+account);
line('06-07','预计负债','C',5);line('06-08','长期应收款','D',12);line('06-13','长期股权投资—损益调整','D',8);
line('13-10','债权投资—应计利息','D',40);line('13-10','利息收入','C',47);
line('13-13','信用减值损失','D',5);line('13-13','其他综合收益—信用减值准备','C',5);
line('13-08','利润分配—未分配利润','C',40);line('13-14','投资收益','D',7);
line('14-07','资产处置损益','C',2.5);line('14-13','利息收入','C',12);line('14-04','预计负债','C',8);
line('17-06','合同资产','D',60);line('17-09','合同负债','C',22);line('17-14','主营业务成本','D',6);
line('19-04','其他综合收益','D',7.5);line('19-08','其他综合收益','C',1.25);line('19-13','递延所得税资产','D',25);line('19-13','递延所得税负债','C',25);
line('27-06','年初未分配利润','C',4);line('27-08','存货','C',30);line('27-14','资本公积—资本溢价','D',30);
assert(byId.get('je-13-10').stem.includes('2027')&&byId.get('je-13-10').standard==='2027');
assert(byId.get('je-17-14').stem.includes('2027')&&byId.get('je-17-14').standard==='2027');
assert.equal(byId.get('je-19-13').standard,'I16');
// Exercise one new complex, multi-line scenario through the module mount and callback.
// Verify submit gate, answer hidden, 7-line case fits existing 12-line editor, repeat submit/refresh idempotence.
const html={innerHTML:'',querySelectorAll:()=>[],querySelector:()=>null},graded=[];
const view=J.mount(html,{onGrade:e=>graded.push(e)});
view.dispatch('item:je-06-13');assert(!html.innerHTML.includes('结清该贷方明细余额'));
const item=byId.get('je-06-13');while(view.snapshot().rows.length<item.lines.length)view.dispatch('add');
item.lines.forEach((l,i)=>{view.edit(i,'side',l.side);view.edit(i,'account',l.account);view.edit(i,'amount',l.amount)});
view.dispatch('submit');assert(view.snapshot().result.correct);assert(html.innerHTML.includes('结清该贷方明细余额'));view.dispatch('submit');view.refresh();
assert.equal(graded.length,1);assert.deepEqual(graded[0],{id:item.id,kpId:item.kp,ok:true,score:100,total:100});
console.log('PASS: 60 new questions, exact original 44 SHA, six chapters x10, 154 independent recalculated lines, new 2027 and Interpretation 16, directions/amounts, wrong accounts, complex 7-line entry, one grade.');

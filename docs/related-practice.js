/* Offline, explainable related-question ranking. No learning-record writes. */
(function(root){
'use strict';
// Human-checked contrast sets; exact IDs keep unrelated rules out of the group.
const GROUPS=[
 {id:'impairment-reversal',title:'减值转回：先分资产类型',keywords:['减值转回','跌价转回','价值回升','不得转回'],ids:['acc04-q4','acc02-q4','n05-j1','q3-07-s2','q3-07-j2','acc06-q3','n02-j1','q3-07-m2','x07-m1'],rows:[['存货','原导致跌价因素消失，原计提额内转回。'],['固定资产、无形资产、成本模式投资性房地产、商誉等适用CAS 8的长期资产','确认后不得转回。'],['应收账款预期信用损失','按重新计量结果调整损失准备，可以减少。'],['持有待售资产（适用CAS 42计量）','仅能在划分后确认的减值限额内转回；划分前已确认的减值不恢复，商誉不转回。']],refs:[['存货 CAS 1','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46216.htm'],['资产减值 CAS 8','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46240.htm'],['金融工具 CAS 22','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170908_2694655.htm'],['持有待售 CAS 42','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694145.htm']]},
 {id:'inventory-nrv',title:'存货跌价：材料与产成品、补提与转回',keywords:['材料跌价','可变现净值','补提'],ids:['acc02-q3','acc02-q2','p02-s9','x02-s1','acc02-q4','n02-j1'],rows:[['原材料用于生产','先判断产成品是否发生减值，再测算材料的可变现净值。'],['期初已有准备','期末应有准备减去已有余额才是本期补提；负差额按规定转回。']],refs:[['存货 CAS 1','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46216.htm']]},
 {id:'depreciation',title:'折旧、摊销与停止计提时点',keywords:['折旧时点','不计提折旧','摊销','停止折旧'],ids:['acc03-q5','n03-m1','n03-j1','acc04-q3','n04-j1','q3-15-j2','q2-14-s1','x03-s1'],rows:[['普通固定资产','按月计提，通常当月增加次月计提、当月减少当月仍提。'],['无形资产','使用寿命有限且达到预定用途开始摊销；寿命不确定不摊销。'],['持有待售非流动资产','符合持有待售计量规定后停止折旧、摊销。']],refs:[['固定资产 CAS 4','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46213.htm'],['无形资产 CAS 6','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46242.htm'],['持有待售 CAS 42','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694145.htm']]},
 {id:'development',title:'研发支出：研究阶段和开发阶段',keywords:['研发阶段','开发资本化'],ids:['acc04-q1','n04-m1','q2-04-s1'],rows:[['研究阶段','费用化。'],['开发阶段','同时满足资本化条件的支出才资本化；不能区分阶段时费用化。']],refs:[['无形资产 CAS 6','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46242.htm']]},
 {id:'investment-method',title:'长期股权投资：成本法与权益法',keywords:['成本法','权益法','宣告现金股利'],ids:['n06-s1','n06-j1','q3-06-s1','n06-m1','q2-06-s2','q2-06-m2','q2-06-j2','q2-06-s3','x06-s1'],rows:[['成本法（个别报表）','通常不随子公司净利润调整账面成本；宣告现金股利按份额确认投资收益。'],['权益法','按调整后损益确认投资收益并调整账面价值；现金股利冲减长投。'],['部分处置/追加投资','判断控制、共同控制或重大影响是否改变，区分个别及合并报表。']],refs:[['长期股权投资 CAS 2','https://kjs.mof.gov.cn/zhengcefabu/201403/t20140319_1057127.htm']]},
 {id:'revenue-timing',title:'收入：在时段还是时点确认',keywords:['时段履约','时点控制权','控制权转移'],ids:['n17-m1','q2-17-m1','q2-17-s3','x17-m1','q4-17-j1'],rows:[['在某一时段履约','先逐项判断是否符合三个法定条件之一；再确定履约进度。'],['在某一时点履约','不符合时段条件时，判断客户取得控制权的时点。'],['委托代销','不能只看货物已发出，要判断控制权是否已转移。']],refs:[['收入 CAS 14','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694006.htm']]},
 {id:'share-payments',title:'股份支付：权益结算与现金结算',keywords:['权益结算','现金结算'],ids:['p10-s1','q3-10-j2','q4-10-s1','q3-10-s2','q4-10-j1'],rows:[['权益结算','以授予日公允价值为基础计算；满足服务/非市场条件时根据预计可行权数量调整。'],['现金结算','确认为负债；结算前各资产负债表日及结算日重新计量公允价值。']],refs:[['股份支付 CAS 11','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46237.htm']]},
 {id:'annual-impairment',title:'减值测试：每年必测与减值迹象',keywords:['每年必测','减值迹象','测试时点'],ids:['acc06-q2','q3-07-m1','q3-07-j1','n07-m1','q3-07-s1','acc06-q1'],rows:[['商誉、使用寿命不确定的无形资产、尚未达到预定用途的无形资产','按适用准则每年进行减值测试。'],['一般资产','资产负债表日先判断是否存在减值迹象，再估计可收回金额。']],refs:[['资产减值 CAS 8','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46240.htm'],['无形资产 CAS 6','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46242.htm']]},
 {id:'audit-assertions',title:'审计认定：发生、完整性与截止',keywords:['发生','完整性','截止'],ids:['cpa-audit-q-assertions-1','cpa-audit-q-assertions-2','cpa-audit-q-assertions-3','aud03-q3','aud07-q5','aud08-q5'],rows:[['发生','从已入账记录追查原始凭证，重点识别虚构交易。'],['完整性','从原始凭证或期后付款追到记录，重点识别遗漏。'],['截止','将期末前后交易与实际归属期间比较。']],refs:[['审计准则体系','https://www.cicpa.org.cn/ztzl1/Professional_standards/xxzztx/zyzz/sjzz/']]}
];
const norm=s=>String(s||'').toLowerCase().replace(/[\s·：，。:,.、（）()]/g,'');
const valid=q=>q&&q.id&&Array.isArray(q.options)&&q.options.length>0&&Array.isArray(q.answerIndexes)&&q.answerIndexes.length>0;
function scope(q){
 if(q.chapter?.startsWith('ACCA'))return q.chapter;
 if(/^aud\d{2}-q\d+$/.test(q.id||''))return 'cpa-audit';
 if(q.id?.startsWith('tax-new-'))return 'cpa-tax';
 const m=q.id?.match(/^cpa-(audit|tax|fm|law|strategy)-q-/);return m?'cpa-'+m[1]:'cpa-accounting';
}
function related(q,candidates,knowledge=[],ignore=[],limit=4){
 if(!q||!Array.isArray(candidates))return {items:[],group:null};
 const banned=new Set([q.id,...ignore]),byId=new Map(candidates.filter(x=>valid(x)&&scope(q)===scope(x)).map(x=>[x.id,x]));
 // Primary group is chosen by explicit membership (not keyword-only).
 const g=GROUPS.find(g=>g.ids.includes(q.id));
 const items=[],seen=new Set();const push=(x,reason)=>{if(x&&!banned.has(x.id)&&!seen.has(x.id)&&items.length<limit){items.push({q:x,reason});seen.add(x.id)}};
 if(g)for(const id of g.ids)push(byId.get(id),'易混条件对比');
 const kp=knowledge.find(k=>k.id===q.kpId),kw=(kp?.keywords||[]).map(norm).filter(k=>k.length>=2);
 const t=norm(q.topic);const ranked=[];
 for(const x of byId.values()){
  if(banned.has(x.id)||seen.has(x.id))continue;
  const topic=norm(x.topic),sameKP=!!q.kpId&&q.kpId===x.kpId;
  const sameTopic=!!t&&t===topic;
  const overlap=kw.filter(k=>topic.includes(k)||norm(x.stem).includes(k)).length;
  // Require a direct shared ID, exact meaningful topic, or two chapter-scoped key terms.
  if(!sameKP&&!(sameTopic&&q.chapter===x.chapter)&&!(q.chapter===x.chapter&&overlap>=2))continue;
  ranked.push({q:x,reason:sameKP?'同知识点':sameTopic?'同主题':'同章关键词',score:100*Number(sameKP)+45*Number(sameTopic)+5*overlap+3*Number(x.type!==q.type)+Number(x.difficulty!==q.difficulty)});
 }
 ranked.sort((a,b)=>b.score-a.score||a.q.id.localeCompare(b.q.id));
 for(const r of ranked)push(r.q,r.reason);
 return {items,group:g||null};
}
// Curated cross-format follow-ups only when the objective-question index has no match.
// Edges are directed: a short decision is followed by an application or boundary case.
const transfers={
 'acc02-q5':['n02-c1','发出计价方法如何改变单位成本'],
 'acc03-q4':['q2-03-c1','处置损益从账面价值算起'],
 'n08-s1':['je-08-03','商业承兑到期未付的负债重分类'],
 'p28-j1':['q2-28-c1','亏损情形下检查反稀释'],
 'q2-20-j1':['p20-c1','以交换公允价值核对补价比例'],
 'q3-04-s1':['q3-04-c1','专利权出售的损益计算'],
 'q4-15-j2':['q4-15-c2','退出持有待售分类时重新计量'],
 'q4-16-j2':['q4-16-c2','对比法定与任意盈余公积'],
 'q4-19-j1':['je-19-09','用未来应纳税所得额约束亏损抵扣'],
 'q4-21-s2':['q4-21-c2','债务人修改条款后的计量'],
 'aud04-q4':['aud04-q5','从样本量转向评价样本偏差率'],
 'aud04-q6':['aud04-q7','判断适用性后计算 PPS 样本量'],
 'aud04-q10':['aud04-q12','从异常错报转向评价推断错报'],
 'aud06-q12':['aud06-q13','对照保存要求与归档后补充记录'],
 'aud08-q1':['aud08-q2','区分总体应对与进一步审计程序'],
 'tax-new-vat-02':['tax-new-vat-04','区分混用长期资产与普通共同进项'],
 'cpa-tax-q-vat-basic-2':['cpa-tax-q-vat-basic-1','把进项抵扣条件用于应纳税额计算'],
 'cpa-tax-q-iit-basic-2':['cpa-tax-q-iit-basic-1','用居民个人综合所得练习扣除口径'],
 'cpa-tax-q-ct-basic-2':['cpa-tax-q-ct-basic-1','把计税方法用于消费税计算'],
 'cpa-fm-q-capital-2':['cpa-fm-q-capital-1','将资本结构权重用于计算 WACC'],
 'cpa-fm-q-npv-2':['cpa-fm-q-npv-1','把相关现金流按时点折现'],
 'cpa-law-q-contract-2':['cpa-law-q-contract-1','对比损害赔偿范围与定金效力上限']
};
function practice(q,candidates,knowledge=[],ignore=[],limit=4){
 const plan=related(q,candidates,knowledge,ignore,limit);
 if(plan.items.length||!valid(q)||limit<1||!Object.hasOwn(transfers,q.id))return plan;
 const [id,reason]=transfers[q.id];
 const other=candidates.find(x=>x.id===id);
 if(!other||ignore.includes(id)||scope(q)!==scope(other)||q.chapter!==other.chapter||
    !other.stem||!other.explanation||!other.standardAnswer)return plan;
 return {items:[{q:other,reason}],group:null,transfer:reason};
}
root.CPARelated={GROUPS,related,practice};
})(globalThis);

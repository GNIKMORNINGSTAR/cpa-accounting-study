/* One fictional business, six professional decisions. Reading and sensitivity checks are
 * ungraded. Only opening the existing subject exercises enters the normal question runner. */
(function(root){
'use strict';
const topics=[
 {name:'会计',role:'年末计量',title:'订单盈利能否抵消滞销损失？',
  facts:'2026 年末，晨岸办公有 1,000 把同款办公椅，每把成本 600 元。其中 600 把对应有效且不可撤销的销售合同，单价 680 元。其余 400 把预计单价 550 元。每把预计销售费用 20 元，原已计提跌价准备 8,000 元。金额均不含增值税。',
  task:'分别估计两部分的可变现净值，求本期应补提金额。假设合同能正常履行，原准备全部属于合同外存货。',
  steps:[['合同内','600 × (680 − 20) = 396,000 元，高于成本 360,000 元，期末无需计提。'],['合同外','400 × (550 − 20) = 212,000 元，低于成本 240,000 元，应有准备 28,000 元。'],['本期分录','补提 28,000 − 8,000 = 20,000 元。借记资产减值损失 20,000 元，贷记存货跌价准备 20,000 元。']],
  twist:'如果合同外售价上升至 630 元呢？',answer:'期末单件可变现净值为 610 元。假设原减值因素已消失，只能转回原有 8,000 元，不能把存货调到成本之上。',
  ids:['acc02-q2','je-02-07'],source:['财政部 · 企业会计准则第 1 号（存货）','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46216.htm']},
 {name:'审计',role:'审计证据',title:'盘点无差异，为什么还要查销售合同？',
  facts:'仓库盘点表与账面都列示 1,000 把椅子。销售经理主张全部按每把 680 元的订单价格测算，但只交来 600 把的盖章合同。次年 1 月另有 80 把按 550 元售出。',
  task:'识别直接受影响的认定，并写出两条可执行的审计程序。区分期末已经存在的情况和期后新情况。',
  steps:[['定位风险','实物盘点支持数量方面的证据。将合同价套用于全部存货，可能使存货计价偏高、减值损失偏低。重点关注准确性、计价和分摊。'],['核实合同','检查合同签署时间、数量、交付及撤销条款，追查期后履约和收款。必要时向客户函证重要条款，确认剩余数量是否有合同覆盖。'],['检验估计','选取期后销售追至发票、签收单及回款，核对型号和销售费用。调查价格变化原因，再按合同内外分组重新计算跌价准备。']],
  twist:'若 1 月的低价来自当月突发的仓库水灾呢？',answer:'将受灾品与正常品分开。水灾后处理价未必反映年末状态，应另找年末同类报价和正常交易，并评估重大期后事项是否需要披露。',
  ids:['cpa-audit-q-assertions-1','cpa-audit-q-estimates-2'],source:['中注协 · 审计准则及应用指南','https://www.cicpa.org.cn/xxfb/tzgg/202304/t20230410_64066.html']},
 {name:'财务成本管理',role:'投资决策',title:'自动分拣线能否覆盖垫付资金？',
  facts:'公司考虑购入一条两年期分拣线，当期设备支出 100 万元，另需新增营运资金 12 万元。第一年末净流入 56 万元，第二年末 60 万元，均已考虑所得税且不含营运资金回收。期末无残值，折现率 10%。',
  task:'先按全额收回营运资金测算，再改变回收比例，确定项目可接受的最低回收额。',
  steps:[['列时点','期初流出 112 万元，第一年末流入 56 万元，第二年末流入 60 + 12 = 72 万元。'],['折现','净现值 = −112 + 56 ÷ 1.1 + 72 ÷ 1.1² ≈ −1.59 万元。按题设应放弃。'],['临界值','令净现值为零，所需回收额 = 112 × 1.1² − 56 × 1.1 − 60 = 13.92 万元，超出原垫付的 12 万元。只靠回收营运资金无法转正。']],
  twist:'若第二年还可收回 3 万元税后残值呢？',answer:'净现值增加 3 ÷ 1.1²，按全额收回假设，项目净现值约为 0.89 万元。新的营运资金临界回收额为 10.92 万元。',
  ids:['cpa-fm-q-working-1','cpa-fm-q-npv-1'],source:['中注协 · 2026 专业阶段考试大纲','https://www.cicpa.org.cn/xxfb/tzgg/202603/t20260304_65840.html']},
 {name:'税法',role:'税款核对',title:'含税销售额和退货怎样对齐？',
  facts:'2026 年 12 月，增值税一般纳税人晨岸办公当月含税销售额 113 万元，均为适用 13% 税率的货物。另有前期销售退回含税 11.3 万元，已按规定完成红字发票处理。当期可抵扣进项税额 8 万元，无其他事项。',
  task:'把含税口径换成不含税口径，分别算出销售与退货对应的销项税额，再求应纳税额。',
  steps:[['正常销售','113 ÷ 1.13 × 13% = 13 万元。'],['退货冲减','11.3 ÷ 1.13 × 13% = 1.3 万元。核对退货记录、原发票及红字凭证。'],['应纳税额','当期销项净额 11.7 万元，减去 8 万元可抵扣进项税额，应纳增值税 3.7 万元。']],
  twist:'若开头的 113 万元已经扣除了退货金额呢？',answer:'此时直接由净销售额还原，销项税额 13 万元，应纳 5 万元。再扣一次 1.3 万元就重复了。本例仅按题示期间和一般计税条件计算。',
  ids:['cpa-tax-q-vat-basic-1','tax-new-vat-01'],source:['税务总局 · 增值税法，自 2026 年起施行','https://shanghai.chinatax.gov.cn/sjtax/ztzl/yshj/ldjj/202412/t474700.html']},
 {name:'经济法',role:'合同责任',title:'离职采购员又签了订单，公司要履行吗？',
  facts:'采购员离职后，以晨岸办公名义向老供应商订购一批椅子。公司没有再授权或追认，采购员仍能使用公司邮箱。供应商掌握原有长期交易记录，但新订单价格是以往的三倍。',
  task:'按民法典区分代理权、相对人信赖与合同后果。指出还要查什么证据。',
  steps:[['实际授权','核对原授权范围、终止时间、后续授权和公司追认。题设表明签约时欠缺实际代理权。'],['权利外观','公司邮箱和既往履行记录可提供外观证据。还要查离职通知是否送达、价格异常原因以及供应商是否核验授权。'],['分支结论','若相对人有理由相信行为人有代理权，可成立表见代理，行为有效。若不成立且公司未追认，行为对公司不发生效力。仅凭邮箱不足以下结论。']],
  twist:'若供应商签约前已书面确认收到权限终止通知呢？',answer:'没有重新授权等新事实时，很难主张合理信赖。后续若发生违约损害争议，还需分别证明合同效力、因果关系、损失与可预见性。',
  ids:['cpa-law-q-agency-1','cpa-law-q-contract-2'],source:['民法典第 171、172、584 条','https://www.court.gov.cn/zixun/xiangqing/233181.html']},
 {name:'公司战略与风险管理',role:'经营与控制',title:'扩店前先处理哪一种风险？',
  facts:'周边出现可按月租用办公家具的平台。公司考虑推出以租代售服务，但两家试点店已出现重复出库。销售人员还可自行审批超额折扣并修改库存。',
  task:'分别分析客户需求被替代和库存失真的机制，并为试点设计能验证效果的控制。',
  steps:[['外部压力','按月租用满足灵活配置需求，降低客户一次购置的意愿。先按客户规模与使用周期比较租购总成本和流失去向。'],['内部风险','同一岗位集中审批、销售与库存维护，容易掩盖异常。分离折扣审批和实物发出，订单唯一编号关联出库记录，异常由独立岗位复核。'],['试点判断','每周比较试点店与相似门店的退租率、履约后贡献和重复出库率。事先约定暂停条件，复核通过后再决定扩大试点。']],
  twist:'若租赁收入增加而贡献持续下降呢？',answer:'分拆运输、维修、坏账与闲置成本，检查是否挤出原有销售。仅考核收入会激励低质量扩张，可把增量贡献与履约差错共同纳入考核。',
  ids:['cpa-strategy-q-environment-1','cpa-strategy-q-control-2'],source:['财政部 · 企业内部控制基本规范','https://kjs.mof.gov.cn/zhengcefabu/200807/t20080704_55982.htm']}
];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function sensitivity(rate,salvage){
 const release=12*rate/100;
 return {release,npv:-112+56/1.1+(60+release+salvage)/1.21};
}
function mount(host,active,practice,back){
 let tab=Math.max(0,topics.findIndex(x=>x.name===active)),prior=active;
 const draw=()=>{
  const u=topics[tab];
  host.innerHTML=`<button type="button" class="linkbtn" data-case-back>‹ 返回${esc(prior)}课程</button>
  <h1>晨岸办公的年末复盘</h1>
  <p class="muted small">虚构企业 · 六科实务串讲 · 阅读与试算不计分</p>
  <div class="workshop-tabs">${topics.map((x,i)=>`<button class="btn ${i===tab?'':'outline'}" data-case-tab="${i}" aria-pressed="${i===tab}">${esc(x.role)}</button>`).join('')}</div>
  <article class="card workshop"><span class="muted small">${esc(u.name)} · ${tab+1} / 6</span><h2>${esc(u.title)}</h2>
  <p>${esc(u.facts)}</p><b>${esc(u.task)}</b>
  <details><summary>展开推导</summary>${u.steps.map(([name,text])=>`<h3>${esc(name)}</h3><p>${esc(text)}</p>`).join('')}
  ${tab===2?`<div class="trial"><label>期末营运资金回收比例 <output id="rate-out"></output><input data-rate type="range" min="0" max="100" step="1" value="100"></label>
   <label><input data-resale type="checkbox"> 另有税后残值 3 万元</label><p role="status" data-cash-result></p></div>`:''}
  <details><summary>${esc(u.twist)}</summary><p>${esc(u.answer)}</p></details></details>
  <p><a href="${esc(u.source[1])}" target="_blank" rel="noopener noreferrer">${esc(u.source[0])} ↗</a></p>
  <button class="btn full" data-case-practice>进入${esc(u.name)}关联练习 · 2 题</button></article>`;
  host.querySelectorAll('[data-case-tab]').forEach(b=>b.onclick=()=>{tab=Number(b.dataset.caseTab);draw()});
  host.querySelector('[data-case-back]').onclick=back;
  host.querySelector('[data-case-practice]').onclick=()=>practice(u);
  const slider=host.querySelector('[data-rate]'),resale=host.querySelector('[data-resale]');
  if(slider){
   const calc=()=>{
    const {release,npv}=sensitivity(Number(slider.value),resale.checked?3:0);
    host.querySelector('#rate-out').textContent=slider.value+'%';
    host.querySelector('[data-cash-result]').textContent='收回 '+release.toFixed(2)+' 万元，净现值 '+npv.toFixed(2)+' 万元';
   };
   slider.oninput=resale.onchange=calc;calc();
  }
 };
 draw();
}
const api={topics,mount,sensitivity};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CPAWorkshop=api;
})(globalThis);

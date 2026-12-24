export const QUESTIONS=[
 {
  "id": "q001",
  "chapter": "总论",
  "point": "会计假设",
  "difficulty": 1,
  "type": "single",
  "stem": "下列哪项不属于会计基本假设？",
  "options": [
   "会计主体",
   "持续经营",
   "权责发生制",
   "货币计量"
  ],
  "answer": 2,
  "explanation": "权责发生制是确认、计量和报告的基础，不是基本假设；四大假设为会计主体、持续经营、会计分期、货币计量。"
 },
 {
  "id": "q002",
  "chapter": "总论",
  "point": "信息质量要求",
  "difficulty": 1,
  "type": "multiple",
  "stem": "下列处理体现谨慎性要求的有（ ）。",
  "options": [
   "计提存货跌价准备",
   "确认预计负债",
   "高估资产",
   "计提坏账准备"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "explanation": "谨慎性要求不高估资产收益、不低估负债费用；高估资产与之相反。"
 },
 {
  "id": "q003",
  "chapter": "总论",
  "point": "会计要素",
  "difficulty": 1,
  "type": "truefalse",
  "stem": "所有者权益是资产扣除负债后由所有者享有的剩余权益。",
  "options": [],
  "answer": true,
  "explanation": "这是所有者权益的定义。"
 },
 {
  "id": "q004",
  "chapter": "总论",
  "point": "利得损失",
  "difficulty": 2,
  "type": "single",
  "stem": "下列各项中，属于直接计入所有者权益的利得的是（ ）。",
  "options": [
   "处置固定资产净收益",
   "其他债权投资公允价值上升",
   "收到政府补助",
   "盘盈存货"
  ],
  "answer": 1,
  "explanation": "其他债权投资公允价值变动计入其他综合收益，直接计入所有者权益。"
 },
 {
  "id": "q005",
  "chapter": "总论",
  "point": "计量属性",
  "difficulty": 2,
  "type": "multiple",
  "stem": "下列计量属性中，会计准则允许使用的有（ ）。",
  "options": [
   "历史成本",
   "重置成本",
   "可变现净值",
   "现值",
   "公允价值"
  ],
  "answer": [
   0,
   1,
   2,
   3,
   4
  ],
  "explanation": "五种计量属性均可按准则规定使用。"
 },
 {
  "id": "q006",
  "chapter": "总论",
  "point": "权责发生制",
  "difficulty": 1,
  "type": "journal",
  "stem": "12月预收客户货款80万元，商品次年1月交付。写出12月收款分录（科目与金额）。",
  "options": [],
  "answer": "借：银行存款 80万；贷：合同负债 80万。未交付不确认收入。",
  "explanation": "收款义务已履行、交付义务未履行，确认合同负债。"
 },
 {
  "id": "q007",
  "chapter": "总论",
  "point": "实质重于形式",
  "difficulty": 2,
  "type": "short",
  "stem": "附追索权的应收票据贴现为何通常不终止确认应收票据？",
  "options": [],
  "answer": "票据到期付款人拒付时企业仍须承担付款责任，风险未转移，按实质重于形式确认为借款。",
  "explanation": "关键看风险和报酬是否转移。"
 },
 {
  "id": "q008",
  "chapter": "存货",
  "point": "存货成本",
  "difficulty": 1,
  "type": "single",
  "stem": "下列支出应计入存货成本的是（ ）。",
  "options": [
   "非正常消耗的直接材料",
   "采购运输途中的合理损耗",
   "广告营销费",
   "生产车间日常仓储费"
  ],
  "answer": 1,
  "explanation": "合理损耗计入采购成本；非正常消耗、广告费、日常仓储费计入当期损益。"
 },
 {
  "id": "q009",
  "chapter": "存货",
  "point": "可变现净值",
  "difficulty": 2,
  "type": "calc",
  "stem": "某产成品估计售价100万元，估计销售费用4万元，相关税费1万元。其可变现净值为多少万元？",
  "options": [],
  "answer": 95,
  "explanation": "可变现净值=估计售价-估计销售费用-相关税费=100-4-1=95万元。"
 },
 {
  "id": "q010",
  "chapter": "存货",
  "point": "跌价准备",
  "difficulty": 2,
  "type": "truefalse",
  "stem": "存货跌价准备一经计提，以后期间不得转回。",
  "options": [],
  "answer": false,
  "explanation": "导致减值的因素消失时，存货跌价准备可在原计提金额内转回。"
 },
 {
  "id": "q011",
  "chapter": "存货",
  "point": "发出计价",
  "difficulty": 1,
  "type": "multiple",
  "stem": "企业可采用的存货发出计价方法有（ ）。",
  "options": [
   "先进先出法",
   "加权平均法",
   "个别计价法",
   "后进先出法"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explanation": "我国不允许后进先出法。"
 },
 {
  "id": "q012",
  "chapter": "存货",
  "point": "材料减值",
  "difficulty": 3,
  "type": "calc",
  "stem": "材料成本50万元，加工成产成品还需投入20万元，产成品估计售价65万元，销售费用3万元。材料可变现净值为多少万元？",
  "options": [],
  "answer": 42,
  "explanation": "材料可变现净值=65-20-3=42万元，低于成本应计提跌价8万元。"
 },
 {
  "id": "q013",
  "chapter": "存货",
  "point": "存货盘亏",
  "difficulty": 2,
  "type": "journal",
  "stem": "盘亏原材料账面价值10万元，经批准其中8万元属管理不善、2万元由责任人赔偿。写出批准后分录。",
  "options": [],
  "answer": "借：管理费用 8万、其他应收款 2万；贷：待处理财产损溢 10万。",
  "explanation": "管理不善计入管理费用，责任人赔偿计入其他应收款。"
 },
 {
  "id": "q014",
  "chapter": "存货",
  "point": "委托加工",
  "difficulty": 3,
  "type": "short",
  "stem": "委托加工物资收回后直接出售与继续加工，消费税处理有何不同？",
  "options": [],
  "answer": "直接出售的，代收代缴消费税计入委托加工物资成本；继续加工应税消费品的，计入应交税费——应交消费税借方抵扣。",
  "explanation": "区别在于能否抵扣。"
 },
 {
  "id": "q015",
  "chapter": "固定资产",
  "point": "折旧时点",
  "difficulty": 1,
  "type": "single",
  "stem": "固定资产当月增加，当月（ ）。",
  "options": [
   "计提折旧",
   "不计提折旧",
   "计提半月折旧",
   "视情况而定"
  ],
  "answer": 1,
  "explanation": "当月增加下月提，当月减少当月提。"
 },
 {
  "id": "q016",
  "chapter": "固定资产",
  "point": "折旧计算",
  "difficulty": 2,
  "type": "calc",
  "stem": "设备原价120万元，预计净残值12万元，预计使用6年。双倍余额递减法第一年折旧额为多少万元？",
  "options": [],
  "answer": 40,
  "explanation": "年折旧率=2/6，第一年折旧=120×2/6=40万元，不考虑净残值。"
 },
 {
  "id": "q017",
  "chapter": "固定资产",
  "point": "后续支出",
  "difficulty": 1,
  "type": "truefalse",
  "stem": "固定资产日常维修费应计入管理费用或销售费用等当期损益。",
  "options": [],
  "answer": true,
  "explanation": "日常修理维护不满足资本化条件，计入当期损益。"
 },
 {
  "id": "q018",
  "chapter": "固定资产",
  "point": "更新改造",
  "difficulty": 2,
  "type": "multiple",
  "stem": "固定资产更新改造资本化时，下列处理正确的有（ ）。",
  "options": [
   "账面价值转入在建工程",
   "扣除被替换部件账面价值",
   "改造期间停提折旧",
   "被替换部件变价收入冲减在建工程"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explanation": "被替换部件处置收入计入当期损益，不冲减在建工程成本。"
 },
 {
  "id": "q019",
  "chapter": "固定资产",
  "point": "处置",
  "difficulty": 2,
  "type": "calc",
  "stem": "出售设备原价80万元，已提折旧50万元，已提减值5万元，售价30万元（不含税）。处置净收益为多少万元？",
  "options": [],
  "answer": 5,
  "explanation": "账面价值=80-50-5=25万元，净收益=30-25=5万元，计入资产处置损益。"
 },
 {
  "id": "q020",
  "chapter": "固定资产",
  "point": "弃置费用",
  "difficulty": 3,
  "type": "journal",
  "stem": "核电站设施预计弃置费用现值200万元，设施建造成本1000万元。写出确认分录要点。",
  "options": [],
  "answer": "借：固定资产 1200万；贷：在建工程/银行存款 1000万、预计负债 200万。",
  "explanation": "弃置费用现值计入固定资产成本并确认预计负债，后续按实际利率摊销。"
 },
 {
  "id": "q021",
  "chapter": "固定资产",
  "point": "盘盈",
  "difficulty": 2,
  "type": "short",
  "stem": "固定资产盘盈如何进行会计处理？",
  "options": [],
  "answer": "作为前期差错处理，通过以前年度损益调整核算，调整期初留存收益。",
  "explanation": "盘盈不计入当期营业外收入。"
 },
 {
  "id": "q022",
  "chapter": "无形资产",
  "point": "研发支出",
  "difficulty": 1,
  "type": "single",
  "stem": "无法区分研究阶段与开发阶段的研发支出，应（ ）。",
  "options": [
   "全部资本化",
   "全部费用化",
   "各半处理",
   "计入无形资产"
  ],
  "answer": 1,
  "explanation": "无法区分的全部费用化，计入管理费用。"
 },
 {
  "id": "q023",
  "chapter": "无形资产",
  "point": "摊销",
  "difficulty": 2,
  "type": "calc",
  "stem": "专利权成本90万元，预计使用10年，净残值0，直线法摊销。3年后账面价值为多少万元？",
  "options": [],
  "answer": 63,
  "explanation": "每年摊销9万元，3年累计27万元，账面价值63万元。"
 },
 {
  "id": "q024",
  "chapter": "无形资产",
  "point": "寿命不确定",
  "difficulty": 1,
  "type": "truefalse",
  "stem": "使用寿命不确定的无形资产不摊销，但每年应进行减值测试。",
  "options": [],
  "answer": true,
  "explanation": "同时每期复核寿命判断是否仍不确定。"
 },
 {
  "id": "q025",
  "chapter": "无形资产",
  "point": "初始计量",
  "difficulty": 2,
  "type": "multiple",
  "stem": "外购无形资产成本包括（ ）。",
  "options": [
   "购买价款",
   "相关税费",
   "达到预定用途的专业服务费",
   "宣传推广费"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explanation": "宣传费计入当期损益。"
 },
 {
  "id": "q026",
  "chapter": "无形资产",
  "point": "处置",
  "difficulty": 2,
  "type": "single",
  "stem": "出售无形资产取得的净收益计入（ ）。",
  "options": [
   "营业外收入",
   "资产处置损益",
   "其他收益",
   "投资收益"
  ],
  "answer": 1,
  "explanation": "出售/转让净损益计入资产处置损益；报废净损益计入营业外收支。"
 },
 {
  "id": "q027",
  "chapter": "无形资产",
  "point": "资本化条件",
  "difficulty": 2,
  "type": "short",
  "stem": "开发阶段支出资本化需同时满足哪些条件？",
  "options": [],
  "answer": "技术上可行；有完成并使用或出售的意图；能证明产生经济利益的方式；有足够资源支持；支出能可靠计量。",
  "explanation": "五条件缺一不可，已费用化的不得转回。"
 },
 {
  "id": "q028",
  "chapter": "无形资产",
  "point": "土地使用权",
  "difficulty": 3,
  "type": "journal",
  "stem": "企业以银行存款600万元取得土地使用权用于自建厂房。写出取得分录及后续处理要点。",
  "options": [],
  "answer": "借：无形资产 600万；贷：银行存款 600万。建造期间摊销计入在建工程成本。",
  "explanation": "土地使用权通常确认为无形资产（房地产开发企业除外）。"
 },
 {
  "id": "q029",
  "chapter": "投资性房地产",
  "point": "范围",
  "difficulty": 1,
  "type": "single",
  "stem": "下列属于投资性房地产的是（ ）。",
  "options": [
   "自用厂房",
   "已出租的土地使用权",
   "房企持有待售商品房",
   "出租的机器设备"
  ],
  "answer": 1,
  "explanation": "已出租土地使用权、已出租建筑物、持有并准备增值后转让的土地使用权属于投房。"
 },
 {
  "id": "q030",
  "chapter": "投资性房地产",
  "point": "公允模式",
  "difficulty": 1,
  "type": "truefalse",
  "stem": "采用公允价值模式计量的投资性房地产，不计提折旧或摊销，也不计提减值准备。",
  "options": [],
  "answer": true,
  "explanation": "以资产负债表日公允价值计量，变动计入公允价值变动损益。"
 },
 {
  "id": "q031",
  "chapter": "投资性房地产",
  "point": "模式变更",
  "difficulty": 2,
  "type": "single",
  "stem": "投资性房地产计量模式变更的规则是（ ）。",
  "options": [
   "公允转成本可以",
   "成本转公允可以，属会计政策变更",
   "两种方向均可",
   "均不可"
  ],
  "answer": 1,
  "explanation": "只能成本转公允，差额调整期初留存收益；公允转成本不得变更。"
 },
 {
  "id": "q032",
  "chapter": "投资性房地产",
  "point": "转换",
  "difficulty": 3,
  "type": "calc",
  "stem": "自用房产转公允模式投房，账面价值800万元，公允价值950万元。计入其他综合收益的金额为多少万元？",
  "options": [],
  "answer": 150,
  "explanation": "公允大于账面差额150万元计入其他综合收益；若公允小于账面差额计入公允价值变动损益。"
 },
 {
  "id": "q033",
  "chapter": "投资性房地产",
  "point": "成本模式",
  "difficulty": 2,
  "type": "multiple",
  "stem": "成本模式下投资性房地产应（ ）。",
  "options": [
   "计提折旧或摊销",
   "计提减值准备",
   "确认公允价值变动",
   "租金计入其他业务收入"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "explanation": "成本模式不确认公允价值变动。"
 },
 {
  "id": "q034",
  "chapter": "投资性房地产",
  "point": "转换分录",
  "difficulty": 3,
  "type": "journal",
  "stem": "成本模式下自用建筑物转投房，原价1000万元，已提折旧200万元。写出转换分录。",
  "options": [],
  "answer": "借：投资性房地产 1000万、累计折旧 200万；贷：固定资产 1000万、投资性房地产累计折旧 200万。",
  "explanation": "成本模式按账面价值对应结转，不产生损益。"
 },
 {
  "id": "q035",
  "chapter": "投资性房地产",
  "point": "处置",
  "difficulty": 2,
  "type": "short",
  "stem": "公允模式投房处置时，原计入其他综合收益的转换差额如何处理？",
  "options": [],
  "answer": "处置时将其他综合收益转入其他业务成本（当期损益）。",
  "explanation": "与公允价值变动损益累计额一并结转。"
 },
 {
  "id": "q036",
  "chapter": "资产减值",
  "point": "可收回金额",
  "difficulty": 1,
  "type": "single",
  "stem": "可收回金额是（ ）。",
  "options": [
   "公允价值与现值孰低",
   "公允价值减处置费用与预计未来现金流量现值孰高",
   "账面价值与现值孰低",
   "重置成本"
  ],
  "answer": 1,
  "explanation": "可收回金额=max(公允价值-处置费用，预计未来现金流量现值)。"
 },
 {
  "id": "q037",
  "chapter": "资产减值",
  "point": "不得转回",
  "difficulty": 1,
  "type": "multiple",
  "stem": "下列资产减值一经计提不得转回的有（ ）。",
  "options": [
   "固定资产",
   "存货",
   "商誉",
   "长期股权投资",
   "应收账款"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "explanation": "适用资产减值准则的长期资产减值不得转回；存货跌价、应收账款坏账可转回。"
 },
 {
  "id": "q038",
  "chapter": "资产减值",
  "point": "减值计算",
  "difficulty": 2,
  "type": "calc",
  "stem": "资产账面价值500万元，公允价值减处置费用420万元，预计未来现金流量现值460万元。应计提减值多少万元？",
  "options": [],
  "answer": 40,
  "explanation": "可收回金额取高者460万元，减值=500-460=40万元。"
 },
 {
  "id": "q039",
  "chapter": "资产减值",
  "point": "资产组",
  "difficulty": 2,
  "type": "truefalse",
  "stem": "资产组减值损失应先抵减商誉，再按账面价值比例分摊至其他资产。",
  "options": [],
  "answer": true,
  "explanation": "分摊后各资产账面价值不得低于其可收回金额等下限。"
 },
 {
  "id": "q040",
  "chapter": "资产减值",
  "point": "每年测试",
  "difficulty": 1,
  "type": "multiple",
  "stem": "每年必须进行减值测试的有（ ）。",
  "options": [
   "商誉",
   "使用寿命不确定的无形资产",
   "尚未达到预定用途的无形资产",
   "存货"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explanation": "三类资产无论是否存在减值迹象每年测试。"
 },
 {
  "id": "q041",
  "chapter": "资产减值",
  "point": "减值分录",
  "difficulty": 2,
  "type": "journal",
  "stem": "固定资产计提减值准备40万元，写出分录及后续折旧要点。",
  "options": [],
  "answer": "借：资产减值损失 40万；贷：固定资产减值准备 40万。后续按减值后账面价值和剩余寿命重新计提折旧。",
  "explanation": "减值后折旧基数改变。"
 },
 {
  "id": "q042",
  "chapter": "资产减值",
  "point": "总部资产",
  "difficulty": 3,
  "type": "short",
  "stem": "总部资产减值测试的基本思路是什么？",
  "options": [],
  "answer": "能合理分摊的先分摊至资产组测试；不能分摊的，认定最小资产组组合后分摊测试。",
  "explanation": "总部资产难以独立产生现金流量。"
 },
 {
  "id": "q043",
  "chapter": "长期股权投资",
  "point": "权益法",
  "difficulty": 2,
  "type": "single",
  "stem": "权益法下被投资单位宣告发放现金股利，投资方应（ ）。",
  "options": [
   "确认投资收益",
   "冲减长期股权投资账面价值",
   "计入其他综合收益",
   "不做处理"
  ],
  "answer": 1,
  "explanation": "权益法下股利是投资的收回，冲减长投账面价值。"
 },
 {
  "id": "q044",
  "chapter": "长期股权投资",
  "point": "成本法",
  "difficulty": 1,
  "type": "truefalse",
  "stem": "成本法下被投资单位宣告发放现金股利，投资方确认投资收益。",
  "options": [],
  "answer": true,
  "explanation": "成本法按宣告股利确认收益。"
 },
 {
  "id": "q045",
  "chapter": "负债",
  "point": "短期薪酬",
  "difficulty": 1,
  "type": "single",
  "stem": "生产车间工人工资应计入（ ）。",
  "options": [
   "管理费用",
   "生产成本/制造费用",
   "销售费用",
   "在建工程"
  ],
  "answer": 1,
  "explanation": "按受益对象分配。"
 },
 {
  "id": "q046",
  "chapter": "职工薪酬",
  "point": "非货币性福利",
  "difficulty": 2,
  "type": "calc",
  "stem": "企业以自产产品发放职工福利，产品成本60万元，公允价值80万元（不含税），增值税率13%。应确认应付职工薪酬多少万元？",
  "options": [],
  "answer": 90.4,
  "explanation": "按公允价值加增值税确认：80×1.13=90.4万元，同时确认收入并结转成本。"
 },
 {
  "id": "q047",
  "chapter": "借款费用",
  "point": "资本化期间",
  "difficulty": 2,
  "type": "multiple",
  "stem": "借款费用资本化需同时满足（ ）。",
  "options": [
   "资产支出已发生",
   "借款费用已发生",
   "购建活动已开始",
   "资产已达到预定用途"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explanation": "三条件同时满足开始资本化，达到预定可使用状态停止。"
 },
 {
  "id": "q048",
  "chapter": "或有事项",
  "point": "预计负债",
  "difficulty": 2,
  "type": "single",
  "stem": "确认预计负债的条件不包括（ ）。",
  "options": [
   "现时义务",
   "经济利益很可能流出",
   "金额能可靠计量",
   "未来可能发生的义务"
  ],
  "answer": 3,
  "explanation": "未来义务不确认。"
 },
 {
  "id": "q049",
  "chapter": "金融工具",
  "point": "分类",
  "difficulty": 2,
  "type": "single",
  "stem": "以收取合同现金流量为目标且现金流量仅为本金利息的债务工具，通常分类为（ ）。",
  "options": [
   "以摊余成本计量",
   "交易性金融资产",
   "其他权益工具投资",
   "衍生工具"
  ],
  "answer": 0,
  "explanation": "业务模式+现金流量特征测试。"
 },
 {
  "id": "q050",
  "chapter": "租赁",
  "point": "承租人",
  "difficulty": 2,
  "type": "truefalse",
  "stem": "承租人一般应确认使用权资产和租赁负债，短期租赁和低价值资产租赁可简化处理。",
  "options": [],
  "answer": true,
  "explanation": "简化处理可将租金计入当期损益。"
 },
 {
  "id": "q051",
  "chapter": "收入",
  "point": "合同负债",
  "difficulty": 1,
  "type": "single",
  "stem": "客户已付款但企业尚未履约，应确认（ ）。",
  "options": [
   "收入",
   "合同负债",
   "合同资产",
   "应收账款"
  ],
  "answer": 1,
  "explanation": "已收对价对应未履约义务为合同负债。"
 },
 {
  "id": "q052",
  "chapter": "政府补助",
  "point": "与资产相关",
  "difficulty": 2,
  "type": "multiple",
  "stem": "与资产相关的政府补助可采用的会计处理有（ ）。",
  "options": [
   "总额法递延收益分期计入其他收益",
   "净额法冲减资产账面价值",
   "直接计入资本公积",
   "直接计入营业收入"
  ],
  "answer": [
   0,
   1
  ],
  "explanation": "总额法或净额法二选一。"
 },
 {
  "id": "q053",
  "chapter": "所得税",
  "point": "递延所得税",
  "difficulty": 3,
  "type": "calc",
  "stem": "资产账面价值100万元，计税基础80万元，税率25%。应确认递延所得税负债多少万元？",
  "options": [],
  "answer": 5,
  "explanation": "应纳税暂时性差异20万元，递延所得税负债=20×25%=5万元。"
 },
 {
  "id": "q054",
  "chapter": "所得税",
  "point": "永久性差异",
  "difficulty": 2,
  "type": "short",
  "stem": "举例说明永久性差异为何不确认递延所得税。",
  "options": [],
  "answer": "如业务招待费超标部分、免税收入等，差异不会在以后期间转回，不产生暂时性差异，故不确认递延所得税。",
  "explanation": "递延所得税只针对暂时性差异。"
 },
 {
  "id": "q055",
  "chapter": "收入",
  "point": "可变对价",
  "difficulty": 3,
  "type": "case",
  "stem": "企业销售商品合同价200万元，约定若客户年采购量达标返利10%。估计达标概率80%，最可能金额法下交易价格如何确定？说明理由。",
  "options": [],
  "answer": "最可能金额为返利情形（概率80%），交易价格=200×90%=180万元，且需满足极可能不发生重大转回的限制。",
  "explanation": "可变对价按期望值或最可能金额估计，并受转回限制。"
 },
 {
  "id": "q056",
  "chapter": "租赁",
  "point": "租赁负债",
  "difficulty": 3,
  "type": "calc",
  "stem": "租赁期3年，每年年末支付租金100万元，折现率5%，年金现值系数2.7232。租赁负债初始金额为多少万元？",
  "options": [],
  "answer": 272.32,
  "explanation": "100×2.7232=272.32万元。"
 },
 {
  "id": "q057",
  "chapter": "金融工具",
  "point": "其他权益工具",
  "difficulty": 2,
  "type": "journal",
  "stem": "企业购入股票指定为其他权益工具投资，价款500万元，交易费用2万元。写出购入分录。",
  "options": [],
  "answer": "借：其他权益工具投资——成本 502万；贷：银行存款 502万。",
  "explanation": "指定为以公允价值计量且变动计入其他综合收益的权益工具，交易费用计入初始成本。"
 },
 {
  "id": "q058",
  "chapter": "借款费用",
  "point": "暂停资本化",
  "difficulty": 2,
  "type": "truefalse",
  "stem": "购建活动非正常中断且连续超过3个月，应暂停借款费用资本化。",
  "options": [],
  "answer": true,
  "explanation": "正常中断不暂停。"
 },
 {
  "id": "q059",
  "chapter": "或有事项",
  "point": "亏损合同",
  "difficulty": 3,
  "type": "case",
  "stem": "企业签订不可撤销销售合同，合同价90万元，履行成本110万元，违约赔偿15万元。如何确认预计负债？",
  "options": [],
  "answer": "履行损失20万元，违约损失15万元，取低者确认预计负债15万元，并先对相关资产计提减值。",
  "explanation": "亏损合同按退出合同最低净成本计量。"
 },
 {
  "id": "q060",
  "chapter": "长期股权投资",
  "point": "初始计量",
  "difficulty": 3,
  "type": "calc",
  "stem": "同一控制下企业合并，合并方支付现金800万元，被合并方所有者权益账面价值1000万元，合并方持股80%。长投初始成本为多少万元？",
  "options": [],
  "answer": 800,
  "explanation": "同一控制按被合并方账面价值份额：1000×80%=800万元，差额调整资本公积。"
 }
];

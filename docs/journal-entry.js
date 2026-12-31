/* CPA journal-entry practice — original examples, offline, session state only.
 * Never reads/writes study storage, sync, tokens, or timers. */
(function(root,factory){
 const value=factory();
 if(typeof module==='object'&&module.exports)module.exports=value;
 else root.CPAJournalEntry=value;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const STANDARDS={
 '01':['企业会计准则第1号——存货','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46216.htm'],
 '02':['企业会计准则第2号——长期股权投资','https://kjs.mof.gov.cn/zhengcefabu/201403/t20140319_1057127.htm'],
 '03':['企业会计准则第3号——投资性房地产','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46214.htm'],
 '04':['企业会计准则第4号——固定资产','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46213.htm'],
 '06':['企业会计准则第6号——无形资产','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46242.htm'],
 '08':['企业会计准则第8号——资产减值','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46240.htm'],
 '09':['企业会计准则第9号——职工薪酬','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46239.htm'],
 '11':['企业会计准则第11号——股份支付','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46237.htm'],
 '13':['企业会计准则第13号——或有事项','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46235.htm'],
 '14':['企业会计准则第14号——收入','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694006.htm'],
 '16':['企业会计准则第16号——政府补助','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46232.htm'],
 '17':['企业会计准则第17号——借款费用','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46231.htm'],
 '18':['企业会计准则第18号——所得税','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46230.htm'],
 '19':['企业会计准则第19号——外币折算','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46229.htm'],
 '21':['企业会计准则第21号——租赁','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201910/t20191028_3411190.htm'],
 '22':['企业会计准则第22号——金融工具确认和计量','https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170908_2694655.htm'],
 '33':['企业会计准则第33号——合并财务报表','https://kjs.mof.gov.cn/zhengcefabu/201402/t20140220_1045206.htm']
 };
 const CHAPTERS={2:'存货',3:'固定资产',4:'无形资产',5:'投资性房地产',6:'长期股权投资与合营安排',7:'资产减值',8:'负债',9:'职工薪酬',10:'股份支付',11:'借款费用',12:'或有事项',13:'金融工具',14:'租赁',17:'收入、费用和利润',18:'政府补助',19:'所得税',22:'外币折算',26:'企业合并',27:'合并财务报表'};
 const levels={1:'基础',2:'进阶',3:'综合'};
 const line=(side,account,amount,why)=>({side,account,amount,why});
 const D=(a,b,c)=>line('D',a,b,c),C=(a,b,c)=>line('C',a,b,c);
 const q=(id,kp,level,title,stem,rule,lines,standard)=>({id:'je-'+id,kp,chapter:Number(kp.slice(2,4)),level,title,stem,rule,lines,standard});
 const ITEMS=[
 q('02-01','kp02-1',1,'原材料购入','企业以银行存款支付购料价款34万元，以及入库前运输装卸费2万元。材料已验收入库；不考虑税费。仅编制采购入库分录。','入库前必要支出进入原材料成本：34＋2＝36。',[D('原材料',36,'存货资产增加；正常采购运费归入采购成本。'),C('银行存款',36,'款项已实际支付，银行存款减少。')],'01'),
 q('02-02','kp02-1',2,'购料与进项税','一般纳税人购入原材料40万元，题目给定可抵扣增值税进项税额5.20万元。材料验收入库，款项暂未支付。仅编制入库分录。','可抵扣的进项税额不是存货成本。应付价税合计45.20。',[D('原材料',40,'材料增加，成本按不含可抵扣进项税的采购价。'),D('应交税费—应交增值税（进项税额）',5.2,'题设可抵扣进项税额单独核算。'),C('应付账款',45.2,'价税合计形成对供应商的债务。')],'01'),
 q('02-03','kp02-3',2,'补提存货跌价准备','一批库存商品成本52万元，已有跌价准备3万元，预计售价50万元，预计销售费用4万元，不考虑其他税费。编制期末应补提的分录。','可变现净值＝50－4＝46；应有准备为6，补提6－3＝3。',[D('资产减值损失',3,'补提的3万元是本期损失。'),C('存货跌价准备',3,'存货减值备抵增加，账面价值由49降至46。')],'01'),
 q('02-04','kp02-3',2,'存货跌价准备转回','库存商品原始成本60万元，已提跌价准备9万元。影响减值的因素消失，期末可变现净值为57万元。编制本期转回分录。','应保留准备60－57＝3，原准备9，转回6；不得转回超过原准备。',[D('存货跌价准备',6,'以前的备抵减少，账面价值恢复。'),C('资产减值损失',6,'转回原计入损益的减值。')],'01'),
 q('03-01','kp03-1',1,'设备初始计量','购入无须安装的生产设备，价款86万元、运输费2万元，达到预定可使用状态前的专业服务费2万元，全部银行支付，不考虑税费。','达到可使用状态前归属本设备的成本为90。',[D('固定资产',90,'购价及必要支出资本化。'),C('银行存款',90,'银行款项减少。')],'04'),
 q('03-02','kp03-2',1,'折旧分配','行政办公设备原值100万元，预计净残值10万元，使用年限5年，采用年限平均法。已满足本年全年计提条件。编制本年计提折旧分录。','（100－10）÷5＝18。行政管理使用计入管理费用。',[D('管理费用',18,'管理活动耗用的固定资产价值进入期间费用。'),C('累计折旧',18,'累计折旧是固定资产的备抵科目，不直接冲减原价。')],'04'),
 q('03-03','kp03-4',2,'设备转入清理','出售设备前，该设备原值130万元，累计折旧70万元，固定资产减值准备8万元。仅编制将设备转入固定资产清理的分录。','账面价值＝130－70－8＝52。转出原价及两项备抵。',[D('固定资产清理',52,'将待清理的净账面价值转入清理科目。'),D('累计折旧',70,'结清累计折旧的贷方余额。'),D('固定资产减值准备',8,'结清原减值准备。'),C('固定资产',130,'终止确认固定资产原价。')],'04'),
 q('03-04','kp03-4',2,'出售设备结转收益','出售设备已经完成。固定资产清理科目在收到价款、支付清理费后为贷方余额6万元。仅编制结转出售设备净收益的分录。','正常出售固定资产的净收益属于资产处置损益，并非营业外收入。',[D('固定资产清理',6,'将清理科目贷方余额结零。'),C('资产处置损益',6,'正常出售形成的净收益。')],'04'),
 q('04-01','kp04-2',1,'研究阶段支出','研发部门在研究阶段委托外部机构提供研究服务，发生支出16万元，已通过银行支付。仅编制支出发生时分录，题设采用研发支出费用化明细归集。','研究阶段不能资本化；先归集于费用化支出，期末再结转损益。',[D('研发支出—费用化支出',16,'研究阶段的支出先归集至费用化明细。'),C('银行存款',16,'已实际支付。')],'06'),
 q('04-02','kp04-2',2,'符合资本化条件的开发完成','符合资本化条件的开发支出已归集72万元，软件本期已达到预定用途且尚未结转。仅编制转入无形资产的分录。','资产达到预定用途时将符合条件的开发支出转入无形资产。',[D('无形资产',72,'已达到预定用途，确认自研软件成本。'),C('研发支出—资本化支出',72,'结转此前归集的资本化金额。')],'06'),
 q('05-01','kp05-2',2,'公允价值模式后续计量','投资性房地产采用公允价值模式。年初账面价值为410万元，年末公允价值438万元，期间无其他变动。','公允价值模式不计折旧，公允价值上升28万元计入当期损益。',[D('投资性房地产—公允价值变动',28,'公允价值模式下资产增加。'),C('公允价值变动损益',28,'本期公允价值上升计入损益。')],'03'),
 q('06-01','kp06-2',1,'成本法股利','母公司个别财务报表中对持有子公司的长期股权投资采用成本法。子公司宣布分派现金股利，母公司应享有15万元。款项尚未收到。','公司获得分红权利时确认应收股利及投资收益（常规现金股利）。',[D('应收股利',15,'产生股利收款权利。'),C('投资收益',15,'成本法通常将宣告现金股利确认投资收益。')],'02'),
 q('06-02','kp06-3',2,'权益法初始成本调整','购入联营企业30%股权，初始成本已按246万元入账。取得日可辨认净资产公允价值1000万元；不考虑税费。仅编制复核后差额调整。','应享有公允价值份额300，超过初始成本54；调整长投并确认收益。',[D('长期股权投资—投资成本',54,'权益法在初始确认时，将投资成本调整至应享有公允价值份额。'),C('营业外收入',54,'初始投资成本小于应享有份额的差额。')],'02'),
 q('06-03','kp06-3',3,'权益法公允价值折旧调整','年初购入联营企业30%股权。其本年账面净利润60万元；取得日设备公允价值比账面高40万元，剩余年限10年，直线折旧，无残值。本年全年计提，无内部交易。忽略所得税。编制确认本年投资收益分录。','调整净利润＝60－40÷10＝56；投资收益＝56×30%＝16.8。',[D('长期股权投资—损益调整',16.8,'享有联营企业按取得日公允价值调整后的净利润份额。'),C('投资收益',16.8,'依据调整后净利润确认，而非直接按账面利润。')],'02'),
 q('06-04','kp06-3',2,'权益法股利','持有联营企业25%股权，采用权益法核算。联营企业宣告现金股利80万元。编制投资方宣布日分录。','80×25%＝20；权益法股利属于投资账面价值的收回。',[D('应收股利',20,'确认可收股利。'),C('长期股权投资—损益调整',20,'已确认过相应利润份额，分红不再重复确认投资收益。')],'02'),
 q('06-05','kp06-4',2,'权益法其他综合收益','持有联营企业30%股权，其本年其他综合收益增加20万元（已确定为其他综合收益；无其他调整）。','享有份额20×30%＝6；按被投资方变动性质分类计入投资方其他综合收益。',[D('长期股权投资—其他综合收益',6,'权益法投资账面价值增加。'),C('其他综合收益',6,'同步反映应享有的其他综合收益。')],'02'),
 q('07-01','kp07-1',2,'固定资产减值','设备账面价值90万元，公允价值减去处置费用后的净额72万元，预计未来现金流量现值76万元。此前未计提减值。','可收回金额取两者较高者76，减值90－76＝14。',[D('资产减值损失',14,'确认本期固定资产减值。'),C('固定资产减值准备',14,'备抵科目增加；第8号准则范围的减值此后不得转回。')],'08'),
 q('08-01','kp08-2',3,'折价发行债券利息','期初应付债券摊余成本950万元，面值1000万元，票面年利率4%，实际年利率5%。分期付息、到期还本，每年年末付息；仅编制年末计提利息（尚未支付）的分录。题设不资本化。','实际利息47.50，票面利息40，折价摊销7.50。',[D('财务费用',47.5,'实际利率乘摊余成本，确认融资成本。'),C('应付利息',40,'按面值和票面利率计算当期须支付的合同利息。'),C('应付债券—利息调整',7.5,'折价摊销使债券负债摊余成本增加。')],'22'),
 q('09-01','kp09-1',2,'职工薪酬分配','本月应付工资：直接生产工人28万元，车间管理人员6万元，行政管理人员5万元，销售人员4万元，均尚未支付。','职工为不同部门提供服务，薪酬分别进入产品成本、制造费用或期间费用；合计43。',[D('生产成本',28,'直接生产人员薪酬计入产品成本。'),D('制造费用',6,'车间管理人员薪酬为间接生产成本。'),D('管理费用',5,'行政人员薪酬属于管理期间费用。'),D('销售费用',4,'销售人员提供销售服务。'),C('应付职工薪酬',43,'确认工资债务总额。')],'09'),
 q('10-01','kp10-2',2,'权益结算股份支付','授予管理人员的权益结算股份支付，等待期2年；第一年末预计最终可行权权益工具总计12万份，授予日每份公允价值4元。此前未确认费用。','累计成本12×4×1/2＝24万元，以授予日公允价值为基础。',[D('管理费用',24,'管理人员已提供第一年服务。'),C('资本公积—其他资本公积',24,'权益结算股份支付增加所有者权益，不确认应付职工薪酬负债。')],'11'),
 q('11-01','kp11-2',3,'专门借款资本化','建造厂房已满足全部资本化条件，本年处于完整的资本化期间。专门借款发生利息24万元，尚未动用资金存银行取得利息2万元。题设银行已到账，借款利息尚未支付。用一张复合分录处理两项。','资本化金额＝24－2＝22；银行存款增加2、应付利息增加24。',[D('在建工程',22,'实际借款成本扣除闲置资金利息后的净额资本化。'),D('银行存款',2,'收到闲置专门借款的存款利息。'),C('应付利息',24,'应付利息按实际发生的借款利息确认。')],'17'),
 q('12-01','kp12-3',2,'未决诉讼预计负债','某非日常经营活动引起的未决诉讼形成现时义务，企业很可能败诉，且最佳估计赔偿金额为42万元，可可靠计量。无第三方补偿。','三个确认条件均满足，并按最佳估计数计量预计负债。',[D('营业外支出',42,'该诉讼赔偿不属于日常经营成本，确认非经常损失。'),C('预计负债',42,'现时义务的金额及支付时点存在不确定性。')],'13'),
 q('13-01','kp13-2',2,'交易性金融资产取得','为赚取短期差价买入股票，成交价58万元，支付交易费0.6万元，不含已宣告未发放股利，全部通过银行支付。','交易性金融资产按公允价值58初始确认，交易费0.6直接计入投资收益借方。',[D('交易性金融资产—成本',58,'按初始公允价值入账。'),D('投资收益',0.6,'FVTPL的交易费用直接计入损益。'),C('银行存款',58.6,'实际支付合计。')],'22'),
 q('13-02','kp13-2',1,'交易性金融资产期末上涨','交易性金融资产期初账面价值58万元，期末公允价值66万元，期间无其他交易。','公允价值变动8计入当期损益。',[D('交易性金融资产—公允价值变动',8,'金融资产公允价值增加。'),C('公允价值变动损益',8,'价格波动进入当期损益。')],'22'),
 q('13-03','kp13-2',2,'指定为FVOCI的非交易性权益工具','非交易性股票在初始确认时不可撤销地指定为以公允价值计量且其变动计入其他综合收益。支付购买价款100万元，直接交易费1万元，银行支付。','除FVTPL之外，直接归属的交易成本通常计入初始金额，合计101。',[D('其他权益工具投资—成本',101,'初始公允价值加直接交易成本。'),C('银行存款',101,'全部实际对价。')],'22'),
 q('13-04','kp13-2',2,'其他权益工具投资公允价值变动','该非交易性权益工具投资初始指定FVOCI，本期账面值101万元，期末公允价值109万元。不考虑所得税。','上涨8计入其他综合收益，不是公允价值变动损益。',[D('其他权益工具投资—公允价值变动',8,'期末按公允价值调整投资。'),C('其他综合收益',8,'指定的非交易性权益工具价格变动进入其他综合收益。')],'22'),
 q('13-05','kp13-3',2,'应收账款预期信用损失','采用简化方法计量应收账款整个存续期预期信用损失，期末测算损失准备应为12万元，已有坏账准备7万元。仅编制补提。','坏账准备需补提5；该损失属于信用减值而非一般资产减值。',[D('信用减值损失',5,'确认本期新增预期信用损失。'),C('坏账准备',5,'应收账款的损失准备增加。')],'22'),
 q('14-01','kp14-2',3,'承租人初始计量','租赁期开始日确认租赁负债。题设尚未支付的租赁付款额合计120万元，其现值100万元；当日另支付初始直接费用3万元。无预付租金、激励及复原义务。采用租赁负债付款额及未确认融资费用明细的核算方式。','使用权资产＝100＋3＝103；租赁负债总额120，未确认融资费用20，银行支付3。',[D('使用权资产',103,'已取得资产使用权；成本含初始直接费用。'),D('租赁负债—未确认融资费用',20,'付款总额与现值的差额为未来期间融资费用。'),C('租赁负债—租赁付款额',120,'确认尚未支付的租赁付款总额。'),C('银行存款',3,'实际支付初始直接费用。')],'21'),
 q('14-02','kp14-3',2,'承租人利息摊销','租赁负债期初净账面价值100万元，实际年利率5%，本年利息不符合资本化条件。采用未确认融资费用明细的核算方式。仅编制利息摊销分录。','100×5%＝5；未确认融资费用减少，租赁负债净额随之增加。',[D('财务费用',5,'确认本年的融资成本。'),C('租赁负债—未确认融资费用',5,'摊销借方备抵，租赁负债净账面价值增加。')],'21'),
 q('14-03','kp14-3',1,'使用权资产折旧','办公楼使用权资产成本90万元，预计租赁结束不取得所有权；租赁期3年、资产剩余寿命5年，全年折旧且无残值。','按租赁期与剩余寿命孰短的3年计提：90÷3＝30。',[D('管理费用',30,'办公使用权消耗属于管理费用。'),C('使用权资产累计折旧',30,'使用权资产累计折旧增加。')],'21'),
 q('17-01','kp17-1',1,'预收货款','企业收到客户预付货款18万元，尚未交付商品且合同成立。不考虑增值税。仅编制收到款项的分录。','客户尚未取得商品控制权，预收款确认合同负债，不确认收入。',[D('银行存款',18,'实收预付款。'),C('合同负债',18,'承担向客户转让商品的义务。')],'14'),
 q('17-02','kp17-3',2,'现销确认收入','主营商品已交付，客户取得控制权。价款80万元，题目给定销项税额10.4万元，已通过银行收款。仅编制收入和相关税额确认分录，成本另行结转。','商品控制权转移时确认收入80；销项税额不计入收入，实收90.4。',[D('银行存款',90.4,'实际到账价税合计。'),C('主营业务收入',80,'履约义务已满足，确认收入。'),C('应交税费—应交增值税（销项税额）',10.4,'题设代收增值税单独核算。')],'14'),
 q('17-03','kp17-3',1,'销售商品结转成本','企业出售主营商品并已确认收入，所售商品账面成本42万元，不涉及存货跌价准备。仅编制结转成本分录。','销售实现后应同时结转相应商品成本。',[D('主营业务成本',42,'与已确认的主营业务收入配比。'),C('库存商品',42,'商品已经售出，终止确认库存。')],'14'),
 q('17-04','kp17-4',3,'附销售退回条款','销售商品并收款100万元（不考虑增值税），预计10%货款会因退货返还，满足可变对价限制。客户已取得控制权。仅编制收入和应付退货款分录，暂不处理结转成本。题设使用“预计负债—应付退货款”科目。','预计有权收取90，预计返还10作为负债。',[D('银行存款',100,'收取全部合同价款。'),C('主营业务收入',90,'收入不含预计因退货而退还的对价。'),C('预计负债—应付退货款',10,'预计退款形成现时义务。')],'14'),
 q('18-01','kp18-2',2,'与资产相关政府补助','收到专门用于购建长期资产的政府补助60万元，符合确认条件，题设企业采用总额法。仅编制收到补助时分录。','总额法先确认递延收益，后续随相关资产使用系统分配。',[D('银行存款',60,'收到政府资金。'),C('递延收益',60,'用于形成长期资产，不能将全部补助立即确认损益。')],'16'),
 q('19-01','kp19-2',2,'确认递延所得税负债','某设备期末账面价值200万元、计税基础160万元，适用税率25%。暂时性差异由当期损益交易产生，无确认豁免且此前递延税额为零。','资产账面价值大于计税基础，形成应纳税暂时性差异40，递延所得税负债10。',[D('所得税费用',10,'当期递延所得税费用增加。'),C('递延所得税负债',10,'未来收回资产时将产生额外应纳税额。')],'18'),
 q('19-02','kp19-2',2,'确认递延所得税资产','某项预计负债账面价值36万元，未来支付时全部可税前扣除，计税基础0；适用税率25%，有充分未来应纳税所得额。差异源于当期损益交易，期初无递延所得税。','负债账面价值大于计税基础形成可抵扣暂时性差异36；递延所得税资产9。',[D('递延所得税资产',9,'未来税前抵扣减少应纳税额。'),C('所得税费用',9,'当期递延所得税收益冲减所得税费用。')],'18'),
 q('19-03','kp19-3',3,'当期所得税与递延所得税','本期应交所得税50万元；当期损益相关的递延所得税资产增加3万元、递延所得税负债减少2万元。仅编制将各项所得税统一确认的复合分录，假设均符合确认条件。','所得税费用＝50－3－2＝45。',[D('所得税费用',45,'当期所得税减去递延所得税收益。'),D('递延所得税资产',3,'递延资产增加。'),D('递延所得税负债',2,'递延负债减少。'),C('应交税费—应交所得税',50,'按税法计算的本期应付所得税。')],'18'),
 q('22-01','kp22-1',2,'外币应付账款折算','记账本位币人民币。期末5万美元应付账款原账面35万元，资产负债表日即期汇率1美元＝7.2元人民币。不符合借款费用资本化条件。','期末人民币负债为5×7.2＝36，增加1；形成汇兑损失。',[D('财务费用',1,'本期汇率变动导致外币负债还款成本增加。'),C('应付账款',1,'货币性负债按期末即期汇率重计量，账面增加。')],'19'),
 q('26-01','kp26-3',3,'同一控制下合并初始投资','同一控制下以现金500万元取得子公司80%股权。合并日子公司在最终控制方合并财务报表中的净资产账面价值600万元；无原商誉、资本公积（资本溢价）余额足够。仅编制投资方个别报表初始计量。','长投初始金额＝600×80%＝480；对价500与初始成本差20冲减资本公积。',[D('长期股权投资',480,'同一控制以最终控制方账面净资产份额为基础。'),D('资本公积—资本溢价',20,'初始投资成本与现金对价差额调整资本公积。'),C('银行存款',500,'实际支付合并对价。')],'02'),
 q('27-01','kp27-3',2,'内部商品交易抵销','母公司以80万元销售成本为60万元的商品给全资子公司，年末子公司未对外出售。仅在当年合并报表层面抵销内部销售，不考虑所得税。请用一张复合抵销分录。','集团未对外销售，内部收入80与成本60应抵销，存货中未实现内部利润20一并消除。',[D('营业收入',80,'抵销集团内部销售确认的全部营业收入。'),C('营业成本',60,'抵销卖方确认的销售成本。'),C('存货',20,'将集团存货调整至对集团而言的原始成本。')],'33'),
 q('27-02','kp27-3',3,'内部存货部分对外出售','母公司将成本90万元的商品以150万元出售给全资子公司；当年子公司已将其中40%的数量售给集团外部客户，剩余60%仍在库存。同一批商品单位成本一致。不考虑所得税，仅编制当年合并层面的复合抵销。','未实现内部利润＝（150－90）×60%＝36；抵销收入150，营业成本贷方114＝150－36。',[D('营业收入',150,'内部销售收入全额抵销。'),C('营业成本',114,'抵销内部交易对合并营业成本的净影响。'),C('存货',36,'仅消除剩余60%存货中的内部利润。')],'33'),
 q('27-03','kp27-2',3,'购买日长投与权益抵销','非同一控制下购买80%股权，对价880万元，购买日子公司可辨认净资产公允价值与账面价值均为1000万元，其中实收资本700万元、资本公积200万元、未分配利润100万元。按可辨认净资产份额计量少数股东权益，不考虑税费。仅编制购买日合并层面的抵销。','商誉＝880－1000×80%＝80；少数股东权益＝1000×20%＝200。',[D('实收资本',700,'抵销子公司的实收资本。'),D('资本公积',200,'抵销子公司的资本公积。'),D('未分配利润',100,'抵销购买日子公司的未分配利润。'),D('商誉',80,'确认购买成本超过享有可辨认净资产份额的差额。'),C('长期股权投资',880,'抵销母公司对子公司的投资。'),C('少数股东权益',200,'确认归属于非控制股东的净资产份额。')],'33'),
 q('27-04','kp27-3',1,'内部债权债务抵销','母公司个别报表应收子公司账款36万元，子公司个别报表同额应付；两者一致且无坏账准备。编制期末合并抵销。','集团内部应收与应付不能同时列示，等额抵销。',[D('应付账款',36,'抵销内部债务。'),C('应收账款',36,'抵销内部债权。')],'33')
 ];
 // Stable read-only original question definitions, compatible with the host catalog.
 for(const item of ITEMS){item.lines.forEach(Object.freeze);Object.freeze(item.lines);Object.freeze(item)}
 Object.freeze(ITEMS);
 const questions=Object.freeze(ITEMS.map(item=>Object.freeze({
  id:item.id,kpId:item.kp,chapter:'第'+item.chapter+'章 '+CHAPTERS[item.chapter],topic:item.title,
  difficulty:item.level,type:'entry',journalEntry:true,stem:item.stem+'（金额：万元）',
  options:Object.freeze([]),answerIndexes:Object.freeze([]),
  standardAnswer:item.lines.map(l=>(l.side==='D'?'借：':'贷：')+l.account+' '+l.amount).join('\n'),
  explanation:item.rule+'\n'+item.lines.map(l=>(l.side==='D'?'借：':'贷：')+l.account+' '+l.amount+'，'+l.why).join('\n')+'\n准则依据：'+STANDARDS[item.standard][0]+' '+STANDARDS[item.standard][1]
 })));
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const key=(side,account)=>side+'|'+account;
 const sideName=s=>s==='D'?'借':'贷';
 const accounts=[...new Set(ITEMS.flatMap(q=>q.lines.map(l=>l.account)).concat(['其他应收款','其他应付款','预付账款','预收账款','销售费用','库存现金','其他收益','合同资产','其他债权投资—成本','债权投资—成本','合同履约成本','资本公积—股本溢价','利润分配—未分配利润','资产减值损失','应交税费—应交增值税（转出未交增值税）']))].sort((a,b)=>a.localeCompare(b,'zh-CN'));
 function cents(input){
  let s=String(input??'').trim().replace(/[０-９]/g,c=>String(c.charCodeAt(0)-65296)).replace(/．/g,'.').replace(/，/g,',');
  if(!/^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]{1,2})?$/.test(s))return null;
  s=s.replace(/,/g,'');
  const [a,b='']=s.split('.'),n=Number(a)*100+Number(b.padEnd(2,'0'));
  return Number.isSafeInteger(n)&&n>0&&n<=99999999900?n:null;
 }
 const money=n=>n===null?'—':(n/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
 const emptyRow=(side='D')=>({side,account:'',amount:''});
 function rowInfo(row){
  if(!row.account&&String(row.amount??'').trim()==='')return 'empty';
  if(!['D','C'].includes(row.side)||!accounts.includes(row.account)||cents(row.amount)===null)return 'invalid';
  return 'valid';
 }
 function totals(rows){
  let debit=0,credit=0,invalid=0,valid=0;
  for(const r of rows){const status=rowInfo(r);if(status==='invalid'){invalid++;continue}if(status==='empty')continue;valid++;if(r.side==='D')debit+=cents(r.amount);else credit+=cents(r.amount)}
  return {debit,credit,invalid,valid,difference:debit-credit,balanced:invalid===0&&valid>0&&debit===credit&&debit>0};
 }
 function grade(item,rows){
  const t=totals(rows);
  if(t.invalid||!t.valid)return {ready:false,...t,message:t.invalid?'请完成未填行，金额必须为正数且最多两位小数。':'请至少填写一行分录。'};
  const expected=new Map(item.lines.map(l=>[key(l.side,l.account),{...l,cents:cents(l.amount)}]));
  const entered=new Map();
  rows.forEach((r,i)=>{if(rowInfo(r)!=='valid')return;const k=key(r.side,r.account);const prev=entered.get(k)||{account:r.account,side:r.side,cents:0,indexes:[]};prev.cents+=cents(r.amount);prev.indexes.push(i);entered.set(k,prev)});
  const details=[],feedback=new Array(rows.length).fill(null);let matches=0,credits=0,extras=0;
  for(const [k,l] of expected){
   const v=entered.get(k);
   if(!v){const reverse=entered.get(key(l.side==='D'?'C':'D',l.account));details.push({status:reverse?'direction':'missing',side:l.side,account:l.account,expected:l.cents,entered:reverse?.cents??0,why:l.why});continue}
   const ok=l.cents===v.cents;if(ok)matches++;credits+=ok?2:1;
   details.push({status:ok?'correct':'amount',side:l.side,account:l.account,expected:l.cents,entered:v.cents,why:l.why});
   v.indexes.forEach(i=>feedback[i]={status:ok?'correct':'amount',label:ok?'✓ 科目、方向及合计正确':'金额应合计 '+money(l.cents)});
  }
  for(const [k,v] of entered)if(!expected.has(k)){
   extras++;const opposite=expected.get(key(v.side==='D'?'C':'D',v.account)),status=opposite?'direction':'extra';
   details.push({status,side:v.side,account:v.account,expected:opposite?.cents??null,entered:v.cents,why:opposite?.why||'本业务不使用此科目。'});
   v.indexes.forEach(i=>feedback[i]={status,label:opposite?'借贷方向应为'+sideName(opposite.side):'多余或错误科目'});
  }
  const correct=t.balanced&&matches===expected.size&&extras===0;
  const score=correct?100:Math.min(99,Math.round(credits/(2*(expected.size+extras))*100));
  return {ready:true,...t,correct,score,details,feedback,matched:matches,expected:expected.size,extras};
 }
 function filterItems(chapter='',level='',query=''){
  const w=String(query).trim().toLocaleLowerCase();
  return ITEMS.filter(x=>(!chapter||x.chapter===Number(chapter))&&(!level||x.level===Number(level))&&(!w||[x.title,x.stem,CHAPTERS[x.chapter]].some(s=>s.toLocaleLowerCase().includes(w))));
 }
 function mount(el,opts={}){
  const state={screen:'catalog',chapter:'',level:'',query:'',run:[],index:0,rows:[],result:null,wrongIds:new Set((opts.initialWrongIds||[]).filter(id=>ITEMS.some(q=>q.id===id))),answers:[],submitted:false,notice:'',summary:null};
  const btn=(action,label,classes='btn',more='')=>'<button type="button" class="'+classes+'" data-je-action="'+esc(action)+'" '+more+'>'+esc(label)+'</button>';
  const chapterTitle=n=>'第'+n+'章 '+CHAPTERS[n];
  const current=()=>state.run[state.index];
  const contact=()=>['catalog','result'].includes(state.screen)?null:current();
  function initRows(){state.rows=[emptyRow('D'),emptyRow('C')];state.result=null;state.submitted=false;state.notice=''}
  function start(qs){
   if(!qs.length)return;
   state.run=qs.slice();state.index=0;state.answers=[];state.screen='quiz';initRows();
  }
  function catalog(){
   const filtered=filterItems(state.chapter,state.level,state.query),counts=Object.keys(CHAPTERS);
   return '<div class="je-heading">'+btn('back','‹ 课程','linkbtn')+'<h1>分录实战</h1><p class="muted">把业务变成借贷分录：先判断科目、方向，再计算金额。全部题目原创，离线可练。</p></div>'+
    '<div class="je-overview"><span><b>'+ITEMS.length+'</b> 分录场景</span><span><b>'+counts.length+'</b> 个章节</span><span><b>'+state.wrongIds.size+'</b> 本次错题</span></div>'+
    '<section class="card je-filter"><div class="je-filter-row"><label>章节<select data-je-filter="chapter"><option value="">全部章节</option>'+counts.map(n=>'<option value="'+n+'" '+(Number(state.chapter)===Number(n)?'selected':'')+'>'+esc(chapterTitle(n))+'</option>').join('')+'</select></label><label>难度<select data-je-filter="level"><option value="">全部难度</option>'+Object.keys(levels).map(n=>'<option value="'+n+'" '+(Number(state.level)===Number(n)?'selected':'')+'>'+levels[n]+'</option>').join('')+'</select></label></div><label>搜业务<input data-je-filter="query" type="search" placeholder="资产减值、股利、内销…" value="'+esc(state.query)+'"></label>'+
    '<div class="je-btns">'+btn('start','练当前 '+filtered.length+' 题','btn',filtered.length?'':'disabled')+(state.wrongIds.size?btn('wrong','重练错题 '+state.wrongIds.size,'btn outline'):'')+'</div></section>'+
    '<div class="je-list">'+(filtered.length?filtered.map(x=>'<button type="button" data-je-action="item:'+x.id+'" class="je-listitem"><span class="je-level lv'+x.level+'">'+levels[x.level]+'</span><span><b>'+esc(x.title)+'</b><small>'+esc(chapterTitle(x.chapter))+'</small></span><span class="je-arrow">›</span></button>').join(''):'<p class="muted">没有匹配的练习，试试切换筛选条件。</p>')+'</div><p class="small muted je-note">'+(typeof opts.onGrade==='function'?'点击检查分录才交给学习空间记录；本次错题重练列表刷新后重置。':'本次答题及错题仅在当前页面会话内保留，刷新后重置；不写入主站学习记录或同步。')+'金额统一为万元，最多保留两位小数。</p>';
  }
  function optionsFor(item){const related=new Set(ITEMS.filter(x=>x.chapter===item.chapter).flatMap(x=>x.lines.map(l=>l.account)));['银行存款','应付账款','应收账款','管理费用','财务费用','营业外收入','营业外支出'].forEach(a=>related.add(a));const opts=list=>list.map(a=>'<option value="'+esc(a)+'">'+esc(a)+'</option>').join('');return [accounts.filter(a=>related.has(a)),accounts.filter(a=>!related.has(a))]}
  function selectHtml(item,row,i){
   const [suggested,others]=optionsFor(item), opt=list=>list.map(a=>'<option value="'+esc(a)+'" '+(row.account===a?'selected':'')+'>'+esc(a)+'</option>').join('');
   return '<select aria-label="第'+(i+1)+'行会计科目" data-je-field="account" data-je-row="'+i+'" '+(state.submitted?'disabled':'')+'><option value="">选择科目</option><optgroup label="本章常见科目">'+opt(suggested)+'</optgroup><optgroup label="其他科目">'+opt(others)+'</optgroup></select>';
  }
  const balanceText=t=>t.invalid?'请完善 '+t.invalid+' 行':!t.valid?'等待填写金额':t.balanced?'✓ 借贷平衡（不等于答案正确）':'借贷差额：'+money(Math.abs(t.difference))+'（'+(t.difference>0?'借方多':'贷方多')+'）';
  function balanceHTML(){const t=totals(state.rows);return '<div class="je-balance" data-je-balance><span>借 <b data-je-debit>'+money(t.debit)+'</b></span><span>贷 <b data-je-credit>'+money(t.credit)+'</b></span><span class="'+(t.balanced?'je-good':'je-warn')+' je-balance-msg" data-je-diff role="status">'+esc(balanceText(t))+'</span></div>'}
  function updateBalance(){
   if(!el.querySelector)return;
   const t=totals(state.rows),d=el.querySelector('[data-je-debit]'),c=el.querySelector('[data-je-credit]'),m=el.querySelector('[data-je-diff]');
   if(d)d.textContent=money(t.debit);if(c)c.textContent=money(t.credit);
   if(m){m.textContent=balanceText(t);m.className=(t.balanced?'je-good':'je-warn')+' je-balance-msg'}
  }
  function quiz(){
   const item=current(),r=state.result;
   const rows=state.rows.map((row,i)=>{
    const f=r?.feedback?.[i];
    return '<div class="je-entry-row '+(f?'je-'+f.status:'')+'"><div class="je-row-edit"><select class="je-side" aria-label="第'+(i+1)+'行借贷" data-je-field="side" data-je-row="'+i+'" '+(state.submitted?'disabled':'')+'><option value="D" '+(row.side==='D'?'selected':'')+'>借</option><option value="C" '+(row.side==='C'?'selected':'')+'>贷</option></select>'+selectHtml(item,row,i)+'<input class="je-amt" data-je-field="amount" data-je-row="'+i+'" aria-label="第'+(i+1)+'行金额（万元）" type="text" inputmode="decimal" autocomplete="off" placeholder="金额" value="'+esc(row.amount)+'" '+(state.submitted?'disabled':'')+'>'+(!state.submitted?btn('remove:'+i,'×','je-del','aria-label="删除第'+(i+1)+'行" '+(state.rows.length===2?'disabled':'')):'<span></span>')+'</div>'+(f?'<p class="je-row-feedback">'+esc(f.label)+'</p>':'')+'</div>';
   }).join('');
   const answer=state.submitted?answerHTML(item,r):'';
   return '<div class="je-quizhead">'+btn('catalog','‹ 分录目录','linkbtn')+'<span class="badge">'+levels[item.level]+' · '+(state.index+1)+'/'+state.run.length+'</span></div><div class="je-progress" role="progressbar" aria-valuemin="0" aria-valuemax="'+state.run.length+'" aria-valuenow="'+(state.index+(state.submitted?1:0))+'"><i style="width:'+Math.round((state.index+(state.submitted?1:0))/state.run.length*100)+'%"></i></div>'+
    '<article class="card je-question"><span class="muted small">'+esc(chapterTitle(item.chapter))+' · 单位：万元</span><h2>'+esc(item.title)+'</h2><p>'+esc(item.stem)+'</p></article>'+
    '<section class="card je-pad"><div class="je-pad-header"><b>编制会计分录</b><small>不限借贷顺序；同向同科目可合计录入</small></div><div class="je-column-label"><span>借/贷</span><span>会计科目</span><span>金额</span><span></span></div><div class="je-rows">'+rows+'</div>'+
    (!state.submitted?'<div class="je-row-tools">'+btn('add','＋ 添加一行','btn outline',''+(state.rows.length>=12?'disabled':''))+btn('clear','清空分录','linkbtn')+'</div>':'')+
    balanceHTML()+(state.notice?'<div class="je-notice" role="alert">'+esc(state.notice)+'</div>':'')+'</section>'+answer+
    '<div class="je-actions">'+(state.submitted?btn('next',state.index+1===state.run.length?'查看本轮结果 ›':'下一题 ›','btn full'):btn('submit','检查分录','btn full'))+(!state.submitted?btn('reveal','不会，查看解析','btn outline full'):'')+'</div>';
  }
  function answerHTML(item,r){
   const status=r?.correct?'正确':r?.skipped?'已查看解析':'再巩固一下';
   const misses=r?.details?.filter(d=>d.status==='missing'||d.status==='direction'&&d.expected!==null&&d.side!==state.rows.find(x=>x.account===d.account)?.side)||[];
   const detail=misses.length?'<div class="je-missing"><b>遗漏 / 方向待修正</b>'+misses.map(d=>'<div>'+sideName(d.side)+' '+esc(d.account)+' '+money(d.expected)+'</div>').join('')+'</div>':'';
   const ref=STANDARDS[item.standard];
   return '<section class="card je-answer"><div class="je-answer-title"><h2>'+esc(status)+'</h2><b class="'+(r?.correct?'je-good':'je-warn')+'">'+(r?.skipped?'未评分':r.score+' / 100')+'</b></div>'+
    (!r?.skipped?'<p class="muted small">完整匹配 '+r.matched+'/'+r.expected+' 行'+(r.extras?' · 多余/错误 '+r.extras+' 项':'')+'。满分须科目、方向、金额和借贷平衡全部正确。</p>':'')+detail+
    '<section class="je-explain-rule"><b>计算与判断</b><p>'+esc(item.rule)+'</p></section><h3>标准分录 · 逐行逻辑</h3>'+item.lines.map(l=>'<div class="je-answer-line"><div><span class="je-side-mark '+l.side+'">'+sideName(l.side)+'</span><b>'+esc(l.account)+'</b><strong>'+money(cents(l.amount))+'</strong></div><p>'+esc(l.why)+'</p></div>').join('')+
    '<div class="je-links"><a href="'+esc(ref[1])+'" target="_blank" rel="noopener noreferrer">'+esc(ref[0])+' · 财政部原文 ↗</a>'+btn('course','回看相关课节 ›','btn outline')+'</div></section>';
  }
  function results(){
   const answerCount=state.answers.length,correct=state.answers.filter(x=>x.correct).length,wrong=state.answers.filter(x=>!x.correct).map(x=>x.id),score=answerCount?Math.round(state.answers.reduce((sum,x)=>sum+(x.score||0),0)/answerCount):0;
   return '<div class="je-heading">'+btn('catalog','‹ 分录目录','linkbtn')+'<h1>本轮完成</h1></div><section class="card je-result"><span class="je-result-mark">'+(wrong.length?'↻':'✓')+'</span><h2>'+correct+'/'+answerCount+' 题完全正确</h2><p>平均得分 '+score+' 分（直接查看解析记0分）</p><div class="je-btns">'+(wrong.length?btn('retry','重练本轮 '+wrong.length+' 道','btn full'):'')+btn('catalog','返回目录','btn outline full')+'</div></section>'+
    '<div class="je-list">'+state.answers.map(x=>{const item=ITEMS.find(y=>y.id===x.id);return '<button class="je-listitem" type="button" data-je-action="item:'+x.id+'"><span class="je-level '+(x.correct?'lv1':'lv3')+'">'+(x.skipped?'查看':x.score+'分')+'</span><span><b>'+esc(item.title)+'</b><small>'+chapterTitle(item.chapter)+'</small></span><span>›</span></button>'}).join('')+'</div><p class="muted small je-note">'+(typeof opts.onGrade==='function'?'本轮反馈及错题重练仅在当前会话内保留；已检查分录交给学习空间记录。':'本轮反馈仅在当前页面会话内显示；不计入主站历史成绩。')+'</p>';
  }
  function render(){
   el.innerHTML='<div class="je-page">'+({catalog,quiz,result:results}[state.screen])()+'</div>';
   el.querySelectorAll('[data-je-action]').forEach(node=>node.addEventListener('click',()=>dispatch(node.dataset.jeAction)));
   el.querySelectorAll('[data-je-filter]').forEach(node=>node.addEventListener('change',()=>dispatch('filter:'+node.dataset.jeFilter,node.value)));
   el.querySelectorAll('[data-je-field]').forEach(node=>node.addEventListener(node.dataset.jeField==='amount'?'input':'change',()=>{edit(+node.dataset.jeRow,node.dataset.jeField,node.value);updateBalance()}));
  }
  function edit(index,field,value){
   if(state.screen!=='quiz'||state.submitted||!state.rows[index]||!['side','account','amount'].includes(field))return;
   if(field==='side'&&!['D','C'].includes(value))return;if(field==='account'&&value&&!accounts.includes(value))return;
   state.rows[index][field]=String(value).slice(0,field==='amount'?24:80);
   state.notice='';
  }
  function finish(r){
   state.result=r;state.submitted=true;const item=current();
   if(r.correct)state.wrongIds.delete(item.id);else state.wrongIds.add(item.id);
   state.answers.push({id:item.id,score:r.score||0,correct:!!r.correct,skipped:!!r.skipped});
   // Only an explicit valid submit can trigger the host accounting-ledger adapter;
   // mark submitted first, so duplicate clicks and refresh never count again.
   if(!r.skipped&&typeof opts.onGrade==='function'){
    try{opts.onGrade(Object.freeze({id:item.id,kpId:item.kp,ok:r.correct,score:r.score,total:100}))}
    catch(e){state.notice='本轮评分可查看，学习记录写入暂未确认。'}
   }
  }
  function dispatch(cmd,value){
   const [act,arg]=String(cmd).split(':');
   if(act==='back')return opts.onBack?.();
   if(act==='course'&&contact()&&state.submitted)return opts.onCourse?.(contact().chapter,contact().kp);
   if(act==='catalog'){state.screen='catalog';state.notice=''}
   else if(act==='filter'&&state.screen==='catalog'&&['chapter','level','query'].includes(arg)){state[arg]=String(value??'');}
   else if(act==='start'&&state.screen==='catalog')start(filterItems(state.chapter,state.level,state.query));
   else if(act==='wrong'&&state.screen==='catalog')start(ITEMS.filter(x=>state.wrongIds.has(x.id)));
   else if(act==='item'&&ITEMS.some(x=>x.id===arg))start(ITEMS.filter(x=>x.id===arg));
   else if(act==='retry'&&state.screen==='result')start(state.answers.filter(x=>!x.correct).map(x=>ITEMS.find(y=>y.id===x.id)));
   else if(state.screen==='quiz'){
    if(act==='add'&&!state.submitted&&state.rows.length<12){state.rows.push(emptyRow('C'))}
    else if(act==='remove'&&!state.submitted&&state.rows.length>2&&Number.isInteger(+arg)&&+arg>=0&&+arg<state.rows.length){state.rows.splice(+arg,1)}
    else if(act==='clear'&&!state.submitted)initRows();
    else if(act==='submit'&&!state.submitted){
     const r=grade(current(),state.rows);if(!r.ready)state.notice=r.message;else{state.notice='';finish(r)}
    }
    else if(act==='reveal'&&!state.submitted){state.notice='';finish({skipped:true,correct:false,feedback:[],score:0})}
    else if(act==='next'&&state.submitted){if(state.index+1>=state.run.length)state.screen='result';else{state.index++;initRows()}}
    else return;
   }else return;
   render();
   if(['catalog','start','wrong','item','retry','next'].includes(act))opts.onNavigate?.();
  }
  render();
  return {dispatch,edit,refresh:render,snapshot:()=>({screen:state.screen,chapter:state.chapter,level:state.level,query:state.query,id:current()?.id,rows:state.rows.map(x=>({...x})),submitted:state.submitted,result:state.result,answers:state.answers.map(x=>({...x})),wrongIds:[...state.wrongIds]})};
 }
 return {ITEMS,questions,CHAPTERS,STANDARDS,accounts,levels,cents,totals,grade,filterItems,mount};
});

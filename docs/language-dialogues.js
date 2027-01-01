(function(root){
 'use strict';
 const sample=(...row)=>row;
 // Short dialogues for transfer to unfamiliar contexts. Preserve all older lesson indexes.
 const en=[
 sample('en-15','A2 · 换乘时确认信息','听清站台、出发时间和替代路线。','leave from 指出发地点。问还有多久用 how long，问具体时刻用 what time。',[
 ['Has the train to York left yet?','去约克的火车已经开了吗？'],['No, it leaves in ten minutes.','还没，十分钟后开。'],['Does it still leave from platform two?','还是从二号站台出发吗？'],['It now leaves from platform five.','现在改从五号站台出发。'],['Take the stairs across the footbridge.','走楼梯上天桥，到对面去。']
 ],[
 ['It leaves in ten minutes. 现在 8:10，预计几点发车？','8:20','8:00','8:10','9:10','in 加时长在这里指从现在往后。'],
 ['Which platform should I go to? 按对话回答。','Platform five.','Platform two.','Gate ten.','York.','now 表明站台已经更改。'],
 ['Does the train ___ from here?','leave','leaves','leaving','left','助动词 does 已变位，实义动词用原形。'],
 ['想问确切发车时刻，选哪句？','What time does it leave?','How far is it?','Where is the exit?','Which seat is mine?','what time 要求给出时刻。']
 ]),
 sample('en-16','B1 · 解释延误并提出补救','说明已经发生的变化以及附带条件的承诺。','具体过去时间常配一般过去时。真实的未来条件句中，if 从句通常用一般现在时。',[
 ['The supplier sent the wrong size on Monday.','供应商周一寄错了尺寸。'],['We have already requested a replacement.','我们已经要求换货。'],['Will it arrive before Friday?','周五之前能到吗？'],['If it ships today, we will get it on Thursday.','如果今天发货，周四就能收到。'],['I can lend you a spare in the meantime.','这段时间我可以借你一个备用的。']
 ],[
 ['The supplier ___ the wrong size last Monday.','sent','has sent','sending','send','明确的过去时点用一般过去时。'],
 ['If it ___ today, we will get it tomorrow.','ships','will ships','ship','shipping','it 搭配一般现在时第三人称单数。'],
 ['a spare 在这里是什么？','备用物品','退款','发票','快递站','spare 作名词可以表示备用部件或物品。'],
 ['哪项已经发生？','已提出换货请求','已收到替换品','今天肯定发货','已经退款','have already requested 确认了请求，送达时间仍取决于发货。']
 ]),
 sample('en-17','B2 · 读懂差异报告','从财务简报里区分比例、百分点和因果。','from A to B 表示起点和终点。百分数相减得到百分点变化，除以基数才能得到相对变化。',[
 ['Revenue rose by 10% year on year.','收入同比增长 10%。'],['The margin fell from 20% to 18%.','利润率从 20% 降至 18%。'],['That is a drop of two percentage points.','这意味着下降两个百分点。'],['Could freight costs explain the change?','运费能解释这次变化吗？'],['We need a breakdown by region to check.','我们需要按地区拆分的数据来核查。']
 ],[
 ['The margin fell ___ 20% to 18%.','from','over','with','under','from 与 to 配对表示变化区间。'],
 ['利润率从 20% 降至 18%，相对降幅是多少？','10%','2%','18%','20%','用减少的 2 个百分点除以原值 20%。'],
 ['a breakdown by region 要求什么？','分地区明细','全球合计','设备故障清单','下年预算','by region 明确了拆分维度。'],
 ['哪句话忠实反映对话证据？','Freight costs may be a factor.','Freight costs doubled.','Revenue fell.','Margins were unchanged.','could 提出待核实的解释，未给出运费变动额。']
 ]),
 sample('en-18','C1 · 给研究结论加上边界','在评审讨论中识别选择偏差和证据强度。','be consistent with 表示证据与某解释相容。让步从句和限定语可以保留尚未排除的其他解释。',[
 ['Participants reported fewer errors after training.','受训者报告的错误有所减少。'],['The findings are consistent with an improvement.','这些结果与表现改善的解释相符。'],['Participation was voluntary, however.','不过，参加培训出于自愿。'],['We cannot rule out selection bias.','我们无法排除选择偏差。'],['A matched comparison group would strengthen the inference.','匹配的对照组能增强推断的可信度。']
 ],[
 ['rule out selection bias 表示什么？','排除选择偏差','有意挑选样本','证明必然有效','扩大培训规模','cannot rule out 表示仍有这种可能。'],
 ['哪处措辞表明数据来自自我报告？','Participants reported','after training','was voluntary','a matched comparison group','reported 提醒读者数据来源有别于独立核验。'],
 ['The evidence is consistent ___ a modest effect.','with','of','for','by','consistent with 是固定搭配。'],
 ['哪种结论与材料的证据强度相符？','The effect remains uncertain.','Training eliminated errors.','Every employee benefited.','Random assignment was used.','自愿参加和缺少对照均限制因果推断。']
 ])
 ];
 const de=[
 sample('de-b1-02','改约与礼貌请求','用第二虚拟式提出请求，说明改约的原因。','könnten 配动词原形表达委婉请求。weil 从句里变位动词通常位于句末。',[
 ['Könnten wir den Termin verschieben?','我们可以改约吗？'],['Ich kann am Dienstag nicht kommen, weil ich arbeiten muss.','周二我得工作，来不了。'],['Würde Ihnen Donnerstag passen?','周四您方便吗？'],['Am Vormittag hätte ich Zeit.','我上午有空。'],['Dann treffen wir uns um zehn Uhr.','那我们十点见。']
 ],[
 ['Könnten wir den Termin ___?','verschieben','verschiebt','verschob','verschoben','情态动词后接动词原形。'],
 ['weil ich länger arbeiten ___.','muss','müssen','musst','müsst','主语 ich，变位动词位于从句末尾。'],
 ['正式询问“您方便吗”，passen 配哪个代词？','Ihnen','Sie','Ihn','Ihr','jemandem passen 要求第三格。'],
 ['按对话，最后约在何时？','周四上午十点','周二十点','周四下午两点','周五早晨','接受了周四上午的建议，最后一句补充钟点。']
 ]),
 sample('de-b2-02','对投诉作出书面回应','用让步和补救表达组织正式回函。','obwohl 引导让步从句。主句用 dennoch 承接反预期结果时，变位动词紧跟句首的 dennoch。',[
 ['Vielen Dank für Ihren Hinweis.','感谢您的提醒。'],['Obwohl das Paket unbeschädigt war, fehlte ein Teil.','尽管包裹完好，却少了一个部件。'],['Wir prüfen derzeit den Vorgang.','我们正在核查这件事。'],['Dennoch schicken wir Ihnen heute Ersatz.','即便如此，我们今天就给您寄替换件。'],['Die Versandkosten übernehmen wir.','运费由我们承担。']
 ],[
 ['Obwohl das Paket unbeschädigt ___, fehlte ein Teil.','war','waren','sein','gewesen','单数中性主语 das Paket，过去时为 war。'],
 ['Dennoch ___ wir Ihnen heute Ersatz.','schicken','geschickt','zu schicken','schickt','dennoch 占据第一位，变位动词在第二位，与 wir 一致。'],
 ['den Vorgang prüfen 在回函中表示什么？','核查经过','撤回投诉','要求付款','终止合同','prüfen 表示检查或核实。'],
 ['客户需要承担补寄运费吗？','不用，寄件方承担','客户承担全部','双方平分','信中没有说明','übernehmen 表示承担，句首宾语强调运费。']
 ]),
 sample('de-c1-02','评估建议的可行性','区分必要条件、现实限制和反事实结果。','sofern 引出条件。第二虚拟式过去时用 hätte 或 wäre 加过去分词表达未实现的情形。',[
 ['Der Vorschlag wäre grundsätzlich umsetzbar.','这项建议原则上可行。'],['Voraussetzung dafür ist eine gesicherte Finanzierung.','前提是获得有保障的资金。'],['Die Zusage steht allerdings noch aus.','但拨款承诺仍未落实。'],['Ohne die Rücklage hätten wir das Projekt abgebrochen.','若没有储备金，我们当时就会中止项目。'],['Wir beginnen, sofern die Mittel rechtzeitig eintreffen.','资金如能及时到位，我们就开工。']
 ],[
 ['sofern 的逻辑关系是？','条件','目的','时间先后','递进','相当于 unter der Bedingung, dass。'],
 ['Die Zusage steht noch aus. 表明什么？','承诺尚未落实','资金已到账','申请已获否决','项目已经结束','ausstehen 在这里表示仍待完成。'],
 ['Ohne die Rücklage ___ wir das Projekt abgebrochen.','hätten','wären','würde','hat','abbrechen 作及物动词，用 haben 构成完成结构。'],
 ['哪句准确表达材料立场？','Die Umsetzung hängt von der Finanzierung ab.','Der Auftrag wurde abgelehnt.','Das Geld ist schon da.','Der Beginn steht fest.','abhängen von 强调决定实施的前提。']
 ]),
 sample('de-c2-02','辨析评论中的隐含保留','理解双重否定、限定和举证责任。','keineswegs zwingend 削弱必然性。daraus folgt noch lange nicht 对推论的跨度提出异议。',[
 ['Die Zahlen sind keineswegs belanglos.','这些数字绝非无关紧要。'],['Ihre Deutung ist allerdings nicht zwingend.','不过，对它们的这种解释并非必然成立。'],['Daraus folgt noch lange nicht, dass die Reform gescheitert ist.','这远不足以推出改革已经失败。'],['Wer das behauptet, müsste die Alternativen widerlegen.','作此断言的人需要驳倒其他解释。'],['Das Urteil ist daher vorläufig auszusetzen.','因此应暂缓作出判断。']
 ],[
 ['keineswegs belanglos 最贴近哪一义项？','durchaus relevant','völlig gleichgültig','offenbar falsch','kaum lesbar','keineswegs 否定了 belanglos，肯定其有关联。'],
 ['nicht zwingend 在论证中针对什么？','推论的必然性','数字的可读性','发表时间','统计对象的国籍','解释仍可能成立，但并非唯一。'],
 ['谁应反驳其他解释？','提出失败论断的人','所有受访者','数据录入员','改革受益人','Wer das behauptet 是主语从句。'],
 ['作者最后建议如何处理结论？','暂缓判断','宣布成功','直接认定失败','删除全部数字','vorläufig 表暂时，aussetzen 在这里意为中止或推迟。']
 ])
 ];
 const pack={en,de};
 if(typeof module==='object'&&module.exports)module.exports=pack;
 else root.CPALanguage.addDialogues(pack);
})(globalThis);

"""Review/normalize Muse a6a1886 source without changing its raw files or stable IDs."""
import json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
RAW=ROOT/'content/audit/batch1'
def read(name): return json.loads((RAW/(name+'.json')).read_text())
Q=read('questions'); C=read('cards'); K=read('knowledge-points'); L=read('lessons')
qs={q['id']:q for q in Q}; cs={c['key']:c for c in C}; ks={k['id']:k for k in K}
standards='https://www.cicpa.org.cn/ztzl1/Professional_standards/xxzztx/zyzz/sjzz/'
syllabus='https://www.cicpa.org.cn/xxfb/tzgg/202603/t20260304_65840.html'
risk='https://www.cicpa.org.cn/xxfb/tzgg/202301/W020230103596931322361.pdf'
guides='https://www.cicpa.org.cn/xxfb/tzgg/202302/t20230207_63923.html'
ethics='https://kjs.mof.gov.cn/zhengcefabu/202501/P020250120381094517836.pdf'
response='https://www.cicpa.org.cn/ztzl1/Professional_standards/xxzztx/zyzz/sjzz/202105/P020240412543268609932.pdf'
confirm='https://www.cicpa.org.cn/xxfb/tzgg/202304/W020230410260829914284.pdf'
refs={1:[['审计准则体系',standards,'现行审计准则'],['独立性准则第1号',ethics,'2024年发布，按适用期间']],2:[['审计准则体系（1201、1221等）',standards,'2026大纲基线']],3:[['审计准则体系（1301、1312、1313、1321等）',standards,'2026大纲基线'],['审计准则应用指南',guides,'2023修订']],4:[['审计准则体系（1314）',standards,'抽样设计与评价；题设公式为教学简化']],5:[['CSA1211',risk,'2023-07-01起施行']],6:[['审计准则体系（1131、1121）',standards,'2026大纲基线']],7:[['CSA1211第40条等',risk,'2023-07-01起施行'],['CSA1211应用指南',guides,'2023修订']],8:[['CSA1231',response,'按现行风险应对要求']]}
def expl(id,stem=None,options=None,ans=None,key=None,reason=None):
 q=qs[id]
 if stem is not None:q['stem']=stem
 if options is not None:q['options']=options
 if ans is not None:q['answerIndexes']=ans
 if key is not None:q['standardAnswer']=key
 if reason is not None:q['explanation']=reason
 return q
# Functional and substantive review corrections: raw a6a1886 unchanged, same IDs.
expl('aud01-q8',key='事务所实际运行客户财务报告内部控制，承担了管理层职责；禁止为审计客户承担管理层职责，并产生自我评价等不利影响。不得仅通过分离团队、独立复核或不信赖控制来补救禁令。应停止或拒绝承担管理层职责的服务，并评价已提供服务对覆盖期间独立性的影响；如无法满足独立性要求，应拒绝或终止审计，按规定沟通并记录。',reason='【考点定位】禁止承担管理层职责，不只是威胁评价。\n【判断依据】独立性准则第1号禁止会计师事务所及相关人员为审计客户承担管理层职责。在题设中设计并运行客户控制涉及代行管理职责。分离团队只能在允许提供的非鉴证服务中作为可能措施，不能消除明文禁止。\n【易错】扩大实质性程序解决的是证据风险，不能替代独立性。\n【准则依据】中国注册会计师独立性准则第1号。')
expl('aud02-q8',key='利润不稳定，可考虑收入或总资产等更能反映使用者关注点的基准；须结合行业、融资及使用者关注点确定。以收入0.5%为示例，2亿元×0.5%=100万元（非统一规定比例）。再考虑特定类别重要性和实际执行的重要性，并随新信息修正。',reason='【考点】重要性是职业判断。利润曾亏损且波动较大，收入和资产规模可能更具稳定性，但不能仅以稳定度决定基准。给定示例100万元可复算，不是准则强制比例。')
expl('aud03-q7',stem='应收账款积极式函证未收到回函，且无需将回函作为不可替代的必要审计证据时，注册会计师可实施的替代程序包括（ ）。',ans=[0,1],reason='【考点定位】未回函的替代程序。\n【判断依据】检查销售合同、发货签收及期后回款能够提供其他审计证据。再次寄发或联系属于催收、跟进函证的程序，不是用其他证据替代函证；不能直接计提坏账。若必须取得积极式回函以获得充分适当证据，替代程序不足时应评价对意见的影响。\n【准则依据】CSA 1312 外部函证。')
expl('aud03-q9',options=['风险评估程序','临近审计结束时的总体复核','所有细节测试中强制替代检查','每项控制测试均必须用分析程序替代'],ans=[0,1],reason='【考点】风险评估和临近审计结束时的总体复核应实施分析程序；实质性分析程序的使用视具体认定及证据适用性而定，不得强制替代细节测试或控制测试。\n【准则依据】CSA 1211、CSA 1313。')
expl('aud03-q13',reason='【考点】这是证据数量的趋势判断，不是要求得出固定样本量。风险条件不变时可容忍错报减半通常需要更多证据；具体幅度需按抽样设计、证据质量等确定。')['type']='short'
expl('aud06-q13',stem='审计报告出具后第80天，项目组发现已归整的底稿缺少一项重大估计的复核记录，拟补写并倒签到报告日前。指出问题并说明正确处理。',key='第80天发现缺漏本身不证明此前归整超期，需核对实际归整日期。禁止倒签和虚构已执行的复核。应如实记录修改原因、增加的记录、实际时间、人员和复核者，评价是否确有未执行程序、是否影响原结论及报告；必要时追加程序、沟通治理层并采取适当措施，不得删除原记录。',reason='【考点】报告日后归档与归档后修改。60天时限针对归整，不等于此后不能依法补充记录。发现日期不能反推归档日期；修改需如实留痕，禁止倒签伪造。\n【准则依据】CSA 1131。')
expl('aud07-q5',options=['各类交易、事项及其相关披露的认定','期末账户余额及其相关披露的认定','仅总体应对措施','审计计划的认定'],ans=[1],reason='【考点】认定分类。计价、准确性和分摊是关于期末账户余额及其相关披露的认定；按现行风险评估指南将相关披露纳入两类，不将旧三分类与新口径混用。\n【准则依据】CSA 1211及其应用指南。')
expl('aud07-q10',stem='某项认定对应的控制，注册会计师不拟测试其运行有效性。按照现行CSA 1211，如何确定该认定的重大错报风险评估结果？',options=['直接确定为低风险','将固有风险的评估结果作为重大错报风险的评估结果','无需评估重大错报风险','固定取固有风险的一半'],ans=[1],reason='【关键条款】CSA 1211（2023-07-01施行）第40条：不拟测试控制运行有效性时，不以控制降低风险，采用固有风险评估结果作为重大错报风险评估结果。避免把旧教材“控制风险最高”的表述当成现行条文。仍须了解和评价相关控制的设计及执行。')
expl('aud08-q8',stem='如果注册会计师针对特别风险仅实施实质性程序，则可以只实施实质性分析程序而不实施细节测试。',ans=[1],reason='【关键条件】CSA 1231要求专门针对特别风险实施实质性程序，如果只有实质性程序而没有控制测试，则须包括细节测试。不能把这一条件遗漏后作无条件推论。')
expl('aud08-q11',stem='乙公司销售系统高度自动化、无纸质轨迹，收入重大；管理层可越权修改价格主数据。经评估，仅实施实质性程序无法取得充分、适当审计证据。请设计控制测试与实质性程序组合，并说明信赖条件。',key='在题设条件下必须测试相关控制：了解并测试相关IT一般控制与应用控制，重点检查价目主数据变更授权、特权访问、日志和职责分离。即使可依赖控制，重大收入仍须实质性程序，如合同、物流、验收、回款、截止及退货检查。发现无法依赖控制时应重新评价风险，实施替代或追加程序；若仍无法获得充分适当证据，评价审计范围受限对审计意见的影响。',reason='【考点】控制测试两项触发条件。自动化本身不意味着必须测试控制；本题已明确仅实质性程序无法获证，触发控制测试。\n【准则依据】CSA 1211第39条、CSA 1231。')
expl('aud08-q12',key='修正风险评估，评价未更正错报单独及汇总的金额和性质，考虑舞弊及总体影响；追加函证替代程序、核查期后退货回款与原始单据，必要时扩大样本、测试日记账分录，与治理层沟通。若仍不能获得充分适当证据，按可能影响的重大性和广泛性考虑保留意见或无法表示意见；书面声明不能替代其他证据。',reason='【审计完成】证据矛盾和错报接近重要性均需重新评估并实施追加程序；证据不足并非一概不能出具报告，须根据受限程度选择恰当意见。')
# Cross-references: 1314 is sampling; 1321 is accounting estimates.
for q in Q:
 q['explanation']=q['explanation'].replace('1321抽样','1314抽样、1321会计估计').replace('1321审计抽样','1321会计估计及相关披露的审计（审计抽样为1314）')
qs['aud04-q7']['explanation']+='\n【公式边界】题干给的是简化教学公式，并非CSA 1314规定的唯一公式。'
qs['aud01-q3']['explanation']+='\n【独立性边界】项目组成员直接持有审计客户股票属于禁止情形，不能仅以金额不重大或独立复核为理由继续持有。'
# Course and card consistency corrections.
def section(n,i): return L['chapters'][n-1]['sections'][i-1]
def replace(n,i,a,b):
 s=section(n,i); assert a in s['body'],(n,i,a);s['body']=s['body'].replace(a,b)
replace(1,4,'CSA 1321 审计抽样','CSA 1314 审计抽样；CSA 1321 会计估计和相关披露的审计')
replace(1,4,'1321讲抽样','1314讲抽样、1321讲会计估计')
replace(1,3,'| 为客户设计内控并审计其有效性 | 自我评价 | 分离人员或拒绝该服务 |','| 为客户设计并运行内控，再审计该客户 | 管理层职责及自我评价 | 不得代行管理层职责；结合期间评价独立性，必要时拒绝或终止审计 |')
section(1,3)['body']+='\n\n## 准则边界\n禁止为审计客户承担管理层职责。直接持有客户经济利益等明确禁止情形不能单靠人员分离消除；允许的服务才讨论适当防范措施。'
replace(3,3,'评估是否函证：金额重大、风险高、其他程序不足时通常实施；不函证须有充分理由并记录；','评估是否函证：按CSA 1312对银行存款、借款等及应收账款的具体要求判断，例外必须满足准则条件并记录依据；')
section(3,3)['body']+='\n\n若注册会计师认定必须取得积极式回函以获得充分适当证据，其他程序不能替代该回函，应评价未回函对审计及意见的影响。催收或重新寄发不是替代程序。'
replace(3,4,'总体复核阶段的分析程序是强制的','临近审计结束时的总体复核分析程序是强制的')
section(4,3)['body']+='\n\n**计算边界：**本节样本量为题设给定的简化教学模型，不是准则指定唯一公式；实际统计抽样须结合方法、可靠性系数及错报评估。'
section(4,4)['body']+='\n\n**边界：**错报上限未超过可容忍错报不等于无条件接受；仍须考虑定性因素与其他证据。'
# Current 1211 definition, plus note that the six-domain memory aid is not the latest text.
section(7,1)['body']+='\n\n## 2023年起现行口径\nCSA 1211第24条强调了解单位及环境（组织所有权与治理、业务模式及IT、行业法律监管外部因素、业绩衡量）、适用财务报告编制基础和会计政策、固有风险因素对认定的影响；第26至32条另行要求了解内控体系。六方面仅为旧教材学习助记，不能代替现行条文结构。'
section(7,1)['keyPoints']=['询问、分析、观察和检查','了解环境、编制基础及固有风险因素','另行了解内控体系','识别两个风险层次']
replace(7,3,'如不拟测试控制运行有效性，控制风险应评估为最高水平，但仍须了解相关控制。','如拟测试控制则评估控制风险；如不拟测试，应将固有风险评估结果作为重大错报风险评估结果（CSA 1211第40条），仍须了解相关控制。')
replace(7,3,'交易和事项认定包括发生、完整性、准确性、截止、分类；期末余额认定包括存在、权利和义务、完整性、计价和分摊；列报和披露认定包括发生及权利义务、完整性、分类和可理解性、准确性和计价。','各类交易、事项及相关披露的认定包括发生、完整性、准确性、截止、分类和列报；期末账户余额及相关披露的认定包括存在、权利和义务、完整性、准确性、计价和分摊、分类及列报。按现行应用指南用两类表述，不混用旧版单列披露认定。')
section(7,3)['keyPoints']=['固有风险因素','不拟测试控制时重大错报风险评估等同固有风险','两组认定及相关披露']
replace(8,3,'当风险评估预期控制运行有效，或仅实施实质性程序无法获取充分适当证据时','当风险评估预期控制运行有效且拟信赖其有效性，或仅实施实质性程序无法获取充分适当证据时')
replace(8,3,'|全自动无纸质轨迹|是|仅实质性难以获证|','|仅实质性程序无法取得充分适当证据|是|需要测试相关控制（全自动流程可能出现此情形）|')
replace(8,3,'|控制风险评估最高且不信赖|否|但仍须了解控制|','|不拟信赖且实质性程序能够取得充分适当证据|不要求|仍须了解相关控制|')
replace(8,3,'特别风险相关控制通常应在当期测试','针对特别风险拟信赖的控制应在当期测试')
replace(8,4,'实质性程序应专门应对风险，并包括细节测试或细节测试与分析程序结合。','应专门针对该特别风险实施实质性程序；如果仅实施实质性程序应对特别风险，则程序应当包括细节测试（可另结合分析程序）。')
replace(7,4,'且实质性程序应包括细节测试，不能仅依赖分析程序。','并专门实施实质性程序；若仅实施实质性程序应对特别风险，应包括细节测试。')
replace(7,4,'特别风险是根据判断需要特别考虑的重大错报风险。','特别风险为固有风险评估达到或接近风险谱系最高等级，或其他审计准则指定为特别风险的重大错报风险。')
section(8,4)['keyPoints']=['重大项目必做实质性程序','仅以实质性程序应对特别风险时包含细节测试','期末报告过程','评价证据与追加程序']
# Align cards with corrected rule. Preserve keys.
cs['aud-card-01-07']['back']='自身利益威胁。审计项目组成员直接持有审计客户经济利益为禁止情形；须消除该利益关系或按准则处理人员与业务，不能仅靠独立复核。'
cs['aud-card-03-04']['front']='积极式函证未回函时（无必须取得回函的特殊情形）应实施____；回函不符应查明是____还是____。'
cs['aud-card-03-04']['back']='替代程序；时间性差异；错报。重新寄发或催收不是替代程序。'
cs['aud-card-04-04']['front']='统计抽样评价的通常量化判断：____+____与可容忍错报比较；仍需结合定性因素。'
cs['aud-card-04-04']['back']='推断错报；抽样风险界限。上限不超过可容忍错报仍须结合定性因素和其他证据。'
cs['aud-card-07-02']['front']='现行CSA1211第24条：了解单位及环境、适用财务报告编制基础及会计政策，并分析____对认定的影响。'
cs['aud-card-07-02']['back']='固有风险因素。内部控制体系另按准则规定了解。'
cs['aud-card-07-06']['front']='不拟测试控制运行有效性时，将____评估结果作为重大错报风险评估结果。'
cs['aud-card-07-06']['back']='固有风险。CSA 1211第40条，2023年7月起。'
cs['aud-card-08-08']['front']='仅实施实质性程序应对特别风险，能否只做分析程序？'
cs['aud-card-08-08']['back']='不能。此时实质性程序必须包括细节测试，可以与分析程序结合。'
# Amend older summaries, with the exact same KP IDs.
for k in K:
 for key in ['summary','extension']:
  k[key]=k[key].replace('不拟测试控制运行有效性时，控制风险应评估为最高水平','不拟测试控制运行有效性时，将固有风险评估结果作为重大错报风险评估结果').replace('控制风险评估为最高水平','不考虑控制降低风险').replace('特别风险必须包含细节测试','仅实施实质性程序应对特别风险时必须包含细节测试')
ks['aud-kp01-4']['extension']='1101总体目标、1201计划、1211风险评估、1301证据、1314抽样、1321会计估计。'
ks['aud-kp07-1']['summary']='实施询问、分析、观察和检查，了解单位及环境、适用财报编制基础、固有风险因素对认定的影响，并了解内控体系。'
ks['aud-kp07-3']['extension']='不拟测试控制时，采用固有风险评估结果；固有风险因素决定谱系位置。'
ks['aud-kp07-4']['extension']='如仅实施实质性程序应对特别风险，应包括细节测试；法律法规分直接与间接影响。'
ks['aud-kp08-3']['summary']='预期控制有效且拟信赖，或仅实质性程序无法获得充分适当证据时，须实施控制测试。'
ks['aud-kp08-3']['extension']='询问单独不足；如拟信赖特别风险相关控制，应在当期测试。'
ks['aud-kp03-1']['summary']='充分性为数量，适当性为质量（相关性与可靠性）；风险越高通常需要更多证据，质量越低可能需要更多，但数量无法补偿质量缺陷。'
ks['aud-kp07-3']['summary']='现行CSA1211第40条：拟测试控制时评价控制风险；不拟测试时将固有风险评估结果作为重大错报风险评估结果。'
ks['aud-kp08-4']['summary']='所有重大交易类别、账户余额和披露均须实施实质性程序；仅实施实质性程序应对特别风险时，须包含细节测试。'
# Stable runtime lesson ID based on the source chapter/section ordinal; source had no lesson ID.
lesson=[]
for ch in L['chapters']:
 n=ch['chapterNo']
 for i,s in enumerate(ch['sections'],1):
  kp=ks[f'aud-kp{n:02d}-{i}']
  lesson.append(dict(id=f'aud-lesson-{n:02d}-{i}',chapter=ch['chapter'],title=s['title'],body=s['body'].replace('corroborating 证据','佐证证据'),keyPoints=s['keyPoints'],followups=s['followups'],concepts=[dict(id=kp['id'],name=kp['title'],body=kp['summary'])],references=[['2026中注协专业大纲',syllabus,'2027大纲待公布']]+refs[n],muse=True))
kp_to_l={l['concepts'][0]['id']:l['id'] for l in lesson}
for q in Q:
 q['type']='multiple' if q['type']=='multi' else q['type']
 q['options']=[re.sub(r'^[A-H][.．、]\s*','',o) for o in q['options']]
 if q['options']:
  if q['type']=='judge':q['standardAnswer']=q['options'][q['answerIndexes'][0]]
  else:q['standardAnswer']='；'.join(f'{chr(65+i)}. {q["options"][i]}' for i in q['answerIndexes'])
 q['lessonId']=kp_to_l[q['kpId']]
 n=int(q['id'][3:5])
 q['sourceLinks']=[dict(title=t,url=u) for t,u,_ in refs[n]]
 q['explanation']=q['explanation'].replace('corroborating 证据','佐证证据')
 # Standard key and reasoning already independently reviewed; don't render repeated boilerplate.
 q['explanation']=q['explanation'].replace(' 做题时先定位认定/风险层次，再选程序，不要用程序名称代替判断依据。','')
Q.sort(key=lambda q:tuple(map(int,re.findall(r'\d+',q['id']))))
for c in C:
 c['front']=c['front'].replace('____','【___】')
 n=int(c['key'].split('-')[2])
 c['detail']=[ks[c['kpId']]['summary'],'',ks[c['kpId']]['extension'],refs[n][0][1]]
payload=dict(origin='a6a1886518d12afe37a5348ba0237bfd5f8b7f73',chapters=[c['chapter'] for c in L['chapters']],lessons=lesson,questions=Q,cards=C,knowledgePoints=K)
assert len(Q)==100 and len(C)==64 and len(lesson)==32 and len(K)==32
for a,k in [(Q,'id'),(C,'key'),(K,'id'),(lesson,'id')]:assert len({v[k] for v in a})==len(a)
out=ROOT/'docs/audit-muse-batch1.js'
out.write_text('/* Reviewed Muse audit batch; raw source retained in content/audit/batch1; regenerate review_batch1.py */\n(function(root){root.CPAMuseAudit='+json.dumps(payload,ensure_ascii=False,separators=(',',':'))+';})(globalThis);\n')
print('Generated',len(Q),len(C),len(lesson),len(K),out.stat().st_size,'bytes')

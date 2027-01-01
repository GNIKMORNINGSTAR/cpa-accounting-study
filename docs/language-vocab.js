/* Original beginner word cards; examples and mnemonic prompts authored for this project.
 * Stable word IDs do not depend on the display order. Independent device-local FSRS progress.
 * No accounting ledger, authentication, network, timer or cloud writes. */
(function(root,factory){
 const value=factory(root);if(typeof module==='object'&&module.exports)module.exports=value;else root.CPALanguageVocab=value;
})(typeof globalThis==='object'?globalThis:this,function(root){
 'use strict';
 const DATA={
 ja:`mizu|水|みず · mizu|名词|水|水を飲みます。|我喝水。|字形联想|汉字水直接提示意义；记住みず，不要按中文读。
hon|本|ほん · hon|名词|书|本を読みます。|我读书。|词组联想|把本和読む连在一起记：本を読む。
neko|猫|ねこ · neko|名词|猫|猫がいます。|有一只猫。|画面联想|看到猫的脸就尝试说ねこ，再回想汉字。
inu|犬|いぬ · inu|名词|狗|犬と散歩します。|我和狗一起散步。|字形联想|犬是比大多一点的汉字，与中文意义一致。
gakusei|学生|がくせい · gakusei|名词|学生|私は学生です。|我是学生。|汉字词|学＋生，意义直接相连；注意せい是长元音。
sensei|先生|せんせい · sensei|名词|老师|先生に質問します。|我向老师提问。|汉字词|先学到知识的人；日语常用来尊称老师。
tomodachi|友達|ともだち · tomodachi|名词|朋友|友達と映画を見ます。|我和朋友一起看电影。|画面联想|用友达二字想象并肩看电影；整词读ともだち。
kazoku|家族|かぞく · kazoku|名词|家人、家庭|家族と住んでいます。|我和家人一起住。|汉字词|家＋族，与中文意义相近。
haha|母|はは · haha|名词|（自己的）母亲|母は料理が好きです。|我妈妈喜欢做饭。|对比记忆|自己的母亲说はは，对他人的母亲常说お母さん。
chichi|父|ちち · chichi|名词|（自己的）父亲|父は会社で働いています。|我爸爸在公司工作。|对比记忆|自己的父亲说ちち，对他人的父亲常说お父さん。
ie|家|いえ · ie|名词|家、房子|家に帰ります。|我回家。|词组联想|いえにかえる：目的地＋に＋回去。
heya|部屋|へや · heya|名词|房间|部屋を掃除します。|我打扫房间。|场景联想|想象打开房门；部屋是房间，不是部门。
eki|駅|えき · eki|名词|车站|駅で待ちます。|我在车站等候。|字形联想|駅的中文对应字是驿，把车站想成现代驿站。
mise|店|みせ · mise|名词|商店|店でパンを買います。|我在店里买面包。|词组联想|店で買う，把地点和购买动作捆在一起。
gakkou|学校|がっこう · gakkō|名词|学校|毎日学校に行きます。|我每天去学校。|汉字词|学＋校；小っ处要停一拍，こう为长音。
kaisha|会社|かいしゃ · kaisha|名词|公司|会社まで歩きます。|我走路去公司。|对比记忆|日语会社＝公司，不是中文社会。
denwa|電話|でんわ · denwa|名词|电话|母に電話をかけます。|我给妈妈打电话。|汉字词|电＋话；打电话常搭配電話をかける。
sushi|寿司|すし · sushi|名词|寿司|昼ご飯に寿司を食べます。|我午饭吃寿司。|借音联想|中文寿司与すし有借音联系；以假名和朗读为准。
pan|パン|pan|名词|面包|朝はパンを食べます。|早上我吃面包。|画面联想|想象面包车上贴着パン；不要把英语pan（锅）当作词义。
koohii|コーヒー|kōhī|名词|咖啡|コーヒーを一杯ください。|请给我一杯咖啡。|近音联想|与英语coffee音近；日语两个ー分别延长前音。
basu|バス|basu|名词|公共汽车|バスで学校に行きます。|我坐公共汽车去学校。|近音联想|对应英语bus，尾音加上u。
takushii|タクシー|takushī|名词|出租车|タクシーを呼びます。|我叫出租车。|近音联想|对应英语taxi；シー延长一拍。
hoteru|ホテル|hoteru|名词|酒店|ホテルに泊まります。|我住在酒店。|近音联想|对应英语hotel；日语末尾为ル。
kamera|カメラ|kamera|名词|照相机|カメラで写真を撮ります。|我用照相机拍照片。|近音联想|对应英语camera，按三拍カ・メ・ラ记。
terebi|テレビ|terebi|名词|电视|夜テレビを見ます。|我晚上看电视。|缩略联想|テレビジョン的缩略形电视，关联television。
meeru|メール|mēru|名词|电子邮件|先生にメールを送ります。|我给老师发邮件。|近音联想|和英语mail相联；メー为长音。
konbini|コンビニ|konbini|名词|便利店|コンビニでお茶を買います。|我在便利店买茶。|缩略联想|コンビニエンスストア的缩略形。
resutoran|レストラン|resutoran|名词|餐厅|レストランで食事します。|我在餐厅吃饭。|近音联想|关联restaurant，按レ・ス・ト・ラ・ン记。
taberu|食べる|たべる · taberu|动词|吃|朝ご飯を食べます。|我吃早饭。|词形联想|食表示吃；食べる→食べます。
nomu|飲む|のむ · nomu|动词|喝|毎朝水を飲みます。|我每天早上喝水。|词形联想|飲与饮同义；五段动词飲む→飲みます。
miru|見る|みる · miru|动词|看|窓から山を見ます。|我从窗户看山。|词形联想|見能提示看；見る→見ます。
kiku|聞く|きく · kiku|动词|听、询问|音楽を聞きます。|我听音乐。|词组联想|耳朵听音楽；聞く→聞きます。
yomu|読む|よむ · yomu|动词|阅读|毎晩本を読みます。|我每晚读书。|词形联想|読是读；読む→読みます。
kaku|書く|かく · kaku|动词|写|ノートに名前を書きます。|我在笔记本上写名字。|词组联想|書く与名词名前搭配，想象写姓名。
iku|行く|いく · iku|动词|去|明日東京に行きます。|我明天去东京。|词形联想|行去某地；行く→行きます。
kuru|来る|くる · kuru|动词|来|友達が家に来ます。|朋友来到我家。|词形联想|来表示来，不规则来る→来ます（きます）。
kaeru|帰る|かえる · kaeru|动词|回去|七時に家に帰ります。|我七点回家。|场景联想|帰的字义是返回；帰る虽以る结尾却是五段动词。
kau|買う|かう · kau|动词|买|駅で切符を買います。|我在车站买票。|字形联想|買是买，買う→買います。
hanasu|話す|はなす · hanasu|动词|说、交谈|日本語で話します。|我用日语说话。|词组联想|話＋す形成说话动作；話す→話します。
neru|寝る|ねる · neru|动词|睡觉|十一時に寝ます。|我十一点睡觉。|场景联想|寝字联想到寝室和床；寝る→寝ます。
okiru|起きる|おきる · okiru|动词|起床|毎朝六時に起きます。|我每天早上六点起床。|场景联想|与寝る成一对：入睡后起床。
aruku|歩く|あるく · aruku|动词|走路|公園を歩きます。|我在公园散步。|字形联想|歩是步，想象脚一步一步走。
benkyou|勉強|べんきょう · benkyō|名词、サ变|学习|日本語を勉強します。|我学习日语。|对比记忆|日语勉強＝学习，不是中文勉强。
shigoto|仕事|しごと · shigoto|名词|工作|仕事が終わりました。|工作结束了。|字义联想|仕事是工作中的事情；另记働く表示工作这个动作。
asa|朝|あさ · asa|名词|早晨|朝は静かです。|早晨很安静。|画面联想|朝阳升起；あさ是早晨。
hiru|昼|ひる · hiru|名词|中午、白天|昼に休みます。|我中午休息。|对比记忆|朝→昼→夜，对照时间顺序记。
yoru|夜|よる · yoru|名词|夜晚|夜は星が見えます。|夜晚能看见星星。|画面联想|望向夜空并念よる。
kyou|今日|きょう · kyō|名词|今天|今日は暑いです。|今天很热。|对比记忆|きょう今天；きのう昨天；あした明天。
ashita|明日|あした · ashita|名词|明天|明日また会いましょう。|明天再见吧。|场景联想|睡一晚迎来明日，不按汉字音读あした。
kinou|昨日|きのう · kinō|名词|昨天|昨日雨が降りました。|昨天下雨了。|对比记忆|昨日已过去；きのう的う延长前面的o。
ookii|大きい|おおきい · ōkii|い形容词|大的|大きい犬がいます。|有一只大狗。|反义对比|大きい（大）与小さい（小）搭成一对。
chiisai|小さい|ちいさい · chiisai|い形容词|小的|小さい店です。|是一家小店。|反义对比|小さい里有两个连续i；与大きい对比。
atsui|暑い|あつい · atsui|い形容词|炎热的（天气）|夏は暑いです。|夏天很热。|辨析记忆|暑い天气热；熱い东西热，同音不同汉字。
samui|寒い|さむい · samui|い形容词|寒冷的（天气）|冬は寒いです。|冬天很冷。|反义对比|暑い和寒い对应天气；别与冷たい混淆。
oishii|おいしい|oishii|い形容词|好吃的|このパンはおいしいです。|这个面包很好吃。|场景联想|吃到好吃的面包时表达おいしい；结尾长i。
takai|高い|たかい · takai|い形容词|高的、贵的|この時計は高いです。|这块表很贵。|一词多义|高度高和价格高都能用高い。
yasui|安い|やすい · yasui|い形容词|便宜的|この本は安いです。|这本书很便宜。|反义对比|价格安い对高い；不是说低矮。
atarashii|新しい|あたらしい · atarashii|い形容词|新的|新しい靴を買います。|我买新鞋。|反义对比|新しい和古い配对回忆。
furui|古い|ふるい · furui|い形容词|旧的、古老的|古い建物があります。|有一座老建筑。|字形联想|古是久远，古い用于事物旧；不是称人年老。
suki|好き|すき · suki|な形容词|喜欢的|猫が好きです。|我喜欢猫。|句型联想|好き不是动词，常用「～が好きです」。
kirei|きれい|kirei|な形容词|漂亮、干净的|部屋はきれいです。|房间很干净。|语法提醒|虽以い音收尾但为な形容词：きれいな部屋。`,
 en:`apple|apple|/ˈæpəl/|名词|苹果|An apple is on the table.|桌上有一个苹果。|图像联想|想象桌上一只鲜红的苹果，直接关联单词。
book|book|/bʊk/|名词、动词|书；预订|I read a book every night.|我每晚读一本书。|一词多义|book a room表示预订房间；先记实体书。
water|water|/ˈwɔːtə(r)/|名词|水|Please drink some water.|请喝些水。|搭配联想|water常与drink相连，通常作不可数名词。
coffee|coffee|/ˈkɒfi/|名词|咖啡|I drink coffee in the morning.|我早上喝咖啡。|借音联想|中文咖啡和coffee有借音联系，仍按实际朗读发音。
chocolate|chocolate|/ˈtʃɒklət/|名词|巧克力|She likes dark chocolate.|她喜欢黑巧克力。|借音联想|中文巧克力与原词有借音联系，注意英语不逐字发四拍。
taxi|taxi|/ˈtæksi/|名词|出租车|We took a taxi to the station.|我们坐出租车去了车站。|借音联想|粤语的士近taxi；记住实际读音。
guitar|guitar|/ɡɪˈtɑː(r)/|名词|吉他|He plays the guitar after school.|他放学后弹吉他。|借音联想|吉他是常见借音；重音在第二音节。
library|library|/ˈlaɪbrəri/|名词|图书馆|I study at the library.|我在图书馆学习。|场景联想|想象一排书架；注意与bookshop书店区分。
station|station|/ˈsteɪʃən/|名词|车站、站点|Meet me at the train station.|在火车站和我碰面。|搭配联想|train station火车站，bus station公交车站。
travel|travel|/ˈtrævəl/|动词、名词|旅行|I travel by train whenever I can.|只要可以，我就坐火车旅行。|场景联想|打包旅行箱，记travel by train。
journey|journey|/ˈdʒɜːni/|名词|旅程|The journey took two hours.|这段旅程耗时两小时。|辨析记忆|travel泛指旅行，journey常指具体的一段旅程。
learn|learn|/lɜːn/|动词|学习、学会|I want to learn Japanese.|我想学日语。|辨析记忆|learn强调获得知识技能，study强调学习过程。
practice|practice|/ˈpræktɪs/|名词、动词（美式）|练习|Daily practice helps us improve.|每日练习帮助我们进步。|搭配联想|daily practice，固定习惯；英式动词常拼作practise。
remember|remember|/rɪˈmembə(r)/|动词|记得|I cannot remember his name.|我记不起他的名字。|反义对比|remember记得，forget忘记。
forget|forget|/fəˈɡet/|动词|忘记|Do not forget your keys.|别忘了你的钥匙。|场景联想|出门忘钥匙的画面；forget to do是忘了去做。
improve|improve|/ɪmˈpruːv/|动词|改善、提高|Reading helps improve my vocabulary.|阅读有助于提高我的词汇量。|搭配联想|improve skills提高技能；improve English提高英语。
review|review|/rɪˈvjuː/|动词、名词|复习、回顾|Review the new words tomorrow.|明天复习这些新词。|构词联想|re-再次＋view看，再看一次。
prepare|prepare|/prɪˈpeə(r)/|动词|准备|I prepare for the exam every day.|我每天为考试做准备。|搭配联想|prepare for an exam，为考试做准备。
answer|answer|/ˈɑːnsə(r)/|名词、动词|答案、回答|Please answer the question.|请回答这个问题。|发音提醒|answer的w通常不发音；与question问题成对记。
question|question|/ˈkwestʃən/|名词、动词|问题；质疑|Can I ask a question?|我能问一个问题吗？|搭配联想|ask a question提问，answer a question回答。
expense|expense|/ɪkˈspens/|名词|费用、开支|Rent is a major business expense.|租金是一项主要经营费用。|财务搭配|business expense经营费用，与revenue对比。
revenue|revenue|/ˈrevənjuː/|名词|收入、营业收入|The store earns revenue from coffee sales.|店铺通过卖咖啡取得收入。|财务搭配|sales revenue销售收入，勿把收入等同利润。
profit|profit|/ˈprɒfɪt/|名词、动词|利润；获利|The business made a profit last month.|企业上个月实现盈利。|财务联想|收入减相关费用才是利润，不是单纯的收款。
asset|asset|/ˈæset/|名词|资产|The machine is a valuable asset.|这台机器是一项有价值的资产。|财务联想|想象资产负债表的assets一侧。
liability|liability|/ˌlaɪəˈbɪləti/|名词|负债、责任|The loan is shown as a liability.|该借款列作负债。|财务联想|与asset成对；liability在一般语境也可指责任。
inventory|inventory|/ˈɪnvəntri/|名词|存货、清单|The shop counts its inventory every month.|商店每月盘点存货。|场景联想|盘点咖啡豆、牛奶、纸杯就是count inventory。
budget|budget|/ˈbʌdʒɪt/|名词、动词|预算|We need a budget for the project.|我们需要为项目制定预算。|场景联想|预算先决定可支出多少钱，而非实际花费。
invoice|invoice|/ˈɪnvɔɪs/|名词、动词|发票、账单|Please send me the invoice.|请把发票发给我。|辨析记忆|invoice要求付款；receipt通常证明已付款。`,
 de:`wasser|das Wasser|[ˈvasɐ]|中性名词|水|Ich trinke Wasser.|我喝水。|近音联想|与英语water同源；德语w发近英语v的音。
buch|das Buch|[buːx]|中性名词|书|Ich lese ein Buch.|我读一本书。|近音联想|对应英语book；注意德语ch的摩擦音。
kaffee|der Kaffee|[kaˈfeː]|阳性名词|咖啡|Ich möchte einen Kaffee.|我想要一杯咖啡。|借音联想|与中文咖啡、英语coffee关联；重音通常在第二音节。
tee|der Tee|[teː]|阳性名词|茶|Ich trinke gern Tee.|我喜欢喝茶。|近音联想|对应英语tea；德语是长e音。
brot|das Brot|[bʁoːt]|中性名词|面包|Zum Frühstück esse ich Brot.|早餐我吃面包。|近音联想|与英语bread关联；记冠词das。
apfel|der Apfel|[ˈapfəl]|阳性名词|苹果|Ich esse einen Apfel.|我吃一个苹果。|近音联想|对应英语apple；pf要合成一个辅音组合。
haus|das Haus|[haʊ̯s]|中性名词|房子|Das Haus ist alt.|这座房子很旧。|近音联想|与英语house关联；记das Haus。
schule|die Schule|[ˈʃuːlə]|阴性名词|学校|Ich gehe zur Schule.|我去学校。|近音联想|与英语school关联；sch发sh音。
bahnhof|der Bahnhof|[ˈbaːnˌhoːf]|阳性名词|火车站|Wir treffen uns am Bahnhof.|我们在火车站会面。|构词联想|Bahn铁路＋Hof场地，组合成火车站。
hotel|das Hotel|[hoˈtɛl]|中性名词|酒店|Wir schlafen im Hotel.|我们在酒店睡觉。|近音联想|与英语hotel近似；记冠词das。
taxi|das Taxi|[ˈtaksi]|中性名词|出租车|Ich nehme ein Taxi.|我坐出租车。|借音联想|对应英语taxi、粤语的士；德语重音在前。
bus|der Bus|[bʊs]|阳性名词|公共汽车|Der Bus kommt gleich.|公交车马上到。|近音联想|对应英语bus；记der Bus。
musik|die Musik|[muˈziːk]|阴性名词|音乐|Ich höre gern Musik.|我喜欢听音乐。|近音联想|与英语music相近；德语重音在后。
telefon|das Telefon|[teleˈfoːn]|中性名词|电话|Das Telefon klingelt.|电话响了。|近音联想|与英语telephone联系；德语f音。
freund|der Freund|[fʁɔʏ̯nt]|阳性名词|男性朋友|Mein Freund wohnt in Berlin.|我的男性朋友住在柏林。|词族联想|Freund朋友；Freundin女性朋友。
familie|die Familie|[faˈmiːli̯ə]|阴性名词|家庭、家人|Meine Familie lebt in China.|我家人住在中国。|近音联想|与英语family联系；记die Familie。
lernen|lernen|[ˈlɛʁnən]|动词|学习|Ich lerne Deutsch.|我学德语。|近音联想|与英语learn联系；动词末尾-en。
sprechen|sprechen|[ˈʃpʁɛçən]|动词|说话|Sprechen Sie Englisch?|您说英语吗？|场景联想|在德国问路时先问是否会说英语。
lesen|lesen|[ˈleːzən]|动词|阅读|Wir lesen jeden Tag.|我们每天阅读。|搭配联想|ein Buch lesen：读一本书。
schreiben|schreiben|[ˈʃʁaɪ̯bən]|动词|写|Ich schreibe eine E-Mail.|我写一封电子邮件。|搭配联想|eine E-Mail schreiben，想象键盘写邮件。
trinken|trinken|[ˈtʁɪŋkən]|动词|喝|Wir trinken Kaffee.|我们喝咖啡。|近音联想|与英语drink联系；词首t、词尾-en。
essen|essen|[ˈɛsən]|动词|吃|Wir essen um zwölf Uhr.|我们十二点吃饭。|搭配联想|Brot essen吃面包；Ich esse中变位为esse。
gehen|gehen|[ˈɡeːən]|动词|去、走|Ich gehe nach Hause.|我回家。|词组联想|nach Hause gehen回家。
kommen|kommen|[ˈkɔmən]|动词|来|Ich komme aus China.|我来自中国。|近音联想|与英语come联系；aus表示来自。
gut|gut|[ɡuːt]|形容词|好的|Das ist gut.|那很好。|近音联想|与英语good联系；德语尾音t。
schlecht|schlecht|[ʃlɛçt]|形容词|差的、糟糕的|Das Wetter ist schlecht.|天气很糟糕。|反义对比|gut与schlecht相反，成对记忆。
gross|groß|[ɡʁoːs]|形容词|大的|Das Zimmer ist groß.|房间很大。|反义对比|groß与klein相反；ß发s音。
klein|klein|[klaɪ̯n]|形容词|小的|Das Kind ist noch klein.|这个孩子还小。|反义对比|klein与groß相反，想象小房间。`
 };
 const LANGS=Object.freeze({ja:'日语',en:'英语',de:'德语'});
 const CARDS=Object.freeze(Object.entries(DATA).flatMap(([lang,rows])=>rows.trim().split('\n').map(line=>{
  const [slug,word,reading,pos,meaning,example,translation,mnemonicType,mnemonic]=line.split('|');
  return Object.freeze({id:'lv-'+lang+'-'+slug,lang,word,reading,pos,meaning,example,translation,mnemonicType,mnemonic});
 })));
 const KEY='study-language-vocabulary-fsrs-v1',VERSION=1,MAX_NEW=15,SESSION=20;
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function localDay(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
 function mount(el,opts={}){
  const model=opts.model||root.CPAFSRS;
  let lang=LANGS[opts.lang]?opts.lang:'ja',mode='mixed',screen='home',queue=[],index=0,revealed=false,graded=[],retryIndices=new Set(),retryResults=[],progress={},warning='',storageBlocked=false,active=true;
  const day=()=>opts.today?opts.today():localDay();
  let storage;try{storage=opts.storage||root.localStorage}catch{storageBlocked=true}
  function validRecord(r){return r&&model?.validDay(r.due)&&(!('firstDay' in r)||model.validDay(r.firstDay))&&r.memory&&model.validDay(r.memory.lastDay)&&Number.isFinite(r.memory.stability)&&r.memory.stability>=.001&&Number.isFinite(r.memory.difficulty)&&r.memory.difficulty>=1&&r.memory.difficulty<=10&&Number.isInteger(r.memory.reviews)&&r.memory.reviews>=1}
  function read(){
   if(!storage||storageBlocked){storageBlocked=true;if(!warning)warning='此浏览器无法保存单词进度；本次学习仅在当前页面内有效。';return null}
   try{
    const raw=storage.getItem(KEY);if(!raw)return {};
    const data=JSON.parse(raw);
    if(data?.version!==VERSION||!data.records||Array.isArray(data.records)||typeof data.records!=='object')throw Error('invalid version');
    // Preserve all valid records, including IDs introduced by a newer app version.
    for(const r of Object.values(data.records))if(!validRecord(r))throw Error('invalid record');
    return Object.assign(Object.create(null),data.records);
   }catch{storageBlocked=true;warning='本机单词记录无法读取；旧记录未覆盖，本次仅在页面内练习。';return null}
  }
  progress=read()||{};
  function latest(){const saved=read();if(saved)progress=saved;return progress}
  function save(id,record){
   progress[id]=record;
   if(storageBlocked||!storage)return false;
   try{storage.setItem(KEY,JSON.stringify({version:VERSION,records:progress}));return true}
   catch{storageBlocked=true;warning='本次复习无法写入本机；关闭或刷新页面会丢失本次结果。';return false}
  }
  const recordsFor=()=>CARDS.filter(c=>c.lang===lang);
  function summary(){
   const d=day(),list=recordsFor(),due=[],fresh=[],future=[];
   let reviewedToday=0,newToday=0;
   for(const card of list){const r=progress[card.id];if(!r)fresh.push(card);else{
    if(r.memory.lastDay===d)reviewedToday++;if(r.firstDay===d)newToday++;
    (r.due<=d?due:future).push(card);
   }}
   due.sort((a,b)=>progress[a.id].due.localeCompare(progress[b.id].due)||model.retrievability(model.elapsed(progress[a.id].memory.lastDay,d),progress[a.id].memory.stability)-model.retrievability(model.elapsed(progress[b.id].memory.lastDay,d),progress[b.id].memory.stability)||a.id.localeCompare(b.id));
   return {total:list.length,due,fresh,future,reviewedToday,newToday,availableNew:Math.max(0,MAX_NEW-newToday)};
  }
  function begin(nextMode){
   if(!model||!model.validDay(day()))return;
   latest();mode=nextMode;const s=summary();let due=mode==='new'?[]:s.due.slice(0,SESSION),fresh=mode==='due'?[]:s.fresh.slice(0,Math.min(s.availableNew,SESSION-due.length));
   queue=[...due,...fresh];index=0;revealed=false;graded=[];retryIndices=new Set();retryResults=[];screen=queue.length?'card':'home';render();
  }
  function current(){return queue[index]}
  function nextGrade(code){
   if(!active||screen!=='card'||!revealed||!current()||retryIndices.has(index)||![1,3,7,15].includes(code))return;
   const d=day(),card=current(),shownId=card.id,shownRecord=progress[shownId];
   latest();const prior=progress[shownId];
   // If another page already reviewed this word after the current card was displayed, do not duplicate it.
   if(prior&&prior!==shownRecord&&JSON.stringify(prior)!==JSON.stringify(shownRecord)&&prior.due>d){
    graded.push({id:shownId,skipped:true});advance();return;
   }
   if(prior?.due>d){graded.push({id:shownId,skipped:true});advance();return}
   let r;try{r=model.review(prior?.memory||null,code,d)}catch{warning='复习日期或记忆记录异常，未覆盖记录。';render();return}
   if(!r)return;
   const saved=save(shownId,{memory:r.memory,due:r.due,firstDay:prior?.firstDay||d});graded.push({id:shownId,code,due:r.due,saved});
   if(code===1){retryIndices.add(queue.length);queue.push(card)}advance();
  }
  function advance(){index++;revealed=false;if(index>=queue.length)screen='done';render()}
  function btn(action,label,cls,extra=''){return '<button type="button" data-vocab-action="'+action+'" class="'+cls+'" '+extra+'>'+label+'</button>'}
  function speaker(text,key){
   return opts.speak?'<button type="button" data-vocab-speak="'+key+'" data-lg-audio-text="'+esc(text)+'" data-lg-audio-label="听读" data-audio-phase="idle" class="btn ghost lg-audio" aria-label="听读 '+esc(text)+'" aria-pressed="false"><span class="lg-sound-icon" aria-hidden="true"><i></i><i></i><i></i></span><span class="lg-audio-label">听读</span></button>':'';
  }
  function audioText(card,key){return key==='example'?card.example:card.lang==='ja'&&card.reading.includes(' · ')?card.reading.split(' · ')[0]:card.word}
  function home(){
   const s=summary(),newCount=Math.min(s.availableNew,s.fresh.length);
   return '<div class="lv-heading">'+btn('back','‹ 语言课程','linkbtn')+'<h1>'+LANGS[lang]+' · 快速背词</h1><p class="muted small">主动回忆词义，再对照例句和记忆提示。今天先复习到期词，再学新词。</p></div>'+
    '<div class="lv-stats"><div><b>'+s.total+'</b><span>全部词汇</span></div><div><b>'+s.due.length+'</b><span>到期复习</span></div><div><b>'+newCount+'</b><span>今日可学新词</span></div></div>'+
    '<section class="card lv-start"><h2>今日学习</h2><p class="muted small">今日已评 '+s.reviewedToday+' 个词 · 新词 '+s.newToday+'/'+MAX_NEW+'</p>'+
    (model?btn('start:mixed','开始记忆 '+Math.min(SESSION,s.due.length+newCount)+' 词','btn full',s.due.length+newCount===0?'disabled':''):'<p role="alert">复习算法未加载，请联网刷新后重试。</p>')+
    '<div class="lv-filter">'+btn('start:due','只复习到期词','btn outline',s.due.length&&model?'':'disabled')+btn('start:new','只学新词','btn outline',newCount&&model?'':'disabled')+'</div>'+
    (s.due.length+newCount===0?'<p class="muted small">今日任务已完成；下一次按每张卡的到期日复习。</p>':'')+'</section>'+
    '<details class="card lv-about"><summary>记忆频率如何确定？</summary><p>采用 FSRS-6 日粒度模型，目标回忆率 90%。根据每次的反馈更新记忆难度与稳定度，遗忘的词更早复习，熟悉的词间隔更长；最早安排次日再复习。如果忘记，本轮末尾多一次回想，仅作巩固，不重复计入 FSRS。每轮最多 '+SESSION+' 个不同词，每个语言每日最多 '+MAX_NEW+' 个新词。先处理到期词，减轻积压。</p><p>只在此设备记录，不写入 CPA/ACCA 成绩，也不跨设备同步。</p></details>';
  }
  function cardUI(){
   const c=current(),s=summary(),r=progress[c.id],retry=retryIndices.has(index),choices=revealed&&model&&!retry?model.preview(r?.memory||null,day()):null;
   const options=[[1,'忘记'],[3,'困难'],[7,'记得'],[15,'熟练']];
   return '<div class="lv-heading lv-round">'+btn('home','‹ 本轮目录','linkbtn')+'<span class="badge">'+(index+1)+' / '+queue.length+'</span></div><div class="bar"><i style="width:'+Math.round(index/queue.length*100)+'%"></i></div>'+
    '<section class="card lv-flash"><span class="lv-label">'+(retry?'忘词再回想':r?'到期复习':'新词')+' · '+esc(c.pos)+'</span><div class="lv-word" lang="'+c.lang+'">'+esc(c.word)+'</div><div class="lv-reading">'+esc(c.reading)+'</div><div class="lv-speak">'+speaker(audioText(c,'word'),'word')+'</div>'+
    (revealed?'<div class="lv-reveal"><h2>'+esc(c.meaning)+'</h2><div class="lv-example"><span class="lv-label">例句</span><div class="lv-example-row"><b lang="'+c.lang+'">'+esc(c.example)+'</b>'+speaker(c.example,'example')+'</div><p>'+esc(c.translation)+'</p></div><div class="lv-mnemonic"><span class="lv-label">'+esc(c.mnemonicType)+'</span><p>'+esc(c.mnemonic)+'</p><small class="muted">联想只用于记忆，发音以实际朗读为准。</small></div></div>':'<div class="lv-hidden"><p>先在脑中回忆词义，再揭晓。</p>'+btn('reveal','揭晓释义与例句','btn full')+'</div>')+'</section>'+
    (retry&&revealed?'<section class="lv-retry"><p class="muted small">这次只巩固刚才忘记的词；此前安排的复习日不变。</p><div class="lv-filter">'+btn('retry:miss','仍不熟悉','btn outline')+btn('retry:ok','现在记得','btn')+'</div></section>':choices?'<section class="lv-rate" aria-label="记忆程度">'+options.map(([code,label])=>btn('grade:'+code,'<b>'+label+'</b><small>'+choices[code].interval+' 天后</small>','lv-grade lv-grade-'+code)).join('')+'</section>':'')+
    (opts.speak?'<p class="lg-audio-status muted small" data-lg-audio-status role="status">听读使用本机语音。</p>':'<p class="lg-audio-status muted small" role="status">本机听读未加载；请参照假名或音标练习。</p>')+'<p class="muted small lv-note">'+s.due.length+' 词当前到期 · '+(s.total-s.fresh.length)+'/'+s.total+' 已开始学习</p>';
  }
  function done(){
   const s=summary(),count=graded.filter(x=>!x.skipped).length,again=graded.filter(x=>x.code===1).length;
   return '<div class="lv-heading">'+btn('home','‹ 单词目录','linkbtn')+'<h1>本轮完成</h1></div><section class="card lv-done"><span class="lv-check">✓</span><h2>已评 '+count+' 词</h2><p>其中 '+again+' 词需要加强，系统已计算下一次到期日。'+(retryResults.length?'本轮额外回想 '+retryResults.length+' 词。':'')+'</p><p class="muted small">'+(!storageBlocked?'复习结果已保存于本机。':'仅保留本次页面进度。')+'</p>'+btn('home','返回学习计划','btn full')+(s.due.length||Math.min(s.availableNew,s.fresh.length)?btn('start:mixed','继续下一组','btn outline full'):'')+'</section>';
  }
  function dispatch(act){
   if(!active)return;
   if(act==='back'){opts.onNavigate?.();opts.onBack?.();return}
   if(act==='home'){opts.onNavigate?.();screen='home';latest();render();return}
   if(screen!=='card'&&/^start:(mixed|due|new)$/.test(act)){opts.onNavigate?.();begin(act.split(':')[1]);return}
   if(act==='reveal'&&screen==='card'&&!revealed){opts.onNavigate?.();revealed=true;render();return}
   if(/^retry:(miss|ok)$/.test(act)&&screen==='card'&&revealed&&retryIndices.has(index)){opts.onNavigate?.();retryResults.push({id:current().id,remembered:act==='retry:ok'});advance();return}
   if(/^grade:(1|3|7|15)$/.test(act)){if(screen==='card'&&revealed&&!retryIndices.has(index))opts.onNavigate?.();nextGrade(Number(act.slice(6)));return}
  }
  function render(){
   if(!active)return;
   el.innerHTML='<div class="lv-page">'+(screen==='card'?cardUI():screen==='done'?done():home())+(warning?'<p class="lv-warning" role="status">'+esc(warning)+'</p>':'')+'</div>';
   el.querySelectorAll?.('[data-vocab-action]').forEach(n=>n.addEventListener('click',()=>dispatch(n.dataset.vocabAction)));
   el.querySelectorAll?.('[data-vocab-speak]').forEach(n=>n.addEventListener('click',()=>{const c=current();if(c&&screen==='card')opts.speak?.(audioText(c,n.dataset.vocabSpeak),c.lang,n)}));
  }
  render();
  return {refresh:render,dispatch,destroy:()=>{active=false;opts.onNavigate?.()},snapshot:()=>({lang,mode,screen,index,revealed,queue:queue.filter((x,i)=>!retryIndices.has(i)).map(x=>x.id),retryQueue:queue.filter((x,i)=>retryIndices.has(i)).map(x=>x.id),graded:graded.slice(),retryResults:retryResults.slice(),currentId:current()?.id,warning,progress:JSON.parse(JSON.stringify(progress)),due:summary().due.length,fresh:summary().fresh.length,availableNew:summary().availableNew})};
 }
 return Object.freeze({CARDS,LANGS,KEY,MAX_NEW,SESSION,mount});
});

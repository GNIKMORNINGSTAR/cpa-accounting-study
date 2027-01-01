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
kirei|きれい|kirei|な形容词|漂亮、干净的|部屋はきれいです。|房间很干净。|语法提醒|虽以い音收尾但为な形容词：きれいな部屋。
watashi|私|わたし · watashi|代词|我|私は中国から来ました。|我来自中国。|语法联想|正式及日常礼貌场合用私；话题明确时可以省略。
anata|あなた|あなた · anata|代词|你|これはあなたの本ですか。|这是你的书吗？|语用提醒|直接称人时优先名字＋さん，不必每句使用あなた。
hito|人|ひと · hito|名词|人|あの人は先生です。|那个人是老师。|字形联想|汉字人提示意义，单独读ひと。
kaishain|会社員|かいしゃいん · kaishain|名词|公司职员|姉は会社員です。|姐姐是公司职员。|词组联想|会社（公司）＋員（成员）。
ani|兄|あに · ani|名词|（自己的）哥哥|兄は東京にいます。|我哥哥在东京。|对比记忆|自己的哥哥说兄；对别人的哥哥常说お兄さん。
ane|姉|あね · ane|名词|（自己的）姐姐|姉は本を読みます。|我姐姐读书。|对比记忆|自己的姐姐说姉；敬称お姉さん。
kodomo|子供|こども · kodomo|名词|孩子|子供が公園で遊びます。|孩子在公园玩。|画面联想|想象一个小孩跑向公园，读こども。
otokonohito|男の人|おとこのひと · otokonohito|名词|男子|あの男の人は店員です。|那个男子是店员。|词组联想|男＋の＋人。
onnanohito|女の人|おんなのひと · onnanohito|名词|女子|女の人が二人います。|有两位女子。|词组联想|女＋の＋人，和男の人配对。
rei|零|れい · rei|数词|零|零時に寝ます。|我零点睡觉。|对比记忆|零读れい，口语电话号码也常用ゼロ。
ichi|一|いち · ichi|数词|一|今、一時です。|现在一点。|字形联想|一笔横线，对应いち。
ni|二|に · ni|数词|二|二時に会いましょう。|我们两点见吧。|近音联想|に与汉语二意义相同，不要读成èr。
san|三|さん · san|数词|三|三時に仕事が終わります。|三点工作结束。|近音联想|さん和中文三音近，注意末尾拨音。
yon|四|よん · yon|数词|四|本が四冊あります。|有四本书。|对比记忆|常用よん；四点是よじ，不能机械添じ。
go|五|ご · go|数词|五|五人で食べます。|五个人一起吃饭。|字形联想|五对应ご，数人记ごにん。
roku|六|ろく · roku|数词|六|六時に起きます。|我六点起床。|近音联想|ろく末尾く，记六時ろくじ。
nana|七|なな · nana|数词|七|七つあります。|有七个。|对比记忆|なな／しち；七点通常しちじ。
hachi|八|はち · hachi|数词|八|八時に学校に行きます。|八点去学校。|词组联想|はち＋じ，八時；八本はっぽん会音变。
kyuu|九|きゅう · kyuu|数词|九|九つの箱があります。|有九个箱子。|对比记忆|きゅう长音；九点读くじ。
juu|十|じゅう · juu|数词|十|十枚ください。|请给我十张。|近音联想|じゅう带浊音、长音，与十的汉字相连。
hyaku|百|ひゃく · hyaku|数词|百|これは百円です。|这个一百日元。|对比记忆|ひゃく；三百さんびゃく有浊音变化。
sen|千|せん · sen|数词|千|千円を払います。|我付一千日元。|对比记忆|せん，三千さんぜん。
hitotsu|一つ|ひとつ · hitotsu|数量|一个（通用计数）|りんごを一つください。|请给我一个苹果。|词组联想|通用数法ひとつ；人、杯等另有量词。
futatsu|二つ|ふたつ · futatsu|数量|两个（通用计数）|パンを二つ買います。|我买两个面包。|词组联想|ひとつ→ふたつ，不能直接用につ。
ima|今|いま · ima|名词|现在|今、何時ですか。|现在几点？|场景联想|看一眼现在的钟，默念いま。
jikan|時間|じかん · jikan|名词|时间|時間がありません。|没有时间。|汉字词|時＋間；时间长度一時間。
mainichi|毎日|まいにち · mainichi|副词|每天|毎日、日本語を勉強します。|我每天学习日语。|汉字词|毎（日语字形）＋日，强调每天。
shuumatsu|週末|しゅうまつ · shuumatsu|名词|周末|週末は家にいます。|周末我在家。|汉字词|一周的末尾：しゅうまつ。
getsuyoubi|月曜日|げつようび · getsuyoubi|名词|星期一|月曜日に学校へ行きます。|星期一去学校。|画面联想|月亮＝月曜日；其余星期也按元素排列。
kayoubi|火曜日|かようび · kayoubi|名词|星期二|火曜日は休みです。|星期二休息。|画面联想|火＋曜日，周二。
suiyoubi|水曜日|すいようび · suiyoubi|名词|星期三|水曜日に友達に会います。|星期三见朋友。|画面联想|水＋曜日，周三；水音读すい。
mokuyoubi|木曜日|もくようび · mokuyoubi|名词|星期四|木曜日は忙しいです。|星期四很忙。|画面联想|木＋曜日，周四。
kinyoubi|金曜日|きんようび · kin'youbi|名词|星期五|金曜日に映画を見ます。|星期五看电影。|画面联想|金＋曜日，周五。
doyoubi|土曜日|どようび · doyoubi|名词|星期六|土曜日は勉強しません。|星期六不学习。|画面联想|土＋曜日，周六。
nichiyoubi|日曜日|にちようび · nichiyoubi|名词|星期日|日曜日に買い物をします。|星期日购物。|画面联想|日＋曜日，周日，にちようび。
ocha|お茶|おちゃ · ocha|名词|茶|お茶を飲みます。|我喝茶。|词组联想|お是礼貌前缀，茶读ちゃ。
gyuunyuu|牛乳|ぎゅうにゅう · gyuunyuu|名词|牛奶|牛乳をください。|请给我牛奶。|汉字词|牛＋乳，两个长音ぎゅう、にゅう。
satou|砂糖|さとう · satou|名词|糖|砂糖を入れません。|不加糖。|词组联想|砂糖を入れる（放糖），さとう末尾长音。
gohan|ご飯|ごはん · gohan|名词|饭|ご飯を食べます。|我吃饭。|语义联想|ご飯可指米饭，也可在语境中指饭餐。
niku|肉|にく · niku|名词|肉|肉が好きです。|我喜欢肉。|字形联想|肉字提示意义，读にく。
sakana|魚|さかな · sakana|名词|鱼|魚を焼きます。|我烤鱼。|画面联想|想象水里游动的魚，读さかな。
tamago|卵|たまご · tamago|名词|鸡蛋|卵を二つ買います。|我买两个鸡蛋。|画面联想|圆圆的鸡蛋，三拍た・ま・ご。
yasai|野菜|やさい · yasai|名词|蔬菜|野菜を毎日食べます。|我每天吃蔬菜。|字形联想|田野里的菜，やさい。
kudamono|果物|くだもの · kudamono|名词|水果|果物は甘いです。|水果是甜的。|词组联想|果物（水果）与野菜（蔬菜）配对。
ringo|りんご|りんご · ringo|名词|苹果|りんごを一つ食べます。|我吃一个苹果。|画面联想|把红苹果和りんご的声音绑定起来。
asagohan|朝ご飯|あさごはん · asagohan|名词|早餐|七時に朝ご飯を食べます。|七点吃早饭。|词组联想|朝＋ご飯，与晩ご飯对照。
bangohan|晩ご飯|ばんごはん · bangohan|名词|晚餐|家で晩ご飯を食べます。|在家吃晚饭。|词组联想|晩读ばん，晚上吃的ご飯。
ginkou|銀行|ぎんこう · ginkou|名词|银行|銀行は駅の前です。|银行在车站前面。|对比记忆|ぎんこう；机场くうこう，只有后半相似。
byouin|病院|びょういん · byouin|名词|医院|病院に行きます。|我去医院。|对比记忆|びょういん医院、びよういん美容院，拗音与长短区别。
kuukou|空港|くうこう · kuukou|名词|机场|空港までバスで行きます。|我乘公交去机场。|汉字词|天空＋港口，两处长音。
toire|トイレ|トイレ · toire|名词|卫生间|トイレはどこですか。|卫生间在哪里？|借音联想|与英语toilet相关，日语没有末尾t。
migi|右|みぎ · migi|方位名词|右边|右に曲がります。|向右转。|反义对比|右みぎ、左ひだり，指向身体左右两边。
hidari|左|ひだり · hidari|方位名词|左边|左に銀行があります。|左边有银行。|反义对比|左ひだり；和右みぎ配对。
mae|前|まえ · mae|方位名词|前面|駅の前で会いましょう。|在车站前见吧。|反义对比|前まえ、後ろうしろ；时间上也可表示之前。
ushiro|後ろ|うしろ · ushiro|方位名词|后面|後ろに車があります。|后面有车。|反义对比|后ろうしろ与前まえ相反。
chikaku|近く|ちかく · chikaku|名词|附近|近くに店があります。|附近有商店。|词形联想|形容词近い，名词/副词近く。
densha|電車|でんしゃ · densha|名词|电车|電車で会社に行きます。|坐电车去公司。|汉字词|电＋车，末尾しゃ。
chikatetsu|地下鉄|ちかてつ · chikatetsu|名词|地铁|地下鉄に乗ります。|我乘地铁。|汉字词|地下＋鉄，てつ读音。
jitensha|自転車|じてんしゃ · jitensha|名词|自行车|自転車で学校に行きます。|骑自行车去学校。|汉字词|自＋転＋車，旋转的车轮。
kuruma|車|くるま · kuruma|名词|汽车|父は車で来ます。|爸爸开车来。|画面联想|想象一辆车，单独读くるま。
hikouki|飛行機|ひこうき · hikouki|名词|飞机|飛行機で日本へ行きます。|坐飞机去日本。|汉字词|飞行的机器，ひこうき。
kippu|切符|きっぷ · kippu|名词|车票|切符を買いました。|我买了票。|发音提醒|きっぷ的小っ停一拍，避免读きぷ。
chizu|地図|ちず · chizu|名词|地图|地図を見てください。|请看地图。|汉字词|地＋図，ちず；与チーズ的长音不同。
ryokou|旅行|りょこう · ryokou|名词、サ变|旅行|家族と旅行します。|和家人一起旅行。|汉字词|旅＋行，注意りょ拗音、こう长音。
iriguchi|入口|いりぐち · iriguchi|名词|入口|入口は左です。|入口在左边。|反义对比|入口いりぐち，出口でぐち。
deguchi|出口|でぐち · deguchi|名词|出口|出口はどこですか。|出口在哪里？|反义对比|出＋口，和入口配对。
nimotsu|荷物|にもつ · nimotsu|名词|行李|荷物が重いです。|行李很重。|字形联想|搬运的荷物，に＝荷、もつ＝物。
michi|道|みち · michi|名词|道路|この道をまっすぐ行きます。|沿这条路直走。|词组联想|道を行く，路是移动经过的路径。
noriba|乗り場|のりば · noriba|名词|乘车处|バスの乗り場はどこですか。|公交乘车处在哪里？|词形联想|乗る（乘）＋場（地点）。
tsukau|使う|つかう · tsukau|五段动词|使用|この辞書を使います。|我用这本词典。|词形联想|使う→使います；对象用を。
benkyousuru|勉強する|べんきょうする · benkyousuru|サ变动词|学习|図書館で勉強します。|我在图书馆学习。|词形联想|勉強是学习名词，＋する构成动词。
hataraku|働く|はたらく · hataraku|五段动词|工作|母は病院で働きます。|妈妈在医院工作。|词组联想|仕事是工作名词，働く表示做工作。
atsui-hot|熱い|あつい · atsui|い形容词|烫的（物体）|このお茶は熱いです。|这杯茶很烫。|易混辨析|熱い是物体烫，暑い是天气热，都读あつい。
tsumetai|冷たい|つめたい · tsumetai|い形容词|冰凉的|冷たい水を飲みます。|我喝冰凉的水。|易混辨析|冷たい用于物体冷；寒い通常是气温低。
muzukashii|難しい|むずかしい · muzukashii|い形容词|困难的|この問題は難しいです。|这道题难。|反义对比|難しい↔易しい；读むずかしい。
yasashii-easy|易しい|やさしい · yasashii|い形容词|容易的|この本は易しいです。|这本书很容易读。|易混辨析|易しい＝容易；優しい＝温柔，同读やさしい。
shizuka|静か|しずか · shizuka|な形容词|安静的（な）|静かな部屋で勉強します。|在安静的房间学习。|语法联想|修饰名词时要加な。
benri|便利|べんり · benri|な形容词|方便的（な）|この駅は便利です。|这个车站很方便。|汉字词|便＋利；便利な店。
genki|元気|げんき · genki|な形容词、名词|有精神的（な）|お元気ですか。|你好吗？|场景联想|打招呼询问精神状态，不是元气的中文发音。
jisho|辞書|じしょ · jisho|名词|词典|辞書で言葉を調べます。|我用词典查词。|汉字词|辞＋書，读じしょ。
nooto|ノート|ノート · nooto|名词|笔记本|ノートに書きます。|写在笔记本上。|借音联想|和note相关，ー拉长の。
enpitsu|鉛筆|えんぴつ · enpitsu|名词|铅笔|鉛筆で名前を書きます。|用铅笔写姓名。|字形联想|铅制笔芯的笔（词义），えんぴつ。
tsukue|机|つくえ · tsukue|名词|桌子|机の上に本があります。|桌上有书。|易混辨析|日语机是桌子，并非机器。
isu|椅子|いす · isu|名词|椅子|椅子に座ります。|坐在椅子上。|字形联想|椅子读いす，搭配座る。
mado|窓|まど · mado|名词|窗户|窓を開けます。|我打开窗户。|画面联想|窗外风景一眼看见，读まど。
kasa|傘|かさ · kasa|名词|伞|傘を持っています。|我带着伞。|字形联想|傘像张开的伞，读かさ。
keitaidenwa|携帯電話|けいたいでんわ · keitaidenwa|名词|手机|携帯電話で写真を撮ります。|用手机拍照。|汉字词|携帯＋電話，常简称携帯。
tokei|時計|とけい · tokei|名词|钟表|時計を見ます。|我看钟表。|字形联想|时间的计量器，读とけい。
kaban|鞄|かばん · kaban|名词|包|鞄の中に本があります。|包里有书。|画面联想|打开包，找出本，读かばん。
kagi|鍵|かぎ · kagi|名词|钥匙|鍵がありません。|没有钥匙。|字形联想|金字旁，关联开锁的金属物品。
shashin|写真|しゃしん · shashin|名词|照片|写真を撮ってもいいですか。|可以拍照吗？|易混辨析|日语写真是普通照片，不专指艺术照。
nedan|値段|ねだん · nedan|名词|价格|この靴の値段はいくらですか。|这双鞋多少钱？|词组联想|値段＋いくら，问价常用。
okane|お金|おかね · okane|名词|钱|お金を払います。|我付钱。|字形联想|金＝钱；お金读おかね。
en|円|えん · en|名词、量词|日元|五百円です。|五百日元。|汉字词|円是日元的日语写法，读えん。
genkin|現金|げんきん · genkin|名词|现金|現金で払います。|我用现金支付。|汉字词|现＋金，げんきん。
kaado|カード|カード · kaado|名词|卡|カードで払ってもいいですか。|可以刷卡吗？|借音联想|与card相关，长音符ー。
kaikei|会計|かいけい · kaikei|名词|会计／结账（按语境）|お会計をお願いします。|麻烦结账。|语义联想|会计专业与店铺结账都可用会計，按场景辨别。
tenin|店員|てんいん · ten'in|名词|店员|店員に聞きます。|我问店员。|汉字词|店＋員，てんいん。
kyaku|客|きゃく · kyaku|名词|顾客|客が店に来ました。|顾客来到店里。|语用提醒|礼貌称呼顾客可用お客様（おきゃくさま）。
shouhin|商品|しょうひん · shouhin|名词|商品|この商品は売れました。|这个商品卖掉了。|汉字词|商＋品，しょうひん。
chuumon|注文|ちゅうもん · chuumon|名词、サ变|订单|コーヒーを注文します。|我点咖啡。|汉字词|注文在日语常指订购或点单。
reshiito|レシート|レシート · reshiito|名词|购物小票|レシートをください。|请给我小票。|借音联想|对应receipt的日语借词，注意シー长音。
fukuro|袋|ふくろ · fukuro|名词|袋子|袋は要りません。|不需要袋子。|画面联想|想象超市购物袋，读ふくろ。
iro|色|いろ · iro|名词|颜色|何色が好きですか。|你喜欢什么颜色？|场景联想|看到彩色卡片时记いろ，何色なにいろ。
saizu|サイズ|サイズ · saizu|名词|尺寸|小さいサイズはありますか。|有小一点的尺寸吗？|借音联想|和size相关，サ・イ・ズ。
saifu|財布|さいふ · saifu|名词|钱包|財布にカードがあります。|钱包里有卡。|汉字词|财物的小包，さいふ。
namae|名前|なまえ · namae|名词|名字|名前を書いてください。|请写姓名。|语义联想|日语名前指姓名，ではありません表示否定。
nihon|日本|にほん · nihon|名词|日本|日本に行きたいです。|我想去日本。|汉字词|日本常读にほん，也可读にっぽん。
chuugoku|中国|ちゅうごく · chuugoku|名词|中国|中国から来ました。|我来自中国。|近音联想|中ちゅう、国ごく，按日语发音。
nihongo|日本語|にほんご · nihongo|名词|日语|日本語を話します。|我说日语。|词组联想|日本＋語（语言）ご。
eigo|英語|えいご · eigo|名词|英语|英語で書きます。|用英语写。|汉字词|英＋語，えいご。
shumi|趣味|しゅみ · shumi|名词|爱好|趣味は読書です。|爱好是阅读。|易混辨析|日语趣味常指个人爱好。
ongaku|音楽|おんがく · ongaku|名词|音乐|音楽を聞きます。|我听音乐。|汉字词|音＋楽，おんがく。
eiga|映画|えいが · eiga|名词|电影|映画を見ました。|我看了电影。|词组联想|映画をみる，先连词组记。
tenki|天気|てんき · tenki|名词|天气|今日の天気はどうですか。|今天天气怎样？|汉字词|天气的日语写法，てんき。
ame|雨|あめ · ame|名词|雨|雨が降っています。|正在下雨。|同音提醒|雨与飴糖果同为あめ，不同语境和音高。
yuki|雪|ゆき · yuki|名词|雪|雪が降りました。|下雪了。|画面联想|白雪与ゆき绑定。
mondai|問題|もんだい · mondai|名词|问题／题目|問題を読みます。|我读题目。|汉字词|问＋题，もんだい。
kotae|答え|こたえ · kotae|名词|答案|答えを書きます。|我写答案。|词形联想|答える是动词，答え是名词。
uriage|売上|うりあげ · uriage|名词|销售额|今日の売上を確認します。|我确认今日销售额。|词形联想|売る（销售）＋上げる，売上是销售额。
rieki|利益|りえき · rieki|名词|利润|利益が増えました。|利润增加了。|汉字词|利＋益，りえき。
genka|原価|げんか · genka|名词|成本（产品等原价）|コーヒーの原価を計算します。|计算咖啡成本。|对比记忆|原価是产品等成本，値段是售价。
hiyou|費用|ひよう · hiyou|名词|费用|費用が高いです。|费用很高。|汉字词|费＋用，ひよう。
shisan|資産|しさん · shisan|名词|资产|資産を確認します。|我确认资产。|对比记忆|資産是资产，負債是负债。
fusai|負債|ふさい · fusai|名词|负债|負債が減りました。|负债减少了。|汉字词|负＋债，ふさい。
zaiko|在庫|ざいこ · zaiko|名词|库存|豆の在庫を調べます。|我盘查咖啡豆库存。|汉字词|在仓库里，ざいこ。
choubo|帳簿|ちょうぼ · choubo|名词|账簿|帳簿に記録します。|在账簿中记录。|汉字词|帳＋簿，ちょうぼ。
ryoushuusho|領収書|りょうしゅうしょ · ryoushuusho|名词|收据|領収書をお願いします。|请给我收据。|词组联想|領収（收款）＋書，和レシート小票区分。
koohimame|コーヒー豆|コーヒーまめ · koohiimame|名词|咖啡豆|コーヒー豆を買います。|我买咖啡豆。|词组联想|コーヒー＋豆まめ。
baisen|焙煎|ばいせん · baisen|名词、サ变|烘焙|店で豆を焙煎します。|在店里烘焙咖啡豆。|字形联想|焙与煎都有火，读ばいせん。
mame|豆|まめ · mame|名词|豆|豆があります。|有豆子。|字形联想|豆字提示意义，读まめ。
koori|氷|こおり · koori|名词|冰|氷を入れてください。|请加冰。|词组联想|氷を入れる，假名こおり两个o音。
nani|何|なに · nani|疑问词|什么|何を食べますか。|你要吃什么？|读音提醒|何を读なにを，何ですか常读なんですか。
dare|誰|だれ · dare|疑问词|谁|誰が来ますか。|谁来？|句型联想|誰が用于问动作主体。
doko|どこ|どこ · doko|疑问词|哪里|駅はどこですか。|车站在哪里？|句型联想|问位置用どこ，问方向可说どこへ。
itsu|いつ|いつ · itsu|疑问词|什么时候|いつ会いますか。|什么时候见面？|对比记忆|何時是几点，いつ是更广泛的时间。
ikura|いくら|いくら · ikura|疑问词|多少钱|これはいくらですか。|这个多少钱？|场景联想|收银台问价，把いくら与价格牌关联。
ikutsu|いくつ|いくつ · ikutsu|疑问词|几个；几岁（语境）|りんごはいくつありますか。|有几个苹果？|对比记忆|いくつ问通用数量；いくら问价钱。
dore|どれ|どれ · dore|疑问词|哪一个|どれが好きですか。|你喜欢哪一个？|词组联想|これ、それ、あれ、どれ一组。
dochira|どちら|どちら · dochira|疑问词|哪一方；哪里（礼貌）|どちらがいいですか。|哪一个更好？|对比记忆|两个选项使用どちら。
dou|どう|どう · dou|疑问词|怎样|日本語の勉強はどうですか。|日语学习怎么样？|句型联想|～はどうですか问感受、意见。
kore|これ|これ · kore|指示词|这个|これは私の本です。|这是我的书。|距离联想|こ系列靠近说话人。
sore|それ|それ · sore|指示词|那个（靠近听者）|それは何ですか。|那是什么？|距离联想|そ系列靠近听者。
are|あれ|あれ · are|指示词|那个（离双方远）|あれは学校です。|那是学校。|距离联想|あ系列远离双方。
koko|ここ|ここ · koko|指示词|这里|ここは静かです。|这里很安静。|距离联想|こ＋こ，这里；跟そこ、あそこ配对。
soko|そこ|そこ · soko|指示词|那里（靠近听者）|そこに鞄があります。|那里有个包。|距离联想|そ系列听者附近。
asoko|あそこ|あそこ · asoko|指示词|那里（远处）|あそこに銀行があります。|那边有银行。|距离联想|あ表示远处。
aru|ある|ある · aru|五段动词|有、存在（事物）|机の上に本があります。|桌上有书。|对比记忆|无生命物品用ある；礼貌形式あります。
iru|いる|いる · iru|一段动词|有、在（人或动物）|家に猫がいます。|家里有猫。|对比记忆|能活动的人或动物用いる；另一个同音詞要る意为需要。
akeru|開ける|あける · akeru|一段动词|打开|窓を開けます。|打开窗户。|反义对比|開ける、閉める配对；对象用を。
shimeru|閉める|しめる · shimeru|一段动词|关闭|ドアを閉めてください。|请关门。|反义对比|閉める和開ける配对。
matsu|待つ|まつ · matsu|五段动词|等待|駅で待ちます。|在车站等。|词形联想|待つ→待ちます→待って。
au|会う|あう · au|五段动词|见面|友達に会います。|我见朋友。|语法联想|和某人见面常用人に会う。
asobu|遊ぶ|あそぶ · asobu|五段动词|玩、游玩|公園で遊びます。|在公园玩。|词形联想|遊ぶ→遊びます→遊んで。
tsukuru|作る|つくる · tsukuru|五段动词|制作|朝ご飯を作ります。|我做早餐。|词形联想|作る虽以る结尾，是五段；作って。
harau|払う|はらう · harau|五段动词|付钱、支付|現金で払います。|我用现金付款。|句型联想|支付方式＋で＋払う。
dekiru|できる|できる · dekiru|一段动词|能、可以；完成|日本語で話すことができます。|我能用日语说话。|语法联想|动词辞书形＋ことができる表示能力。
noru|乗る|のる · noru|五段动词|乘坐|電車に乗ります。|我坐电车。|语法联想|交通工具＋に＋乗る。
oriru|降りる|おりる · oriru|一段动词|下车；下来|バスを降ります。|我下公交。|对比记忆|降りる与乗る相对；バスを降りる。
magaru|曲がる|まがる · magaru|五段动词|转弯|右に曲がります。|向右转。|场景联想|想象一条弯曲路，方向に。
owaru|終わる|おわる · owaru|五段动词|结束|仕事が終わりました。|工作结束了。|词形联想|終わる是不及物：事情が終わる。
hajimaru|始まる|はじまる · hajimaru|五段动词|开始|授業が九時に始まります。|课程九点开始。|反义对比|始まる与終わる相反；事情が始まる。
honya|本屋|ほんや · hon'ya|名词|书店|駅の近くに本屋があります。|车站附近有书店。|词组联想|本＋屋，屋常指店铺。|N5
toshokan|図書館|としょかん · toshokan|名词|图书馆|図書館で本を読みます。|我在图书馆读书。|汉字词|図書＋館，对应书籍收藏处。|N5
kouen|公園|こうえん · kouen|名词|公园|子供が公園で遊びます。|孩子在公园玩。|汉字词|公＋園，两个音节中的こう为长音。|N5
kyoushitsu|教室|きょうしつ · kyoushitsu|名词|教室|教室に先生がいます。|教室里有老师。|汉字词|教＋室，きょう为拗音长音。|N5
daigaku|大学|だいがく · daigaku|名词|大学|大学で会計を勉強します。|我在大学学会计。|汉字词|大＋学，だいがく。|N5
yuubinkyoku|郵便局|ゆうびんきょく · yuubinkyoku|名词|邮局|郵便局で切手を買います。|我在邮局买邮票。|汉字词|郵便＋局。|N5
kitte|切手|きって · kitte|名词|邮票|切手を三枚ください。|请给我三张邮票。|易混辨析|切手邮票，切符车票，小っ均需停顿。|N5
tegami|手紙|てがみ · tegami|名词|书信|友達に手紙を書きます。|我给朋友写信。|易混辨析|日语手紙＝信件，不是卫生纸。|N5
heya-shoji|玄関|げんかん · genkan|名词|门厅、玄关|玄関に靴があります。|玄关有鞋。|画面联想|进门换鞋的地方叫げんかん。|N5
haisha|歯医者|はいしゃ · haisha|名词|牙医|明日歯医者に行きます。|明天去看牙医。|词组联想|歯（牙齿）＋医者（医生）。|N5
kusuri|薬|くすり · kusuri|名词|药|薬を飲みました。|我吃了药。|词组联想|日语吃药常说薬を飲む。|N5
byouki|病気|びょうき · byouki|名词|生病、疾病|病気で学校を休みました。|因为生病请假没上学。|词组联想|病気で表示生病的原因。|N5
karada|体|からだ · karada|名词|身体|体を大切にしてください。|请保重身体。|字形联想|体是身体，整词读からだ。|N5
te|手|て · te|名词|手|手を洗います。|我洗手。|字形联想|看自己的手并念て。|N5
ashi|足|あし · ashi|名词|脚、腿|足が痛いです。|脚疼。|词组联想|足が痛い表示脚或腿疼。|N5
me|目|め · me|名词|眼睛|目を閉じてください。|请闭上眼睛。|画面联想|闭眼同时回忆め。|N5
mimi|耳|みみ · mimi|名词|耳朵|耳で音を聞きます。|用耳朵听声音。|字形联想|两个み音像两只耳朵，仅作联想。|N5
kuchi|口|くち · kuchi|名词|嘴、口|口を開けてください。|请张开嘴。|字形联想|口字的方形像张开的嘴。|N5
atama|頭|あたま · atama|名词|头|頭が痛いです。|头疼。|画面联想|指向头部并念あたま。|N5
hana-nose|鼻|はな · hana|名词|鼻子|鼻がつまっています。|鼻子堵住了。|同音辨析|鼻与花同读はな，语境与音调不同。|N5
hana-flower|花|はな · hana|名词|花|花を買いました。|我买了花。|同音辨析|花与鼻同读はな，汉字区分。|N5
ki-tree|木|き · ki|名词|树木|公園に木があります。|公园有树。|字形联想|木像伸出枝杈的树。|N5
yama|山|やま · yama|名词|山|山が見えます。|能看见山。|字形联想|三峰的山，读やま。|N5
kawa|川|かわ · kawa|名词|河|川の近くを歩きます。|我沿河附近散步。|字形联想|川像水流，读かわ。|N5
umi|海|うみ · umi|名词|海|夏に海へ行きます。|夏天去海边。|画面联想|蓝色海面和うみ相联。|N5
sora|空|そら · sora|名词|天空|空は青いです。|天空是蓝的。|对比记忆|空単独读そら；空港读くうこう。|N5
haru|春|はる · haru|名词|春季|春は花が咲きます。|春天花开。|季节联想|春はる、夏なつ、秋あき、冬ふゆ。|N5
natsu|夏|なつ · natsu|名词|夏季|夏は暑いです。|夏天很热。|季节联想|夏和暑い搭配。|N5
aki|秋|あき · aki|名词|秋季|秋に旅行します。|秋天去旅行。|季节联想|想象秋叶，念あき。|N5
fuyu|冬|ふゆ · fuyu|名词|冬季|冬は寒いです。|冬天很冷。|季节联想|冬与寒い配对。|N5
kutsu|靴|くつ · kutsu|名词|鞋|新しい靴を買います。|我买新鞋。|场景联想|出门穿鞋时念くつ。|N5
fuku|服|ふく · fuku|名词|衣服|この服は安いです。|这件衣服很便宜。|同音辨析|服（衣物）与福同读ふく。|N5
boushi|帽子|ぼうし · boushi|名词|帽子|帽子をかぶります。|我戴帽子。|搭配联想|戴帽子用かぶる。|N5
megane|眼鏡|めがね · megane|名词|眼镜|眼鏡をかけています。|我戴着眼镜。|搭配联想|戴眼镜用かける。|N5
doa|ドア|ドア · doa|名词|门|ドアを閉めます。|我关门。|借音联想|英语door的日语借音。|N5
hashi-chop|箸|はし · hashi|名词|筷子|箸でご飯を食べます。|我用筷子吃饭。|同音辨析|箸筷子、橋桥、端边缘都读はし，注意字形与语境。|N5
sara|皿|さら · sara|名词|盘子|皿を洗います。|我洗盘子。|字形联想|皿形似器皿。|N5
suupuun|スプーン|スプーン · supuun|名词|勺子|スプーンをください。|请给我勺子。|借音联想|与spoon相关，プー为长音。|N5
soup|スープ|スープ · suupu|名词|汤|温かいスープを飲みます。|我喝温热的汤。|借音联想|源自soup，长音符ー不能漏。|N5
tamago-ryouri|料理|りょうり · ryouri|名词、サ变|烹饪、菜肴|母は料理が上手です。|妈妈很会做饭。|汉字词|料理可指烹饪，也可指菜肴。|N5
amai|甘い|あまい · amai|い形容词|甜的|この果物は甘いです。|这个水果很甜。|反义对比|甘い和辛い（辣）是不同味觉。|N5
karai|辛い|からい · karai|い形容词|辣的|この料理は辛いです。|这道菜很辣。|读音提醒|からい指辣；つらい同字可指痛苦。|N5
nagai|長い|ながい · nagai|い形容词|长的|長い道です。|这是一条长路。|反义对比|長い↔短い。|N5
mijikai|短い|みじかい · mijikai|い形容词|短的|短い文を読みます。|我读短句。|反义对比|短い↔長い。|N5
hayai|早い|はやい · hayai|い形容词|早的|今日は早い時間に起きました。|今天很早起床了。|易混辨析|早い是时间早，速い是速度快。|N5
osoi|遅い|おそい · osoi|い形容词|晚的、慢的|帰りが遅いです。|回来得晚。|反义对比|遅い可与早い或速い对照。|N5
omoi|重い|おもい · omoi|い形容词|重的|荷物が重いです。|行李很重。|反义对比|重い↔軽い。|N5
karui|軽い|かるい · karui|い形容词|轻的|この鞄は軽いです。|这个包很轻。|反义对比|軽い和重い配对。|N5
isogashii|忙しい|いそがしい · isogashii|い形容词|忙碌的|金曜日は忙しいです。|星期五很忙。|场景联想|工作排满，念いそがしい。|N5
tanoshii|楽しい|たのしい · tanoshii|い形容词|开心的、有趣的|旅行は楽しいです。|旅行很开心。|搭配联想|楽しい旅行，楽读たの。|N5
jumbi|準備|じゅんび · junbi|名词、サ变|准备|明日の準備をしておきます。|提前做好明天的准备。|词组联想|準備する与ておく结合。|N4
yotei|予定|よてい · yotei|名词|预定、计划|来週は旅行の予定です。|下周计划旅行。|字义联想|预先确定，よてい。|N4
yakusoku|約束|やくそく · yakusoku|名词、サ变|约定|約束を守ります。|我遵守约定。|易混辨析|日语約束多指约定，不是中文约束限制。|N4
renraku|連絡|れんらく · renraku|名词、サ变|联系、通知|着いたら連絡します。|到达后联系。|搭配联想|連絡する，与電話する区分。|N4
shiharai|支払い|しはらい · shiharai|名词|付款|支払いはカードでできます。|付款可以用卡。|词形联想|払う的名词形式。|N4
machiawase|待ち合わせ|まちあわせ · machiawase|名词、サ变|约见、会合|駅で待ち合わせをします。|在车站会合。|词形联想|待つ＋合わせる。|N4
rikai|理解|りかい · rikai|名词、サ变|理解|説明を聞いて理解できました。|听了说明后理解了。|汉字词|理＋解，日语读りかい。|N4
setsumei|説明|せつめい · setsumei|名词、サ变|说明|先生が説明してくれました。|老师给我解释了。|授受联想|説明する＋てくれる。|N4
chokin|貯金|ちょきん · chokin|名词、サ变|存钱、储蓄|旅行のために貯金します。|为了旅行存钱。|汉字词|貯＋金，ちょきん。|N4
kenkou|健康|けんこう · kenkou|名词、な形容词|健康|健康のために歩きます。|为了健康走路。|搭配联想|健康のために＋行动。|N4
henkou|変更|へんこう · henkou|名词、サ变|变更|予約を変更しました。|更改了预约。|汉字词|変＋更，へんこう。|N4
yoyaku|予約|よやく · yoyaku|名词、サ变|预约|ホテルを予約しました。|预约了酒店。|搭配联想|ホテルを予約する。|N4
kakunin|確認|かくにん · kakunin|名词、サ变|确认|時間をもう一度確認します。|再确认一次时间。|汉字词|確＋認，かくにん。|N4
goukaku|合格|ごうかく · goukaku|名词、サ变|合格|試験に合格したいです。|想通过考试。|搭配联想|試験に合格する。|N4
shippai|失敗|しっぱい · shippai|名词、サ变|失败|失敗しても練習します。|即使失败也练习。|发音提醒|しっぱい含促音っ。|N4
seikou|成功|せいこう · seikou|名词、サ变|成功|計画は成功しました。|计划成功了。|反义对比|成功↔失敗。|N4
taihen|大変|たいへん · taihen|な形容词、副词|辛苦、严重；非常|仕事は大変でした。|工作很辛苦。|多义联想|大変おいしい表示非常好吃。|N4
shinpai|心配|しんぱい · shinpai|名词、サ变|担心|試験の結果が心配です。|我担心考试结果。|搭配联想|～が心配だ。|N4
shumi-ryokou|経験|けいけん · keiken|名词、サ变|经验、经历|日本で働いた経験があります。|有在日本工作的经历。|词组联想|経験がある。|N4
hontou|本当|ほんとう · hontou|名词、な形容词|真的、真实|本当ですか。|真的吗？|多义联想|本当に＋形容词表示确实。|N4
nare|慣れる|なれる · nareru|一段动词|习惯、熟悉|新しい仕事に慣れました。|我习惯了新工作。|搭配联想|Nに慣れる。|N3
kouka|効果|こうか · kouka|名词|效果|運動の効果が出ました。|运动见效了。|汉字词|効果与成果区别：效果与结果。|N3
genin|原因|げんいん · gen'in|名词|原因|原因を調べています。|正在调查原因。|反向联想|原因→結果，成对记。|N3
kekka|結果|けっか · kekka|名词|结果|試験の結果が出ました。|考试结果出来了。|发音提醒|けっか小っ停顿。|N3
kankei|関係|かんけい · kankei|名词、サ变|关系|二つの問題には関係がある。|两个问题有关。|搭配联想|Nに関係がある。|N3
joukyou|状況|じょうきょう · joukyou|名词|状况|現在の状況を説明します。|说明当前状况。|汉字词|状況，じょう和きょう均长音。|N3
riyuu|理由|りゆう · riyuu|名词|理由|遅れた理由を聞きました。|询问迟到的理由。|搭配联想|理由を説明する。|N3
baai|場合|ばあい · baai|名词|情况、情形|雨の場合は中止します。|下雨的话取消。|条件联想|Nの場合、V普通形＋場合。|N3
henka|変化|へんか · henka|名词、サ变|变化|気温の変化に注意する。|留意气温变化。|汉字词|変化是变化，変更是人为变更。|N3
kakutei|確定|かくてい · kakutei|名词、サ变|确定|金額はまだ確定していない。|金额还没确定。|对比联想|確定是定下来、確認是核实。|N3
minna|皆|みんな · minna|名词、副词|大家|みんなで協力しました。|大家合作了。|发音提醒|みんな含拨音ん。|N3
kyouryoku|協力|きょうりょく · kyouryoku|名词、サ变|合作|友達と協力して進める。|和朋友合作推进。|汉字词|協＋力，きょうりょく。|N3
juubun|十分|じゅうぶん · juubun|な形容词、副词|充分|準備は十分です。|准备充分。|读音辨析|充分じゅうぶん，十分钟じゅっぷん。|N3
hitsuyou|必要|ひつよう · hitsuyou|名词、な形容词|必要|資料が必要です。|需要资料。|搭配联想|Nが必要だ。|N3
teian|提案|ていあん · teian|名词、サ变|提案|新しい方法を提案する。|提出新方法。|汉字词|提＋案；提案する。|N3
seikatsu|生活|せいかつ · seikatsu|名词、サ变|生活|日本の生活に慣れた。|习惯了日本生活。|搭配联想|生活に慣れる。|N3
renzoku|連続|れんぞく · renzoku|名词、サ变|连续|三日連続で雨が降った。|连续三天下雨。|词组联想|三日連続で。|N3
seigen|制限|せいげん · seigen|名词、サ变|限制|時間に制限がある。|时间有限制。|对比联想|制限指限制，約束指约定。|N3
tadashii|正しい|ただしい · tadashii|い形容词|正确的|正しい答えを選びます。|选择正确答案。|搭配联想|正しい答え。|N3
mukau|向かう|むかう · mukau|五段动词|朝向、前往|これから駅へ向かいます。|现在前往车站。|方向联想|Nへ向かう。|N3
kadai|課題|かだい · kadai|名词|课题、待解决问题|費用の削減が今後の課題だ。|降低费用是今后的课题。|语义联想|課題也可指课程任务，按语境。|N2
kento|検討|けんとう · kentou|名词、サ变|研究、讨论、考虑|導入の可否を検討する。|考虑是否引入。|易混辨析|検討是考量，不是中文检讨过失。|N2
kenshou|検証|けんしょう · kenshou|名词、サ变|检验、验证|効果を数字で検証する。|用数字验证效果。|词组联想|検証には証拠が必要。|N2
shihyou|指標|しひょう · shihyou|名词|指标|複数の指標を比較する。|比较多个指标。|汉字词|指＋標，意为衡量标志。|N2
juyou|需要|じゅよう · juyou|名词|需求|需要に応じて生産する。|根据需求进行生产。|对应联想|需要↔供給。|N2
kyoukyuu|供給|きょうきゅう · kyoukyuu|名词、サ变|供给|資材の供給が遅れている。|材料供应延迟。|对应联想|供給↔需要，两个拗音长音。|N2
kakuho|確保|かくほ · kakuho|名词、サ变|确保、保障|必要な人員を確保する。|确保所需人员。|汉字词|確＋保，かくほ。|N2
oujiru|応じる|おうじる · oujiru|一段动词|响应、根据|状況に応じて対応する。|根据情况采取应对。|搭配联想|Nに応じて。|N2
hakaru|図る|はかる · hakaru|五段动词|谋求、力图实现|業務の効率化を図る。|谋求业务高效化。|同音辨析|図る谋求，測る测量，計る计算/测时。|N2
dounyuu|導入|どうにゅう · dounyuu|名词、サ变|引入|新しい仕組みを導入する。|引入新机制。|汉字词|導＋入，どうにゅう。|N2
tenkai|展開|てんかい · tenkai|名词、サ变|展开、拓展|複数店舗で事業を展開する。|在多家门店开展业务。|搭配联想|事業を展開する。|N2
taishou|対象|たいしょう · taishou|名词|对象、目标|調査の対象を絞る。|缩小调查对象。|同音辨析|対象对象，对照対照也读たいしょう。|N2
kiban|基盤|きばん · kiban|名词|基础、平台|事業の基盤を整える。|完善事业基础。|汉字词|基＋盤，基础。|N2
sokushin|促進|そくしん · sokushin|名词、サ变|促进|情報共有を促進する。|促进信息共享。|词组联想|Nを促進する。|N2
yokusei|抑制|よくせい · yokusei|名词、サ变|抑制、控制|支出の増加を抑制する。|抑制支出增加。|反义联想|促進与抑制。|N2
horyuu|保留|ほりゅう · horyuu|名词、サ变|保留、暂缓决定|判断を保留する。|暂缓判断。|语义联想|保留判断不等于否决。|N2
gaiyou|概要|がいよう · gaiyou|名词|概要|報告書の概要を説明する。|说明报告概要。|汉字词|概＋要。|N2
saihyoka|再評価|さいひょうか · saihyouka|名词、サ变|重新评价|二週間後に再評価する。|两周后重新评价。|构词联想|再＋評価。|N2
mukou|無効|むこう · mukou|名词、な形容词|无效|この契約は無効ではない。|该合同并非无效。|反义联想|無効↔有効。|N2
shingai|侵害|しんがい · shingai|名词、サ变|侵害|他人の権利を侵害してはならない。|不得侵害他人的权利。|搭配联想|権利を侵害する。|N2
ikann|いかん|いかん · ikan|名词|情况、如何（正式）|結果のいかんにかかわらず報告する。|无论结果如何都报告。|语法联想|Nのいかんにかかわらず。|N1
yoginai|余儀なく|よぎなく · yoginaku|副词性表达|不得不、被迫|事情により延期を余儀なくされた。|因故被迫延期。|搭配联想|Nを余儀なくされる。|N1
anagachi|あながち|あながち · anagachi|副词|未必、一概不能|あながち誤りとは言えない。|不能一概认为是错的。|语法联想|通常与否定形式共现。|N1
shouchou|尚早|しょうそう · shousou|名词、な形容词|为时过早|結論を出すのは時期尚早だ。|现在得出结论为时过早。|固定搭配|時期尚早。|N1
aimatte|相まって|あいまって · aimatte|惯用表达|相结合、相辅相成|努力と環境が相まって成果が出た。|努力和环境共同产生了成果。|词组联想|AとBが相まって。|N1
soutou|相当|そうとう · soutou|名词、な形容词、副词|相当、相应、颇|相当な準備が必要だ。|需要相当多的准备。|语义联想|可以指相应程度，也可作副词。|N1
hyouka|評価|ひょうか · hyouka|名词、サ变|评价|長期的な効果を評価する。|评价长期效果。|搭配联想|Nを評価する。|N1
haikei|背景|はいけい · haikei|名词|背景|制度改正の背景を分析する。|分析制度修订的背景。|汉字词|背景は原因の全体像。|N1
fumaeru|踏まえる|ふまえる · fumaeru|一段动词|基于、考虑到|調査結果を踏まえて判断する。|基于调查结果作判断。|固定搭配|Nを踏まえて。|N1
miotosu|見落とす|みおとす · miotosu|五段动词|遗漏、忽略|重要な条件を見落としていた。|忽略了重要条件。|构词联想|見＋落とす。|N1
ketsuron|結論|けつろん · ketsuron|名词|结论|現段階では結論を出せない。|现阶段无法下结论。|搭配联想|結論を出す。|N1
zentei|前提|ぜんてい · zentei|名词|前提|その主張は誤った前提に立っている。|那个主张建立在错误前提上。|搭配联想|前提に立つ。|N1
datou|妥当|だとう · datou|な形容词、名词|妥当、合理|その判断は妥当だと言える。|可以说该判断是妥当的。|搭配联想|妥当な判断，非绝对正确。|N1
fuhen|普遍|ふへん · fuhen|名词、な形容词|普遍|普遍的な原理とは限らない。|未必是普遍原理。|词组联想|普遍的与個別的。|N1
hanron|反論|はんろん · hanron|名词、サ变|反驳|根拠を示して反論する。|给出依据进行反驳。|汉字词|反＋論。|N1
eikyou|影響|えいきょう · eikyou|名词、サ变|影响|長期的な影響を考慮する。|考虑长期影响。|搭配联想|影響を及ぼす。|N1
kooryo|考慮|こうりょ · kouryo|名词、サ变|考虑|例外も考慮すべきだ。|应该考虑例外。|汉字词|考＋慮。|N1
gani|含意|がんい · gan'i|名词|隐含意义、内涵|発言の含意を読み取る。|理解发言的隐含意义。|语义联想|明言していない意味，非逐字翻译。|N1
kangamiru|鑑みる|かんがみる · kangamiru|一段动词|鉴于、考虑到|過去の経緯に鑑みて慎重に判断する。|鉴于过去经过，慎重判断。|固定搭配|Nに鑑みて（书面）。|N1
kyoyou|許容|きょよう · kyoyou|名词、サ变|容许、允许|多少の誤差は許容される。|少量误差可以容许。|搭配联想|許容範囲，允许范围。|N1`,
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
  const [slug,word,reading,pos,meaning,example,translation,mnemonicType,mnemonic,level]=line.split('|');
  return Object.freeze({id:'lv-'+lang+'-'+slug,lang,word,reading,pos,meaning,example,translation,mnemonicType,mnemonic,...(level?{level}: {})});
 })));
 const KEY='study-language-vocabulary-fsrs-v1',VERSION=1,MAX_NEW=15,SESSION=20;
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function localDay(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
 function mount(el,opts={}){
  const model=opts.model||root.CPAFSRS;
  let lang=LANGS[opts.lang]?opts.lang:'ja',mode='mixed',theme='all',showReading=true,screen='home',queue=[],index=0,revealed=false,graded=[],retryIndices=new Set(),retryResults=[],progress={},warning='',storageBlocked=false,active=true;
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
  const level=lang==='ja'&&/^N[1-5]$/.test(opts.level)?opts.level:lang==='ja'?'N5':null;
  const levelCards=()=>recordsFor().filter(c=>!level||(c.level||'N5')===level);
  const themes=lang==='ja'&&level==='N5'?(root.CPALanguage?.JA_VOCAB||[]).map(g=>({id:g.id,title:g.title,words:new Set(g.entries.map(x=>x.text))})):[];
  function freshForTheme(s){const t=themes.find(x=>x.id===theme);const fresh=s.fresh.filter(c=>!level||(c.level||'N5')===level);return t?fresh.filter(c=>t.words.has(c.word)):fresh}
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
   latest();mode=nextMode;const s=summary();let due=mode==='new'?[]:s.due.slice(0,SESSION),fresh=mode==='due'?[]:freshForTheme(s).slice(0,Math.min(s.availableNew,SESSION-due.length));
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
   const s=summary(),newCount=Math.min(s.availableNew,freshForTheme(s).length);
   return '<div class="lv-heading">'+btn('back','‹ 语言课程','linkbtn')+'<h1>'+LANGS[lang]+(level?' '+level:'')+' · 快速背词</h1><p class="muted small">主动回忆词义，再对照例句和记忆提示。今天先复习到期词，再学新词。'+(level?'本级 '+levelCards().length+' 张；到期复习涵盖日语全部级别。':'')+'</p></div>'+
    '<div class="lv-stats"><div><b>'+s.total+'</b><span>全部词汇</span></div><div><b>'+s.due.length+'</b><span>到期复习</span></div><div><b>'+newCount+'</b><span>今日可学新词</span></div></div>'+
    '<section class="card lv-start"><h2>今日学习</h2>'+(themes.length?'<label class="lv-theme">新词主题<select data-vocab-theme><option value="all">全部主题</option>'+themes.map(t=>'<option value="'+esc(t.id)+'" '+(theme===t.id?'selected':'')+'>'+esc(t.title)+'</option>').join('')+'</select></label><p class="muted small">主题仅筛选新词，到期复习仍涵盖全部词汇；每日15新词上限不变。</p>':'')+'<p class="muted small">今日已评 '+s.reviewedToday+' 个词 · 新词 '+s.newToday+'/'+MAX_NEW+'</p>'+
    (model?btn('start:mixed','开始记忆 '+Math.min(SESSION,s.due.length+newCount)+' 词','btn full',s.due.length+newCount===0?'disabled':''):'<p role="alert">复习算法未加载，请联网刷新后重试。</p>')+
    '<div class="lv-filter">'+btn('start:due','只复习到期词','btn outline',s.due.length&&model?'':'disabled')+btn('start:new','只学新词','btn outline',newCount&&model?'':'disabled')+'</div>'+
    (s.due.length+newCount===0?'<p class="muted small">本主题暂无可学新词或今日额度已用完；可切换主题，按到期日复习。</p>':'')+'</section>'+
    '<details class="card lv-about"><summary>记忆频率如何确定？</summary><p>采用 FSRS-6 日粒度模型，目标回忆率 90%。根据每次的反馈更新记忆难度与稳定度，遗忘的词更早复习，熟悉的词间隔更长；最早安排次日再复习。如果忘记，本轮末尾多一次回想，仅作巩固，不重复计入 FSRS。每轮最多 '+SESSION+' 个不同词，每个语言每日最多 '+MAX_NEW+' 个新词。先处理到期词，减轻积压。</p><p>只在此设备记录，不写入 CPA/ACCA 成绩，也不跨设备同步。</p></details>';
  }
  function cardUI(){
   const c=current(),s=summary(),r=progress[c.id],retry=retryIndices.has(index),choices=revealed&&model&&!retry?model.preview(r?.memory||null,day()):null;
   const options=[[1,'忘记'],[3,'困难'],[7,'记得'],[15,'熟练']];
   return '<div class="lv-heading lv-round">'+btn('home','‹ 本轮目录','linkbtn')+'<span class="badge">'+(index+1)+' / '+queue.length+'</span></div><div class="bar"><i style="width:'+Math.round(index/queue.length*100)+'%"></i></div>'+
    '<section class="card lv-flash"><span class="lv-label">'+(retry?'忘词再回想':r?'到期复习':'新词')+' · '+esc(c.pos)+'</span><div class="lv-word" lang="'+c.lang+'">'+esc(c.word)+'</div><div class="lv-reading">'+(c.lang==='ja'&&!showReading&&!revealed?'读音已隐藏':esc(c.reading))+'</div><div class="lv-speak">'+(c.lang==='ja'?btn('reading',showReading?'隐藏读音':'显示读音','btn ghost'):'')+speaker(audioText(c,'word'),'word')+'</div>'+
    (revealed?'<div class="lv-reveal"><h2>'+esc(c.meaning)+'</h2><div class="lv-example"><span class="lv-label">例句</span><div class="lv-example-row"><b lang="'+c.lang+'">'+esc(c.example)+'</b>'+speaker(c.example,'example')+'</div><p>'+esc(c.translation)+'</p></div><div class="lv-mnemonic"><span class="lv-label">'+esc(c.mnemonicType)+'</span><p>'+esc(c.mnemonic)+'</p><small class="muted">联想只用于记忆，发音以实际朗读为准。</small></div></div>':'<div class="lv-hidden"><p>先在脑中回忆词义，再揭晓。</p>'+btn('reveal','揭晓释义与例句','btn full')+'</div>')+'</section>'+
    (retry&&revealed?'<section class="lv-retry"><p class="muted small">这次只巩固刚才忘记的词；此前安排的复习日不变。</p><div class="lv-filter">'+btn('retry:miss','仍不熟悉','btn outline')+btn('retry:ok','现在记得','btn')+'</div></section>':choices?'<section class="lv-rate" aria-label="记忆程度">'+options.map(([code,label])=>btn('grade:'+code,'<b>'+label+'</b><small>'+choices[code].interval+' 天后</small>','lv-grade lv-grade-'+code)).join('')+'</section>':'')+
    (opts.speak?'<p class="lg-audio-status muted small" data-lg-audio-status role="status">听读使用本机语音。</p>':'<p class="lg-audio-status muted small" role="status">本机听读未加载；请参照假名或音标练习。</p>')+'<p class="muted small lv-note">'+s.due.length+' 词当前到期 · '+(s.total-s.fresh.length)+'/'+s.total+' 已开始学习</p>';
  }
  function done(){
   const s=summary(),count=graded.filter(x=>!x.skipped).length,again=graded.filter(x=>x.code===1).length;
   return '<div class="lv-heading">'+btn('home','‹ 单词目录','linkbtn')+'<h1>本轮完成</h1></div><section class="card lv-done"><span class="lv-check">✓</span><h2>已评 '+count+' 词</h2><p>其中 '+again+' 词需要加强，系统已计算下一次到期日。'+(retryResults.length?'本轮额外回想 '+retryResults.length+' 词。':'')+'</p><p class="muted small">'+(!storageBlocked?'复习结果已保存于本机。':'仅保留本次页面进度。')+'</p>'+btn('home','返回学习计划','btn full')+(s.due.length||Math.min(s.availableNew,freshForTheme(s).length)?btn('start:mixed','继续下一组','btn outline full'):'')+'</section>';
  }
  function dispatch(act){
   if(!active)return;
   if(act==='back'){opts.onNavigate?.();opts.onBack?.();return}
   if(act==='home'){opts.onNavigate?.();screen='home';latest();render();return}
   if(screen!=='card'&&/^start:(mixed|due|new)$/.test(act)){opts.onNavigate?.();begin(act.split(':')[1]);return}
   if(act==='reading'&&screen==='card'&&lang==='ja'){showReading=!showReading;opts.onNavigate?.();render();return}
   if(act==='reveal'&&screen==='card'&&!revealed){opts.onNavigate?.();revealed=true;render();return}
   if(/^retry:(miss|ok)$/.test(act)&&screen==='card'&&revealed&&retryIndices.has(index)){opts.onNavigate?.();retryResults.push({id:current().id,remembered:act==='retry:ok'});advance();return}
   if(/^grade:(1|3|7|15)$/.test(act)){if(screen==='card'&&revealed&&!retryIndices.has(index))opts.onNavigate?.();nextGrade(Number(act.slice(6)));return}
  }
  function render(){
   if(!active)return;
   el.innerHTML='<div class="lv-page">'+(screen==='card'?cardUI():screen==='done'?done():home())+(warning?'<p class="lv-warning" role="status">'+esc(warning)+'</p>':'')+'</div>';
   el.querySelector?.('[data-vocab-theme]')?.addEventListener('change',e=>{const next=e.target.value;if(next==='all'||themes.some(t=>t.id===next)){theme=next;render()}});
   el.querySelectorAll?.('[data-vocab-action]').forEach(n=>n.addEventListener('click',()=>dispatch(n.dataset.vocabAction)));
   el.querySelectorAll?.('[data-vocab-speak]').forEach(n=>n.addEventListener('click',()=>{const c=current();if(c&&screen==='card')opts.speak?.(audioText(c,n.dataset.vocabSpeak),c.lang,n)}));
  }
  render();
  return {refresh:render,dispatch,destroy:()=>{active=false;opts.onNavigate?.()},snapshot:()=>({lang,mode,screen,index,revealed,queue:queue.filter((x,i)=>!retryIndices.has(i)).map(x=>x.id),retryQueue:queue.filter((x,i)=>retryIndices.has(i)).map(x=>x.id),graded:graded.slice(),retryResults:retryResults.slice(),currentId:current()?.id,warning,progress:JSON.parse(JSON.stringify(progress)),due:summary().due.length,fresh:summary().fresh.length,availableNew:summary().availableNew})};
 }
 return Object.freeze({CARDS,LANGS,KEY,MAX_NEW,SESSION,mount});
});

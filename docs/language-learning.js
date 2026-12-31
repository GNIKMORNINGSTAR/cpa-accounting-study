/* Original introductory English/Japanese course. No persistence, tracking or external requests. */
(function(root,factory){
 const value=factory();
 if(typeof module==='object'&&module.exports)module.exports=value;
 else root.CPALanguage=value;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const phrase=(text,meaning,note='',reading='')=>({text,meaning,note,reading});
 const q=(prompt,answer,wrong,why)=>({prompt,answer,options:[answer,...wrong],why});
 const lesson=(id,title,objective,tip,phrases,questions)=>({id,title,objective,tip,phrases,questions});
 const COURSES={
 en:{name:'英语',native:'English',level:'基础入门 · A1方向',accent:'en',description:'从真实生活场景开始：问候、自我介绍、点单、出行、购物和基础会计英语。',lessons:[
 lesson('en-01','打招呼与自我介绍','能够自然地问候、介绍自己和询问名字。','I am 常缩写为 I’m；初次见面常说 Nice to meet you，熟人见面可说 Good to see you。',[
 phrase('Good morning.','早上好。','用于上午的日常问候。'),
 phrase('Hi, I’m King.','你好，我是 King。','I’m = I am。'),
 phrase('What is your name?','你叫什么名字？','也可说 What’s your name?'),
 phrase('Nice to meet you.','很高兴认识你。','回应：Nice to meet you, too.'),
 phrase('I’m from China.','我来自中国。','from 表示来源。')
 ],[
 q('初次见面，你想说“很高兴认识你”。','Nice to meet you.',['See you tomorrow.','I’m fine, thanks.','Good night.'],'第一次认识别人时用 Nice to meet you。'),
 q('补全：I ___ from China.','am',['is','are','be'],'I 搭配 am。'),
 q('What is your name? 的含义是？','你叫什么名字？',['你住在哪里？','你今天好吗？','你来自哪里？'],'your name 表示“你的名字”。'),
 q('对方说 Nice to meet you.，合适回应是？','Nice to meet you, too.',['Good night.','I’m from China.','You’re welcome.'],'too 在这里表示“也”。')
 ]),
 lesson('en-02','日常礼貌用语','能够道谢、道歉、请求和回应。','please 使请求更礼貌；Could you…? 是常用的礼貌请求结构，而不是一定表示过去。',[
 phrase('Thank you for your help.','谢谢你的帮助。','for 后接感谢的原因。'),
 phrase('You’re welcome.','不客气。'),
 phrase('Excuse me, could you help me?','打扰一下，你能帮我吗？','Excuse me 用于引起注意。'),
 phrase('Sorry, I didn’t catch that.','抱歉，我没听清。'),
 phrase('Could you say that again?','你能再说一遍吗？','适合实际对话。')
 ],[
 q('你没有听清对方的话，应该怎么说？','Could you say that again?',['Could I have the bill?','That’s all.','I’m from China.'],'say that again = 再说一次。'),
 q('You’re welcome. 常用于回应什么？','Thank you.',['Where are you from?','Good morning.','What time is it?'],'You’re welcome 是道谢后的回应。'),
 q('想礼貌地请别人帮忙，选择哪句？','Could you help me?',['Do you know me?','Can I leave now?','I am hungry.'],'Could you…? 比直接命令更有礼貌。'),
 q('Excuse me 在请求前的作用是？','礼貌地引起别人注意',['表示拒绝','表示价格','表示完成'],'不要把所有 Excuse me 翻译成“对不起”，语境也可译为“打扰一下”。')
 ]),
 lesson('en-03','数字、价格与购物','能够理解价格并询问商品。','How much 通常问价格或不可数数量；How many 问可数数量。',[
 phrase('How much is this?','这个多少钱？'),
 phrase('It’s twenty yuan.','二十元。','twenty = 20。'),
 phrase('I’d like two cups, please.','我想要两杯，谢谢。','I’d like = I would like。'),
 phrase('Can I pay by card?','可以刷卡吗？','by card / in cash。'),
 phrase('Do you have a smaller size?','有小一点的尺寸吗？')
 ],[
 q('询问价格，应选哪句话？','How much is this?',['How many is this?','What time is this?','Where is this?'],'How much 用于问价。'),
 q('twenty-five 是多少？','25',['15','52','20'],'twenty = 20，five = 5。'),
 q('补全：Can I pay ___ card?','by',['at','of','to'],'固定搭配 by card，现金则常说 in cash。'),
 q('两杯咖啡的正确表达是？','two cups of coffee',['two coffee of cups','a cups of coffee','two cup of coffee'],'cup 可数，two 后使用复数 cups。')
 ]),
 lesson('en-04','咖啡店点单','能够请顾客下单、确认口味并结账。','在点单场景中，Would you like…? 是询问顾客意愿；I’d like… 是顾客表达需求。',[
 phrase('What would you like?','您想要点什么？'),
 phrase('I’d like an iced Americano.','我想要一杯冰美式。','Americano 以元音音素开头，此处用 an。'),
 phrase('For here or to go?','堂食还是外带？'),
 phrase('Would you like it without sugar?','需要不加糖吗？'),
 phrase('That will be twenty yuan.','一共二十元。')
 ],[
 q('顾客想要冰美式，应选哪句？','I’d like an iced Americano.',['I’d like a hot latte.','For here, please.','That will be twenty yuan.'],'iced 表示冰的，Americano 是美式。'),
 q('For here or to go? 是在问什么？','堂食还是外带？',['冷热？','大小杯？','是否加奶？'],'for here 是在店里喝；to go 是外带。'),
 q('补全：Would you like it ___ sugar?（不加糖）','without',['with','from','for'],'without = 不带有；with = 带有。'),
 q('收银员说“一共二十元”，合适的是？','That will be twenty yuan.',['I’m twenty years old.','It takes twenty minutes.','I work twenty hours.'],'That will be… 在结账时表示总价。')
 ]),
 lesson('en-05','问路与出行','能够询问位置和理解基础路线。','Where is…? 问地点；How do I get to…? 问走法。turn left / right 与 go straight 都是常见指路表达。',[
 phrase('Excuse me, where is the station?','请问车站在哪里？'),
 phrase('Go straight and turn left.','直走，然后左转。'),
 phrase('Is it far from here?','离这里远吗？'),
 phrase('How long does it take?','要花多长时间？'),
 phrase('I’m looking for the bus stop.','我在找公交车站。')
 ],[
 q('Go straight and turn left. 意思是？','直走然后左转。',['直走然后右转。','一直后退。','坐公交到车站。'],'straight = 直；left = 左。'),
 q('想问“要花多长时间”，选哪句？','How long does it take?',['How much is it?','Where is it?','What is it?'],'How long 询问时长。'),
 q('I’m looking for the bus stop. 表示你在找哪里？','公交车站',['火车票','咖啡车','路灯'],'bus stop 是公交站。'),
 q('补全：Is it far ___ here?','from',['of','for','at'],'far from 表示离……远。')
 ]),
 lesson('en-06','日常习惯与一般现在时','能够描述自己的学习和工作习惯。','I/you/we/they + 动词原形；he/she/it 的一般现在时肯定句一般用动词第三人称单数。',[
 phrase('I study English every day.','我每天学英语。'),
 phrase('I work at a coffee shop.','我在一家咖啡店工作。'),
 phrase('She studies Japanese on weekends.','她周末学日语。','study → studies。'),
 phrase('Do you study every day?','你每天学习吗？'),
 phrase('I don’t drink coffee at night.','我晚上不喝咖啡。','don’t = do not。')
 ],[
 q('补全：She ___ English every morning.','studies',['study','studying','studys'],'主语 She 是第三人称单数，study 变 studies。'),
 q('“我每天学习”用哪句？','I study every day.',['I studies every day.','She study every day.','I studying every day.'],'I 后用动词原形。'),
 q('补全：___ you work here?','Do',['Does','Is','Am'],'一般现在时中，you 的一般疑问句用 Do。'),
 q('I don’t drink coffee. 表示？','我不喝咖啡。',['我正在喝咖啡。','我很喜欢咖啡。','我要买咖啡。'],'don’t + 动词原形表示否定。')
 ]),
 lesson('en-07','过去发生的事','能够简单描述昨天或上周发生的事情。','过去时表达已完成的事情；常见不规则变化：go → went，buy → bought。did 后使用原形。',[
 phrase('I studied yesterday.','我昨天学习了。','study → studied。'),
 phrase('I went to the store.','我去了商店。'),
 phrase('We bought some coffee beans.','我们买了一些咖啡豆。'),
 phrase('Did you finish the report?','你完成报告了吗？'),
 phrase('I didn’t understand the question.','我没理解这道题。')
 ],[
 q('go 的一般过去式是？','went',['goed','gone','going'],'go 的不规则过去式是 went；gone 是过去分词。'),
 q('补全：I ___ the report yesterday.','finished',['finish','finishes','finishing'],'yesterday 表明过去发生的动作。'),
 q('补全：Did you ___ coffee beans?','buy',['bought','buys','buying'],'did 已标记过去时，后面的动词用原形。'),
 q('I didn’t understand the question. 的含义是？','我没理解这道题。',['我昨天理解了。','我正在问问题。','我已经完成全部题。'],'didn’t + understand 表示过去未理解。')
 ]),
 lesson('en-08','基础会计英语','能够识别常用会计术语，读懂简单业务句子。','asset（资产）、liability（负债）、equity（权益）是三个资产负债表基本概念；revenue 是收入，expense 是费用。',[
 phrase('Assets equal liabilities plus equity.','资产等于负债加所有者权益。'),
 phrase('Revenue is not the same as cash received.','收入不等于收到的现金。'),
 phrase('The company paid rent.','公司支付了租金。'),
 phrase('Accounts receivable','应收账款','receivable 表示有权收取。'),
 phrase('Accounts payable','应付账款','payable 表示应支付。')
 ],[
 q('liabilities 对应哪一会计概念？','负债',['资产','收入','费用'],'liability 的复数 liabilities 表示负债。'),
 q('“应收账款”的英文是？','Accounts receivable',['Accounts payable','Cash receipts','Operating expenses'],'receivable 是应收，payable 是应付。'),
 q('补全：Assets = liabilities + ___.','equity',['revenue','expenses','depreciation'],'基础会计等式：资产 = 负债 + 所有者权益。'),
 q('The company paid rent. 的意思是？','公司支付了租金。',['公司收到了租金。','公司购买了存货。','公司取得了借款。'],'paid 是 pay 的过去式，rent 是租金。')
 ])
 ]},
 ja:{name:'日语',native:'日本語',level:'零基础 · N5方向',accent:'ja',description:'先掌握平假名和片假名，再学习礼貌表达、助词、动词与旅游场景；罗马音只作入门提示。',lessons:[
 lesson('ja-01','平假名：あ行、か行','能够认读两行共10个假名。','一个假名一般对应一个音拍。かきくけこ：k 加五个元音；先看假名，罗马音只是辅助。',[
 phrase('あ い う え お','五个元音','元音行。','a i u e o'),
 phrase('か き く け こ','か行','か行。','ka ki ku ke ko'),
 phrase('いえ','房屋/家','结合两个假名读。','ie'),
 phrase('あお','蓝色','名词。','ao'),
 phrase('かお','脸','名词。','kao')
 ],[
 q('「あ」读作什么？','a',['i','o','u'],'あ 对应 a。'),
 q('哪个假名读作 ki？','き',['か','く','け'],'き 是 ka 行的第二个。'),
 q('「いえ」读作什么？','ie',['ai','ao','kao'],'い=i，え=e。'),
 q('「こ」的罗马音是？','ko',['ke','ku','ka'],'こ 对应 ko。')
 ]),
 lesson('ja-02','平假名：さ行、た行、な行','能够认读15个新假名与常用例词。','注意 Hepburn 罗马音：し shi，ち chi，つ tsu，不全部按辅音加元音机械拼写。',[
 phrase('さ し す せ そ','さ行','','sa shi su se so'),
 phrase('た ち つ て と','た行','','ta chi tsu te to'),
 phrase('な に ぬ ね の','な行','','na ni nu ne no'),
 phrase('すし','寿司','','sushi'),
 phrase('ねこ','猫','','neko')
 ],[
 q('「し」的常用罗马音是？','shi',['si','chi','su'],'本课使用 Hepburn 罗马音，し 写作 shi。'),
 q('「つ」的罗马音是？','tsu',['tu','te','chi'],'つ 读 tsu，和 す su 不同。'),
 q('「ねこ」是什么意思？','猫',['狗','家','蓝色'],'ねこ = 猫。'),
 q('哪个假名读作 na？','な',['に','ぬ','ね'],'な 是 な行第一个。')
 ]),
 lesson('ja-03','平假名：は行到わ行','掌握剩余基本平假名，完成46个基础假名。','や行只有や、ゆ、よ；わ行主要学习わ、を，独立的ん是拨音。を 作助词通常读 o。',[
 phrase('は ひ ふ へ ほ','は行','','ha hi fu he ho'),
 phrase('ま み む め も','ま行','','ma mi mu me mo'),
 phrase('や ゆ よ','や行','','ya yu yo'),
 phrase('ら り る れ ろ','ら行','','ra ri ru re ro'),
 phrase('わ を ん','わ、を及拨音ん','','wa o n'),
 phrase('ほん','书','','hon')
 ],[
 q('「ふ」的常用罗马音是？','fu',['hu','ho','ha'],'Hepburn 记作 fu；注意实际发音不同于英语 f。'),
 q('「ん」是什么？','拨音 n',['长音标记','小写 tsu','字母 wa'],'ん 是独立的一个音拍。'),
 q('「よ」的读音是？','yo',['yu','ya','ro'],'や行：ya、yu、yo。'),
 q('「ほん」是什么意思？','书',['钱','水','车站'],'ほん = 本（书）。')
 ]),
 lesson('ja-04','浊音、拗音与促音','理解假名上两点、小字和长短音差异。','加゛使部分清音变浊音，加゜使は行成为ぱ行；拗音由い段加小ゃゅょ构成；小っ使后续辅音形成促音。',[
 phrase('が ぎ ぐ げ ご','が行','','ga gi gu ge go'),
 phrase('ぱ ぴ ぷ ぺ ぽ','ぱ行','','pa pi pu pe po'),
 phrase('きゃ きゅ きょ','拗音','','kya kyu kyo'),
 phrase('きって','邮票','小っ要停一拍再读下一个辅音。','kitte'),
 phrase('おちゃ','茶','','ocha')
 ],[
 q('か 加浊点゛变为什么？','が',['ぱ','き','か゚'],'か → が。'),
 q('「きゃ」的罗马音是？','kya',['kiya','ka','cha'],'小ゃ与き合成一拍 kya。'),
 q('「きって」的小っ表示什么？','促音',['长元音','句号','浊音'],'小っ 形成促音，罗马音 kitte。'),
 q('「おちゃ」是什么意思？','茶',['书','咖啡','邮票'],'おちゃ = お茶。')
 ]),
 lesson('ja-05','片假名：ア行到ナ行','认读片假名前半部分与外来词。','片假名常用于外来词、外文人名等。同音的平假名与片假名形状不同。',[
 phrase('ア イ ウ エ オ','ア行','','a i u e o'),
 phrase('カ キ ク ケ コ','カ行','','ka ki ku ke ko'),
 phrase('サ シ ス セ ソ','サ行','','sa shi su se so'),
 phrase('タ チ ツ テ ト','タ行','','ta chi tsu te to'),
 phrase('ナ ニ ヌ ネ ノ','ナ行','','na ni nu ne no'),
 phrase('カナダ','加拿大','','kanada')
 ],[
 q('「ア」对应哪个平假名？','あ',['お','か','い'],'ア 与 あ 同音 a。'),
 q('「シ」的读音是？','shi',['tsu','so','chi'],'シ shi 与 ツ tsu 形近，要仔细区分。'),
 q('哪一个是片假名 ko？','コ',['カ','ク','オ'],'コ 对应 ko。'),
 q('「カナダ」是哪个国家？','加拿大',['中国','日本','美国'],'カナダ 是 Canada 对应的日语外来词。')
 ]),
 lesson('ja-06','片假名：ハ行到ワ行','掌握其余基本片假名，识别常见外来词。','片假名常用长音符「ー」延长前一个元音。フ fu 与ヘ he，不要仅凭形状猜读音。',[
 phrase('ハ ヒ フ ヘ ホ','ハ行','','ha hi fu he ho'),
 phrase('マ ミ ム メ モ','マ行','','ma mi mu me mo'),
 phrase('ヤ ユ ヨ','ヤ行','','ya yu yo'),
 phrase('ラ リ ル レ ロ','ラ行','','ra ri ru re ro'),
 phrase('ワ ヲ ン','ワ、ヲ及拨音ン','','wa o n'),
 phrase('コーヒー','咖啡','两个长音符。','kōhī'),
 phrase('ホテル','酒店','','hoteru')
 ],[
 q('「コーヒー」中的 ー 表示什么？','长音',['句子结束','拨音','浊音'],'ー 延长前面的元音。'),
 q('「ホテル」是什么意思？','酒店',['医院','银行','车站'],'ホテル 来自 hotel。'),
 q('「ン」对应哪个平假名？','ん',['そ','へ','つ'],'ン 和 ん 都是拨音。'),
 q('「レ」读作什么？','re',['ra','ru','ro'],'レ 对应 re。')
 ]),
 lesson('ja-07','问候与礼貌表达','能够进行初见问候、道谢和请求。','こんにちは、こんばんは 结尾的 は 在这些固定问候中读 wa。すみません 常用来道歉或引起注意。',[
 phrase('おはようございます','早上好（礼貌）','','ohayō gozaimasu'),
 phrase('こんにちは','你好/日安','','konnichiwa'),
 phrase('ありがとうございます','谢谢（礼貌）','','arigatō gozaimasu'),
 phrase('すみません','不好意思/打扰了','','sumimasen'),
 phrase('はじめまして','初次见面','','hajimemashite')
 ],[
 q('白天见面，你想说“你好”。','こんにちは',['こんばんは','おやすみなさい','さようなら'],'こんにちは 用于日间问候；こんばんは 用于傍晚或晚上。'),
 q('哪句是礼貌的“谢谢”？','ありがとうございます',['すみません','はじめまして','こんにちは'],'ありがとうございます 是礼貌感谢。'),
 q('「こんにちは」末尾 は 在这里读？','wa',['ha','he','o'],'固定问候中的 は 发音 wa。'),
 q('想礼貌地引起别人注意，应说什么？','すみません',['はい','いいえ','さようなら'],'すみません 可用于搭话或表示歉意。')
 ]),
 lesson('ja-08','です句型：自我介绍','掌握名词肯定句、疑问句和否定句。','A は B です：话题 A 是 B。助词 は 在这里读 wa。句尾加 か 表疑问。日语常省略上下文明确的主语。',[
 phrase('わたしは学生です。','我是学生。','学生（がくせい）。','watashi wa gakusei desu'),
 phrase('中国から来ました。','我来自中国。','中国（ちゅうごく）。','chūgoku kara kimashita'),
 phrase('学生ですか。','是学生吗？','','gakusei desu ka'),
 phrase('会社員ではありません。','不是公司职员。','会社員（かいしゃいん）。','kaishain de wa arimasen'),
 phrase('よろしくお願いします。','请多关照。','','yoroshiku onegaishimasu')
 ],[
 q('补全：わたし___学生です。','は',['を','に','で'],'は 提示话题，读作 wa。'),
 q('「学生ですか。」是什么意思？','是学生吗？',['不是学生。','我是老师。','我在学校。'],'句尾 か 表疑问。'),
 q('哪一句表示“不是公司职员”？','会社員ではありません。',['会社員です。','会社員ですか。','学生ではありません。'],'ではありません 是否定；公司职员是 会社員。'),
 q('「よろしくお願いします。」常用于？','自我介绍结束时，请多关照',['询问车票价格','表示自己饿了','询问地点'],'初次见面时很常用的寒暄。')
 ]),
 lesson('ja-09','助词：を、に、で','能够用基础助词表达动作对象、目的地与动作场所。','を 标记直接对象，读 o；に 可标记目的地/具体时间；で 常标记动作发生的场所。',[
 phrase('コーヒーを飲みます。','喝咖啡。','飲む（のむ）→ 飲みます。','kōhī o nomimasu'),
 phrase('学校に行きます。','去学校。','学校（がっこう）、行く（いく）。','gakkō ni ikimasu'),
 phrase('店で勉強します。','在店里学习。','店（みせ）、勉強（べんきょう）。','mise de benkyō shimasu'),
 phrase('七時に起きます。','七点起床。','七時（しちじ）。','shichiji ni okimasu'),
 phrase('日本語を勉強します。','学习日语。','日本語（にほんご）。','nihongo o benkyō shimasu')
 ],[
 q('补全：コーヒー___飲みます。','を',['に','で','へ'],'喝的对象用 を。'),
 q('补全：学校___行きます。（去学校）','に',['を','で','が'],'に 可表示移动的目的地。'),
 q('补全：店___勉強します。（在店里学习）','で',['を','に','へ'],'で 表示动作发生的地点。'),
 q('补全：七時___起きます。','に',['を','で','へ'],'具体时间点常用 に。')
 ]),
 lesson('ja-10','点单、价格与购物','能请求商品、询价和表达需要。','～をください 是常用的礼貌请求；いくらですか 询问价格。汉字旁的假名与罗马音用来辅助阅读。',[
 phrase('コーヒーを一つください。','请给我一杯咖啡。','一つ（ひとつ），一个。','kōhī o hitotsu kudasai'),
 phrase('これはいくらですか。','这个多少钱？','','kore wa ikura desu ka'),
 phrase('水をください。','请给我水。','水（みず）。','mizu o kudasai'),
 phrase('お会計をお願いします。','请结账。','お会計（おかいけい）。','okaikei o onegaishimasu'),
 phrase('カードで払えますか。','可以刷卡吗？','払う（はらう）。','kādo de haraemasu ka')
 ],[
 q('「これはいくらですか。」表示？','这个多少钱？',['这个是什么？','在哪里？','几点了？'],'いくら 用来询问金额。'),
 q('想要一杯咖啡，应说？','コーヒーを一つください。',['水をください。','これはいくらですか。','お会計をお願いします。'],'一つ 是一个，ください 指请给我。'),
 q('「お会計をお願いします。」的意思是？','请结账。',['请等一下。','请给我发票（指定）。','请给我水。'],'会計 在店里常表示结账。'),
 q('补全：カード___払えますか。','で',['を','は','へ'],'で 在这里表示支付的手段。')
 ]),
 lesson('ja-11','ます动词：肯定、否定和过去','理解四种礼貌句型并能够用固定表达造句。','ます（非过去肯定）、ません（非过去否定）、ました（过去肯定）、ませんでした（过去否定）。',[
 phrase('今日、勉強します。','今天学习。','今日（きょう）。','kyō, benkyō shimasu'),
 phrase('今日は勉強しません。','今天不学习。','','kyō wa benkyō shimasen'),
 phrase('昨日、勉強しました。','昨天学习了。','昨日（きのう）。','kinō, benkyō shimashita'),
 phrase('昨日は勉強しませんでした。','昨天没学习。','','kinō wa benkyō shimasen deshita'),
 phrase('明日、店に行きます。','明天去店里。','明日（あした）。','ashita, mise ni ikimasu')
 ],[
 q('“昨天学习了”应该用哪个形式？','勉強しました。',['勉強します。','勉強しません。','勉強しませんでした。'],'ました 表示过去肯定。'),
 q('补全：昨日はコーヒーを飲み___。（昨天没喝）','ませんでした',['ます','ました','ません'],'过去否定使用 ませんでした。'),
 q('「明日、店に行きます。」表示？','明天去店里。',['昨天去了店里。','明天不去店里。','现在在店里。'],'明日 是明天；非过去时可表示未来安排。'),
 q('「勉強しません。」是？','不学习（非过去否定）',['学习了','没学习（过去否定）','正在学习'],'ません 是礼貌形非过去否定。')
 ])
 ]}
 };
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const shuffle=(arr,random=Math.random)=>{let a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const allCounts=course=>({lessons:course.lessons.length,phrases:course.lessons.reduce((n,l)=>n+l.phrases.length,0),questions:course.lessons.reduce((n,l)=>n+l.questions.length,0)});
 // Data/state stay in JS memory only. No access to the accounting app store, credentials, sync or localStorage.
 function mount(el,opts={}){
  const state={screen:'catalog',lang:null,lesson:null,index:0,selected:null,revealed:false,right:0,wrong:[],run:[],roundOptions:[],completed:new Set()};
  const action=(name,label,cls='btn',extra='')=>'<button type="button" class="'+cls+'" data-la="'+name+'" '+extra+'>'+label+'</button>';
  function overview(){
   const cards=Object.entries(COURSES).map(([id,c])=>{
    const count=allCounts(c);
    return '<article class="card lg-lang '+c.accent+'"><div class="lg-language-icon" aria-hidden="true">'+(id==='en'?'EN':'あ')+'</div><div><span class="badge">'+esc(c.level)+'</span><h2>'+esc(c.name)+' <small>'+esc(c.native)+'</small></h2><p>'+esc(c.description)+'</p><p class="lg-count">'+count.lessons+' 节课程 · '+count.phrases+' 个词句 · '+count.questions+' 道练习</p>'+action('lang:'+id,'进入课程 ›','btn')+'</div></article>'
   }).join('');
   return '<div class="lg-title">'+action('back','‹ 课程','linkbtn')+'<h1>语言学习</h1><p class="muted">看懂 · 会表达 · 做练习。没有计时器，不影响 CPA / ACCA 统计。</p></div><div class="lg-grid">'+cards+'</div><p class="lg-privacy muted small">本次页面会话内反馈，刷新后重置；不会保存或同步语言作答。课程可离线学习。</p><section class="card lg-acca"><h3>专业英语拓展</h3><p class="muted">已有基础后，可以前往独立 ACCA 英文题库学习财务术语。其成绩沿用 ACCA 原有统计。</p>'+action('acca','前往 ACCA 题库','btn outline')+'</section>';
  }
  function path(){
   const c=COURSES[state.lang],id=state.lang;
   const count=allCounts(c);
   return '<div class="lg-title">'+action('catalog','‹ 语言学习','linkbtn')+'<h1>'+esc(c.name)+'课程 <span class="muted">'+esc(c.native)+'</span></h1><p class="muted">'+count.lessons+' 节 · '+esc(c.level)+' · 可自由选择，不强制打卡。</p></div><div class="lg-path">'+c.lessons.map((l,i)=>'<button type="button" class="lg-path-item" data-la="lesson:'+i+'"><span class="lg-step">'+(state.completed.has(l.id)?'✓':String(i+1).padStart(2,'0'))+'</span><span class="lg-path-body"><b>'+esc(l.title)+'</b><span>'+esc(l.objective)+'</span><small>'+l.phrases.length+' 个词句 · '+l.questions.length+' 道练习'+(state.completed.has(l.id)?' · 本次已练习':'')+'</small></span><span aria-hidden="true" class="lg-chevron">›</span></button>').join('')+'</div>';
  }
  function study(){
   const l=state.lesson,c=COURSES[state.lang],num=c.lessons.indexOf(l)+1;
   const language=state.lang==='en'?'en':'ja';
   return '<div class="lg-title">'+action('path','‹ '+esc(c.name)+'课程','linkbtn')+'<p class="muted small">第 '+num+' / '+c.lessons.length+' 节</p><h1>'+esc(l.title)+'</h1><p class="muted">'+esc(l.objective)+'</p></div><section class="lg-tip"><b>学习要点</b><p>'+esc(l.tip)+'</p></section><section class="lg-phrase-grid">'+l.phrases.map((p,i)=>'<article class="card lg-phrase"><span class="lg-idx">'+String(i+1).padStart(2,'0')+'</span><div><b lang="'+language+'">'+esc(p.text)+'</b>'+(p.reading?'<div class="lg-reading">'+esc(p.reading)+'</div>':'')+'<p>'+esc(p.meaning)+'</p>'+(p.note?'<small class="muted">'+esc(p.note)+'</small>':'')+'</div></article>').join('')+'</section><div class="lg-actions">'+action('start','开始本节练习（'+l.questions.length+'题）','btn full')+'</div>';
  }
  function begin(items){
   state.run=items.slice();
   state.index=0;state.right=0;state.wrong=[];state.selected=null;state.revealed=false;
   state.roundOptions=state.run.map(question=>shuffle(question.options,opts.random||Math.random));
   state.screen='quiz';
  }
  function quiz(){
   const question=state.run[state.index],options=state.roundOptions[state.index],total=state.run.length;
   const list=options.map((v,i)=>{
    const correct=state.revealed&&v===question.answer,wrong=state.revealed&&v!==question.answer&&state.selected===i;
    const selected=state.selected===i;
    return '<button type="button" class="lg-option '+(correct?'lg-correct':wrong?'lg-wrong':selected?'lg-selected':'')+'" data-la="pick:'+i+'" aria-pressed="'+selected+'" '+(state.revealed?'disabled':'')+'><span class="lg-option-letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(v)+'</span>'+(correct?'<span class="lg-option-result">✓ 正确答案</span>':wrong?'<span class="lg-option-result">✕ 你的选择</span>':'')+'</button>'
   }).join('');
   const right=state.revealed&&options[state.selected]===question.answer;
   return '<div class="lg-quiz-head">'+action('study','‹ 词句讲解','linkbtn')+'<span class="badge">第 '+(state.index+1)+' / '+total+' 题</span></div><div class="bar lg-progress"><i style="width:'+Math.round((state.index+(state.revealed?1:0))/total*100)+'%"></i></div><article class="card lg-question"><p class="lg-kicker">单选 · '+esc(state.lesson.title)+'</p><h2>'+esc(question.prompt)+'</h2><div class="lg-options">'+list+'</div>'+(state.revealed?'<div class="lg-feedback '+(right?'lg-ok':'lg-error')+'" role="status" aria-live="polite"><b>'+(right?'答对了！':'再巩固一下')+'</b><p>'+esc(question.why)+'</p></div>':'')+'</article><div class="lg-actions">'+(state.revealed?action('next',state.index===total-1?'查看本轮结果 ›':'下一题 ›','btn full'):action('submit','检查答案','btn full',state.selected===null?'disabled':'') )+'</div>';
  }
  function result(){
   const c=COURSES[state.lang],i=c.lessons.indexOf(state.lesson),wrong=state.wrong.length;
   return '<div class="lg-title">'+action('path','‹ '+esc(c.name)+'课程','linkbtn')+'<h1>本轮练习完成</h1><p class="muted">'+esc(state.lesson.title)+'</p></div><section class="card lg-result"><span class="lg-result-icon" aria-hidden="true">'+(wrong===0?'✓':'↻')+'</span><h2>'+Math.round(state.right/state.run.length*100)+'% 正确</h2><p>答对 '+state.right+' / '+state.run.length+' 题'+(wrong?' · 待巩固 '+wrong+' 题':' · 本轮全部答对')+'</p>'+(wrong?action('retry','重练本轮错题（'+wrong+'）','btn full'):'')+'<div class="lg-actions">'+(i+1<c.lessons.length?action('lesson:'+(i+1),'下一节：'+esc(c.lessons[i+1].title),'btn outline full'):'')+action('path','返回课程目录','btn ghost full')+'</div></section><p class="muted small">本轮成绩仅在当前页面会话显示，不写入 CPA 或 ACCA，也不同步到其他设备。</p>';
  }
  function render(){
   const html={catalog:overview,path,study,quiz,result}[state.screen]();
   el.innerHTML='<div class="lg-page">'+html+'</div>';
   el.querySelectorAll('[data-la]').forEach(button=>button.addEventListener('click',()=>dispatch(button.dataset.la)));
  }
  function dispatch(cmd){
   const [act,key]=String(cmd).split(':');
   if(act==='back'&&typeof opts.onBack==='function')return opts.onBack();
   if(act==='acca'&&typeof opts.onAcca==='function')return opts.onAcca();
   if(act==='catalog'){state.screen='catalog';state.lang=null}
   else if(act==='lang'&&COURSES[key]){state.lang=key;state.screen='path'}
   else if(act==='path'&&state.lang)state.screen='path';
   else if(act==='lesson'&&state.lang&&/^\d+$/.test(key)&&COURSES[state.lang].lessons[+key]){state.lesson=COURSES[state.lang].lessons[+key];state.screen='study'}
   else if(act==='study'&&state.lesson)state.screen='study';
   else if(act==='start'&&state.lesson&&state.screen==='study')begin(state.lesson.questions);
   else if(act==='pick'&&state.screen==='quiz'&&!state.revealed&&/^\d+$/.test(key)&&state.roundOptions[state.index][+key]!==undefined)state.selected=+key;
   else if(act==='submit'&&state.screen==='quiz'&&!state.revealed&&state.selected!==null){
    const question=state.run[state.index],choice=state.roundOptions[state.index][state.selected];
    state.revealed=true;
    if(choice===question.answer)state.right++;else state.wrong.push(question);
   }else if(act==='next'&&state.screen==='quiz'&&state.revealed){
    if(state.index+1>=state.run.length){state.completed.add(state.lesson.id);state.screen='result'}
    else {state.index++;state.selected=null;state.revealed=false}
   }else if(act==='retry'&&state.screen==='result'&&state.wrong.length)begin(state.wrong);
   else return;
   render();
   if(!['pick','submit'].includes(act)&&typeof opts.onNavigate==='function')opts.onNavigate();
  }
  render();
  // Exposed for deterministic tests only; the page has no persistent dependency on this state.
  return {dispatch, refresh:render, snapshot:()=>({screen:state.screen,lang:state.lang,index:state.index,selected:state.selected,revealed:state.revealed,right:state.right,wrong:state.wrong.length,completed:[...state.completed]})};
 }
 return {COURSES,allCounts,shuffle,mount};
});

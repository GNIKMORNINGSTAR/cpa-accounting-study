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
 ja:{name:'日语',native:'日本語',level:'零基础 · N5方向',accent:'ja',description:'先学50音，再按词汇、语法、短句循序练习；有独立速查、听读、自测与23节入门课。',lessons:[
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
// Extended original Japanese foundation units (existing ja-01…ja-11 retained).
 COURSES.ja.lessons.push(
 lesson('ja-12','数字、时间与日期','能够辨认常用数字与时间问答。','日语数字遇到量词有时发生音变；四时读 よじ，七时读 しちじ，九时读 くじ。',[
 phrase('一、二、三、四、五','1、2、3、4、5','','いち、に、さん、よん、ご · ichi, ni, san, yon, go'),
 phrase('六、七、八、九、十','6、7、8、9、10','','ろく、なな、はち、きゅう、じゅう · roku, nana, hachi, kyū, jū'),
 phrase('今、何時ですか。','现在几点？','','いま、なんじですか · ima, nanji desu ka'),
 phrase('四時半です。','四点半。','四時读よじ，半读はん。','よじはんです · yoji han desu'),
 phrase('月曜日に働きます。','星期一工作。','','げつようびに はたらきます · getsuyōbi ni hatarakimasu')
 ],[
 q('四時的正确读音是？','よじ',['よんじ','しじ','よんとき'],'四点说 よじ，不说 よんじ。'),
 q('「今、何時ですか。」询问什么？','现在几点？',['今天星期几？','多少钱？','在哪里？'],'何時（なんじ）是询问时间。'),
 q('「八」的常用读音是？','はち',['なな','ろく','ご'],'八读はち。'),
 q('「月曜日」是？','星期一',['星期二','星期三','星期五'],'月曜日（げつようび）是星期一。')
 ]),
 lesson('ja-13','これ・それ・あれ：指示物品','理解说话双方距离与指示词。','これ靠近说话人；それ靠近听话人；あれ离双方都远。修饰名词要用この、その、あの。',[
 phrase('これは本です。','这是书。','','これは ほんです · kore wa hon desu'),
 phrase('それは何ですか。','那（你身边的）是什么？','','それは なんですか · sore wa nan desu ka'),
 phrase('あれは駅です。','那边是车站。','','あれは えきです · are wa eki desu'),
 phrase('この本は面白いです。','这本书很有趣。','','このほんは おもしろいです · kono hon wa omoshiroi desu'),
 phrase('どれですか。','是哪一个？','','どれですか · dore desu ka')
 ],[
 q('指着自己手上的东西，应使用哪个指示代词？','これ',['それ','あれ','どれ'],'靠近说话人为 これ。'),
 q('补全：___本は面白いです。（这本书）','この',['これ','ここ','どれ'],'修饰名词 本 需用 この。'),
 q('「あれは駅です。」指的是？','远处那个是车站。',['这里是车站。','那是我的书。','车站在哪里？'],'あれ 指离双方都远的物品。'),
 q('“哪一个？”应说？','どれですか。',['これです。','それです。','ここです。'],'どれ 用于询问物品。')
 ]),
 lesson('ja-14','形容词：い与な','理解形容词描述与修饰名词的区别。','い形容词直接修饰名词（高い店）；な形容词修饰名词加 な（静かな店）。作句末谓语通常都可接 です。',[
 phrase('この店は高いです。','这家店价格高。','','このみせは たかいです · kono mise wa takai desu'),
 phrase('安いコーヒー','便宜的咖啡','','やすいコーヒー · yasui kōhī'),
 phrase('この部屋は静かです。','这个房间很安静。','','このへやは しずかです · kono heya wa shizuka desu'),
 phrase('静かな場所','安静的地方','','しずかな ばしょ · shizuka na basho'),
 phrase('コーヒーはおいしいです。','咖啡很好喝。','','kōhī wa oishii desu')
 ],[
 q('“安静的房间”正确表达是？','静かな部屋',['静かい部屋','静かの部屋','静かです部屋'],'静か 是な形容词，修饰名词用 な。'),
 q('补全：安___コーヒー。','い',['な','の','で'],'安い 是い形容词，直接修饰名词。'),
 q('「おいしい」表示？','美味的',['安静的','高的','便宜的'],'おいしい 可用于食物或饮品。'),
 q('「この部屋は静かです。」的含义是？','这个房间很安静。',['这是我的房间。','这个房间很贵。','房间在哪里？'],'静か（しずか）是安静。')
 ]),
 lesson('ja-15','形容词否定与过去式','用礼貌形式描述“不是”和“以前是”。','い形容词：高い→高くない、高かった；な形容词：静か→静かではない、静かだった。い形容词的 いい 是例外：よくない、よかった。',[
 phrase('今日は暑くないです。','今天不热。','','きょうは あつくないです · kyō wa atsukunai desu'),
 phrase('昨日は暑かったです。','昨天很热。','','きのうは あつかったです · kinō wa atsukatta desu'),
 phrase('部屋は静かではありません。','房间不安静。','','へやは しずかではありません · heya wa shizuka de wa arimasen'),
 phrase('昨日は静かでした。','昨天很安静。','','きのうは しずかでした · kinō wa shizuka deshita'),
 phrase('よかったです。','很好；太好了。','いい 的过去形是 よかった。','yokatta desu')
 ],[
 q('「暑い」的否定形式是？','暑くない',['暑いない','暑かった','暑かない'],'去掉词尾い，加くない。'),
 q('“昨天很热”正确表达是？','昨日は暑かったです。',['昨日は暑くないです。','昨日は暑いです。','昨日は暑いでした。'],'い形容词过去为～かったです。'),
 q('「静か」的礼貌过去肯定为？','静かでした。',['静かかったです。','静かないです。','静かではありません。'],'な形容词需用 でした 表示过去肯定。'),
 q('「いい」的过去形式是？','よかった',['いかった','いいでした','よくない'],'いい 使用 よい 的词干变形。')
 ]),
 lesson('ja-16','あります・います：存在句','能够表达这里有物品或有人。','通常无生命物品用 あります，有生命且能活动的人、动物用 います。位置用 に，存在对象用 が。',[
 phrase('机の上に本があります。','桌子上有书。','','つくえのうえに ほんが あります · tsukue no ue ni hon ga arimasu'),
 phrase('部屋に猫がいます。','房间里有猫。','','へやに ねこが います · heya ni neko ga imasu'),
 phrase('銀行は駅の近くにあります。','银行在车站附近。','','ぎんこうは えきのちかくに あります · ginkō wa eki no chikaku ni arimasu'),
 phrase('友達は学校にいます。','朋友在学校。','','ともだちは がっこうに います · tomodachi wa gakkō ni imasu'),
 phrase('水はありますか。','有水吗？','','みずは ありますか · mizu wa arimasu ka')
 ],[
 q('房间里有猫，应使用？','猫がいます。',['猫があります。','猫をいます。','猫は飲みます。'],'动物通常使用 います 表示存在。'),
 q('补全：机の上___本があります。','に',['を','で','の'],'存在地点一般用 に。'),
 q('“桌子上面”正确表达是？','机の上',['机を上','机で上','机が上'],'の 连接位置名词，机の上。'),
 q('「水はありますか。」表示什么？','有水吗？',['在喝水吗？','水在哪里？','水要多少钱？'],'ありますか 询问物品存在。')
 ]),
 lesson('ja-17','动词分组与て形','掌握常见て形并理解用途。','五段动词按辞书形词尾变换：う・つ・る→って；む・ぶ・ぬ→んで；く→いて（行く→行って）；ぐ→いで；す→して。一段去る加て，する→して，来る→来て。',[
 phrase('書く → 書いて','写 → て形','','かく → かいて · kaku → kaite'),
 phrase('飲む → 飲んで','喝 → て形','','のむ → のんで · nomu → nonde'),
 phrase('買う → 買って','买 → て形','','かう → かって · kau → katte'),
 phrase('食べる → 食べて','吃 → て形','','たべる → たべて · taberu → tabete'),
 phrase('行く → 行って','去 → て形','特殊变化。','いく → いって · iku → itte'),
 phrase('する → して／来る → 来て','做／来 → て形','','suru → shite / kuru → kite')
 ],[
 q('「飲む」的て形是？','飲んで',['飲って','飲みて','飲いて'],'む结尾五段动词变为 んで。'),
 q('「行く」的て形是？','行って',['行いて','行きて','行んで'],'行く 是例外，变为 行って。'),
 q('「食べる」的て形是？','食べて',['食べって','食べんで','食べいて'],'一段动词去る加て。'),
 q('「書く」的て形是？','書いて',['書って','書んで','書きて'],'く结尾五段动词通常变为 いて。')
 ]),
 lesson('ja-18','てください・ています','能够提出请求及描述正在进行的动作。','动词て形＋ください 表示请做某事；て形＋います 可表示正在进行、持续状态或习惯，需结合语境。',[
 phrase('少し待ってください。','请稍等一下。','','すこし まってください · sukoshi matte kudasai'),
 phrase('もう一度言ってください。','请再说一遍。','','もういちど いってください · mō ichido itte kudasai'),
 phrase('今、日本語を勉強しています。','现在正在学日语。','','いま、にほんごを べんきょうしています · ima, nihongo o benkyō shiteimasu'),
 phrase('友達と話しています。','正在和朋友说话。','','ともだちと はなしています · tomodachi to hanashiteimasu'),
 phrase('IDを見せてください。','请出示证件。','','アイディーを みせてください · aidī o misete kudasai')
 ],[
 q('“请稍等一下”正确表达是？','少し待ってください。',['少し待ちますか。','少し待ちました。','少し待っていません。'],'待つ的て形是待って，加ください表示请求。'),
 q('补全：今、日本語を勉強___います。','して',['します','した','しない'],'して＋います 表示正在进行。'),
 q('「もう一度言ってください。」表示？','请再说一遍。',['请写下来。','请稍等。','请出示证件。'],'もう一度 表示再一次。'),
 q('「友達と話しています。」中 と 的作用？','表示一起做事的对象',['标记时间','标记动作直接对象','标记目的地'],'友達と 表示与朋友一起说话。')
 ]),
 lesson('ja-19','たい・好き：表达喜好与愿望','介绍想做什么、喜欢什么。','动词ます去掉ます＋たい（如飲みたい）；名词＋が好きです（表示喜欢）。喜欢和愿望是不同结构。',[
 phrase('日本に行きたいです。','我想去日本。','','にほんに いきたいです · nihon ni ikitai desu'),
 phrase('水を飲みたいです。','我想喝水。','','みずを のみたいです · mizu o nomitai desu'),
 phrase('コーヒーが好きです。','我喜欢咖啡。','','kōhī ga suki desu'),
 phrase('魚があまり好きではありません。','不太喜欢鱼。','','さかなが あまり すきではありません · sakana ga amari suki de wa arimasen'),
 phrase('何を食べたいですか。','想吃什么？','','なにを たべたいですか · nani o tabetai desu ka')
 ],[
 q('“我想喝水”应选？','水を飲みたいです。',['水を飲みました。','水がありません。','水を飲みません。'],'飲みます 去掉ます＋たい。'),
 q('补全：コーヒー___好きです。','が',['を','に','で'],'初级常用 Nが好きです。'),
 q('「日本に行きたいです。」意思是？','想去日本。',['去了日本。','不去日本。','想喝咖啡。'],'行きたい 是想去。'),
 q('「あまり好きではありません。」表示？','不太喜欢。',['特别喜欢。','正在买。','不知道。'],'あまり 与否定形式配合，表示“不太”。')
 ]),
 lesson('ja-20','许可与禁止：てもいい・てはいけない','在公共场所、店里礼貌询问规则。','て形＋もいいですか：可以……吗；て形＋はいけません：不可以……。注意 は 作为助词读 wa。',[
 phrase('ここで写真を撮ってもいいですか。','可以在这里拍照吗？','','ここで しゃしんを とってもいいですか · koko de shashin o totte mo ii desu ka'),
 phrase('ここで食べてもいいです。','可以在这里吃。','','ここで たべてもいいです · koko de tabete mo ii desu'),
 phrase('ここでたばこを吸ってはいけません。','这里不可以吸烟。','','ここで たばこを すってはいけません · koko de tabako o sutte wa ikemasen'),
 phrase('入ってもいいですか。','可以进去吗？','','はいってもいいですか · haitte mo ii desu ka'),
 phrase('触ってはいけません。','不可以触碰。','','さわってはいけません · sawatte wa ikemasen')
 ],[
 q('“可以进去吗？”正确表达是？','入ってもいいですか。',['入ってはいけません。','入りました。','入りません。'],'てもいいですか 用于询问许可。'),
 q('「触ってはいけません。」表示？','不可以触碰。',['可以触碰。','请触碰。','正在触碰。'],'てはいけません 表禁止。'),
 q('补全：写真を撮って___いいですか。','も',['は','を','が'],'许可结构是 ～てもいい。'),
 q('“在这里可以吃”是哪句？','ここで食べてもいいです。',['ここで食べてはいけません。','食べませんでした。','ここに食べます。'],'で 表动作场所，てもいい 表许可。')
 ]),
 lesson('ja-21','交通、地点与问路','用基础句式在旅行中询问路线。','ここ／そこ／あそこ／どこ 指地点。～まで 表终点；～から 表起点。に 可表示目的地，で 表交通方式。',[
 phrase('駅はどこですか。','车站在哪里？','','えきは どこですか · eki wa doko desu ka'),
 phrase('ここから駅まで歩きます。','从这里走到车站。','','ここから えきまで あるきます · koko kara eki made arukimasu'),
 phrase('電車で行きます。','坐电车去。','','でんしゃで いきます · densha de ikimasu'),
 phrase('右に曲がってください。','请右转。','','みぎに まがってください · migi ni magatte kudasai'),
 phrase('まっすぐ行ってください。','请直走。','','まっすぐ いってください · massugu itte kudasai')
 ],[
 q('「駅はどこですか。」在问什么？','车站在哪里？',['车站几点开放？','车票多少钱？','如何结账？'],'どこ 询问地点。'),
 q('补全：電車___行きます。','で',['に','を','が'],'で 表示交通方式。'),
 q('「右に曲がってください。」指示？','请右转。',['请左转。','请直走。','请停下。'],'右（みぎ）是右边。'),
 q('从这里到车站：ここ___駅まで。','から',['まで','で','の'],'から 表起点，まで 表终点。')
 ]),
 lesson('ja-22','から・そして・でも：连接句子','学习连接原因、顺承和转折，表达完整意思。','から 可以接在原因句后，表示因为；そして 连接顺序或并列；でも 常在句首表达转折。',[
 phrase('雨ですから、行きません。','因为下雨，所以不去。','','あめですから、いきません · ame desu kara, ikimasen'),
 phrase('勉強します。そして、寝ます。','学习。然后睡觉。','','べんきょうします。そして、ねます · benkyō shimasu. soshite, nemasu'),
 phrase('安いです。でも、おいしいです。','便宜，但是好喝。','','やすいです。でも、おいしいです · yasui desu. demo, oishii desu'),
 phrase('時間がありませんから、帰ります。','因为没有时间，所以回去。','','じかんがありませんから、かえります · jikan ga arimasen kara, kaerimasu'),
 phrase('日本語は難しいです。でも、好きです。','日语很难，但我喜欢。','','にほんごは むずかしいです。でも、すきです · nihongo wa muzukashii desu. demo, suki desu')
 ],[
 q('“但是”常用哪个句首连接词？','でも',['そして','まで','から'],'でも 表转折。'),
 q('补全：雨です___、行きません。','から',['まで','そして','を'],'句末 から 可以表示原因。'),
 q('「そして」常用于？','承接或并列',['表示否定','询问价格','表示物品位置'],'そして 表示然后或而且。'),
 q('「時間がありませんから、帰ります。」表示？','因为没时间，所以回去。',['因为下雨，所以回去。','我有很多时间。','我正去车站。'],'時間がありません 表示没有时间。')
 ]),
 lesson('ja-23','综合情景：旅行与咖啡店','把问候、地点、请求、价格和喜好连成完整对话。','真实对话不必逐字对应中文。先抓住场景目的，再用礼貌句型完成交流。',[
 phrase('すみません、駅はどこですか。','打扰一下，车站在哪里？','','sumimasen, eki wa doko desu ka'),
 phrase('右に曲がってください。','请右转。','','migi ni magatte kudasai'),
 phrase('こんにちは。コーヒーを一つください。','您好。请给我一杯咖啡。','','konnichiwa. kōhī o hitotsu kudasai'),
 phrase('砂糖は入れません。','不加糖。','','さとうは いれません · satō wa iremasen'),
 phrase('お会計をお願いします。','请结账。','','okaikei o onegaishimasu'),
 phrase('ありがとうございます。また来ます。','谢谢。我还会来。','','arigatō gozaimasu. mata kimasu')
 ],[
 q('问路前礼貌搭话，适合的词是？','すみません。',['さようなら。','おやすみなさい。','はい。'],'すみません 可用于引起注意。'),
 q('顾客希望买一杯咖啡，应该说？','コーヒーを一つください。',['コーヒーを飲みました。','これは駅です。','仕事に行きます。'],'～をください 适合点单请求。'),
 q('「砂糖は入れません。」表示？','不加糖。',['加很多糖。','不喝咖啡。','需要结账。'],'砂糖（さとう）指糖，入れません 表示不加。'),
 q('对方帮忙后表示感谢，应该说？','ありがとうございます。',['いくらですか。','何時ですか。','待ってください。'],'ありがとうございます 是礼貌的感谢表达。')
 ])
 );

/* MIT-licensed source data integrated locally; no SDK/runtime script or network requests.
 * Source: https://github.com/WaniKani/WanaKana/tree/63a00b5 (src/utils/kanaToRomajiMap.js)
 * Modern basic + voiced kana mapping subset; obsolete kana / transcription excluded.
The MIT License (MIT)

Copyright (c) 2013 WaniKani Community Github

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 */
 const JA_BASIC_MAP={"あ":"a","い":"i","う":"u","え":"e","お":"o","か":"ka","き":"ki","く":"ku","け":"ke","こ":"ko","さ":"sa","し":"shi","す":"su","せ":"se","そ":"so","た":"ta","ち":"chi","つ":"tsu","て":"te","と":"to","な":"na","に":"ni","ぬ":"nu","ね":"ne","の":"no","は":"ha","ひ":"hi","ふ":"fu","へ":"he","ほ":"ho","ま":"ma","み":"mi","む":"mu","め":"me","も":"mo","や":"ya","ゆ":"yu","よ":"yo","ら":"ra","り":"ri","る":"ru","れ":"re","ろ":"ro","わ":"wa","を":"wo","ん":"n","が":"ga","ぎ":"gi","ぐ":"gu","げ":"ge","ご":"go","ざ":"za","じ":"ji","ず":"zu","ぜ":"ze","ぞ":"zo","だ":"da","ぢ":"ji","づ":"zu","で":"de","ど":"do","ば":"ba","び":"bi","ぶ":"bu","べ":"be","ぼ":"bo","ぱ":"pa","ぴ":"pi","ぷ":"pu","ぺ":"pe","ぽ":"po"};
 /* Source: https://github.com/ilpoo/kana-chart/tree/16136cc (src/syllabary.ts)
  * Visual-confusion suggestions only, filtered to standard modern kana; not its code,
  * fonts, stroke assets, frequency data or external services.
MIT License

Copyright (c) 2016 https://github.com/ilpoo/

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

 */
 const JA_SIMILAR={"あ":{"h":["お"],"k":["ま","や"]},"い":{"h":["り"],"k":[]},"う":{"h":[],"k":["わ"]},"お":{"h":["あ"],"k":["ほ"]},"や":{"h":[],"k":["ま","あ"]},"ゆ":{"h":[],"k":["こ"]},"よ":{"h":["な","は","ほ","ば","ぼ"],"k":["ゆ","こ"]},"か":{"h":["が"],"k":["く","け","た","が"]},"き":{"h":["さ","ざ","ち","ぎ"],"k":["ぎ"]},"く":{"h":["ぐ"],"k":["か","け","た","ふ","わ"]},"け":{"h":["は","げ"],"k":["か","く","た","げ"]},"こ":{"h":["に","ご","た"],"k":["ゆ","ご"]},"が":{"h":["か"],"k":["か","ぐ","だ"]},"ぎ":{"h":["さ","ざ","ち","き"],"k":["き"]},"ぐ":{"h":["く"],"k":["く","げ","が","だ","ぶ"]},"げ":{"h":["ば","け"],"k":["け","ぐ"]},"ご":{"h":["に","こ","だ"],"k":["こ"]},"さ":{"h":["ざ","ち","き","ぎ"],"k":["ざ"]},"し":{"h":["じ"],"k":["じ","そ","つ","ん","の"]},"す":{"h":["ず"],"k":["ず","ぬ","ふ"]},"せ":{"h":["ぜ"],"k":["ぜ"]},"そ":{"h":["ぞ"],"k":["ぞ","し","つ","ん","の"]},"ざ":{"h":["さ","ち","き","ぎ"],"k":["さ"]},"じ":{"h":["し"],"k":["し","ぞ","つ"]},"ず":{"h":["す"],"k":["す"]},"ぜ":{"h":["せ"],"k":["せ"]},"ぞ":{"h":["そ"],"k":["そ"]},"た":{"h":["だ","こ","に"],"k":["だ","か","く","け","ぬ"]},"ち":{"h":["ぢ","さ","ざ","き","ぎ"],"k":[]},"つ":{"h":["づ"],"k":["し","じ","そ","ぞ","の"]},"て":{"h":["で"],"k":["で"]},"と":{"h":["ど"],"k":["ど"]},"だ":{"h":["た","ご","に"],"k":["た","が","ぐ"]},"ぢ":{"h":["ち"],"k":[]},"づ":{"h":["つ"],"k":[]},"で":{"h":["て"],"k":["て"]},"ど":{"h":["と"],"k":["と"]},"ん":{"h":[],"k":["そ","つ","し","の","め"]},"な":{"h":["は","ほ","ば","ぼ","ぱ"],"k":[]},"に":{"h":["こ","ご","た"],"k":[]},"ぬ":{"h":["ね","の","め"],"k":["た","ふ","を","す"]},"ね":{"h":["ぬ","れ","わ"],"k":[]},"の":{"h":["ぬ","め"],"k":["し","そ","つ","ん","め"]},"は":{"h":["ば","ぱ","な","ほ","ぼ"],"k":["ば","ぱ"]},"ひ":{"h":["び","ぴ"],"k":["び","ぴ"]},"ふ":{"h":["ぶ","ぷ"],"k":["ぶ","ぷ","を","わ","ら"]},"へ":{"h":["べ","ぺ"],"k":["べ","ぺ"]},"ほ":{"h":["ば","ぱ","な","は","ぼ"],"k":["ぼ","ぽ"]},"ば":{"h":["は","ぱ","な","ほ","ぼ"],"k":["は","ぱ"]},"び":{"h":["ひ","ぴ"],"k":["ひ","ぴ"]},"ぶ":{"h":["ふ","ぷ"],"k":["ふ","ぷ","ず","ぐ"]},"べ":{"h":["へ","ぺ"],"k":["へ","ぺ"]},"ぼ":{"h":["ほ","ぽ","な","は","ば"],"k":["ほ","ぽ"]},"ぱ":{"h":["は","ば","な","ほ","ぼ"],"k":["は","ば"]},"ぴ":{"h":["ひ","び"],"k":["ひ","び"]},"ぷ":{"h":["ふ","ぶ"],"k":["ふ","ぶ"]},"ぺ":{"h":["へ","べ"],"k":["へ","べ"]},"ぽ":{"h":["ほ","ぼ","な","は","ば"],"k":["ほ","ぼ"]},"ま":{"h":["な","は","ほ","ば","ぼ"],"k":["あ","や","む"]},"む":{"h":[],"k":["ま"]},"め":{"h":["の","ぬ"],"k":["そ","ん","の"]},"ら":{"h":["ち"],"k":["を","わ","ふ"]},"り":{"h":["い"],"k":[]},"る":{"h":["ろ"],"k":["れ"]},"れ":{"h":["ね","わ"],"k":["る"]},"ろ":{"h":["る"],"k":[]},"わ":{"h":["ね","れ"],"k":["う","を","ら","ふ"]},"を":{"h":[],"k":["ら","わ","ふ"]}};
 const toKata=h=>[...h].map(c=>c>='ぁ'&&c<='ゖ'?String.fromCodePoint(c.codePointAt(0)+0x60):c).join('');
 const JA_CHART_ROWS=[
 ['あ行','あいうえお'],['か行','かきくけこ'],['さ行','さしすせそ'],['た行','たちつてと'],['な行','なにぬねの'],['は行','はひふへほ'],['ま行','まみむめも'],['や行','や・ゆ・よ'],['ら行','らりるれろ'],['わ行','わ・・・を'],['拨音','ん・・・・']
 ];
 const JA_VOICED_ROWS=[['が行','がぎぐげご'],['ざ行','ざじずぜぞ'],['だ行','だぢづでど'],['ば行','ばびぶべぼ'],['ぱ行','ぱぴぷぺぽ']];
 const JA_YOON_BASE=[['き','ky'],['し','sh'],['ち','ch'],['に','ny'],['ひ','hy'],['み','my'],['り','ry'],['ぎ','gy'],['じ','j'],['び','by'],['ぴ','py']];
 const kanaEntry=(h,kind,r)=>({h,k:toKata(h),kind,r:r||JA_BASIC_MAP[h],hint:h==='を'?'を／ヲ 常用作助词，通常读 o，输入法通常键入 wo。':h==='は'?'作为助词时读 wa；假名本身读 ha。':h==='へ'?'作为方向助词时读 e；假名本身读 he。':h==='ぢ'?'现代日语通常与 じ 同音，输入区分 di。':h==='づ'?'现代日语通常与 ず 同音，输入区分 du。':h==='ん'?'独立占一个音拍；发音随邻音变化。':h==='し'?'Hepburn 罗马音 shi。':h==='ち'?'Hepburn 罗马音 chi。':h==='つ'?'Hepburn 罗马音 tsu，注意与小っ不同。':h==='ふ'?'Hepburn 罗马音 fu。':kind==='yoon'?'小ゃ／ゅ／ょ和前音组合，整体只占一拍。':''});
 const JA_KANA=[
  ...JA_CHART_ROWS.flatMap(([,chars])=>[...chars].filter(c=>c!=='・').map(c=>kanaEntry(c,'basic'))),
  ...JA_VOICED_ROWS.flatMap(([,chars])=>[...chars].map(c=>kanaEntry(c,'voiced'))),
  ...JA_YOON_BASE.flatMap(([base,r])=>['ゃ','ゅ','ょ'].map((small,i)=>kanaEntry(base+small,'yoon',r+['a','u','o'][i]))),
 ];
 const JA_KANA_BY_H=Object.fromEntries(JA_KANA.map(x=>[x.h,x]));
 // Ordinary sounds with no meaning change. Transcription aliases not used for grading.
 const kanaReading=e=>e.h==='を'?'o（输入 wo）':e.r;
 const JA_SOUND_RULES=[
 {title:'拨音 ん／ン',ex:'ほん（hon，书）',note:'单独占一拍；在元音或 y 前用 n’ 表示边界，例如 しんよう（shin’yō，信用）。'},
 {title:'促音 っ／ッ',ex:'きて（kite，来）⇄ きって（kitte，邮票）',note:'小っ占一拍，停顿后接下一个辅音，罗马音常用双辅音。不要把它读成大つ tsu。'},
 {title:'长音 ー、ああ、いい、うう等',ex:'おばさん（obasan，阿姨）⇄ おばあさん（obāsan，奶奶）',note:'长元音多持续一拍。平假名的长音可能以相邻元音写出，如 おお／おう、ええ／えい，需按具体单词记忆。片假名通常用长音符 ー，如 コーヒー（kōhī）。'},
 {title:'拗音 きゃ／キャ 等',ex:'きや（kiya，两个音拍）⇄ きゃ（kya，一个音拍）',note:'小ゃ、小ゅ、小ょ组成一个音拍，不单独读 ya、yu、yo。较少见的ぢゃ・ぢゅ・ぢょ通常和じゃ・じゅ・じょ同音，初学先认识常用33组。'},
 {title:'外来词常见扩展（了解即可）',ex:'ティ ti、ディ di、ファ fa、フィ fi、フェ fe、フォ fo、ウィ wi、ウェ we、ウォ wo、ヴ vu',note:'适应外文人名和外来词，不计入基础46音；先掌握基本表再学。'}
 ];

 // Original beginner word lists: readings are explicit; romanization derives from MIT mapping.
 const vocabGroup=(id,title,rows)=>({id,title,entries:rows.trim().split('\n').map(line=>{
  const [text,reading,meaning]=line.split('|');return {text,reading,meaning};
 })});
 const JA_VOCAB=[
 vocabGroup('people','人物与称呼',`
私|わたし|我
あなた|あなた|你
人|ひと|人
友達|ともだち|朋友
先生|せんせい|老师
学生|がくせい|学生
会社員|かいしゃいん|公司职员
家族|かぞく|家人
父|ちち|（自己的）爸爸
母|はは|（自己的）妈妈
兄|あに|（自己的）哥哥
姉|あね|（自己的）姐姐
子供|こども|孩子
男の人|おとこのひと|男子
女の人|おんなのひと|女子
`),
 vocabGroup('number','数字与数量',`
零|れい|零
一|いち|一
二|に|二
三|さん|三
四|よん|四
五|ご|五
六|ろく|六
七|なな|七
八|はち|八
九|きゅう|九
十|じゅう|十
百|ひゃく|百
千|せん|千
一つ|ひとつ|一个（通用计数）
二つ|ふたつ|两个（通用计数）
`),
 vocabGroup('time','日期与时间',`
今日|きょう|今天
昨日|きのう|昨天
明日|あした|明天
朝|あさ|早晨
昼|ひる|白天／中午
夜|よる|夜晚
今|いま|现在
時間|じかん|时间
毎日|まいにち|每天
週末|しゅうまつ|周末
月曜日|げつようび|星期一
火曜日|かようび|星期二
水曜日|すいようび|星期三
木曜日|もくようび|星期四
金曜日|きんようび|星期五
土曜日|どようび|星期六
日曜日|にちようび|星期日
`),
 vocabGroup('food','饮食与咖啡',`
水|みず|水
お茶|おちゃ|茶
コーヒー|コーヒー|咖啡
牛乳|ぎゅうにゅう|牛奶
砂糖|さとう|糖
パン|パン|面包
ご飯|ごはん|饭
肉|にく|肉
魚|さかな|鱼
卵|たまご|鸡蛋
野菜|やさい|蔬菜
果物|くだもの|水果
りんご|りんご|苹果
朝ご飯|あさごはん|早餐
晩ご飯|ばんごはん|晚餐
`),
 vocabGroup('place','地点与方向',`
家|いえ|家
学校|がっこう|学校
会社|かいしゃ|公司
店|みせ|店铺
駅|えき|车站
銀行|ぎんこう|银行
病院|びょういん|医院
空港|くうこう|机场
ホテル|ホテル|酒店
トイレ|トイレ|卫生间
右|みぎ|右边
左|ひだり|左边
前|まえ|前面
後ろ|うしろ|后面
近く|ちかく|附近
`),
 vocabGroup('transport','交通与旅行',`
電車|でんしゃ|电车
バス|バス|公交车
地下鉄|ちかてつ|地铁
タクシー|タクシー|出租车
自転車|じてんしゃ|自行车
車|くるま|汽车
飛行機|ひこうき|飞机
切符|きっぷ|车票
地図|ちず|地图
旅行|りょこう|旅行
入口|いりぐち|入口
出口|でぐち|出口
荷物|にもつ|行李
道|みち|道路
乗り場|のりば|乘车处
`),
 vocabGroup('verbs','日常动词（辞书形）',`
行く|いく|去
来る|くる|来
帰る|かえる|返回
食べる|たべる|吃
飲む|のむ|喝
見る|みる|看
聞く|きく|听／询问
話す|はなす|说话
読む|よむ|读
書く|かく|写
買う|かう|买
使う|つかう|使用
起きる|おきる|起床
寝る|ねる|睡
勉強する|べんきょうする|学习
働く|はたらく|工作
`),
 vocabGroup('adj','常用形容词',`
大きい|おおきい|大的
小さい|ちいさい|小的
高い|たかい|高的／贵的
安い|やすい|便宜的
新しい|あたらしい|新的
古い|ふるい|旧的
おいしい|おいしい|美味的
暑い|あつい|炎热的（天气）
寒い|さむい|寒冷的（天气）
熱い|あつい|烫的（物体）
冷たい|つめたい|冰凉的
難しい|むずかしい|困难的
易しい|やさしい|容易的
静か|しずか|安静的（な）
便利|べんり|方便的（な）
元気|げんき|有精神的（な）
`),
 vocabGroup('objects','生活与学习物品',`
本|ほん|书
辞書|じしょ|词典
ノート|ノート|笔记本
鉛筆|えんぴつ|铅笔
机|つくえ|桌子
椅子|いす|椅子
部屋|へや|房间
窓|まど|窗户
傘|かさ|伞
電話|でんわ|电话
携帯電話|けいたいでんわ|手机
時計|とけい|钟表
鞄|かばん|包
鍵|かぎ|钥匙
写真|しゃしん|照片
`),
 vocabGroup('shopping','购物、付款与店铺',`
値段|ねだん|价格
お金|おかね|钱
円|えん|日元
現金|げんきん|现金
カード|カード|卡
会計|かいけい|会计／结账（按语境）
店員|てんいん|店员
客|きゃく|顾客
商品|しょうひん|商品
注文|ちゅうもん|订单
レシート|レシート|购物小票
袋|ふくろ|袋子
色|いろ|颜色
サイズ|サイズ|尺寸
財布|さいふ|钱包
`),
 vocabGroup('daily','日常抽象名词',`
名前|なまえ|名字
日本|にほん|日本
中国|ちゅうごく|中国
日本語|にほんご|日语
英語|えいご|英语
仕事|しごと|工作
勉強|べんきょう|学习
趣味|しゅみ|爱好
音楽|おんがく|音乐
映画|えいが|电影
天気|てんき|天气
雨|あめ|雨
雪|ゆき|雪
問題|もんだい|问题／题目
答え|こたえ|答案
`),
 vocabGroup('accounting','财经与咖啡店（兴趣拓展）',`
売上|うりあげ|销售额
利益|りえき|利润
原価|げんか|成本（产品等原价）
費用|ひよう|费用
現金|げんきん|现金
資産|しさん|资产
負債|ふさい|负债
在庫|ざいこ|库存
帳簿|ちょうぼ|账簿
領収書|りょうしゅうしょ|收据
コーヒー豆|コーヒーまめ|咖啡豆
焙煎|ばいせん|烘焙
豆|まめ|豆
牛乳|ぎゅうにゅう|牛奶
氷|こおり|冰
`)
 ];
 const toHira=text=>[...text].map(c=>c>='ァ'&&c<='ヶ'?String.fromCodePoint(c.codePointAt(0)-0x60):c).join('');
 // Display-only romanization for explicit kana word readings. Uses modern WanaKana-derived mappings.
 function romanizeKana(text){
  const h=toHira(text),out=[];let double=false;
  for(let i=0;i<h.length;i++){
   const c=h[i];
   if(c==='っ'){double=true;continue}
   if(c==='ー'){const prev=out.at(-1)||'';const v=prev.match(/[aeiou]$/)?.[0];out.push(v||'ー');continue}
   let token=JA_KANA_BY_H[h.slice(i,i+2)]?.r;
   if(token)i++;else token=JA_BASIC_MAP[c]||c;
   if(c==='ん'&&/[あいうえおやゆよ]/.test(h[i+1]||''))token="n'";
   if(double){token=(token.startsWith('ch')?'t':token[0])+token;double=false}
   out.push(token);
  }
  return out.join('');
 }
 const JA_GRAMMAR=[
 ['ja-08','名词句','A は B です／ですか／ではありません'],
 ['ja-09','对象・目的地・场所','NをV／Nに行く／NでV'],
 ['ja-11','礼貌动词四形','ます／ません／ました／ませんでした'],
 ['ja-13','指示代词','これ／それ／あれ／どれ；この＋名词'],
 ['ja-14','形容词','い形容词＋名词／な形容词＋な＋名词'],
 ['ja-15','形容词否定和过去','～くない／～かった／～ではありません／～でした'],
 ['ja-16','存在句','場所にNがあります／人や动物がいます'],
 ['ja-17','动词て形','五段变音／一段去る＋て／特殊动词'],
 ['ja-18','请求・进行','～てください／～ています'],
 ['ja-19','愿望与喜好','动词ます词干＋たい／Nが好きです'],
 ['ja-20','许可与禁止','～てもいいですか／～てはいけません'],
 ['ja-21','移动・范围','～から／～まで／交通手段で'],
 ['ja-22','原因、并列和转折','～から／そして／でも']
 ];
 // Scene-based short-sentence library uses the same previously authored course examples.
 const JA_PHRASE_GROUPS=[
 ['greeting','寒暄与礼貌','ja-07'],['intro','自我介绍','ja-08'],['daily','日常动作','ja-09'],['shopping','点单与购物','ja-10'],['time','时间与安排','ja-12'],['places','描述位置','ja-16'],['request','常用请求','ja-18'],['wish','愿望和喜好','ja-19'],['rules','询问许可','ja-20'],['travel','出行问路','ja-21'],['conversation','完整场景','ja-23']
 ].map(([id,title,lessonId])=>({id,title,entries:COURSES.ja.lessons.find(l=>l.id===lessonId).phrases}));


 // Original level samples; labels indicate study direction, not complete exam coverage.
 const sample=(id,title,objective,tip,items,checks)=>lesson(id,title,objective,tip,
  items.map(([text,meaning,reading='',note=''])=>phrase(text,meaning,note,reading)),
  checks.map(([prompt,answer,a,b,c,why])=>q(prompt,answer,[a,b,c],why)));
 const add=(lang,lessons)=>COURSES[lang].lessons.push(...lessons);
 add('en',[
 sample('en-09','计划与约时间','表达将来的安排与改期。','be going to 表示计划；现在进行时也可表示已经约好的安排。',[
 ['I’m going to visit the museum.','我打算去博物馆。'],['Are you free on Friday?','周五有空吗？'],['Shall we meet at six?','我们六点见好吗？'],['Could we move it to Monday?','可以改到周一吗？'],['I’m meeting a friend tomorrow.','我明天约了朋友。']
 ],[
 ['已有计划：I am ___ visit the museum.','going to','go to','gone','going','be going to + 动词原形。'],
 ['改约星期一？','Could we move it to Monday?','I left on Monday.','I’m not Monday.','Where is Monday?','move it to 指改约到。'],
 ['free 在 Are you free? 中意为？','有空的','免费的东西','自由地','取消的','此处询问是否有时间。'],
 ['Shall we meet at six? 表示？','提议六点见面','已经六点','拒绝见面','询问价格','Shall we 用于提出共同建议。']
 ]),
 sample('en-10','职场邮件与任务确认','写简洁、明确的工作邮件。','说明任务、期限、所需回复；by 表示最迟截止时间。',[
 ['Could you confirm receipt of the invoice?','请确认已收到发票。'],['Please send the revised file by noon.','请中午前发修订文件。'],['I have attached the report.','我已附上报告。'],['We need to reconcile these figures.','我们需要核对这些数字。'],['Let me know if anything is unclear.','有不清楚的地方请告诉我。']
 ],[
 ['by noon 的含义？','最迟中午','从中午开始','中午以后','持续到晚上','by 指截止期限。'],
 ['确认收到发票用哪个名词？','receipt','recipe','reviewer','return','receipt 此处指收到。'],
 ['reconcile these figures 意为？','核对这些数字','删掉所有数字','估计价格','发送邮件','reconcile 在财务中常指勾稽核对。'],
 ['附件已发送的表达？','I have attached the report.','I will report attached.','I attach yesterday.','The report has attach.','现在完成时 have attached。']
 ]),
 sample('en-11','商务沟通：处理差异','解释差异、提出解决方案。','用 apparently / may 表示尚未确认；避免把推测写成已证实事实。',[
 ['There appears to be a discrepancy.','似乎存在差异。'],['The payment may have been delayed.','付款可能延迟了。'],['Could we review the supporting documents?','能否检查支持文件？'],['We will investigate the cause.','我们将调查原因。'],['I suggest we agree on a deadline.','我建议确定截止时间。']
 ],[
 ['discrepancy 指？','差异','折扣','利润','税款','discrepancy 指不一致。'],
 ['谨慎表达尚未确认的原因？','The payment may have been delayed.','The payment definitely failed.','The payment never existed.','You caused the delay.','may have + 过去分词表过去的可能性。'],
 ['supporting documents 是？','支持性文件','社交资料','促销广告','快递单号','可作为业务、审计依据的文件。'],
 ['suggest we agree on a deadline 是？','建议确定截止时间','拒绝工作','要求马上付款','已经完成任务','suggest 后可接从句。']
 ]),
 sample('en-12','词汇进阶：对比与推断','运用连接词表达逻辑。','although 表让步，therefore 表结果，whereas 表对比。',[
 ['Although it was late, we kept working.','虽然很晚，我们仍在工作。'],['Sales fell; therefore, we revised the plan.','销售下降，因此我们修订计划。'],['Revenue rose, whereas cash flow fell.','收入上升，而现金流下降。'],['The evidence suggests a different explanation.','证据指向另一种解释。'],['The result is consistent with the forecast.','结果与预测一致。']
 ],[
 ['让步连词？','although','therefore','because','after','although 意为虽然。'],
 ['whereas 表达？','对比','结果','时间先后','目的','whereas 并列两个不同情况。'],
 ['consistent with 意为？','与……一致','阻止……','和……无关','由……出售','consistent with 表一致。'],
 ['哪个表达推断而非结论？','The evidence suggests a different explanation.','I proved every cause.','No other explanation exists.','It must be false.','suggests 表示证据提示。']
 ]),
 sample('en-13','英文歌曲主题：情绪与意象','理解谈论歌曲情绪的常用词汇。','以下为原创英文语言例句，不是歌词，也不播放歌曲。用形容词描述听感，用名词描述歌曲主题。',[
 ['nostalgic','怀旧的'],['uplifting','令人振奋的'],['melancholy','忧郁的'],['The melody creates a calm mood.','旋律营造平静的氛围。'],['The song explores the feeling of belonging.','这首歌探讨归属感。']
 ],[
 ['表示怀旧的词？','nostalgic','noisy','borrowed','urgent','nostalgic 表对过往的怀念。'],
 ['uplifting 表示？','令人振奋','令人困惑','很危险','不相关','uplifting 描述积极的情绪体验。'],
 ['belonging 指？','归属感','运输','计量','预订','a sense of belonging 是归属感。'],
 ['描述歌曲旋律的名词？','melody','receipt','deadline','invoice','melody 指旋律。']
 ]),
 sample('en-14','英文歌曲主题：结构与评价','用英语交流自己对一首作品的观感。','verse 指主歌段落；chorus 指反复出现的副歌段落；这些词仅作音乐语言教育，不包含具体歌曲内容。',[
 ['verse','主歌段落'],['chorus','副歌'],['rhythm','节奏'],['I enjoy the contrast between the verse and the chorus.','我喜欢主歌与副歌的对比。'],['The arrangement feels spacious.','编曲给人宽广的感觉。']
 ],[
 ['chorus 常指？','副歌','开票','电影字幕','结账','chorus 是歌曲反复的部分。'],
 ['rhythm 是？','节奏','歌词本','画框','演出地点','rhythm 指时间组织的节奏。'],
 ['arrangement 在音乐语境指？','编曲','付款条款','预订记录','距离','arrangement 描述音乐组织和配器。'],
 ['contrast between A and B 是？','A与B的对比','两者的相同价格','只存在A','取消B','between 在此用于对比两个对象。']
 ])
 ]);
 add('ja',[
 sample('ja-n4-01','普通形与过去否定','区分口语普通形和敬体。','五段动词普通否定变あ段＋ない；一段去る＋ない；する→しない，来る→来ない。',[
 ['図書館へ行く。','去图书馆。','としょかんへいく。'],['昨日は行かなかった。','昨天没去。','きのうはいかなかった。'],['まだ食べていない。','还没吃。','まだたべていない。'],['今日は休む。','今天休息。','きょうはやすむ。'],['明日は来ない。','明天不来。','あしたはこない。']
 ],[
 ['行く的否定普通形？','行かない','行きない','行くない','行ったない','五段动词く变か。'],
 ['食べる的普通过去式？','食べた','食べった','食べるた','食べないた','一段动词去る＋た。'],
 ['来る的普通否定？','来ない（こない）','来ない（きない）','来るない','来たない','来る为不规则动词。'],
 ['まだ食べていない 的含义？','还没吃','经常吃','已经吃完','不要吃','まだ＋否定表尚未。']
 ]),
 sample('ja-n4-02','经验、义务与条件','表达经历、必要性和条件。','～たことがある 表经历；～なければならない 表必须；～たら 可表条件。',[
 ['京都へ行ったことがあります。','去过京都。','きょうとへいったことがあります。'],['薬を飲まなければなりません。','必须吃药。','くすりをのまなければなりません。'],['時間があったら、映画を見ます。','有时间的话就看电影。','じかんがあったら、えいがをみます。'],['雨が降ったら、家にいます。','下雨就待家里。','あめがふったら、いえにいます。'],['一度も乗ったことがありません。','一次也没坐过。','いちどものったことがありません。']
 ],[
 ['表达经历选择？','～たことがある','～てください','～ながら','～たい','过去形＋ことがある。'],
 ['必须吃药？','薬を飲まなければなりません。','薬を飲みません。','薬がありません。','薬を飲んだことがあります。','～なければならない 表义务。'],
 ['雨が降ったら 的作用？','下雨的话','昨天的雨','下雨中','雨的名称','～たら 表条件。'],
 ['一度も＋否定 表示？','一次也没有','每次都','只一次','每周一次','も配否定强调全无。']
 ]),
 sample('ja-n3-01','推测与证据','区分样态、传闻与推测。','动词ます词干＋そうだ 表看起来即将；普通形＋そうだ 表传闻；～らしい可表基于信息的推断。',[
 ['雨が降りそうです。','看起来要下雨。','あめがふりそうです。'],['明日は雨が降るそうです。','听说明天下雨。','あしたはあめがふるそうです。'],['彼は忙しいらしいです。','据说他很忙。','かれはいそがしいらしいです。'],['このケーキはおいしそうです。','蛋糕看起来很好吃。','このケーキはおいしそうです。'],['電車が遅れているようです。','电车似乎晚点了。','でんしゃがおくれているようです。']
 ],[
 ['看天色判断即将下雨？','雨が降りそうです。','雨が降るそうです。','雨が降ったことです。','雨が降ってください。','降り＋そう表样态。'],
 ['听天气预报说下雨？','雨が降るそうです。','雨が降りたいです。','雨を降ります。','雨が降らせます。','普通形＋そう表传闻。'],
 ['おいしい＋样态そう？','おいしそう','おいしいそう（样态）','おいしくそう','おいしなそう','い形容词去い＋そう。'],
 ['～ようです 在此类句子表示？','似乎如此','必须如此','明确命令','禁止行为','基于迹象作推断。']
 ]),
 sample('ja-n3-02','原因与逆接','区分原因、逆接和预期落差。','～ので 表原因；～のに 表与预期不符；～ても 表即使。',[
 ['電車が遅れたので、遅刻しました。','电车晚点，所以迟到了。','でんしゃがおくれたので、ちこくしました。'],['勉強したのに、合格できませんでした。','明明学了却没通过。','べんきょうしたのに、ごうかくできませんでした。'],['雨が降っても、出かけます。','即便下雨也出门。','あめがふっても、でかけます。'],['忙しいので、また明日。','因为很忙，明天再说。','いそがしいので、またあした。'],['約束したのに、彼は来ませんでした。','明明约好了，他却没来。','やくそくしたのに、かれはきませんでした。']
 ],[
 ['明明做了却…… 用？','のに','ので','まで','ながら','のに 表预期落差。'],
 ['即使下雨也出门？','雨が降っても、出かけます。','雨が降るまで、出かけます。','雨が降るので、出かけません。','雨が降ったそうです。','て形＋も 表让步条件。'],
 ['遅刻しました 是？','迟到了','提前到','已取消','下班','遅刻する 表迟到。'],
 ['表示原因连接词？','ので','のに','ても','ほど','ので 连接原因与结果。']
 ]),
 sample('ja-n2-01','限定与例外','阅读书面限定表达。','～に限らず 表不限于；～とは限らない 表不一定；～に限って 常表示特定情况。',[
 ['学生に限らず、誰でも参加できます。','不限学生，任何人都可参加。','がくせいにかぎらず、だれでもさんかできます。'],['安いからといって、悪いとは限りません。','不能因为便宜就断定不好。','やすいからといって、わるいとはかぎりません。'],['今日に限って、電車が遅れました。','偏偏今天电车晚点。','きょうにかぎって、でんしゃがおくれました。'],['国内に限らず、海外にも販売します。','不仅国内，也向海外销售。','こくないにかぎらず、かいがいにもはんばいします。'],['全員が納得するとは限りません。','不一定所有人都认同。','ぜんいんがなっとくするとはかぎりません。']
 ],[
 ['不限于学生？','学生に限らず','学生に限って','学生とは限らない','学生に対して','に限らず 表不限。'],
 ['～とは限らない 的含义？','不一定','必然','只有','尚未','否定必然性。'],
 ['今日に限って 本句含义？','偏偏今天','从今天开始','直到今天','今天也一样','在此强调特殊情况。'],
 ['納得 是？','理解并接受','搬家','停车','登记','納得 表认可和理解。']
 ]),
 sample('ja-n2-02','书面论证的转折','识别复杂语义和合理让步。','～わけではない 表并非；～ものの 表虽……却；～にしては 表相对预期。',[
 ['嫌いなわけではありません。','并不是讨厌。','きらいなわけではありません。'],['契約したものの、作業は始まっていません。','虽签了约，但尚未开工。','けいやくしたものの、さぎょうははじまっていません。'],['初めてにしては上手です。','作为第一次来说很不错。','はじめてにしてはじょうずです。'],['全て理解したわけではありません。','并非全部理解。','すべてりかいしたわけではありません。'],['調べたものの、原因は分かりませんでした。','虽调查了，却未找出原因。','しらべたものの、げんいんはわかりませんでした。']
 ],[
 ['并非全部理解？','全て理解したわけではない。','全て理解するべきだ。','全て理解したに違いない。','全て理解してほしい。','わけではない 部分否定。'],
 ['连接已签约但未开工？','ものの','に限らず','以来','につれて','ものの 表让步逆接。'],
 ['初めてにしては 表示？','以第一次来说','从第一次反复','第一次之前','第一次之后','参照条件后做超预期判断。'],
 ['原因は分からなかった 表示？','没有弄清原因','确认所有原因','取消原因','制造原因','分かる 的过去否定。']
 ]),
 sample('ja-n1-01','严谨论证：限制与反驳','理解正式书面语的立场。','～にほかならない 表正是；～までもない 表没必要；～をもって 表以……作为（正式）。',[
 ['これは努力の成果にほかなりません。','这正是努力的成果。','これはどりょくのせいかにほかなりません。'],['言うまでもなく、安全が最優先です。','不言而喻，安全最优先。','いうまでもなく、あんぜんがさいゆうせんです。'],['本日をもって受付を終了します。','截至今日结束受理。','ほんじつをもってうけつけをしゅうりょうします。'],['議論するまでもありません。','没有必要再讨论。','ぎろんするまでもありません。'],['失敗は準備不足にほかならない。','失败正是准备不足所致。','しっぱいはじゅんびぶそくにほかならない。']
 ],[
 ['正是……而非其他？','にほかならない','にすぎない','にかかわらず','に反して','にほかならない 强调本质。'],
 ['言うまでもなく 表示？','不言而喻','不许说','一直说','反复说明','没有必要特意说明。'],
 ['本日をもって 在句中？','截至今日','从昨天开始','每一天','除了今天','正式的期限表达。'],
 ['議論するまでもない 意为？','无须讨论','必须讨论','开始讨论','讨论结束后','～までもない 表无须。']
 ]),
 sample('ja-n1-02','政策文件的条件与风险','理解正式条件、必要性和风险评价。','～を踏まえて 表以……为基础；～なくしては 表没有……就不能；～にかねない 表不良结果的可能性。',[
 ['調査結果を踏まえて、計画を修正する。','根据调查结果修订计划。','ちょうさけっかをふまえて、けいかくをしゅうせいする。'],['信頼なくしては協力は続かない。','没有信任，合作无法持续。','しんらいなくしてはきょうりょくはつづかない。'],['放置すれば、問題が拡大しかねない。','若置之不理，问题可能扩大。','ほうちすれば、もんだいがかくだいしかねない。'],['現状を踏まえた判断が必要だ。','需要以现状为基础作判断。','げんじょうをふまえたはんだんがひつようだ。'],['説明不足は誤解を招きかねない。','说明不足可能引起误解。','せつめいぶそくはごかいをまねきかねない。']
 ],[
 ['基于调查结果？','調査結果を踏まえて','調査結果に限って','調査結果を除いて','調査結果に反して','踏まえる 表基于考虑。'],
 ['没有信任就无法合作？','信頼なくしては協力は続かない。','信頼にかかわらず協力できる。','信頼にすぎない。','信頼に限らず続く。','なくしては 强调必要条件。'],
 ['～かねない 常用于？','担心不良结果','表示愿望','确认绝对事实','表达礼貌感谢','～かねない 表可能产生不利后果。'],
 ['放置すれば 的语义？','若置之不理','已经全部解决','正在说明','立即开始','すれば 是条件形。']
 ])
 ]);

 COURSES.de={name:'德语',native:'Deutsch',level:'A1–C2 · 分级样课',accent:'de',description:'从问候、日常句型和名词性别开始，再按 CEFR 方向学习复杂语法与表达。',lessons:[]};
 add('de',[
 sample('de-a1-01','问候与自我介绍','介绍姓名、国籍及礼貌问候。','德语陈述句中变位动词通常居第二位置。ich 后 heißen 变 heiße；Sie 是正式称呼。',[
 ['Guten Morgen!','早上好！'],['Ich heiße King.','我叫 King。'],['Ich komme aus China.','我来自中国。'],['Wie heißen Sie?','您叫什么名字？'],['Auf Wiedersehen!','再见！']
 ],[
 ['正式询问姓名？','Wie heißen Sie?','Wo wohnen Sie?','Wie spät ist es?','Guten Abend!','heißen 表叫作。'],
 ['Ich ___ aus China.','komme','kommen','kommst','kommt','ich 后 kommen 变 komme。'],
 ['Guten Morgen! 意为？','早上好','晚上好','谢谢','再见','Morgen 指早晨。'],
 ['正式第二人称代词？','Sie','du','ich','wir','Sie 正式称呼，S大写。']
 ]),
 sample('de-a1-02','名词与冠词','认识 der/die/das 以及不定冠词。','德语名词有阳阴中三种语法性，名词首字母大写。先把词连同冠词一起记忆。',[
 ['der Tisch','桌子'],['die Tasse','杯子'],['das Buch','书'],['ein Kaffee','一杯咖啡'],['eine Rechnung','一张账单']
 ],[
 ['Buch 的定冠词？','das','der','die','den','das Buch 为中性主格。'],
 ['Tasse 的不定冠词（主格）？','eine','ein','einen','einem','die Tasse 阴性，主格 eine。'],
 ['哪个词需要首字母大写？','Rechnung','heute','klein','trinken','名词首字母大写。'],
 ['der Tisch 指？','桌子','门','笔','窗户','Tisch 为桌子。']
 ]),
 sample('de-a1-03','动词与普通句型','对现在时进行变位，描述日常行为。','常规动词 machen：ich mache, du machst, er macht, wir machen；sein 不规则。',[
 ['Ich lerne Deutsch.','我学德语。'],['Du arbeitest heute.','你今天工作。'],['Er ist müde.','他累了。'],['Wir trinken Wasser.','我们喝水。'],['Heute lerne ich Deutsch.','今天我学德语。']
 ],[
 ['Wir ___ Wasser.','trinken','trinkt','trinke','trinkst','wir 后常规变位等于原形。'],
 ['Er ___ müde.','ist','bin','sind','bist','sein 第三人称单数 ist。'],
 ['今天我学德语的正确词序？','Heute lerne ich Deutsch.','Heute ich lerne Deutsch.','Heute Deutsch ich lerne.','Heute lernen ich Deutsch.','陈述句变位动词居第二。'],
 ['Du ___ heute.','arbeitest','arbeiten','arbeitet','arbeite','arbeiten 的 du 形为 arbeitest。']
 ]),
 sample('de-a1-04','购物点单与价格','询问价格和礼貌点单。','möchten 表礼貌愿望；阳性宾格不定冠词 ein→einen。',[
 ['Ich möchte einen Kaffee.','我想要一杯咖啡。'],['Was kostet das?','这个多少钱？'],['Die Rechnung, bitte.','请结账。'],['Kann ich mit Karte zahlen?','可以刷卡吗？'],['Das kostet fünf Euro.','这要五欧元。']
 ],[
 ['一杯咖啡（宾格）？','einen Kaffee','ein Kaffee','eine Kaffee','einem Kaffee','Kaffee 为阳性，宾格 einen。'],
 ['Was kostet das? 是？','这个多少钱','你叫什么','几点了','在哪里买的','kosten 表价格。'],
 ['请结账？','Die Rechnung, bitte.','Guten Morgen!','Wo ist der Bahnhof?','Ich heiße Anna.','Rechnung 为账单。'],
 ['fünf 表多少？','5','4','15','50','fünf 是 5。']
 ]),
 sample('de-a1-05','时间与地点','询问时间和辨认方向。','wo 问静态位置；wohin 问去向；um 用于钟点。',[
 ['Wo ist der Bahnhof?','火车站在哪里？'],['Wohin gehen Sie?','您要去哪里？'],['Es ist acht Uhr.','现在八点。'],['Wir treffen uns um neun Uhr.','我们九点见。'],['Gehen Sie geradeaus.','请直走。']
 ],[
 ['询问位置？','Wo ist der Bahnhof?','Was kostet das?','Wann ist gestern?','Wie alt ist das?','Wo 表在哪里。'],
 ['去向疑问词？','wohin','wo','wer','wie viel','wohin 表去哪里。'],
 ['约九点：___ neun Uhr.','um','aus','durch','für','um 用于钟点。'],
 ['geradeaus 是？','直走','向左','关门','慢慢地','geradeaus 指笔直前进。']
 ]),
 sample('de-a1-06','否定与家庭日常','描述有无、喜好和家庭成员。','kein 否定无定名词；nicht 否定动词、形容词或特定成分。',[
 ['Ich habe keine Zeit.','我没有时间。'],['Ich trinke keinen Kaffee.','我不喝咖啡。'],['Meine Mutter wohnt in China.','我母亲住在中国。'],['Das ist nicht teuer.','这不贵。'],['Ich mag Musik.','我喜欢音乐。']
 ],[
 ['Ich habe ___ Zeit.','keine','kein','keinen','nicht eine','Zeit 阴性宾格用 keine。'],
 ['Das ist ___ teuer.','nicht','kein','keine','keinen','形容词用 nicht 否定。'],
 ['Ich trinke ___ Kaffee.','keinen','keine','kein','keinem','Kaffee 阳性宾格，keinen。'],
 ['Ich mag Musik. 意为？','我喜欢音乐','我听不到音乐','我制作音乐','我正在买书','mögen 表喜欢。']
 ]),
 sample('de-a2-01','完成时与可分动词','讲述已发生的日常事件。','口语过去事件常用 Perfekt：haben/sein＋过去分词；可分前缀动词过去分词常把 ge 放在前缀和词干之间。',[
 ['Ich habe gestern gearbeitet.','我昨天工作了。'],['Wir sind nach Berlin gefahren.','我们去了柏林。'],['Sie hat um sieben Uhr angerufen.','她七点打了电话。'],['Ich stehe um sechs Uhr auf.','我六点起床。'],['Er hat das Fenster geöffnet.','他打开了窗户。']
 ],[
 ['fahren 的此处完成时助动词？','sein','haben','werden','dürfen','表示方向性位移，通常用 sein。'],
 ['anrufen 过去分词？','angerufen','geanrufen','anruft','anrufte','可分前缀 an＋ge＋rufen。'],
 ['Ich ___ gestern gearbeitet.','habe','bin','werde','ist','arbeiten 完成时用 haben。'],
 ['起床的可分动词？','aufstehen','verstehen','besuchen','bezahlen','aufstehen 前缀可分。']
 ]),
 sample('de-a2-02','情态动词与邀请','安排聚会、提出请求和表达能力。','情态动词变位居第二，主要动词原形放句末。',[
 ['Kannst du morgen kommen?','你明天能来吗？'],['Wir müssen früh aufstehen.','我们必须早起。'],['Darf ich hier sitzen?','我可以坐这儿吗？'],['Ich möchte dich einladen.','我想邀请你。'],['Du sollst den Arzt anrufen.','你应该联系医生。']
 ],[
 ['Kannst du morgen ___?','kommen','kommst','gekommen','kommt','情态动词后动词原形放句末。'],
 ['表示许可？','Darf ich hier sitzen?','Ich muss hier sitzen.','Ich bin hier.','Ich mag sitzen.','dürfen 表获准。'],
 ['müssen 表？','必须','喜欢','可能','过去','müssen 表必要。'],
 ['einladen 是？','邀请','付款','复习','购物','einladen 指邀请。']
 ]),
 sample('de-b1-01','从句与时间关系','解释原因、计划和时间。','weil / dass 引导从句，变位动词一般放句末；wenn 表条件或反复发生的时间。',[
 ['Ich bleibe zu Hause, weil ich krank bin.','因为我生病了，所以待在家。'],['Ich denke, dass der Termin passt.','我觉得这个时间合适。'],['Wenn es regnet, nehme ich den Bus.','下雨的话我坐公交。'],['Als ich in Berlin war, besuchte ich das Museum.','那次在柏林时我参观了博物馆。'],['Wir warten, bis der Zug kommt.','等到火车到达。']
 ],[
 ['weil ich krank ___','bin','ich','sein','habe','从句变位动词在末尾。'],
 ['一次过去时间事件用？','als','wenn','obwohl','damit','als 可引导一次性的过去时间从句。'],
 ['bis der Zug kommt 是？','直到火车到达','因为火车晚点','虽然火车到了','火车不会到','bis 表直到。'],
 ['条件从句置首后主句？','Wenn es regnet, nehme ich den Bus.','Wenn es regnet, ich nehme den Bus.','Wenn regnet, ich Bus nehme.','Wenn es regnen, nehme ich.','前置从句占首位，主句变位动词紧随。']
 ]),
 sample('de-b2-01','被动语态与书面报告','理解流程与状态的区别。','werden＋过去分词描述过程被动；sein＋过去分词可描述结果状态。',[
 ['Die Rechnung wird geprüft.','发票正在接受审核。'],['Die Rechnung ist geprüft.','发票已审核完毕。'],['Die Daten wurden aktualisiert.','数据已被更新。'],['Das Problem muss gelöst werden.','这个问题必须得到解决。'],['Der Bericht wurde gestern veröffentlicht.','报告昨天被发布。']
 ],[
 ['过程被动助动词？','werden','haben','mögen','wissen','werden＋过去分词为过程被动。'],
 ['Die Rechnung ist geprüft 描述？','已审核的状态','正在审','将要审','不允许审','sein＋过去分词可表达结果状态。'],
 ['过去被动：Die Daten ___ aktualisiert.','wurden','werden','sind werden','haben','wurden 是 werden 过去复数。'],
 ['必须被解决？','muss gelöst werden','muss lösen geworden','muss gelöst haben','muss gelöst ist','情态动词＋过去分词＋werden。']
 ]),
 sample('de-c1-01','间接引述与论证','辨识正式新闻、报告中的转述。','德语第一虚拟式 Konjunktiv I 可表达间接引语，避免将他人说法直接当成事实。',[
 ['Die Sprecherin erklärt, die Lage sei stabil.','发言人称局势稳定。'],['Er sagte, er habe keine Kenntnis davon.','他说他对此不知情。'],['Dem Bericht zufolge sei der Umsatz gestiegen.','据报告称营业额已有上升。'],['Diese Annahme ist jedoch umstritten.','然而，这一假设存在争议。'],['Die Ergebnisse lassen sich unterschiedlich interpretieren.','结果可以有不同解读。']
 ],[
 ['sein 第一虚拟式第三人称单数？','sei','ist','war','wäre','sei 属第一虚拟式；wäre 为第二虚拟式。'],
 ['habe 在 Er sagte, er habe... 中作用？','间接引语','完成命令','分词作形容词','固定否定','此处是 haben 第一虚拟式。'],
 ['umstritten 是？','有争议','已证实','免费','已注销','umstritten 表有争议。'],
 ['Dem Bericht zufolge 指？','据报告','不顾报告','报告之外','报告之前','zufolge 表根据。']
 ]),
 sample('de-c2-01','准确性、语体和论证边界','理解复杂正式语体并调整陈述强度。','复杂表达不等于可靠证据；正式语体可用 einschränkend / insofern 等词准确限制结论。此为C2方向样课，不代表达到C2。',[
 ['Dieser Schluss ist insofern berechtigt, als er die Ausgangsdaten berücksichtigt.','这一结论在考虑了初始数据这一点上是有依据的。'],['Das räumt den Einwand keineswegs aus.','这绝不意味着该异议已消除。'],['Nicht zuletzt ist die Tragweite der Entscheidung zu bedenken.','同样重要的是考虑决策的影响范围。'],['Die These bedarf einer differenzierten Betrachtung.','这一论点需要更细致的分析。'],['Eine abschließende Bewertung steht noch aus.','最终评价尚未作出。']
 ],[
 ['keineswegs 表？','绝非','通常','大概','由于','keineswegs 强烈否定。'],
 ['bedarf einer Betrachtung 是？','需要分析','分析已取消','拒绝分析','分析必定错误','bedürfen 配属格。'],
 ['steht noch aus 意为？','仍未完成','已经发布','被强制撤销','正在涨价','ausstehen 表尚待完成。'],
 ['insofern ... als 的功能？','对结论适用范围加以限定','描述确切时间','发出命令','列举价格','相当于在……这一点上。']
 ])
 ]);
 const range=(prefix,lo,hi)=>Array.from({length:hi-lo+1},(_,i)=>prefix+String(lo+i).padStart(2,'0'));
 const LEVELS={
 en:[
 {id:'basic',label:'基础英语',ids:['en-01','en-02','en-03','en-06','en-07']},
 {id:'daily',label:'生活口语',ids:['en-04','en-05','en-09']},
 {id:'business',label:'职场商务',ids:['en-08','en-10','en-11']},
 {id:'vocab',label:'词汇进阶',ids:['en-12']},
 {id:'songs',label:'英文歌曲',ids:['en-13','en-14'],note:'仅原创音乐主题英语练习，不提供歌曲、受保护歌词或音频。'}
 ],
 ja:[
 {id:'N5',label:'N5 · 零基础',ids:range('ja-',1,23),note:'保留完整入门课程与50音、词汇、语法和短句工具。'},
 ...['N4','N3','N2','N1'].map(x=>({id:x,label:x+' · 样课',ids:[x.toLowerCase()+'-01',x.toLowerCase()+'-02'].map(id=>'ja-'+id),note:'原创分级方向样课，暂非完整JLPT备考课程。'}))
 ],
 de:[
 {id:'A1',label:'A1 · 零基础',ids:range('de-a1-',1,6),note:'入门常用句型、基本词汇和语法。'},
 {id:'A2',label:'A2 · 样课',ids:range('de-a2-',1,2)},
 ...['B1','B2','C1','C2'].map(x=>({id:x,label:x+' · 样课',ids:['de-'+x.toLowerCase()+'-01'],note:'原创分级方向样课，暂非完整考试课程。'}))
 ]};
 const levelFor=(lang,id)=>LEVELS[lang]?.find(x=>x.id===id)||LEVELS[lang]?.[0];
 const languageName=code=>COURSES[code]?.name||'';
 const languageCode=name=>Object.keys(COURSES).find(code=>COURSES[code].name===name)||'ja';
 const guideLink=lang=>lang==='ja'?'<a href="https://www.jlpt.jp/e/about/levelsummary.html" target="_blank" rel="noopener noreferrer">JLPT 官方等级说明</a>':lang==='de'?'<a href="https://www.coe.int/en/web/common-European-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale" target="_blank" rel="noopener noreferrer">CEFR 参考等级</a> · <a href="https://www.goethe.de/ins/de/en/prf/exc.html" target="_blank" rel="noopener noreferrer">歌德官方练习</a>':'<a href="https://learnenglish.britishcouncil.org/" target="_blank" rel="noopener noreferrer">British Council 官方英语学习</a>';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const shuffle=(arr,random=Math.random)=>{let a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const allCounts=course=>({lessons:course.lessons.length,phrases:course.lessons.reduce((n,l)=>n+l.phrases.length,0),questions:course.lessons.reduce((n,l)=>n+l.questions.length,0)});
 // Single local speech owner. Animation reflects browser events, not a fake elapsed-time progress bar.
 function createAudioPlayer(onMessage=()=>{}){
  let active=null,serial=0;
  const synth=()=>globalThis.speechSynthesis;
  const langName=lang=>COURSES[lang]?.name||'所选语言';
  const clearWatch=a=>{if(a?.watch!==undefined&&typeof globalThis.clearTimeout==='function')globalThis.clearTimeout(a.watch)};
  function paint(button,phase){
   if(!button||typeof button.setAttribute!=='function')return;
   const label=button.dataset.lgAudioLabel||button.dataset.vocabLabel||'听读';
   const text=button.dataset.lgAudioText||button.dataset.vocabSpeak||'';
   button.dataset.audioPhase=phase||'idle';
   button.setAttribute('aria-pressed',String(!!phase));
   button.setAttribute('aria-label',phase?'停止朗读：'+text:label+'：'+text);
   button.classList.toggle('lg-playing',phase==='playing');
   button.innerHTML='<span class="lg-sound-icon" aria-hidden="true"><i></i><i></i><i></i></span><span class="lg-audio-label">'+esc(phase==='playing'?'朗读中':phase==='pending'?'准备中':phase==='paused'?'已暂停':label)+'</span>';
  }
  function finish(message,cancel=false){
   const old=active;active=null;serial++;
   clearWatch(old);paint(old?.button,null);
   if(old&&cancel){try{synth()?.cancel()}catch{}}
   if(message)onMessage(message);
  }
  function stop(){if(active)finish('已停止朗读。',true)}
  function speak(text,lang,button){
   if(active&&active.button&&active.button===button&&active.text===text&&active.lang===lang){finish('已停止朗读。',true);return}
   finish('',true);
   const api=synth(),U=globalThis.SpeechSynthesisUtterance,name=langName(lang);
   if(!api||!U){onMessage('此浏览器不支持本地朗读；请继续查看词句提示。');return}
   let voice;
   try{voice=api.getVoices().find(v=>v.localService===true&&String(v.lang||'').toLowerCase().split(/[-_]/)[0]===lang)}catch{}
   if(!voice){onMessage('设备暂无可用的'+name+'本地语音。可在系统语言/语音设置安装后重试；不会改用在线语音。');return}
   try{
    const u=new U(text);u.voice=voice;u.lang=voice.lang;u.rate=lang==='ja'?.78:.85;
    const id=++serial;active={id,button,text,lang,phase:'pending'};
    const match=()=>active?.id===id;
    const change=(phase,message)=>{if(!match())return;active.phase=phase;clearWatch(active);paint(active.button,phase);onMessage(message)};
    u.onstart=()=>change('playing','正在朗读'+name+'；再点一下可停止。');
    u.onpause=()=>change('paused','朗读已暂停；可停止后重试。');
    u.onresume=()=>change('playing','正在朗读'+name+'；再点一下可停止。');
    u.onend=()=>{if(match())finish('朗读完成，可以再次听读。')};
    u.onerror=()=>{if(match())finish('朗读失败；请检查系统'+name+'语音设置，或查看文字提示。')};
    paint(button,'pending');onMessage('正在准备本地'+name+'语音…');
    if(typeof globalThis.setTimeout==='function')active.watch=globalThis.setTimeout(()=>{if(match()&&active.phase==='pending')finish('语音未启动，请检查系统语音设置后重试。',true)},8000);
    api.speak(u);
   }catch{finish('当前设备无法朗读；请继续查看词句提示。',true)}
  }
  function rebind(button){if(active){active.button=button;paint(button,active.phase)}}
  return {speak,stop,rebind,snapshot:()=>active?{text:active.text,lang:active.lang,phase:active.phase}:null};
 }
 // Data/state stay in JS memory only. No access to the accounting app store, credentials, sync or localStorage.
 function mount(el,opts={}){
  const state={screen:'catalog',lang:null,level:null,lesson:null,index:0,selected:null,revealed:false,right:0,wrong:[],run:[],roundOptions:[],completed:new Set(),chartGroup:'basic',chartScript:'both',showRomaji:true,kanaSelected:null,vocabGroup:'people',phraseGroup:'greeting',vocabQuery:'',phraseQuery:'',hideMeaning:false,drill:null,audioTexts:[],audioIndex:-1,audioMessage:''};
  let flashView=null;
  const audio=createAudioPlayer(message=>{state.audioMessage=message;const target=el.querySelector?.('[data-lg-audio-status]');if(target)target.textContent=message});
  const action=(name,label,cls='btn',extra='')=>'<button type="button" class="'+cls+'" data-la="'+name+'" '+extra+'>'+label+'</button>';
  function overview(){
   const cards=Object.entries(COURSES).map(([id,c])=>{
    const count=allCounts(c);
    return '<article class="card lg-lang '+c.accent+'"><div class="lg-language-icon" aria-hidden="true">'+({en:'EN',ja:'あ',de:'DE'}[id])+'</div><div><span class="badge">'+esc(c.level)+'</span><h2>'+esc(c.name)+' <small>'+esc(c.native)+'</small></h2><p>'+esc(c.description)+'</p><p class="lg-count">'+count.lessons+' 节课程 · '+count.phrases+' 个词句 · '+count.questions+' 道练习</p>'+action('lang:'+id,'进入课程 ›','btn')+'</div></article>'
   }).join('');
   return '<div class="lg-title">'+(opts.topLevel?'':action('back','‹ 课程','linkbtn'))+'<h1>语言学习</h1><p class="muted">看懂 · 会表达 · 做练习。没有计时器，不影响 CPA / ACCA 统计。</p></div><div class="lg-grid">'+cards+'</div><p class="lg-privacy muted small">本次页面会话内反馈，刷新后重置；不会保存或同步语言作答。课程可离线学习。快速背词的复习进度单独保存在本机。</p><section class="card lg-acca"><h3>专业英语拓展</h3><p class="muted">已有基础后，可以前往独立 ACCA 英文题库学习财务术语。其成绩沿用 ACCA 原有统计。</p>'+action('acca','前往 ACCA 题库','btn outline')+'</section>';
  }
  function path(){
   const c=COURSES[state.lang],id=state.lang;
   const level=levelFor(id,state.level),items=c.lessons.filter(l=>level.ids.includes(l.id));
   const count=allCounts({lessons:items});
   return '<div class="lg-title">'+action('catalog','‹ 语言学习','linkbtn')+'<h1>'+esc(c.name)+'课程 <span class="muted">'+esc(c.native)+'</span></h1><p class="muted">'+count.lessons+' 节 · '+esc(level.label)+' · 可自由选择，不强制打卡。</p></div><div class="lg-levels">'+LEVELS[id].map(x=>action('level:'+x.id,esc(x.label),'btn '+(x.id===level.id?'outline':'ghost'),'aria-pressed="'+(x.id===level.id)+'"')).join('')+'</div><p class="muted small">'+esc(level.note||'当前为原创主题样课，按实际内容逐步扩展。')+' · '+guideLink(id)+'</p>'+flashEntry(id)+(id==='ja'&&level.id==='N5'?jaHub()+'<h2 class="lg-path-heading">循序课程 · 建议按顺序学习</h2>':'')+'<div class="lg-path">'+items.map((l,j)=>{const i=c.lessons.indexOf(l);return (id==='ja'&&level.id==='N5'&&[0,6,11,16,20].includes(i)?'<h3 class="lg-stage">'+esc(({0:'阶段一 · 假名认读',6:'阶段二 · 基础表达',11:'阶段三 · 数字与句型',16:'阶段四 · 动词和进阶句型',20:'阶段五 · 情景综合'})[i])+'</h3>':'')+'<button type="button" class="lg-path-item" data-la="lesson:'+i+'"><span class="lg-step">'+(state.completed.has(l.id)?'✓':String(j+1).padStart(2,'0'))+'</span><span class="lg-path-body"><b>'+esc(l.title)+'</b><span>'+esc(l.objective)+'</span><small>'+l.phrases.length+' 个词句 · '+l.questions.length+' 道练习'+(state.completed.has(l.id)?' · 本次已练习':'')+'</small></span><span aria-hidden="true" class="lg-chevron">›</span></button>'}).join('')+'</div>';
  }
  function flashEntry(id){
   return globalThis.CPALanguageVocab?'<section class="card lg-flash-entry"><div><span class="badge">间隔复习</span><h3>快速背词</h3><p class="muted small">单词 · 例句 · 联想记忆 · FSRS</p></div>'+action('flashcards','开始背词 ›','btn')+'</section>':'';
  }
  function jaHub(){
   return '<section class="lg-ja-hero card"><span class="badge red">从零开始</span><h2>第一步，从50音开始</h2><p>先认平假名，再认片假名。会读后用单词巩固；语法用短句理解，不必一开始背复杂规则。</p>'+action('chart','打开50音图 ›','btn full')+'<div class="lg-ja-tools">'+[
    ['vocab','単語','单词库',JA_VOCAB.reduce((n,g)=>n+g.entries.length,0)+'词 · 分类记忆、自测'],
    ['grammar','文法','语法地图',JA_GRAMMAR.length+'个结构 · 对比与实例'],
    ['phrases','会話','短句与会话',JA_PHRASE_GROUPS.length+'个场景 · 看读音、口语练习']
   ].map(([act,glyph,title,description])=>'<button class="lg-ja-tool" type="button" data-la="'+act+'"><span lang="ja">'+glyph+'</span><b>'+title+'</b><small>'+description+'</small></button>').join('')+'</div></section>';
  }
  const jaBack=(title,subtitle='')=>'<div class="lg-title">'+action('path','‹ 日语课程','linkbtn')+'<h1>'+esc(title)+'</h1><p class="muted">'+esc(subtitle)+'</p></div>';
  function audioButton(text,label='听读'){
   const i=state.audioTexts.push(String(text))-1;
   return action('speak:'+i,'<span class="lg-sound-icon" aria-hidden="true"><i></i><i></i><i></i></span><span class="lg-audio-label">'+esc(label)+'</span>','btn ghost lg-audio','data-lg-audio-index="'+i+'" data-lg-audio-label="'+esc(label)+'" data-lg-audio-text="'+esc(text)+'" data-audio-phase="idle" aria-pressed="false" aria-label="'+esc(label+'：'+text)+'"');
  }
  function audioStatus(){
   return '<p class="lg-audio-status muted small" data-lg-audio-status role="status">'+esc(state.audioMessage||'听读使用当前设备浏览器的'+(COURSES[state.lang]?.name||'本地')+'本地语音；无可用语音时仍可看文字与读音提示。')+'</p>';
  }
  function chart(){
   const tabs=[['basic','清音 46'],['voiced','浊/半浊 25'],['yoon','拗音 33'],['sounds','发音规则']];
   const group=state.chartGroup;
   const cols=group==='yoon'?['ya','yu','yo']:['a','i','u','e','o'];
   const rows=group==='basic'?JA_CHART_ROWS.map(([n,chars])=>[n,[...chars]]):group==='voiced'?JA_VOICED_ROWS.map(([n,chars])=>[n,[...chars]]):JA_YOON_BASE.map(([base,r])=>[base+'行',['ゃ','ゅ','ょ'].map(x=>base+x)]);
   const selected=JA_KANA_BY_H[state.kanaSelected];
   const variants=selected?JA_SIMILAR[selected.h]||{h:[],k:[]}:null;
   const cell=c=>{
    const x=JA_KANA_BY_H[c];if(!x)return '<span class="lg-kana-empty" aria-hidden="true">—</span>';
    return '<button type="button" class="lg-kana-cell '+(selected?.h===x.h?'lg-kana-on':'')+'" data-la="kana:'+x.h+'" aria-pressed="'+(selected?.h===x.h)+'" aria-label="'+esc((state.chartScript!=='kata'?x.h+' ':'')+(state.chartScript!=='hira'?x.k+' ':'')+(state.showRomaji?kanaReading(x):'选择假名'))+'">'+(state.chartScript!=='kata'?'<b lang="ja">'+x.h+'</b>':'')+(state.chartScript!=='hira'?'<b lang="ja" class="lg-kata">'+x.k+'</b>':'')+(state.showRomaji?'<small>'+esc(x.h==='を'?'o / wo':x.r)+'</small>':'')+'</button>'
   };
   const detail=selected&&selected.kind===group?'<section class="card lg-kana-detail"><div class="lg-kana-large"><span lang="ja">'+selected.h+'</span><span lang="ja">'+selected.k+'</span></div><div><h3>'+esc(kanaReading(selected))+'</h3><p class="muted">'+esc(selected.hint||'平假名与片假名同音；两种写法都要能认读。')+'</p><div class="row">'+audioButton(selected.h,'听平假名')+audioButton(selected.k,'听片假名')+'</div>'+((variants.h.length||variants.k.length)?'<p class="lg-similar"><b>易混淆字形：</b>'+(variants.h.length?' 平假名 '+variants.h.map(h=>'<span lang="ja">'+h+'</span>').join(' '):'')+(variants.k.length?' 片假名 '+variants.k.map(h=>'<span lang="ja">'+toKata(h)+'</span>').join(' '):'')+'</p>':'')+'</div></section>':'';
   return jaBack('50音图 · 假名全表','清音表是10行5列的发音框架，现代基础假名实际46个；另学浊音、半浊音与拗音。')+
    '<div class="lg-switches">'+tabs.map(([key,label])=>action('charttab:'+key,label,'btn '+(group===key?'':'ghost'),'aria-pressed="'+(group===key)+'"')).join('')+'</div>'+
    (group==='sounds'?'<div class="lg-rule-grid">'+JA_SOUND_RULES.map(x=>'<article class="card"><h3>'+esc(x.title)+'</h3><p class="lg-rule-example">'+esc(x.ex)+'</p><p>'+esc(x.note)+'</p></article>').join('')+'</div>':
     '<div class="lg-switches">'+[['both','平＋片'],['hira','仅平假名'],['kata','仅片假名']].map(([key,label])=>action('script:'+key,label,'btn '+(state.chartScript===key?'outline':'ghost'),'aria-pressed="'+(state.chartScript===key)+'"')).join('')+action('romaji',state.showRomaji?'隐藏罗马音':'显示罗马音','btn ghost','aria-pressed="'+state.showRomaji+'"')+'</div>'+
     '<div class="lg-kana-chart" style="--lg-kana-cols:'+cols.length+'" aria-label="假名发音表"><div class="lg-kana-row lg-kana-header"><span>行</span>'+cols.map(c=>'<span>'+c+'</span>').join('')+'</div>'+rows.map(([label,cells])=>'<div class="lg-kana-row"><span class="lg-kana-rowname">'+label+'</span>'+cells.map(cell).join('')+'</div>').join('')+'</div>'+
     '<p class="muted small">点击任意假名可查看读音和易混淆字形。隐藏罗马音后尝试自己认读。拨音与个别助词读音请看说明。</p>'+detail+audioStatus()+action('drill:kana','开始假名辨认自测（12题）','btn full')
    )+'<details class="card lg-source"><summary>开放资源与许可</summary><p>基础罗马音映射选取自 <a href="https://github.com/WaniKani/WanaKana/tree/63a00b5" target="_blank" rel="noopener noreferrer">WanaKana</a>（MIT）；易混形建议选取自 <a href="https://github.com/ilpoo/kana-chart/tree/16136cc" target="_blank" rel="noopener noreferrer">Kana Chart</a>（MIT）。已过滤授课所需现代标准假名，图表、讲解与练习为本项目原创。许可声明随页面语言脚本分发；不加载任何第三方脚本、字体或音频服务。</p></details>';
  }
  function library(kind){
   const isWord=kind==='vocab';
   const groups=isWord?JA_VOCAB:JA_PHRASE_GROUPS;
   const title=isWord?'单词库 · 単語':'短句与会话 · 会話';
   const key=isWord?state.vocabGroup:state.phraseGroup;
   const query=isWord?state.vocabQuery:state.phraseQuery;
   const group=groups.find(x=>x.id===key)||groups[0];
   const entries=query?groups.flatMap(g=>g.entries).filter(x=>{
    const r=x.reading||'',extra=isWord?romanizeKana(r):'';
    return (x.text+' '+x.meaning+' '+r+' '+extra).toLowerCase().includes(query.toLowerCase())
   }):group.entries;
   const total=groups.reduce((n,g)=>n+g.entries.length,0);
   return jaBack(title,isWord?total+'个主题词条。先记常用词。这里的长音提示用重复元音（oo、ii 等）；罗马音不是英语拼读，建议逐步转向假名读音。':groups.length+'个生活场景。先读短句，再模仿表达，不要机械逐字翻译。')+
    '<form class="lg-search" data-lg-search><label for="lg-query">搜索'+(isWord?'单词':'短句')+'</label><div><input id="lg-query" type="search" autocomplete="off" placeholder="日语 / 中文 / 读音" value="'+esc(query)+'"><button class="btn outline" type="submit">搜索</button>'+(query?action('clearquery','清除','btn ghost'):'')+'</div></form>'+
    '<div class="lg-switches lg-topic-tabs">'+groups.map(g=>action('group:'+g.id,esc(g.title),'btn '+(g.id===group.id&&!query?'outline':'ghost'))).join('')+'</div>'+
    '<div class="lg-library-head"><h2>'+esc(query?'搜索结果（'+entries.length+'）':group.title+'（'+entries.length+'）')+'</h2>'+action('hide:'+kind,(state.hideMeaning?'显示中文':'隐藏中文'),'btn ghost','aria-pressed="'+state.hideMeaning+'"')+'</div>'+
    '<div class="lg-content-grid">'+(entries.length?entries.map((x,i)=>{
     const reading=x.reading||'',rom=isWord?romanizeKana(reading):'';
     return '<article class="card lg-content-card"><div><b lang="ja">'+esc(x.text)+'</b><p class="lg-reading">'+esc(reading)+'</p>'+(rom?'<small class="muted">'+esc(rom)+'</small>':'')+'<p class="'+(state.hideMeaning?'lg-meaning-hidden':'')+'">'+(state.hideMeaning?'先在心中回忆，点击“显示中文”核对。':esc(x.meaning))+'</p>'+(x.note&&!state.hideMeaning?'<small class="muted">'+esc(x.note)+'</small>':'')+'</div>'+audioButton(isWord?reading:x.text)+'</article>'
    }).join(''):'<div class="card empty">没有匹配词句，换一个关键词或切换分类。</div>')+'</div>'+
    audioStatus()+(entries.length>=4?action('drill:'+kind,'练习'+(query?'搜索结果':'本分类')+'（最多10题）','btn full'):'');
  }
  function grammar(){
   return jaBack('语法地图 · 文法','按句型的实际使用方式整理。点击学习，进入原课中的完整讲解和四道练习。')+
    '<div class="lg-grammar-grid">'+JA_GRAMMAR.map(([id,title,pattern],i)=>{
     const j=COURSES.ja.lessons.findIndex(l=>l.id===id),l=COURSES.ja.lessons[j],p=l.phrases[0];
     return '<article class="card lg-grammar"><span class="badge">结构 '+(i+1)+'</span><h3>'+esc(title)+'</h3><p class="lg-pattern">'+esc(pattern)+'</p><p>'+esc(l.tip)+'</p><div class="lg-grammar-example"><b lang="ja">'+esc(p.text)+'</b><small>'+esc(p.meaning)+'</small></div>'+action('lesson:'+j,'看完整例句与练习 ›','btn outline full')+'</article>'
    }).join('')+'</div>';
  }
  function kanaDrill(){
   const group=state.chartGroup==='sounds'?'basic':state.chartGroup;
   const pool=JA_KANA.filter(x=>x.kind===group),random=opts.random||Math.random;
   const chosen=shuffle(pool,random).slice(0,12);
   return chosen.map((x,i)=>{
    const script=state.chartScript==='both'?(i%2===0?'hira':'kata'):state.chartScript;
    const text=script==='kata'?x.k:x.h;
    const answer=kanaReading(x);
    const distractors=shuffle([...new Set(pool.map(kanaReading).filter(r=>r!==answer))],random).slice(0,3);
    return q('「'+text+'」的常用罗马音是？',answer,distractors,''+x.h+'／'+x.k+' → '+answer+'。'+(x.hint||'这两种假名同音。'));
   });
  }
  function libraryDrill(kind){
   const isWord=kind==='vocab',groups=isWord?JA_VOCAB:JA_PHRASE_GROUPS;
   const group=groups.find(g=>g.id===(isWord?state.vocabGroup:state.phraseGroup))||groups[0];
   const query=isWord?state.vocabQuery:state.phraseQuery;
   const source=query?groups.flatMap(g=>g.entries).filter(x=>(x.text+' '+x.meaning+' '+(x.reading||'')+' '+(isWord?romanizeKana(x.reading):'')).toLowerCase().includes(query.toLowerCase())):group.entries;
   const unique=[...new Map(source.map(x=>[x.text,x])).values()];
   const allMeanings=[...new Set([...source,...groups.flatMap(g=>g.entries)].map(x=>x.meaning))],random=opts.random||Math.random;
   return shuffle(unique,random).slice(0,10).map(x=>{
    const local=[...new Set(source.map(v=>v.meaning).filter(v=>v!==x.meaning))];
    const pool=local.length>=3?local:allMeanings.filter(v=>v!==x.meaning);
    return q('「'+x.text+'」的含义是？',x.meaning,shuffle(pool,random).slice(0,3),x.text+' · '+(x.reading||'')+' · '+x.meaning+'。'+(x.note||''));
   });
  }

  function study(){
   const l=state.lesson,c=COURSES[state.lang],num=c.lessons.indexOf(l)+1;
   const language=state.lang;
   return '<div class="lg-title">'+action('path','‹ '+esc(c.name)+'课程','linkbtn')+'<p class="muted small">第 '+num+' / '+c.lessons.length+' 节</p><h1>'+esc(l.title)+'</h1><p class="muted">'+esc(l.objective)+'</p></div><section class="lg-tip"><b>学习要点</b><p>'+esc(l.tip)+'</p></section><section class="lg-phrase-grid">'+l.phrases.map((p,i)=>'<article class="card lg-phrase"><span class="lg-idx">'+String(i+1).padStart(2,'0')+'</span><div><b lang="'+language+'">'+esc(p.text)+'</b>'+(p.reading?'<div class="lg-reading">'+esc(p.reading)+'</div>':'')+'<p>'+esc(p.meaning)+'</p>'+(p.note?'<small class="muted">'+esc(p.note)+'</small>':'')+('<div class="lg-phrase-audio">'+audioButton(p.text)+'</div>')+'</div></article>').join('')+'</section>' +audioStatus()+'<div class="lg-actions">'+action('start','开始本节练习（'+l.questions.length+'题）','btn full')+'</div>';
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
   return '<div class="lg-quiz-head">'+action('study',state.drill?'‹ 返回自测来源':'‹ 词句讲解','linkbtn')+'<span class="badge">第 '+(state.index+1)+' / '+total+' 题</span></div><div class="bar lg-progress"><i style="width:'+Math.round((state.index+(state.revealed?1:0))/total*100)+'%"></i></div><article class="card lg-question"><p class="lg-kicker">单选 · '+esc(state.lesson.title)+'</p><h2>'+esc(question.prompt)+'</h2><div class="lg-options">'+list+'</div>'+(state.revealed?'<div class="lg-feedback '+(right?'lg-ok':'lg-error')+'" role="status" aria-live="polite"><b>'+(right?'答对了！':'再巩固一下')+'</b><p>'+esc(question.why)+'</p></div>':'')+'</article><div class="lg-actions">'+(state.revealed?action('next',state.index===total-1?'查看本轮结果 ›':'下一题 ›','btn full'):action('submit','检查答案','btn full',state.selected===null?'disabled':'') )+'</div>';
  }
  function result(){
   const c=COURSES[state.lang],items=c.lessons.filter(l=>levelFor(state.lang,state.level).ids.includes(l.id)),i=items.indexOf(state.lesson),wrong=state.wrong.length;
   return '<div class="lg-title">'+action('path','‹ '+esc(c.name)+'课程','linkbtn')+'<h1>本轮练习完成</h1><p class="muted">'+esc(state.lesson.title)+'</p></div><section class="card lg-result"><span class="lg-result-icon" aria-hidden="true">'+(wrong===0?'✓':'↻')+'</span><h2>'+Math.round(state.right/state.run.length*100)+'% 正确</h2><p>答对 '+state.right+' / '+state.run.length+' 题'+(wrong?' · 待巩固 '+wrong+' 题':' · 本轮全部答对')+'</p>'+(wrong?action('retry','重练本轮错题（'+wrong+'）','btn full'):'')+'<div class="lg-actions">'+(!state.drill&&i>=0&&i+1<items.length?action('lesson:'+c.lessons.indexOf(items[i+1]),'下一节：'+esc(items[i+1].title),'btn outline full'):'')+action(state.drill||'path',state.drill?'返回学习资料':'返回课程目录','btn ghost full')+'</div></section><p class="muted small">本轮成绩仅在当前页面会话显示，不写入 CPA 或 ACCA，也不同步到其他设备。</p>';
  }
  function render(){
   if(state.screen==='flashcards'&&globalThis.CPALanguageVocab){
    if(flashView){const playing=audio.snapshot();flashView.refresh?.();if(playing){const b=[...el.querySelectorAll('[data-lg-audio-text]')].find(x=>x.dataset.lgAudioText===playing.text);if(b)audio.rebind(b);else audio.stop()}return}
    flashView=globalThis.CPALanguageVocab.mount(el,{lang:state.lang,onBack:()=>dispatch('path'),onNavigate:()=>audio.stop(),speak:(text,lang,button)=>audio.speak(text,lang,button)});
    return;
   }
   if(flashView){audio.stop();flashView.destroy?.();flashView=null}
   const playing=audio.snapshot();
   const activeIndex=playing?state.audioIndex:-1;
   state.audioTexts=[];
   const html={catalog:overview,path,study,quiz,result,chart,vocab:()=>library('vocab'),phrases:()=>library('phrases'),grammar}[state.screen]();
   el.innerHTML='<div class="lg-page">'+html+'</div>';
   el.querySelectorAll('[data-la]').forEach(button=>button.addEventListener('click',()=>dispatch(button.dataset.la,button)));
   if(playing&&activeIndex>=0&&state.audioTexts[activeIndex]===playing.text){const b=el.querySelector?.('[data-lg-audio-index="'+activeIndex+'"]');if(b)audio.rebind(b);else audio.stop()}else if(playing)audio.stop();
   const form=el.querySelector?.('[data-lg-search]');
   form?.addEventListener?.('submit',event=>{
    event.preventDefault();audio.stop();state.audioMessage='';
    const input=form.querySelector('input'),value=String(input.value||'').trim().slice(0,80);
    if(state.screen==='vocab')state.vocabQuery=value;else if(state.screen==='phrases')state.phraseQuery=value;
    render();
   });
  }
  function dispatch(cmd,button){
   const [act,key]=String(cmd).split(':');
   if(act!=='speak'){audio.stop();state.audioMessage=''}
   if(act==='back'&&typeof opts.onBack==='function')return opts.onBack();
   if(act==='acca'&&typeof opts.onAcca==='function')return opts.onAcca();
   if(act==='catalog'){state.screen='catalog';state.lang=null;state.level=null}
   else if(act==='lang'&&COURSES[key]){state.lang=key;state.level=LEVELS[key][0].id;state.screen='path';state.drill=null;state.wrong=[]}
   else if(act==='level'&&state.lang&&LEVELS[state.lang].some(x=>x.id===key)){state.level=key;state.screen='path';state.drill=null;state.wrong=[]}
   else if(act==='flashcards'&&state.lang&&globalThis.CPALanguageVocab){state.drill=null;state.screen='flashcards'}
   else if(act==='path'&&state.lang){state.drill=null;state.audioMessage='';state.screen='path'}
   else if(['chart','vocab','phrases','grammar'].includes(act)&&state.lang==='ja'){state.screen=act;state.drill=null;state.audioMessage=''}
   else if(act==='charttab'&&state.screen==='chart'&&['basic','voiced','yoon','sounds'].includes(key)){state.chartGroup=key;state.kanaSelected=null;state.audioMessage=''}
   else if(act==='script'&&state.screen==='chart'&&['both','hira','kata'].includes(key))state.chartScript=key;
   else if(act==='romaji'&&state.screen==='chart')state.showRomaji=!state.showRomaji;
   else if(act==='kana'&&state.screen==='chart'&&JA_KANA_BY_H[key])state.kanaSelected=key;
   else if(act==='group'&&['vocab','phrases'].includes(state.screen)){
    const list=state.screen==='vocab'?JA_VOCAB:JA_PHRASE_GROUPS;
    if(!list.some(g=>g.id===key))return;
    if(state.screen==='vocab'){state.vocabGroup=key;state.vocabQuery=''}else {state.phraseGroup=key;state.phraseQuery=''}
    state.audioMessage='';
   }
   else if(act==='clearquery'&&['vocab','phrases'].includes(state.screen)){if(state.screen==='vocab')state.vocabQuery='';else state.phraseQuery=''}
   else if(act==='hide'&&['vocab','phrases'].includes(state.screen))state.hideMeaning=!state.hideMeaning;
   else if(act==='speak'&&/^\d+$/.test(key)&&state.audioTexts[+key]){
    state.audioIndex=+key;audio.speak(state.audioTexts[+key],state.lang,button||el.querySelector?.('[data-lg-audio-index="'+key+'"]'));return;
   }
   else if(act==='drill'&&state.lang==='ja'){
    const origin=key==='kana'?'chart':key;
    if(state.screen!==origin||!['chart','vocab','phrases'].includes(origin))return;
    const questions=key==='kana'?kanaDrill():libraryDrill(key);
    if(!questions.length)return;
    state.lesson={id:'ja-drill',title:key==='kana'?'假名辨认自测':key==='vocab'?'单词理解自测':'短句理解自测'};state.drill=origin;begin(questions);
   }
   else if(act==='lesson'&&state.lang&&/^\d+$/.test(key)&&COURSES[state.lang].lessons[+key]){state.lesson=COURSES[state.lang].lessons[+key];state.level=LEVELS[state.lang].find(x=>x.ids.includes(state.lesson.id))?.id||state.level;state.drill=null;state.audioMessage='';state.screen='study'}
   else if(act==='study'&&state.lesson){state.screen=state.drill||'study';state.drill=null;state.audioMessage=''}
   else if(act==='start'&&state.lesson&&state.screen==='study')begin(state.lesson.questions);
   else if(act==='pick'&&state.screen==='quiz'&&!state.revealed&&/^\d+$/.test(key)&&state.roundOptions[state.index][+key]!==undefined)state.selected=+key;
   else if(act==='submit'&&state.screen==='quiz'&&!state.revealed&&state.selected!==null){
    const question=state.run[state.index],choice=state.roundOptions[state.index][state.selected];
    state.revealed=true;
    if(choice===question.answer)state.right++;else state.wrong.push(question);
   }else if(act==='next'&&state.screen==='quiz'&&state.revealed){
    if(state.index+1>=state.run.length){if(!state.drill)state.completed.add(state.lesson.id);state.screen='result'}
    else {state.index++;state.selected=null;state.revealed=false}
   }else if(act==='retry'&&state.screen==='result'&&state.wrong.length)begin(state.wrong);
   else return;
   render();
   if(!['pick','submit','charttab','script','romaji','kana','group','hide','clearquery'].includes(act)&&typeof opts.onNavigate==='function')opts.onNavigate();
  }
  render();
  // Exposed for deterministic tests only; the page has no persistent dependency on this state.
  return {dispatch, refresh:render, stopAudio:audio.stop, snapshot:()=>({screen:state.screen,lang:state.lang,level:state.level,index:state.index,selected:state.selected,revealed:state.revealed,right:state.right,wrong:state.wrong.length,completed:[...state.completed]})};
 }
 return {COURSES,LEVELS,createAudioPlayer,languageName,languageCode,levelFor,allCounts,shuffle,mount,JA_KANA,JA_VOCAB,JA_GRAMMAR,JA_PHRASE_GROUPS,romanizeKana};
});

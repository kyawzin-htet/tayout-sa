import { toMarks } from './pinyin.js'

// Character rows: [row key, group, entries]. Each entry is
// "simplified[/traditional] pinyin | English | Burmese | example word and its pinyin | English | Burmese".
// The traditional form is given only where it differs. Word pinyin has one syllable per space.
// Level 1 covers about HSK 1, level 2 about HSK 2. Row keys are progress keys: keep them stable.
const RAW = [
  // ── Level 1 · Basic ──
  ['N1', 'num', [
    '一 yi1 | one | တစ် | 一起 yi4 qi3 | together | အတူတူ',
    '二 er4 | two | နှစ် | 二月 er4 yue4 | February | ဖေဖော်ဝါရီလ',
    '三 san1 | three | သုံး | 三个/三個 san1 ge5 | three (of them) | သုံးခု',
    '四 si4 | four | လေး | 四月 si4 yue4 | April | ဧပြီလ',
    '五 wu3 | five | ငါး | 五岁/五歲 wu3 sui4 | five years old | ငါးနှစ်သား',
  ]],
  ['N2', 'num', [
    '六 liu4 | six | ခြောက် | 六点/六點 liu4 dian3 | six o’clock | ခြောက်နာရီ',
    '七 qi1 | seven | ခုနစ် | 七天 qi1 tian1 | seven days | ခုနစ်ရက်',
    '八 ba1 | eight | ရှစ် | 八月 ba1 yue4 | August | ဩဂုတ်လ',
    '九 jiu3 | nine | ကိုး | 九十 jiu3 shi2 | ninety | ကိုးဆယ်',
    '十 shi2 | ten | ဆယ် | 十分 shi2 fen1 | very, fully | အလွန်',
  ]],
  ['N3', 'num', [
    '百 bai3 | hundred | ရာ | 一百 yi4 bai3 | one hundred | တစ်ရာ',
    '千 qian1 | thousand | ထောင် | 一千 yi4 qian1 | one thousand | တစ်ထောင်',
    '万/萬 wan4 | ten thousand | သောင်း | 一万/一萬 yi2 wan4 | ten thousand | တစ်သောင်း',
    '两/兩 liang3 | two (of something) | နှစ်ခု | 两个/兩個 liang3 ge5 | two (of them) | နှစ်ခု',
    '零 ling2 | zero | သုည | 零下 ling2 xia4 | below zero | သုညအောက်',
  ]],
  ['N4', 'num', [
    '个/個 ge4 | (general measure word) | ခု (မျိုးပြ) | 一个/一個 yi2 ge4 | one (of something) | တစ်ခု',
    '块/塊 kuai4 | piece; yuan (money) | တုံး၊ ယွမ် | 十块/十塊 shi2 kuai4 | ten yuan | ဆယ်ယွမ်',
    '本 ben3 | (measure word for books) | အုပ် (မျိုးပြ) | 本子 ben3 zi5 | notebook | မှတ်စုစာအုပ်',
    '些 xie1 | some | အချို့ | 一些 yi4 xie1 | some, a few | အချို့',
    '岁/歲 sui4 | years (of age) | နှစ် (အသက်) | 几岁/幾歲 ji3 sui4 | how old? | အသက်ဘယ်လောက်လဲ',
  ]],
  ['B1', 'core', [
    '人 ren2 | person | လူ | 中国人/中國人 zhong1 guo2 ren2 | Chinese person | တရုတ်လူမျိုး',
    '大 da4 | big | ကြီး | 大学/大學 da4 xue2 | university | တက္ကသိုလ်',
    '小 xiao3 | small | သေး | 小时/小時 xiao3 shi2 | hour | နာရီ (ကြာချိန်)',
    '中 zhong1 | middle | အလယ် | 中国/中國 zhong1 guo2 | China | တရုတ်နိုင်ငံ',
    '上 shang4 | up, above | အပေါ် | 上面 shang4 mian5 | on top | အပေါ်မှာ',
  ]],
  ['B2', 'core', [
    '下 xia4 | down, below | အောက် | 下午 xia4 wu3 | afternoon | နေ့လယ်ခင်း',
    '口 kou3 | mouth | ပါးစပ် | 人口 ren2 kou3 | population | လူဦးရေ',
    '日 ri4 | sun, day | နေ၊ နေ့ | 生日 sheng1 ri4 | birthday | မွေးနေ့',
    '月 yue4 | moon, month | လ | 一月 yi1 yue4 | January | ဇန်နဝါရီလ',
    '水 shui3 | water | ရေ | 喝水 he1 shui3 | drink water | ရေသောက်',
  ]],
  ['B3', 'core', [
    '火 huo3 | fire | မီး | 火车/火車 huo3 che1 | train | ရထား',
    '山 shan1 | mountain | တောင် | 上山 shang4 shan1 | go up a mountain | တောင်တက်',
    '木 mu4 | tree, wood | သစ်ပင် | 木头/木頭 mu4 tou5 | wood | သစ်သား',
    '土 tu3 | earth, soil | မြေ | 土豆 tu3 dou4 | potato | အာလူး',
    '天 tian1 | sky, day | ကောင်းကင် | 天气/天氣 tian1 qi4 | weather | ရာသီဥတု',
  ]],
  ['B4', 'core', [
    '子 zi3 | child | ကလေး | 子女 zi3 nv3 | sons and daughters | သားသမီး',
    '女 nv3 | woman | အမျိုးသမီး | 女儿/女兒 nv3 er2 | daughter | သမီး',
    '我 wo3 | I, me | ကျွန်ုပ် | 我们/我們 wo3 men5 | we, us | ကျွန်ုပ်တို့',
    '你 ni3 | you | သင် | 你好 ni3 hao3 | hello | မင်္ဂလာပါ',
    '他 ta1 | he, him | သူ | 他们/他們 ta1 men5 | they | သူတို့',
  ]],
  ['B5', 'core', [
    '好 hao3 | good | ကောင်း | 好吃 hao3 chi1 | tasty | စားကောင်း',
    '不 bu4 | not | မ (ငြင်းခြင်း) | 不是 bu2 shi4 | is not | မဟုတ်ဘူး',
    '是 shi4 | to be | ဖြစ်သည် | 是的 shi4 de5 | yes, that’s right | ဟုတ်ကဲ့',
    '有 you3 | to have | ရှိသည် | 有名 you3 ming2 | famous | နာမည်ကြီး',
    '在 zai4 | at, in | မှာ၊ တွင် | 在家 zai4 jia1 | at home | အိမ်မှာ',
  ]],
  ['P1', 'people', [
    '爸 ba4 | dad | အဖေ | 爸爸 ba4 ba5 | dad | အဖေ',
    '妈/媽 ma1 | mum | အမေ | 妈妈/媽媽 ma1 ma5 | mum | အမေ',
    '儿/兒 er2 | son, child | သား၊ ကလေး | 儿子/兒子 er2 zi5 | son | သား',
    '朋 peng2 | friend | သူငယ်ချင်း | 朋友 peng2 you5 | friend | သူငယ်ချင်း',
    '友 you3 | friend | မိတ်ဆွေ | 友好 you3 hao3 | friendly | ဖော်ရွေ',
  ]],
  ['P2', 'people', [
    '她 ta1 | she, her | သူမ | 她们/她們 ta1 men5 | they (women) | သူမတို့',
    '们/們 men5 | (plural for people) | တို့ (အများ) | 你们/你們 ni3 men5 | you (plural) | သင်တို့',
    '老 lao3 | old | အို၊ ဟောင်း | 老师/老師 lao3 shi1 | teacher | ဆရာ',
    '师/師 shi1 | teacher, master | ဆရာ | 厨师/廚師 chu2 shi1 | cook, chef | စားဖိုမှူး',
    '同 tong2 | same, together | တူ | 同学/同學 tong2 xue2 | classmate | အတန်းဖော်',
  ]],
  ['P3', 'people', [
    '先 xian1 | first | အရင် | 先生 xian1 sheng5 | Mr; husband | ဦး၊ ခင်ပွန်း',
    '姐 jie3 | older sister | အစ်မ | 姐姐 jie3 jie5 | older sister | အစ်မ',
    '医/醫 yi1 | doctor, medicine | ဆေး | 医生/醫生 yi1 sheng1 | doctor | ဆရာဝန်',
    '名 ming2 | name | နာမည် | 名字 ming2 zi5 | name | နာမည်',
    '字 zi4 | character, word | စာလုံး | 汉字/漢字 han4 zi4 | Chinese character | တရုတ်စာလုံး',
  ]],
  ['Q1', 'ask', [
    '吗/嗎 ma5 | (yes/no question) | လား | 好吗/好嗎 hao3 ma5 | OK? | ကောင်းလား',
    '呢 ne5 | (and …?) | ကော | 你呢 ni3 ne5 | and you? | သင်ကော',
    '什 shen2 | what (in 什么) | ဘာ (什么 တွင်) | 什么/什麼 shen2 me5 | what | ဘာ',
    '么/麼 me5 | (in 什么, 怎么) | (什么၊ 怎么 တွင်) | 怎么/怎麼 zen3 me5 | how | ဘယ်လို',
    '谁/誰 shei2 | who | ဘယ်သူ | 是谁/是誰 shi4 shei2 | who is it? | ဘယ်သူလဲ',
  ]],
  ['Q2', 'ask', [
    '哪 na3 | which | ဘယ် | 哪里/哪裡 na3 li3 | where | ဘယ်မှာ',
    '那 na4 | that | ဟို | 那个/那個 na4 ge5 | that one | ဟိုဟာ',
    '这/這 zhe4 | this | ဒီ | 这个/這個 zhe4 ge5 | this one | ဒီဟာ',
    '几/幾 ji3 | how many | ဘယ်နှစ် | 几点/幾點 ji3 dian3 | what time? | ဘယ်နှစ်နာရီလဲ',
    '怎 zen3 | how | ဘယ်လို | 怎么样/怎麼樣 zen3 me5 yang4 | how is it? | ဘယ်လိုလဲ',
  ]],
  ['Q3', 'ask', [
    '的 de5 | (of, ’s) | ၏ | 我的 wo3 de5 | my, mine | ကျွန်ုပ်၏',
    '了 le5 | (done, changed) | ပြီ | 好了 hao3 le5 | done, ready | ရပြီ',
    '很 hen3 | very | အလွန် | 很好 hen3 hao3 | very good | အရမ်းကောင်း',
    '都 dou1 | all, both | အားလုံး | 都是 dou1 shi4 | all are | အားလုံး ဖြစ်သည်',
    '和 he2 | and, with | နှင့် | 我和你 wo3 he2 ni3 | you and me | ကျွန်ုပ်နှင့် သင်',
  ]],
  ['Q4', 'ask', [
    '没/沒 mei2 | not (have) | မ | 没有/沒有 mei2 you3 | don’t have | မရှိဘူး',
    '会/會 hui4 | can (a learned skill) | တတ်သည် | 不会/不會 bu2 hui4 | can’t | မတတ်ဘူး',
    '能 neng2 | can, be able | နိုင်သည် | 能不能 neng2 bu5 neng2 | can or not? | ရနိုင်မလား',
    '请/請 qing3 | please; invite | ကျေးဇူးပြု၍ | 请问/請問 qing3 wen4 | excuse me, may I ask | မေးပါရစေ',
    '样/樣 yang4 | kind, way | ပုံ | 一样/一樣 yi2 yang4 | the same | အတူတူပဲ',
  ]],
  ['T1', 'time', [
    '午 wu3 | noon | မွန်းတည့် | 中午 zhong1 wu3 | noon | နေ့လယ်',
    '后/後 hou4 | after, behind | နောက် | 以后/以後 yi3 hou4 | after, later | နောက်ပိုင်း',
    '前 qian2 | before, front | ရှေ့ | 以前 yi3 qian2 | before | အရင်က',
    '点/點 dian3 | o’clock; a little | နာရီ၊ နည်းနည်း | 一点儿/一點兒 yi4 dianr3 | a little | နည်းနည်း',
    '分 fen1 | minute; divide | မိနစ် | 分钟/分鐘 fen1 zhong1 | minute | မိနစ်',
  ]],
  ['T2', 'time', [
    '星 xing1 | star | ကြယ် | 星期 xing1 qi1 | week | ရက်သတ္တပတ်',
    '期 qi1 | period | ကာလ | 星期一 xing1 qi1 yi1 | Monday | တနင်္လာနေ့',
    '号/號 hao4 | date; number | ရက်၊ နံပါတ် | 几号/幾號 ji3 hao4 | what date? | ဘယ်နှရက်လဲ',
    '现/現 xian4 | now | ယခု | 现在/現在 xian4 zai4 | now | အခု',
    '钟/鐘 zhong1 | clock | နာရီ | 点钟/點鐘 dian3 zhong1 | o’clock | နာရီ',
  ]],
  ['T3', 'time', [
    '昨 zuo2 | yesterday | မနေ့ | 昨天 zuo2 tian1 | yesterday | မနေ့က',
    '候 hou4 | time; wait | အချိန် | 时候/時候 shi2 hou5 | time, when | အချိန်',
    '再 zai4 | again | ထပ် | 再见/再見 zai4 jian4 | goodbye | နောက်မှ တွေ့မယ်',
    '见/見 jian4 | see, meet | တွေ့ | 看见/看見 kan4 jian4 | see | မြင်',
    '起 qi3 | rise, get up | ထ | 对不起/對不起 dui4 bu5 qi3 | sorry | တောင်းပန်ပါတယ်',
  ]],
  ['E1', 'life', [
    '吃 chi1 | eat | စား | 吃饭/吃飯 chi1 fan4 | have a meal | ထမင်းစား',
    '喝 he1 | drink | သောက် | 喝茶 he1 cha2 | drink tea | လက်ဖက်ရည်သောက်',
    '看 kan4 | look, watch | ကြည့် | 看书/看書 kan4 shu1 | read a book | စာဖတ်',
    '说/說 shuo1 | speak | ပြော | 说话/說話 shuo1 hua4 | talk | စကားပြော',
    '去 qu4 | go | သွား | 去年 qu4 nian2 | last year | မနှစ်က',
  ]],
  ['E2', 'life', [
    '来/來 lai2 | come | လာ | 回来/回來 hui2 lai2 | come back | ပြန်လာ',
    '家 jia1 | home, family | အိမ်၊ မိသားစု | 回家 hui2 jia1 | go home | အိမ်ပြန်',
    '学/學 xue2 | study | သင်ယူ | 学生/學生 xue2 sheng5 | student | ကျောင်းသား',
    '生 sheng1 | be born, life | မွေး၊ ဘဝ | 生病 sheng1 bing4 | get ill | နေမကောင်းဖြစ်',
    '年 nian2 | year | နှစ် | 今年 jin1 nian2 | this year | ယခုနှစ်',
  ]],
  ['E3', 'life', [
    '爱/愛 ai4 | love | ချစ် | 爱好/愛好 ai4 hao4 | hobby | ဝါသနာ',
    '想 xiang3 | think, want | စဉ်းစား၊ လိုချင် | 我想 wo3 xiang3 | I’d like to | ကျွန်ုပ် လိုချင်တယ်',
    '买/買 mai3 | buy | ဝယ် | 买东西/買東西 mai3 dong1 xi5 | go shopping | ဈေးဝယ်',
    '开/開 kai1 | open | ဖွင့် | 开车/開車 kai1 che1 | drive a car | ကားမောင်း',
    '走 zou3 | walk | လမ်းလျှောက် | 走路 zou3 lu4 | walk, go on foot | လမ်းလျှောက်',
  ]],
  ['E4', 'life', [
    '车/車 che1 | vehicle | ကား၊ ယာဉ် | 车站/車站 che1 zhan4 | station, stop | ဘူတာ၊ မှတ်တိုင်',
    '饭/飯 fan4 | rice, meal | ထမင်း | 晚饭/晚飯 wan3 fan4 | dinner | ညစာ',
    '茶 cha2 | tea | လက်ဖက်ရည် | 绿茶/綠茶 lv4 cha2 | green tea | ရေနွေးကြမ်း',
    '书/書 shu1 | book | စာအုပ် | 书店/書店 shu1 dian4 | bookshop | စာအုပ်ဆိုင်',
    '钱/錢 qian2 | money | ငွေ | 多少钱/多少錢 duo1 shao5 qian2 | how much is it? | ဘယ်လောက်လဲ',
  ]],
  ['E5', 'life', [
    '今 jin1 | now, today | ယခု၊ ယနေ့ | 今天 jin1 tian1 | today | ယနေ့',
    '明 ming2 | bright | လင်း | 明天 ming2 tian1 | tomorrow | မနက်ဖြန်',
    '时/時 shi2 | time | အချိန် | 时间/時間 shi2 jian1 | time | အချိန်',
    '多 duo1 | many | များ | 多少 duo1 shao5 | how many | ဘယ်လောက်',
    '少 shao3 | few | နည်း | 不少 bu4 shao3 | quite a lot | မနည်းဘူး',
  ]],
  ['H1', 'home', [
    '国/國 guo2 | country | နိုင်ငံ | 外国/外國 wai4 guo2 | foreign country | နိုင်ငံခြား',
    '京 jing1 | capital | မြို့တော် | 北京 bei3 jing1 | Beijing | ပေကျင်း',
    '北 bei3 | north | မြောက် | 北方 bei3 fang1 | the north | မြောက်ပိုင်း',
    '住 zhu4 | live, stay | နေ | 住在 zhu4 zai4 | live in | …မှာ နေ',
    '里/裡 li3 | inside | အထဲ | 这里/這裡 zhe4 li3 | here | ဒီမှာ',
  ]],
  ['H2', 'home', [
    '店 dian4 | shop | ဆိုင် | 饭店/飯店 fan4 dian4 | restaurant, hotel | စားသောက်ဆိုင်',
    '院 yuan4 | yard; institution | ဝင်း | 医院/醫院 yi1 yuan4 | hospital | ဆေးရုံ',
    '校 xiao4 | school | ကျောင်း | 学校/學校 xue2 xiao4 | school | ကျောင်း',
    '商 shang1 | trade | ကုန်သွယ် | 商店 shang1 dian4 | shop, store | ဆိုင်',
    '面 mian4 | face; side; noodles | မျက်နှာ၊ ဘက် | 面条/麵條 mian4 tiao2 | noodles | ခေါက်ဆွဲ',
  ]],
  ['H3', 'home', [
    '桌 zhuo1 | table | စားပွဲ | 桌子 zhuo1 zi5 | table | စားပွဲ',
    '椅 yi3 | chair | ကုလားထိုင် | 椅子 yi3 zi5 | chair | ကုလားထိုင်',
    '杯 bei1 | cup | ခွက် | 杯子 bei1 zi5 | cup, glass | ခွက်',
    '衣 yi1 | clothes | အဝတ် | 衣服 yi1 fu5 | clothes | အဝတ်အစား',
    '服 fu2 | clothes; serve | အဝတ်၊ ဝန်ဆောင် | 舒服 shu1 fu5 | comfortable | သက်တောင့်သက်သာ',
  ]],
  ['H4', 'home', [
    '电/電 dian4 | electricity | လျှပ်စစ် | 电话/電話 dian4 hua4 | telephone | တယ်လီဖုန်း',
    '视/視 shi4 | look at | ကြည့် | 电视/電視 dian4 shi4 | television | ရုပ်မြင်သံကြား',
    '脑/腦 nao3 | brain | ဦးနှောက် | 电脑/電腦 dian4 nao3 | computer | ကွန်ပျူတာ',
    '影 ying3 | shadow; film | အရိပ် | 电影/電影 dian4 ying3 | film, movie | ရုပ်ရှင်',
    '机/機 ji1 | machine | စက် | 机器/機器 ji1 qi4 | machine | စက်',
  ]],
  ['H5', 'home', [
    '东/東 dong1 | east | အရှေ့ | 东西/東西 dong1 xi5 | thing | ပစ္စည်း',
    '西 xi1 | west | အနောက် | 西方 xi1 fang1 | the West | အနောက်တိုင်း',
    '飞/飛 fei1 | fly | ပျံ | 飞机/飛機 fei1 ji1 | aeroplane | လေယာဉ်',
    '租 zu1 | rent | ငှား | 出租车/出租車 chu1 zu1 che1 | taxi | အငှားကား',
    '话/話 hua4 | speech, words | စကား | 普通话/普通話 pu3 tong1 hua4 | Mandarin | မန္ဒရင်း',
  ]],
  ['A1', 'act', [
    '做 zuo4 | do, make | လုပ် | 做饭/做飯 zuo4 fan4 | cook | ချက်ပြုတ်',
    '工 gong1 | work | အလုပ် | 工作 gong1 zuo4 | work, job | အလုပ်',
    '作 zuo4 | do, work | လုပ် | 作业/作業 zuo4 ye4 | homework | အိမ်စာ',
    '叫 jiao4 | call; be called | ခေါ် | 叫什么/叫什麼 jiao4 shen2 me5 | what is … called? | ဘာခေါ်လဲ',
    '回 hui2 | return | ပြန် | 回答 hui2 da2 | answer | ဖြေ',
  ]],
  ['A2', 'act', [
    '听/聽 ting1 | listen | နားထောင် | 听懂/聽懂 ting1 dong3 | understand (by listening) | နားလည်',
    '读/讀 du2 | read aloud | ဖတ် | 读书/讀書 du2 shu1 | read, study | စာဖတ်',
    '写/寫 xie3 | write | ရေး | 写字/寫字 xie3 zi4 | write characters | စာရေး',
    '睡 shui4 | sleep | အိပ် | 午睡 wu3 shui4 | afternoon nap | နေ့လယ်အိပ်',
    '觉/覺 jiao4 | sleep (in 睡觉) | အိပ်ခြင်း | 睡觉/睡覺 shui4 jiao4 | go to sleep | အိပ်',
  ]],
  ['A3', 'act', [
    '认/認 ren4 | recognise | သိ | 认识/認識 ren4 shi5 | know (a person) | သိ',
    '识/識 shi2 | know | သိ | 知识/知識 zhi1 shi5 | knowledge | အသိပညာ',
    '谢/謝 xie4 | thank | ကျေးဇူးတင် | 谢谢/謝謝 xie4 xie5 | thank you | ကျေးဇူးတင်ပါတယ်',
    '喜 xi3 | happy; like | ဝမ်းသာ | 喜欢/喜歡 xi3 huan5 | like | ကြိုက်',
    '欢/歡 huan1 | happy | ပျော် | 欢乐/歡樂 huan1 le4 | joy | ပျော်ရွှင်မှု',
  ]],
  ['A4', 'act', [
    '打 da3 | hit; make (a call) | ရိုက် | 打电话/打電話 da3 dian4 hua4 | make a phone call | ဖုန်းဆက်',
    '坐 zuo4 | sit; take (transport) | ထိုင်၊ စီး | 请坐/請坐 qing3 zuo4 | please sit | ထိုင်ပါ',
    '出 chu1 | go out | ထွက် | 出去 chu1 qu5 | go out | အပြင်ထွက်',
    '对/對 dui4 | correct; towards | မှန် | 对了/對了 dui4 le5 | that’s right | မှန်ပြီ',
    '喂 wei4 | hello (on the phone) | ဟယ်လို (ဖုန်း) | 喂，你好 wei4 ni3 hao3 | hello? (phone) | ဟယ်လို',
  ]],
  ['F1', 'food', [
    '菜 cai4 | vegetable; dish | ဟင်းသီးဟင်းရွက်၊ ဟင်း | 点菜/點菜 dian3 cai4 | order food | ဟင်းမှာ',
    '米 mi3 | rice (uncooked) | ဆန် | 米饭/米飯 mi3 fan4 | cooked rice | ထမင်း',
    '苹/蘋 ping2 | apple (in 苹果) | ပန်းသီး | 苹果/蘋果 ping2 guo3 | apple | ပန်းသီး',
    '果 guo3 | fruit | အသီး | 水果 shui3 guo3 | fruit | သစ်သီး',
    '猫/貓 mao1 | cat | ကြောင် | 小猫/小貓 xiao3 mao1 | kitten | ကြောင်ပေါက်စ',
  ]],
  ['F2', 'food', [
    '狗 gou3 | dog | ခွေး | 小狗 xiao3 gou3 | puppy | ခွေးပေါက်စ',
    '冷 leng3 | cold | အေး | 很冷 hen3 leng3 | very cold | အရမ်းအေး',
    '热/熱 re4 | hot | ပူ | 热水/熱水 re4 shui3 | hot water | ရေနွေး',
    '雨 yu3 | rain | မိုး | 下雨 xia4 yu3 | to rain | မိုးရွာ',
    '气/氣 qi4 | air; weather | လေ | 生气/生氣 sheng1 qi4 | get angry | စိတ်ဆိုး',
  ]],
  ['F3', 'phrase', [
    '高 gao1 | tall, high | မြင့် | 高兴/高興 gao1 xing4 | happy, glad | ဝမ်းသာ',
    '兴/興 xing4 | interest | စိတ်ဝင်စား | 兴趣/興趣 xing4 qu4 | interest | စိတ်ဝင်စားမှု',
    '漂 piao4 | pretty (in 漂亮) | လှ (漂亮 တွင်) | 漂亮 piao4 liang5 | pretty | လှ',
    '亮 liang4 | bright | လင်း | 月亮 yue4 liang5 | the moon | လ',
    '太 tai4 | too, very | အလွန် | 太好了 tai4 hao3 le5 | great! | အရမ်းကောင်းတယ်',
  ]],
  ['F4', 'phrase', [
    '汉/漢 han4 | Chinese (Han) | တရုတ် | 汉语/漢語 han4 yu3 | Chinese language | တရုတ်ဘာသာ',
    '语/語 yu3 | language | ဘာသာစကား | 英语/英語 ying1 yu3 | English | အင်္ဂလိပ်ဘာသာ',
    '客 ke4 | guest | ဧည့်သည် | 不客气/不客氣 bu2 ke4 qi5 | you’re welcome | ရပါတယ်',
    '关/關 guan1 | close; concern | ပိတ် | 没关系/沒關係 mei2 guan1 xi5 | it doesn’t matter | ကိစ္စမရှိပါဘူး',
    '系/係 xi4 | relate | ဆက်စပ် | 关系/關係 guan1 xi5 | relationship | ဆက်ဆံရေး',
  ]],

  // ── Level 2 · Intermediate ──
  ['K1', 'family', [
    '哥 ge1 | older brother | အစ်ကို | 哥哥 ge1 ge5 | older brother | အစ်ကို',
    '弟 di4 | younger brother | ညီ၊ မောင် | 弟弟 di4 di5 | younger brother | ညီလေး',
    '妹 mei4 | younger sister | ညီမ | 妹妹 mei4 mei5 | younger sister | ညီမလေး',
    '丈 zhang4 | husband (in 丈夫) | ခင်ပွန်း (丈夫 တွင်) | 丈夫 zhang4 fu5 | husband | ခင်ပွန်း',
    '夫 fu1 | man; husband | ယောကျ်ား | 夫妻 fu1 qi1 | husband and wife | လင်မယား',
  ]],
  ['K2', 'family', [
    '妻 qi1 | wife | ဇနီး | 妻子 qi1 zi5 | wife | ဇနီး',
    '孩 hai2 | child | ကလေး | 孩子 hai2 zi5 | child | ကလေး',
    '男 nan2 | man, male | ယောကျ်ား | 男人 nan2 ren2 | man | အမျိုးသား',
    '您 nin2 | you (polite) | ခင်ဗျား၊ ရှင် | 您好 nin2 hao3 | hello (polite) | မင်္ဂလာပါ',
    '它 ta1 | it | ၎င်း | 它们/它們 ta1 men5 | they (things, animals) | ၎င်းတို့',
  ]],
  ['K3', 'family', [
    '身 shen1 | body | ကိုယ် | 身体/身體 shen1 ti3 | body, health | ကျန်းမာရေး',
    '体/體 ti3 | body | ခန္ဓာ | 体育/體育 ti3 yu4 | sports, PE | အားကစား',
    '手 shou3 | hand | လက် | 手机/手機 shou3 ji1 | mobile phone | မိုဘိုင်းဖုန်း',
    '眼 yan3 | eye | မျက်လုံး | 眼镜/眼鏡 yan3 jing4 | glasses | မျက်မှန်',
    '睛 jing1 | eyeball | မျက်လုံး | 眼睛 yan3 jing5 | eye | မျက်လုံး',
  ]],
  ['K4', 'family', [
    '病 bing4 | illness | ရောဂါ | 病人 bing4 ren2 | patient | လူနာ',
    '药/藥 yao4 | medicine | ဆေး | 吃药/吃藥 chi1 yao4 | take medicine | ဆေးသောက်',
    '累 lei4 | tired | ပင်ပန်း | 很累 hen3 lei4 | very tired | အရမ်းပင်ပန်း',
    '休 xiu1 | rest | အနား | 休息 xiu1 xi5 | rest | အနားယူ',
    '息 xi1 | breath; rest | အသက်ရှူ | 消息 xiao1 xi5 | news | သတင်း',
  ]],
  ['W1', 'weather', [
    '早 zao3 | early; morning | စော | 早上 zao3 shang5 | morning | မနက်',
    '晚 wan3 | late; evening | နောက်ကျ၊ ည | 晚上 wan3 shang5 | evening | ည',
    '每 mei3 | every | တိုင်း | 每天 mei3 tian1 | every day | နေ့တိုင်း',
    '次 ci4 | time (occurrence) | ကြိမ် | 一次 yi2 ci4 | once | တစ်ကြိမ်',
    '第 di4 | (makes ordinals) | ပထမ စသည် | 第一 di4 yi1 | first | ပထမ',
  ]],
  ['W2', 'weather', [
    '已 yi3 | already | ပြီးပြီ | 已经/已經 yi3 jing1 | already | ပြီးပြီ',
    '经/經 jing1 | pass through | ဖြတ်သန်း | 经常/經常 jing1 chang2 | often | မကြာခဏ',
    '正 zheng4 | just; right | မှန် | 正在 zheng4 zai4 | in the middle of (doing) | …နေဆဲ',
    '着/著 zhe5 | (ongoing state) | …နေ | 看着/看著 kan4 zhe5 | looking at | ကြည့်နေ',
    '过/過 guo4 | pass; (have done) | ဖြတ်၊ ဖူး | 过去/過去 guo4 qu4 | the past | အတိတ်',
  ]],
  ['W3', 'weather', [
    '晴 qing2 | sunny | နေသာ | 晴天 qing2 tian1 | sunny day | နေသာသောနေ့',
    '阴/陰 yin1 | cloudy | တိမ်ထူ | 阴天/陰天 yin1 tian1 | cloudy day | တိမ်ထူသောနေ့',
    '雪 xue3 | snow | နှင်း | 下雪 xia4 xue3 | to snow | နှင်းကျ',
    '半 ban4 | half | တစ်ဝက် | 一半 yi2 ban4 | half | တစ်ဝက်',
    '完 wan2 | finish | ပြီး | 完了 wan2 le5 | finished | ပြီးပြီ',
  ]],
  ['C1', 'things', [
    '颜/顏 yan2 | face; colour | အရောင် | 颜色/顏色 yan2 se4 | colour | အရောင်',
    '色 se4 | colour | အရောင် | 绿色/綠色 lv4 se4 | green | အစိမ်းရောင်',
    '白 bai2 | white | အဖြူ | 白色 bai2 se4 | white | အဖြူရောင်',
    '黑 hei1 | black | အမည်း | 黑色 hei1 se4 | black | အမည်းရောင်',
    '红/紅 hong2 | red | အနီ | 红色/紅色 hong2 se4 | red | အနီရောင်',
  ]],
  ['C2', 'things', [
    '鸡/雞 ji1 | chicken | ကြက် | 鸡蛋/雞蛋 ji1 dan4 | egg | ကြက်ဥ',
    '蛋 dan4 | egg | ဥ | 蛋糕 dan4 gao1 | cake | ကိတ်မုန့်',
    '牛 niu2 | cow | နွား | 牛奶 niu2 nai3 | milk | နွားနို့',
    '奶 nai3 | milk | နို့ | 奶奶 nai3 nai5 | grandma (dad’s mum) | အဖွား',
    '羊 yang2 | sheep | သိုး | 羊肉 yang2 rou4 | mutton | သိုးသား',
  ]],
  ['C3', 'things', [
    '肉 rou4 | meat | အသား | 牛肉 niu2 rou4 | beef | အမဲသား',
    '鱼/魚 yu2 | fish | ငါး | 钓鱼/釣魚 diao4 yu2 | go fishing | ငါးမျှား',
    '瓜 gua1 | melon | သခွားမျိုး | 西瓜 xi1 gua1 | watermelon | ဖရဲသီး',
    '咖 ka1 | (in 咖啡) | (咖啡 တွင်) | 咖啡 ka1 fei1 | coffee | ကော်ဖီ',
    '啡 fei1 | (in 咖啡) | (咖啡 တွင်) | 咖啡厅/咖啡廳 ka1 fei1 ting1 | café | ကော်ဖီဆိုင်',
  ]],
  ['C4', 'things', [
    '报/報 bao4 | report | သတင်း | 报纸/報紙 bao4 zhi3 | newspaper | သတင်းစာ',
    '纸/紙 zhi3 | paper | စက္ကူ | 白纸/白紙 bai2 zhi3 | blank paper | စက္ကူဖြူ',
    '铅/鉛 qian1 | lead (metal) | ခဲ | 铅笔/鉛筆 qian1 bi3 | pencil | ခဲတံ',
    '笔/筆 bi3 | pen | ဘောပင် | 笔记本/筆記本 bi3 ji4 ben3 | notebook | မှတ်စုစာအုပ်',
    '表 biao3 | watch; form | နာရီ၊ ပုံစံ | 手表/手錶 shou3 biao3 | wristwatch | လက်ပတ်နာရီ',
  ]],
  ['C5', 'things', [
    '件 jian4 | (for clothes, matters) | ထည် (မျိုးပြ) | 一件衣服 yi2 jian4 yi1 fu5 | a piece of clothing | အဝတ်တစ်ထည်',
    '票 piao4 | ticket | လက်မှတ် | 车票/車票 che1 piao4 | bus or train ticket | ကားလက်မှတ်',
    '门/門 men2 | door | တံခါး | 门口/門口 men2 kou3 | doorway | တံခါးဝ',
    '床 chuang2 | bed | အိပ်ရာ | 起床 qi3 chuang2 | get up | အိပ်ရာထ',
    '房 fang2 | house, room | အိမ်၊ အခန်း | 房间/房間 fang2 jian1 | room | အခန်း',
  ]],
  ['L1', 'travel', [
    '间/間 jian1 | room; between | ကြား | 中间/中間 zhong1 jian1 | middle | အလယ်',
    '宾/賓 bin1 | guest | ဧည့်သည် | 宾馆/賓館 bin1 guan3 | hotel | ဟိုတယ်',
    '馆/館 guan3 | hall, building | ခန်းမ | 图书馆/圖書館 tu2 shu1 guan3 | library | စာကြည့်တိုက်',
    '公 gong1 | public | အများ | 公园/公園 gong1 yuan2 | park | ပန်းခြံ',
    '司 si1 | manage | စီမံ | 公司 gong1 si1 | company | ကုမ္ပဏီ',
  ]],
  ['L2', 'travel', [
    '场/場 chang3 | field, place | ကွင်း | 机场/機場 ji1 chang3 | airport | လေဆိပ်',
    '路 lu4 | road | လမ်း | 马路/馬路 ma3 lu4 | road, street | လမ်းမ',
    '旅 lv3 | travel | ခရီး | 旅游/旅遊 lv3 you2 | travel, tour | ခရီးသွား',
    '游 you2 | swim; tour | ရေကူး၊ လည်ပတ် | 游客/遊客 you2 ke4 | tourist | ခရီးသွားဧည့်သည်',
    '远/遠 yuan3 | far | ဝေး | 很远/很遠 hen3 yuan3 | very far | အရမ်းဝေး',
  ]],
  ['L3', 'travel', [
    '近 jin4 | near | နီး | 附近 fu4 jin4 | nearby | အနီးအနား',
    '离/離 li2 | away from | …မှ ဝေး | 离开/離開 li2 kai1 | leave | ထွက်ခွာ',
    '旁 pang2 | side | ဘေး | 旁边/旁邊 pang2 bian1 | beside | ဘေးမှာ',
    '边/邊 bian1 | side | ဘက် | 左边/左邊 zuo3 bian5 | left side | ဘယ်ဘက်',
    '左 zuo3 | left | ဘယ် | 左手 zuo3 shou3 | left hand | ဘယ်လက်',
  ]],
  ['L4', 'travel', [
    '右 you4 | right | ညာ | 右边/右邊 you4 bian5 | right side | ညာဘက်',
    '外 wai4 | outside | အပြင် | 外面 wai4 mian5 | outside | အပြင်မှာ',
    '汽 qi4 | steam | ရေနွေးငွေ့ | 汽车/汽車 qi4 che1 | car | ကား',
    '共 gong4 | together, shared | အတူ | 公共汽车/公共汽車 gong1 gong4 qi4 che1 | bus | ဘတ်စ်ကား',
    '往 wang3 | towards | …ဆီသို့ | 往前走 wang3 qian2 zou3 | go straight ahead | ရှေ့တည့်တည့် သွား',
  ]],
  ['S1', 'school', [
    '教 jiao4 | teach | သင် | 教室 jiao4 shi4 | classroom | စာသင်ခန်း',
    '室 shi4 | room | အခန်း | 办公室/辦公室 ban4 gong1 shi4 | office | ရုံးခန်း',
    '课/課 ke4 | class, lesson | သင်ခန်းစာ | 上课/上課 shang4 ke4 | go to class | အတန်းတက်',
    '考 kao3 | test | စစ်ဆေး | 考试/考試 kao3 shi4 | exam | စာမေးပွဲ',
    '试/試 shi4 | try | စမ်း | 试试/試試 shi4 shi5 | give it a try | စမ်းကြည့်',
  ]],
  ['S2', 'school', [
    '题/題 ti2 | question, topic | မေးခွန်း | 问题/問題 wen4 ti2 | question, problem | မေးခွန်း၊ ပြဿနာ',
    '问/問 wen4 | ask | မေး | 问路/問路 wen4 lu4 | ask the way | လမ်းမေး',
    '答 da2 | answer | ဖြေ | 答案 da2 an4 | answer | အဖြေ',
    '懂 dong3 | understand | နားလည် | 懂了 dong3 le5 | got it | နားလည်ပြီ',
    '错/錯 cuo4 | wrong | မှား | 不错/不錯 bu2 cuo4 | not bad | မဆိုးဘူး',
  ]],
  ['S3', 'school', [
    '班 ban1 | class; shift | အတန်း | 上班 shang4 ban1 | go to work | အလုပ်သွား',
    '事 shi4 | matter, thing | ကိစ္စ | 事情 shi4 qing5 | matter | ကိစ္စ',
    '情 qing2 | feeling | ခံစားချက် | 心情 xin1 qing2 | mood | စိတ်အခြေအနေ',
    '介 jie4 | introduce | မိတ်ဆက် | 介绍/介紹 jie4 shao4 | introduce | မိတ်ဆက်',
    '绍/紹 shao4 | (in 介绍) | (介绍 တွင်) | 自我介绍/自我介紹 zi4 wo3 jie4 shao4 | introduce yourself | ကိုယ့်ကိုယ်ကို မိတ်ဆက်',
  ]],
  ['S4', 'school', [
    '准/準 zhun3 | accurate | တိကျ | 准备/準備 zhun3 bei4 | prepare | ပြင်ဆင်',
    '备/備 bei4 | prepare | ပြင် | 准备好/準備好 zhun3 bei4 hao3 | ready | အသင့်',
    '始 shi3 | begin | စ | 开始/開始 kai1 shi3 | begin | စတင်',
    '帮/幫 bang1 | help | ကူညီ | 帮忙/幫忙 bang1 mang2 | help out | ကူညီ',
    '助 zhu4 | help | ကူ | 帮助/幫助 bang1 zhu4 | help | အကူအညီ',
  ]],
  ['S5', 'school', [
    '务/務 wu4 | affair, service | ဝန်ဆောင်မှု | 服务/服務 fu2 wu4 | service | ဝန်ဆောင်မှု',
    '员/員 yuan2 | member, staff | ဝန်ထမ်း | 服务员/服務員 fu2 wu4 yuan2 | waiter | စားပွဲထိုး',
    '运/運 yun4 | move; luck | ရွှေ့ | 运动/運動 yun4 dong4 | sport, exercise | လေ့ကျင့်ခန်း',
    '动/動 dong4 | move | လှုပ် | 动物/動物 dong4 wu4 | animal | တိရစ္ဆာန်',
    '送 song4 | send; give | ပို့ | 送给/送給 song4 gei3 | give as a gift | လက်ဆောင်ပေး',
  ]],
  ['V1', 'hobby', [
    '唱 chang4 | sing | ဆို | 唱歌 chang4 ge1 | sing | သီချင်းဆို',
    '歌 ge1 | song | သီချင်း | 歌手 ge1 shou3 | singer | အဆိုတော်',
    '跳 tiao4 | jump | ခုန် | 跳舞 tiao4 wu3 | dance | ကခုန်',
    '舞 wu3 | dance | က | 舞会/舞會 wu3 hui4 | dance party | ကပွဲ',
    '玩 wan2 | play | ကစား | 好玩 hao3 wan2 | fun | ပျော်စရာကောင်း',
  ]],
  ['V2', 'hobby', [
    '跑 pao3 | run | ပြေး | 跑步 pao3 bu4 | jog | ပြေး',
    '步 bu4 | step | ခြေလှမ်း | 散步 san4 bu4 | take a walk | လမ်းလျှောက်',
    '踢 ti1 | kick | ကန် | 踢足球 ti1 zu2 qiu2 | play football | ဘောလုံးကန်',
    '足 zu2 | foot | ခြေ | 足球 zu2 qiu2 | football | ဘောလုံး',
    '球 qiu2 | ball | ဘောလုံး | 打球 da3 qiu2 | play ball | ဘောကစား',
  ]],
  ['V3', 'hobby', [
    '篮/籃 lan2 | basket | ခြင်း | 篮球/籃球 lan2 qiu2 | basketball | ဘတ်စကက်ဘော',
    '泳 yong3 | swim | ရေကူး | 游泳 you2 yong3 | swim | ရေကူး',
    '洗 xi3 | wash | ဆေး | 洗手 xi3 shou3 | wash your hands | လက်ဆေး',
    '笑 xiao4 | laugh, smile | ရယ်၊ ပြုံး | 笑话/笑話 xiao4 hua5 | joke | ဟာသ',
    '穿 chuan1 | wear | ဝတ် | 穿衣服 chuan1 yi1 fu5 | get dressed | အဝတ်ဝတ်',
  ]],
  ['V4', 'hobby', [
    '卖/賣 mai4 | sell | ရောင်း | 买卖/買賣 mai3 mai5 | business, trade | အရောင်းအဝယ်',
    '找 zhao3 | look for | ရှာ | 找到 zhao3 dao4 | find | ရှာတွေ့',
    '给/給 gei3 | give; for | ပေး | 给你/給你 gei3 ni3 | here you are | ယူပါ',
    '让/讓 rang4 | let, make | ခိုင်း၊ ခွင့်ပြု | 让我/讓我 rang4 wo3 | let me | ကျွန်ုပ်ကို ခွင့်ပြုပါ',
    '进/進 jin4 | enter | ဝင် | 请进/請進 qing3 jin4 | come in, please | ကြွပါ',
  ]],
  ['V5', 'hobby', [
    '等 deng3 | wait | စောင့် | 等一下 deng3 yi2 xia4 | wait a moment | ခဏစောင့်',
    '告 gao4 | tell | ပြော | 告诉/告訴 gao4 su5 | tell | ပြော',
    '诉/訴 su4 | tell; complain | ပြော | 投诉/投訴 tou2 su4 | complain | တိုင်ကြား',
    '姓 xing4 | surname | မျိုးရိုးအမည် | 姓名 xing4 ming2 | full name | အမည်အပြည့်အစုံ',
    '知 zhi1 | know | သိ | 知道 zhi1 dao5 | know | သိ',
  ]],
  ['V6', 'hobby', [
    '道 dao4 | road, way | လမ်း | 味道 wei4 dao5 | taste | အရသာ',
    '希 xi1 | hope | မျှော်လင့် | 希望 xi1 wang4 | hope | မျှော်လင့်',
    '望 wang4 | look; hope | မျှော် | 失望 shi1 wang4 | disappointed | စိတ်ပျက်',
    '迎 ying2 | welcome | ကြို | 欢迎/歡迎 huan1 ying2 | welcome | ကြိုဆိုပါတယ်',
    '到 dao4 | arrive; to | ရောက် | 到了 dao4 le5 | (we’re) here | ရောက်ပြီ',
  ]],
  ['D1', 'describe', [
    '快 kuai4 | fast | မြန် | 快乐/快樂 kuai4 le4 | happy | ပျော်ရွှင်',
    '乐/樂 le4 | happy | ပျော် | 音乐/音樂 yin1 yue4 | music | ဂီတ',
    '慢 man4 | slow | နှေး | 慢慢 man4 man4 | slowly | ဖြည်းဖြည်း',
    '忙 mang2 | busy | အလုပ်များ | 很忙 hen3 mang2 | very busy | အရမ်း အလုပ်များ',
    '贵/貴 gui4 | expensive | ဈေးကြီး | 太贵了/太貴了 tai4 gui4 le5 | too expensive | ဈေးအရမ်းကြီးတယ်',
  ]],
  ['D2', 'describe', [
    '便 pian2 | cheap (in 便宜) | ဈေးပေါ (便宜 တွင်) | 方便 fang1 bian4 | convenient | အဆင်ပြေ',
    '宜 yi2 | suitable | သင့်တော် | 便宜 pian2 yi5 | cheap | ဈေးပေါ',
    '新 xin1 | new | အသစ် | 新年 xin1 nian2 | New Year | နှစ်သစ်',
    '长/長 chang2 | long | ရှည် | 长城/長城 chang2 cheng2 | the Great Wall | မဟာတံတိုင်းကြီး',
    '真 zhen1 | real; truly | တကယ် | 真的 zhen1 de5 | really | တကယ်',
  ]],
  ['D3', 'describe', [
    '非 fei1 | not; very (in 非常) | မ | 非常 fei1 chang2 | extremely | အလွန်',
    '常 chang2 | often | မကြာခဏ | 常常 chang2 chang2 | often | မကြာခဏ',
    '最 zui4 | most | …ဆုံး | 最好 zui4 hao3 | best | အကောင်းဆုံး',
    '意 yi4 | meaning, idea | အဓိပ္ပာယ် | 意思 yi4 si5 | meaning | အဓိပ္ပာယ်',
    '思 si1 | think | တွေး | 思想 si1 xiang3 | thought | အတွေးအခေါ်',
  ]],
  ['G1', 'link', [
    '因 yin1 | because | ကြောင့် | 因为/因為 yin1 wei4 | because | အကြောင်းကတော့',
    '为/為 wei4 | for; because | အတွက် | 为什么/為什麼 wei4 shen2 me5 | why | ဘာကြောင့်လဲ',
    '所 suo3 | place; so | နေရာ | 所以 suo3 yi3 | so, therefore | ဒါကြောင့်',
    '以 yi3 | use; by | ဖြင့် | 可以 ke3 yi3 | can, may | ရပါတယ်',
    '但 dan4 | but | ဒါပေမဲ့ | 但是 dan4 shi4 | but | ဒါပေမဲ့',
  ]],
  ['G2', 'link', [
    '虽/雖 sui1 | although | သော်လည်း | 虽然/雖然 sui1 ran2 | although | သော်လည်း',
    '然 ran2 | so, like that | ထိုသို့ | 然后/然後 ran2 hou4 | then, after that | ပြီးတော့',
    '还/還 hai2 | still; also | သေး၊ လည်း | 还是/還是 hai2 shi4 | or (in questions) | ဒါမှမဟုတ်',
    '就 jiu4 | then; just | ပဲ | 就是 jiu4 shi4 | exactly | အဲဒါပဲ',
    '也 ye3 | also | လည်း | 也是 ye3 shi4 | is also | လည်း ဖြစ်တယ်',
  ]],
  ['G3', 'link', [
    '可 ke3 | can | ရ | 可能 ke3 neng2 | maybe | ဖြစ်နိုင်တယ်',
    '比 bi3 | compare; than | ထက် | 比较/比較 bi3 jiao4 | fairly; compare | နှိုင်းယှဉ်',
    '别/別 bie2 | don’t; other | …နဲ့၊ တခြား | 别人/別人 bie2 ren5 | other people | တခြားလူ',
    '从/從 cong2 | from | …မှ | 从前/從前 cong2 qian2 | in the past | ဟိုးအရင်က',
    '得 de5 | (how something is done) | …ပုံ | 跑得快 pao3 de5 kuai4 | run fast | မြန်မြန်ပြေး',
  ]],
  ['G4', 'link', [
    '吧 ba5 | (suggestion) | …ရအောင် | 走吧 zou3 ba5 | let’s go | သွားရအောင်',
    '要 yao4 | want; will | လို | 不要 bu2 yao4 | don’t | မလုပ်နဲ့',
    '向 xiang4 | towards | …ဆီသို့ | 向前 xiang4 qian2 | forward | ရှေ့သို့',
    '自 zi4 | self; from | ကိုယ်တိုင် | 自行车/自行車 zi4 xing2 che1 | bicycle | စက်ဘီး',
    '己 ji3 | self | ကိုယ် | 自己 zi4 ji3 | oneself | ကိုယ့်ကိုယ်ကို',
  ]],
]

export const LEVELS = [
  { key: 'basic', groups: ['num', 'core', 'people', 'ask', 'time', 'life', 'home', 'act', 'food', 'phrase'] },
  { key: 'inter', groups: ['family', 'weather', 'things', 'travel', 'school', 'hobby', 'describe', 'link'] },
]

export const GROUPS = LEVELS.flatMap((l) => l.groups.map((key) => ({ key, level: l.key, cols: 5 })))

export const groupByKey = (key) => GROUPS.find((g) => g.key === key) || GROUPS[0]

// Groups switched on by "practise all basics".
export const BASIC_GROUPS = ['num', 'core']

export const SCRIPTS = [
  { key: 'simp', name: '简体', hash: 'simplified', lang: 'zh-Hans', speech: 'zh-CN' },
  { key: 'trad', name: '繁體', hash: 'traditional', lang: 'zh-Hant', speech: 'zh-TW' },
]

// Pinyin for a word: syllables joined, with an apostrophe before a, o or e that starts a later syllable (xī'ān).
const wordMarks = (syls) => syls.map((s, i) => (i && /^[aoe]/.test(s) ? "'" : '') + toMarks(s)).join('')

const parse = (entry, row, script) => {
  const [head, en, my, whead, wen, wmy] = entry.split('|').map((x) => x.trim())
  const [chars, n] = head.split(' ')
  const [s, t = s] = chars.split('/')
  // j: the character in this script, used as the progress key; r: pinyin with tone marks; n: with tone number
  const item = { j: script === 'trad' ? t : s, s, t, n, r: toMarks(n), en, my, row, script }
  if (whead) {
    const [wchars, ...syls] = whead.split(' ')
    const [ws, wt = ws] = wchars.split('/')
    // w: example word in this script, with its pinyin and meanings
    item.w = { j: script === 'trad' ? wt : ws, r: wordMarks(syls), en: wen, my: wmy }
  }
  return item
}

const GROUP_LEVEL = Object.fromEntries(GROUPS.map((g) => [g.key, g.level]))

const build = (script) =>
  RAW.map(([key, group, entries]) => ({ key, group, level: GROUP_LEVEL[group], cells: entries.map((e) => parse(e, key, script)) }))

const ROWS_BY = { simp: build('simp'), trad: build('trad') }
const ITEMS_BY = Object.fromEntries(Object.entries(ROWS_BY).map(([k, rows]) => [k, rows.flatMap((r) => r.cells)]))
const LEVEL_OF_ROW = Object.fromEntries(ROWS_BY.simp.map((r) => [r.key, r.level]))

export const rowsFor = (script) => ROWS_BY[script]
export const itemsFor = (script) => ITEMS_BY[script]
export const ROWS = ROWS_BY.simp
export const levelOfItem = (item) => LEVEL_OF_ROW[item.row]

export const scriptByKey = (key) => SCRIPTS.find((s) => s.key === key)
export const scriptByHash = (hash) => SCRIPTS.find((s) => '#' + s.hash === hash)

export const meaningOf = (item, lang) => (lang === 'my' ? item.my : item.en)

import { toMarks } from './pinyin.js'

// Character rows: [row key, group, entries]. Each entry is
// "simplified[/traditional] pinyin-with-tone-number | English | Burmese".
// The traditional form is given only where it differs.
const RAW = [
  ['N1', 'num', [
    '一 yi1 | one | တစ်',
    '二 er4 | two | နှစ်',
    '三 san1 | three | သုံး',
    '四 si4 | four | လေး',
    '五 wu3 | five | ငါး',
  ]],
  ['N2', 'num', [
    '六 liu4 | six | ခြောက်',
    '七 qi1 | seven | ခုနစ်',
    '八 ba1 | eight | ရှစ်',
    '九 jiu3 | nine | ကိုး',
    '十 shi2 | ten | ဆယ်',
  ]],
  ['N3', 'num', [
    '百 bai3 | hundred | ရာ',
    '千 qian1 | thousand | ထောင်',
    '万/萬 wan4 | ten thousand | သောင်း',
    '两/兩 liang3 | two (of something) | နှစ်ခု',
    '零 ling2 | zero | သုည',
  ]],
  ['B1', 'core', [
    '人 ren2 | person | လူ',
    '大 da4 | big | ကြီး',
    '小 xiao3 | small | သေး',
    '中 zhong1 | middle | အလယ်',
    '上 shang4 | up, above | အပေါ်',
  ]],
  ['B2', 'core', [
    '下 xia4 | down, below | အောက်',
    '口 kou3 | mouth | ပါးစပ်',
    '日 ri4 | sun, day | နေ၊ နေ့',
    '月 yue4 | moon, month | လ',
    '水 shui3 | water | ရေ',
  ]],
  ['B3', 'core', [
    '火 huo3 | fire | မီး',
    '山 shan1 | mountain | တောင်',
    '木 mu4 | tree, wood | သစ်ပင်',
    '土 tu3 | earth, soil | မြေ',
    '天 tian1 | sky, day | ကောင်းကင်',
  ]],
  ['B4', 'core', [
    '子 zi3 | child | ကလေး',
    '女 nv3 | woman | အမျိုးသမီး',
    '我 wo3 | I, me | ကျွန်ုပ်',
    '你 ni3 | you | သင်',
    '他 ta1 | he, him | သူ',
  ]],
  ['B5', 'core', [
    '好 hao3 | good | ကောင်း',
    '不 bu4 | not | မ (ငြင်းခြင်း)',
    '是 shi4 | to be | ဖြစ်သည်',
    '有 you3 | to have | ရှိသည်',
    '在 zai4 | at, in | မှာ၊ တွင်',
  ]],
  ['E1', 'life', [
    '吃 chi1 | eat | စား',
    '喝 he1 | drink | သောက်',
    '看 kan4 | look, watch | ကြည့်',
    '说/說 shuo1 | speak | ပြော',
    '去 qu4 | go | သွား',
  ]],
  ['E2', 'life', [
    '来/來 lai2 | come | လာ',
    '家 jia1 | home, family | အိမ်၊ မိသားစု',
    '学/學 xue2 | study | သင်ယူ',
    '生 sheng1 | be born, life | မွေး၊ ဘဝ',
    '年 nian2 | year | နှစ်',
  ]],
  ['E3', 'life', [
    '爱/愛 ai4 | love | ချစ်',
    '想 xiang3 | think, want | စဉ်းစား၊ လိုချင်',
    '买/買 mai3 | buy | ဝယ်',
    '开/開 kai1 | open | ဖွင့်',
    '走 zou3 | walk | လမ်းလျှောက်',
  ]],
  ['E4', 'life', [
    '车/車 che1 | vehicle | ကား၊ ယာဉ်',
    '饭/飯 fan4 | rice, meal | ထမင်း',
    '茶 cha2 | tea | လက်ဖက်ရည်',
    '书/書 shu1 | book | စာအုပ်',
    '钱/錢 qian2 | money | ငွေ',
  ]],
  ['E5', 'life', [
    '今 jin1 | now, today | ယခု၊ ယနေ့',
    '明 ming2 | bright | လင်း',
    '时/時 shi2 | time | အချိန်',
    '多 duo1 | many | များ',
    '少 shao3 | few | နည်း',
  ]],
]

export const GROUPS = [
  { key: 'num', cols: 5 },
  { key: 'core', cols: 5 },
  { key: 'life', cols: 5 },
]

// Groups switched on by "practise all basics".
export const BASIC_GROUPS = ['num', 'core']

export const SCRIPTS = [
  { key: 'simp', name: '简体', hash: 'simplified', lang: 'zh-Hans', speech: 'zh-CN' },
  { key: 'trad', name: '繁體', hash: 'traditional', lang: 'zh-Hant', speech: 'zh-TW' },
]

const parse = (entry, row, script) => {
  const [head, en, my] = entry.split('|').map((x) => x.trim())
  const [chars, n] = head.split(' ')
  const [s, t = s] = chars.split('/')
  // j: the character in this script, used as the progress key; r: pinyin with tone marks; n: with tone number
  return { j: script === 'trad' ? t : s, s, t, n, r: toMarks(n), en, my, row, script }
}

const build = (script) => RAW.map(([key, group, entries]) => ({ key, group, cells: entries.map((e) => parse(e, key, script)) }))

const ROWS_BY = { simp: build('simp'), trad: build('trad') }
const ITEMS_BY = Object.fromEntries(Object.entries(ROWS_BY).map(([k, rows]) => [k, rows.flatMap((r) => r.cells)]))

export const rowsFor = (script) => ROWS_BY[script]
export const itemsFor = (script) => ITEMS_BY[script]
export const ROWS = ROWS_BY.simp

export const scriptByKey = (key) => SCRIPTS.find((s) => s.key === key)
export const scriptByHash = (hash) => SCRIPTS.find((s) => '#' + s.hash === hash)

export const meaningOf = (item, lang) => (lang === 'my' ? item.my : item.en)

import { toMarks } from './pinyin.js'

// Pinyin sounds: consonants (initials, 声母) and vowels (finals, 韵母), grouped as they are usually taught.
// Each entry is "sound example[/traditional] pinyin-with-tone-number": a common character that uses the sound.
const RAW = {
  initials: [
    ['lips', ['b 八 ba1', 'p 皮 pi2', 'm 妈/媽 ma1', 'f 飞/飛 fei1']],
    ['tip', ['d 大 da4', 't 他 ta1', 'n 你 ni3', 'l 来/來 lai2']],
    ['back', ['g 哥 ge1', 'k 口 kou3', 'h 好 hao3']],
    ['front', ['j 家 jia1', 'q 七 qi1', 'x 小 xiao3']],
    ['curled', ['zh 中 zhong1', 'ch 吃 chi1', 'sh 山 shan1', 'r 人 ren2']],
    ['teeth', ['z 子 zi3', 'c 草 cao3', 's 三 san1']],
    ['semi', ['y 一 yi1', 'w 五 wu3']],
  ],
  finals: [
    ['simple', ['a 大 da4', 'o 波 bo1', 'e 喝 he1', 'i 一 yi1', 'u 五 wu3', 'ü 女 nv3']],
    ['compound', ['ai 爱/愛 ai4', 'ei 黑 hei1', 'ui 水 shui3', 'ao 好 hao3', 'ou 口 kou3', 'iu 六 liu4', 'ie 姐 jie3', 'üe 学/學 xue2', 'er 二 er4']],
    ['nasal', ['an 三 san1', 'en 人 ren2', 'in 今 jin1', 'un 春 chun1', 'ün 云/雲 yun2', 'ang 上 shang4', 'eng 生 sheng1', 'ing 明 ming2', 'ong 中 zhong1']],
  ],
}

const parse = (entry, script) => {
  const [sound, chars, n] = entry.split(' ')
  const [s, t = s] = chars.split('/')
  // j: the example character in this script; r: its pinyin with tone marks
  return { sound, j: script === 'trad' ? t : s, n, r: toMarks(n), script }
}

const build = (script) =>
  Object.fromEntries(Object.entries(RAW).map(([kind, groups]) => [kind, groups.map(([key, entries]) => ({ key, cells: entries.map((e) => parse(e, script)) }))]))

const SOUNDS_BY = { simp: build('simp'), trad: build('trad') }

// { initials: [{ key, cells }], finals: [...] } for a script.
export const soundsFor = (script) => SOUNDS_BY[script]

// The four tones and the neutral tone, shown on "ma". contour: pitch from 1 (low) to 5 (high), start → end.
const TONES_RAW = [
  [1, '妈/媽 ma1', [5, 5]],
  [2, '麻 ma2', [3, 5]],
  [3, '马/馬 ma3', [2, 1, 4]],
  [4, '骂/罵 ma4', [5, 1]],
  [5, '吗/嗎 ma5', [3, 3]],
]

export const tonesFor = (script) =>
  TONES_RAW.map(([tone, head, contour]) => {
    const [chars, n] = head.split(' ')
    const [s, t = s] = chars.split('/')
    return { tone, j: script === 'trad' ? t : s, n, r: toMarks(n), contour, script }
  })

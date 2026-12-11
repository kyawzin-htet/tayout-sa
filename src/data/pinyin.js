// Pinyin helpers. Syllables are stored with a tone number (ma3) and ü written as v (nv3).

const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }
const UNMARK = Object.fromEntries(
  Object.entries(MARKS).flatMap(([base, marks]) => [...marks].map((m, i) => [m, [base, i + 1]])),
)

// "nv3" → "nǚ". The mark goes on a or e, on the o of "ou", otherwise on the last vowel.
export function toMarks(syl) {
  const m = syl.match(/^([a-zv]+)([1-5])$/)
  if (!m) return syl
  const base = m[1].replace(/v/g, 'ü')
  const tone = +m[2]
  if (tone === 5) return base
  let at = base.search(/[ae]/)
  if (at < 0) at = base.indexOf('ou')
  if (at < 0) {
    for (let k = base.length - 1; k >= 0; k--) if (MARKS[base[k]]) { at = k; break }
  }
  return base.slice(0, at) + MARKS[base[at]][tone - 1] + base.slice(at + 1)
}

// Typed pinyin in a comparable form: "Nǚ", "nu:3", "nv3" → "nv3"; a toneless "nu" → "nu".
export function normalize(input) {
  let tone = ''
  let v = input.trim().toLowerCase().replace(/\s+/g, '').replace(/u:/g, 'v')
  v = [...v]
    .map((c) => {
      if (UNMARK[c]) {
        tone = String(UNMARK[c][1])
        c = UNMARK[c][0]
      }
      return c === 'ü' ? 'v' : c
    })
    .join('')
  return v + tone
}

// 'ok' when the typed pinyin matches, 'tone' when only the tone is missing, otherwise 'no'.
// "u" is accepted for "ü", since many keyboards have no ü.
export function accepts(item, input) {
  const v = normalize(input)
  const forms = [item.n, item.n.replace(/v/g, 'u')]
  if (forms.includes(v)) return 'ok'
  if (!/[1-5]$/.test(v) && forms.some((f) => f.slice(0, -1) === v)) return 'tone'
  return 'no'
}

export const toneOf = (item) => +item.n.slice(-1)

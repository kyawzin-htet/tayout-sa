import { BASIC_GROUPS, ROWS, scriptByHash } from '@/data'
import { today } from '@/shared/lib/date.js'
import { loadProgress } from './storage.js'

export const onlyBasic = () => Object.fromEntries(ROWS.map((r) => [r.key, BASIC_GROUPS.includes(r.group)]))

// A new progress state; with sample, it is pre-filled so the chart has something to show.
export function fresh(sample) {
  const st = { script: 'simp', mode: 'learn', group: 'num', on: { N1: true, N2: true, N3: true, B1: true }, s: {}, day: today(), n: 0, ok: 0, streak: 0, best: 0, sample }
  if (sample) {
    const seed = { N1: [5, 5, 4, 5, 4], N2: [4, 3, 4, 2, 3], N3: [3, 1, 2, 2, 1], B1: [2, 0, 1, 1, 0] }
    for (const k in seed)
      ROWS.find((r) => r.key === k).cells.forEach((c, i) => (st.s[c.j] = { b: seed[k][i], c: seed[k][i] * 2, w: i % 3 }))
    Object.assign(st, { n: 24, ok: 20, streak: 4, best: 11 })
  }
  return st
}

// Saved progress, with daily counters reset on a new day and the script taken from the URL hash.
export function init() {
  let st = loadProgress() || fresh(true)
  if (st.day !== today()) st = { ...st, day: today(), n: 0, ok: 0 }
  const h = scriptByHash(location.hash)
  if (h) st = { ...st, script: h.key }
  return st
}

import { itemsFor } from '@/data'
import { level, scriptOf } from '@/features/progress'
import { randomItem, shuffle, weightedPick } from '@/shared/lib/random.js'

// Weighted pick: weaker characters come up more often; never repeats the current card.
export function pickNext(st, current) {
  const pool = itemsFor(scriptOf(st)).filter((i) => st.on[i.row])
  if (!pool.length) return null
  const cand = pool.length > 1 ? pool.filter((i) => i !== current) : pool
  return weightedPick(cand, (i) => (6 - level(st, i.j)) ** 2)
}

// Four options with distinct readings, preferring characters from the selected rows.
export function makeChoices(item, on) {
  const same = itemsFor(item.script).filter((i) => i.n !== item.n)
  const near = same.filter((i) => on[i.row])
  const src = near.length >= 3 ? near : same
  const d = []
  while (d.length < 3) {
    const x = randomItem(src)
    if (!d.some((y) => y.n === x.n)) d.push(x)
  }
  return shuffle([item, ...d])
}

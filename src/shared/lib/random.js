// Picks an item with probability proportional to its weight.
export function weightedPick(items, weightOf) {
  const w = items.map(weightOf)
  let t = Math.random() * w.reduce((a, b) => a + b, 0)
  for (let k = 0; k < items.length; k++) if ((t -= w[k]) <= 0) return items[k]
  return items[items.length - 1]
}

export const randomItem = (items) => items[Math.floor(Math.random() * items.length)]

export const shuffle = (items) => [...items].sort(() => Math.random() - 0.5)

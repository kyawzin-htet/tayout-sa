import { fresh, onlyBasic } from './state.js'
import { scriptOf } from './selectors.js'

export function reducer(st, a) {
  switch (a.type) {
    case 'script':
      return { ...st, script: a.script }
    case 'mode':
      return { ...st, mode: a.mode }
    case 'group':
      return { ...st, group: a.group }
    case 'setRows':
      return { ...st, on: { ...st.on, ...Object.fromEntries(a.rows.map((r) => [r, a.on])) } }
    case 'toggleRow':
      return { ...st, on: { ...st.on, [a.row]: !st.on[a.row] } }
    case 'allBasic':
      return { ...st, on: onlyBasic() }
    case 'reset':
      return { ...fresh(false), on: onlyBasic(), script: scriptOf(st), mode: st.mode, group: st.group }
    case 'score': {
      const e = st.s[a.j] || { b: 0, c: 0, w: 0 }
      const ne = a.ok ? { b: Math.min(5, e.b + 1), c: e.c + 1, w: e.w } : { b: Math.max(0, e.b - 2), c: e.c, w: e.w + 1 }
      const streak = a.ok ? st.streak + 1 : 0
      return { ...st, s: { ...st.s, [a.j]: ne }, n: st.n + 1, ok: st.ok + (a.ok ? 1 : 0), streak, best: Math.max(st.best, streak), sample: false }
    }
    default:
      return st
  }
}

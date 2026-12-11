import { useRef } from 'react'

// One rating per card; correct answers move on a little later so the stamp is seen.
export function useRate(onScore, onAdvance) {
  const done = useRef(false)
  return (ok) => {
    if (done.current) return
    done.current = true
    onScore(ok)
    onAdvance(ok ? 520 : 250)
  }
}

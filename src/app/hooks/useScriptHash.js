import { useEffect, useRef } from 'react'
import { scriptByHash } from '@/data'

// Keeps #simplified / #traditional in the address so each script can be bookmarked,
// and reports back when the user changes the hash.
export function useScriptHash(script, title, onChange) {
  const cb = useRef(onChange)
  cb.current = onChange

  useEffect(() => {
    document.title = `${title} · Tayout Sa`
    if (location.hash !== '#' + script.hash) history.replaceState(null, '', '#' + script.hash)
  }, [script, title])

  useEffect(() => {
    const on = () => {
      const s = scriptByHash(location.hash)
      if (s) cb.current(s.key)
    }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
}

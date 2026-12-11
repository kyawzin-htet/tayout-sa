import { useEffect, useRef } from 'react'

// Keyboard shortcuts, ignored while typing in an input or using modifier keys.
export function useKey(handler) {
  const ref = useRef(handler)
  ref.current = handler
  useEffect(() => {
    const on = (e) => {
      if (e.target.tagName === 'INPUT' || e.metaKey || e.ctrlKey) return
      ref.current(e)
    }
    document.addEventListener('keydown', on)
    return () => document.removeEventListener('keydown', on)
  }, [])
}

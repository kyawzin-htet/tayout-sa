import { useEffect, useRef } from 'react'

// Freehand ink drawing on a canvas that tracks its size. Returns [ref, clear].
export function useDrawingCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let down = false
    let last = null
    const fit = () => {
      const r = cv.getBoundingClientRect()
      const d = devicePixelRatio || 1
      cv.width = r.width * d
      cv.height = r.height * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.lineWidth = Math.max(6, r.width / 34)
      ctx.strokeStyle = ctx.fillStyle = getComputedStyle(document.body).color
    }
    const pt = (e) => {
      const r = cv.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top]
    }
    cv.onpointerdown = (e) => {
      down = true
      last = pt(e)
      cv.setPointerCapture(e.pointerId)
      ctx.beginPath()
      ctx.arc(last[0], last[1], ctx.lineWidth / 2, 0, 7)
      ctx.fill()
    }
    cv.onpointermove = (e) => {
      if (!down) return
      const p = pt(e)
      ctx.beginPath()
      ctx.moveTo(...last)
      ctx.lineTo(...p)
      ctx.stroke()
      last = p
    }
    cv.onpointerup = cv.onpointercancel = () => (down = false)
    const ro = new ResizeObserver(fit)
    ro.observe(cv)
    return () => ro.disconnect()
  }, [])

  const clear = () => {
    const cv = ref.current
    cv.getContext('2d').clearRect(0, 0, cv.width, cv.height)
  }

  return [ref, clear]
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { scriptOf } from '@/features/progress'
import { makeChoices, pickNext } from './deck.js'

// The current practice card and the actions that move through the deck.
export function useDeck(st, dispatch) {
  const [card, setCard] = useState({ item: null, choices: [], id: 0, reveal: false })
  const [stampId, setStampId] = useState(-1)

  // Refs let delayed callbacks see the latest progress and card.
  const stRef = useRef(st)
  const cardRef = useRef(card)
  stRef.current = st
  cardRef.current = card

  const show = useCallback((item, reveal = false) => {
    const s = stRef.current
    setCard((c) => ({ item, choices: item ? makeChoices(item, s.on) : [], id: c.id + 1, reveal }))
  }, [])
  const next = useCallback(() => show(pickNext(stRef.current, cardRef.current.item)), [show])

  // Draw a new card when there is none, its row was switched off, or the script changed.
  const script = scriptOf(st)
  useEffect(() => {
    const item = card.item
    if ((!item && Object.values(st.on).some(Boolean)) || (item && (!st.on[item.row] || item.script !== script))) next()
  }, [st.on, card.item, script, next])

  const reveal = () => setCard((c) => ({ ...c, reveal: true }))
  const score = (ok) => {
    dispatch({ type: 'score', j: card.item.j, ok })
    if (ok) setStampId(card.id)
  }
  // Move on after ms, unless the card already changed.
  const advance = (ms) => {
    const id = card.id
    setTimeout(() => cardRef.current.id === id && next(), ms)
  }

  return { card, stamped: stampId === card.id, show, next, reveal, score, advance }
}

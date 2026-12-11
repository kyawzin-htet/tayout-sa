import { useEffect, useRef, useState } from 'react'
import { accepts } from '@/data'
import { useT } from '@/shared/i18n'
import { speakItem } from '@/shared/lib/speech.js'
import BigChar from '../components/BigChar.jsx'
import Example from '../components/Example.jsx'
import Reading from '../components/Reading.jsx'
import Sheet from '../components/Sheet.jsx'

// Type the pinyin of the character shown, with its tone.
export default function Type({ card, level, stamped, onScore, onAdvance, onNext }) {
  const t = useT()
  const { item } = card
  const [value, setValue] = useState('')
  const [result, setResult] = useState(null)
  // A toneless answer is not scored: the learner is asked to add the tone.
  const [needTone, setNeedTone] = useState(false)
  const input = useRef(null)
  useEffect(() => input.current?.focus({ preventScroll: true }), [])

  const submit = (e) => {
    e.preventDefault()
    if (result !== null) return onNext()
    if (!value.trim()) return
    const verdict = accepts(item, value)
    if (verdict === 'tone') return setNeedTone(true)
    const ok = verdict === 'ok'
    setNeedTone(false)
    setResult(ok)
    onScore(ok)
    speakItem(item)
    if (ok) onAdvance(1400)
  }

  return (
    <>
      <Sheet item={item} level={level} stamped={stamped}>
        <BigChar item={item} />
        <Reading item={item} show={result !== null} />
      </Sheet>
      <form className="ctl" onSubmit={submit}>
        <input
          ref={input}
          id="answer"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          placeholder={t('placeholder')}
          aria-label={t('readingLabel')}
        />
        <button className="btn pri">
          {result === false ? t('next') : t('check')}
          <kbd>Enter</kbd>
        </button>
      </form>
      <div className={`msg${result === true ? ' y' : result === false ? ' n' : ''}`} aria-live="polite">
        {result === null && needTone && t('addTone')}
        {result === true && t('correct')}
        {result === false && t('notQuite', item.j, item.r)}
      </div>
      {result !== null && <Example item={item} />}
    </>
  )
}

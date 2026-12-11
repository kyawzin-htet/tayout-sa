import { useState } from 'react'
import { scriptByKey } from '@/data'
import { useT } from '@/shared/i18n'
import { useKey } from '@/shared/hooks/useKey.js'
import { speakItem } from '@/shared/lib/speech.js'
import Example from '../components/Example.jsx'
import Reading from '../components/Reading.jsx'
import Sheet from '../components/Sheet.jsx'

// Pick the character for the pinyin and meaning shown, from four choices.
export default function Pick({ card, level, stamped, onScore, onAdvance }) {
  const t = useT()
  const { item, choices } = card
  const [picked, setPicked] = useState(null)
  const choose = (i) => {
    if (picked !== null) return
    const ok = choices[i] === item
    setPicked(i)
    onScore(ok)
    speakItem(item)
    if (ok) onAdvance(1400)
  }
  useKey((e) => {
    if (/^[1-4]$/.test(e.key)) choose(+e.key - 1)
    else if (e.key === 'Enter' && picked !== null) onAdvance(0)
  })
  const chosen = picked !== null ? choices[picked] : null

  return (
    <>
      <Sheet item={item} level={level} stamped={stamped} sound={false}>
        <div className="big latin">{item.r}</div>
        <Reading item={item} pinyin={false} />
      </Sheet>
      <div className="opts" lang={scriptByKey(item.script).lang}>
        {choices.map((c, i) => (
          <button
            key={c.j}
            className={`opt hz${picked !== null && c === item ? ' right' : ''}${picked === i && c !== item ? ' wrong' : ''}`}
            onClick={() => choose(i)}
          >
            <small>{i + 1}</small>
            {c.j}
          </button>
        ))}
      </div>
      <div className={`msg${chosen ? (chosen === item ? ' y' : ' n') : ''}`} aria-live="polite">
        {chosen &&
          (chosen === item
            ? t('pickRight', item.j, item.r)
            : t('pickWrong', chosen.j, chosen.r, item.j, item.r))}
      </div>
      {chosen && chosen !== item && (
        <div className="ctl">
          <button className="btn pri" onClick={() => onAdvance(0)}>
            {t('next')}
            <kbd>Enter</kbd>
          </button>
        </div>
      )}
      {chosen && <Example item={item} />}
    </>
  )
}

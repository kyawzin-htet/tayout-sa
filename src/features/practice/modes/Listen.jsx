import { useEffect, useState } from 'react'
import { scriptByKey } from '@/data'
import { useT } from '@/shared/i18n'
import { useKey } from '@/shared/hooks/useKey.js'
import { speakItem } from '@/shared/lib/speech.js'
import SpeakIcon from '@/shared/components/icons/SpeakIcon.jsx'
import Example from '../components/Example.jsx'
import Reading from '../components/Reading.jsx'
import Sheet from '../components/Sheet.jsx'

// Hear a character, then pick it from four.
export default function Listen({ card, level, stamped, onScore, onAdvance }) {
  const t = useT()
  const { item, choices } = card
  const [picked, setPicked] = useState(null)
  const play = () => speakItem(item)
  useEffect(() => {
    const id = setTimeout(play, 250)
    return () => clearTimeout(id)
    // Play once when the card appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const choose = (i) => {
    if (picked !== null) return
    const ok = choices[i] === item
    setPicked(i)
    onScore(ok)
    if (ok) onAdvance(1400)
  }
  useKey((e) => {
    if (/^[1-4]$/.test(e.key)) choose(+e.key - 1)
    else if (e.key === 'Enter' && picked !== null) onAdvance(0)
    else if (e.key === ' ') {
      e.preventDefault()
      play()
    }
  })
  const chosen = picked !== null ? choices[picked] : null

  return (
    <>
      <Sheet item={item} level={level} stamped={stamped} sound={false}>
        <button className="listen" onClick={play} aria-label={t('playSound')}>
          <SpeakIcon />
          <span>
            {t('listenAgain')}
            <kbd>Space</kbd>
          </span>
        </button>
        <Reading item={item} show={picked !== null} />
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
        {!chosen && t('listenHint')}
        {chosen && (chosen === item ? t('pickRight', item.j, item.r) : t('pickWrong', chosen.j, chosen.r, item.j, item.r))}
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

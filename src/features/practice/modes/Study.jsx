import { useT } from '@/shared/i18n'
import { useKey } from '@/shared/hooks/useKey.js'
import BigChar from '../components/BigChar.jsx'
import Example from '../components/Example.jsx'
import RateButtons from '../components/RateButtons.jsx'
import Reading from '../components/Reading.jsx'
import Sheet from '../components/Sheet.jsx'
import { useRate } from '../hooks/useRate.js'

// Flashcard: reveal the pinyin and meaning, then rate yourself.
export default function Study({ card, level, stamped, onReveal, onScore, onAdvance }) {
  const t = useT()
  const { item, reveal } = card
  const rate = useRate(onScore, onAdvance)
  useKey((e) => {
    if (!reveal && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault()
      onReveal()
    } else if (reveal && (e.key === '1' || e.key === '2')) rate(e.key === '2')
  })
  return (
    <>
      <Sheet item={item} level={level} stamped={stamped}>
        <BigChar item={item} />
        <Reading item={item} show={reveal} />
      </Sheet>
      <div className="ctl">
        {reveal ? (
          <RateButtons onRate={rate} />
        ) : (
          <button className="btn pri" onClick={onReveal}>
            {t('showReading')}<kbd>Space</kbd>
          </button>
        )}
      </div>
      {reveal ? <Example item={item} /> : <div className="hint">{t('studyHint')}</div>}
    </>
  )
}

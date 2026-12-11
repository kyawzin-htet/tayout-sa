import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { useKey } from '@/shared/hooks/useKey.js'
import { GuideChar } from '../components/BigChar.jsx'
import Example from '../components/Example.jsx'
import Reading from '../components/Reading.jsx'
import RateButtons from '../components/RateButtons.jsx'
import Sheet from '../components/Sheet.jsx'
import { useDrawingCanvas } from '../hooks/useDrawingCanvas.js'
import { useRate } from '../hooks/useRate.js'

// Trace the character, then write it from memory and rate yourself.
export default function Write({ card, level, stamped, onScore, onAdvance }) {
  const t = useT()
  const { item } = card
  const [guide, setGuide] = useState(true)
  const [canvas, clear] = useDrawingCanvas()
  const rate = useRate(onScore, onAdvance)
  useKey((e) => (e.key === '1' || e.key === '2') && rate(e.key === '2'))

  return (
    <>
      <Sheet item={item} level={level} stamped={stamped}>
        <GuideChar item={item} hidden={!guide} />
        <canvas ref={canvas} aria-label={t('drawingArea')} />
        <Reading item={item} />
      </Sheet>
      <div className="ctl">
        <button className="btn" onClick={clear}>
          {t('clear')}
        </button>
        <button className="btn" onClick={() => setGuide((g) => !g)}>
          {guide ? t('hideGuide') : t('showGuide')}
        </button>
        <RateButtons onRate={rate} />
      </div>
      <div className="hint">{t('writeHint')}</div>
      <Example item={item} />
    </>
  )
}

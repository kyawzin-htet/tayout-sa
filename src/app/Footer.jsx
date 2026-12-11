import { useState } from 'react'
import { useT } from '@/shared/i18n'

export default function Footer({ sample, onAllBasic, onReset }) {
  const t = useT()
  const [sure, setSure] = useState(false)
  // Reset needs a second tap to confirm.
  const reset = () => {
    if (!sure) return setSure(true)
    onReset()
    setSure(false)
  }

  return (
    <footer className="foot">
      <span>
        {sample ? t('sampleNote') : t('savedNote')}
      </span>
      <span>
        <button className="link" onClick={onAllBasic}>
          {t('allBasic')}
        </button>
        {' · '}
        <button className="link" onClick={reset} onBlur={() => setSure(false)}>
          {sure ? t('resetSure') : t('reset')}
        </button>
      </span>
    </footer>
  )
}

import { useState } from 'react'
import { useT } from '@/shared/i18n'

const KEY = 'tayoutsa.guide'

const hidden = () => {
  try {
    return localStorage.getItem(KEY) === 'hidden'
  } catch {
    return false
  }
}

// A short "how to learn" path for beginners; it can be closed and reopened.
export default function Guide() {
  const t = useT()
  const [open, setOpen] = useState(() => !hidden())
  const set = (v) => {
    setOpen(v)
    try {
      localStorage.setItem(KEY, v ? 'shown' : 'hidden')
    } catch {
      /* storage unavailable */
    }
  }
  if (!open)
    return (
      <button className="link guide-open" onClick={() => set(true)}>
        {t('guideShow')}
      </button>
    )
  return (
    <section className="guide-box" aria-labelledby="guide-title">
      <div className="guide-head">
        <h2 id="guide-title">{t('guideTitle')}</h2>
        <button className="btn sm" onClick={() => set(false)}>
          {t('guideHide')}
        </button>
      </div>
      <ol>
        <li>
          <b>{t('guide1')}</b> <span>{t('guide1b')}</span>{' '}
          <a href="#sounds" onClick={(e) => (e.preventDefault(), document.getElementById('sounds')?.scrollIntoView({ behavior: 'smooth' }))}>
            {t('guide1link')}
          </a>
        </li>
        <li>
          <b>{t('guide2')}</b> <span>{t('guide2b')}</span>
        </li>
        <li>
          <b>{t('guide3')}</b> <span>{t('guide3b')}</span>
        </li>
        <li>
          <b>{t('guide4')}</b> <span>{t('guide4b')}</span>
        </li>
      </ol>
    </section>
  )
}

import { itemsFor } from '@/data'
import { level, scriptOf } from '@/features/progress'
import { useT } from '@/shared/i18n'
import './stats.css'

export default function Stats({ st }) {
  const t = useT()
  const items = itemsFor(scriptOf(st))
  const known = items.filter((i) => level(st, i.j) >= 4).length
  const acc = st.n ? `${Math.round((st.ok / st.n) * 100)}%` : '–'
  const figures = [
    [
      <>
        {known}
        <small> / {items.length}</small>
      </>,
      t('known'),
    ],
    [st.n, t('reviewsToday')],
    [acc, t('accuracyToday')],
    [st.streak, t('streak', st.best)],
  ]
  return (
    <div className="stats">
      {figures.map(([v, label], i) => (
        <div className="stat" key={i}>
          <b>{v}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

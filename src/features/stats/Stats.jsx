import { groupByKey, itemsFor, levelOfItem } from '@/data'
import { level, scriptOf } from '@/features/progress'
import { useT } from '@/shared/i18n'
import './stats.css'

export default function Stats({ st }) {
  const t = useT()
  // Known counts the level being studied, so a beginner is not measured against every character.
  const lvl = groupByKey(st.group).level
  const items = itemsFor(scriptOf(st)).filter((i) => levelOfItem(i) === lvl)
  const known = items.filter((i) => level(st, i.j) >= 4).length
  const acc = st.n ? `${Math.round((st.ok / st.n) * 100)}%` : '–'
  const figures = [
    [
      <>
        {known}
        <small> / {items.length}</small>
      </>,
      t('knownIn', t(lvl)),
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

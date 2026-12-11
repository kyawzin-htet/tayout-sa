import { LEVELS, groupByKey, rowsFor, scriptByKey } from '@/data'
import { level, scriptOf } from '@/features/progress'
import SegmentedControl from '@/shared/components/SegmentedControl.jsx'
import { useT } from '@/shared/i18n'
import './chart.css'

// Character chart: a mastery map whose rows toggle what is practised.
// A level (basic, intermediate) holds topic groups; a group holds rows of characters.
export default function Chart({ st, current, onGroup, onSetRows, onToggleRow, onSelect }) {
  const t = useT()
  const group = groupByKey(st.group)
  const lvl = LEVELS.find((l) => l.key === group.level)
  const allRows = rowsFor(scriptOf(st))
  const rows = allRows.filter((r) => r.group === group.key)
  const allOn = rows.every((r) => st.on[r.key])

  // Known out of total for a topic, shown on its button.
  const tally = (key) => {
    const cells = allRows.filter((r) => r.group === key).flatMap((r) => r.cells)
    return `${cells.filter((c) => level(st, c.j) >= 4).length}/${cells.length}`
  }

  return (
    <section className="chart" aria-label={t('chart')}>
      <div className="chead">
        <h2>{t('chartTitle')}</h2>
        <SegmentedControl
          className="levels"
          label={t('level')}
          options={LEVELS.map((l) => ({ key: l.key, label: t(l.key) }))}
          value={lvl.key}
          onChange={(key) => onGroup(LEVELS.find((l) => l.key === key).groups[0])}
        />
      </div>

      <div className="topics" role="group" aria-label={t('chartGroup')}>
        {lvl.groups.map((key) => (
          <button key={key} aria-pressed={key === group.key} onClick={() => onGroup(key)}>
            {t(key)}
            <small>{tally(key)}</small>
          </button>
        ))}
      </div>

      <div className="gbar">
        <span>{t('groupHint')}</span>
        <button className="btn sm" onClick={() => onSetRows(rows.map((r) => r.key), !allOn)}>
          {allOn ? t('practiseNone') : t('practiseAll')}
        </button>
      </div>

      <div className="tbl" lang={scriptByKey(scriptOf(st)).lang}>
        {rows.map((r) => (
          <div key={r.key} className={`r${st.on[r.key] ? '' : ' off'}`} style={{ '--n': group.cols }}>
            <button className="rl" aria-pressed={!!st.on[r.key]} onClick={() => onToggleRow(r.key)}>
              {r.key}
            </button>
            {r.cells.map((c) => {
              const l = level(st, c.j)
              return (
                <button
                  key={c.j}
                  className={`c${l >= 4 ? ' hi' : ''}${current === c ? ' cur' : ''}`}
                  style={{ '--l': l >= 4 ? 6.67 : l * 1.2 }}
                  aria-label={t('cellLabel', c.j, c.r, l)}
                  onClick={() => onSelect(c)}
                >
                  <span className="hz">{c.j}</span>
                  <small lang="zh-Latn-pinyin">{c.r}</small>
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <div className="legend">
        {t('mastery')}
        {[0, 30, 60, 100].map((p) => (
          <i key={p} style={{ background: `color-mix(in srgb, var(--ind) ${p}%, var(--bg))` }} />
        ))}
        {t('legend')}
      </div>
    </section>
  )
}

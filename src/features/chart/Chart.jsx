import { GROUPS, rowsFor, scriptByKey } from '@/data'
import { level, scriptOf } from '@/features/progress'
import SegmentedControl from '@/shared/components/SegmentedControl.jsx'
import { useT } from '@/shared/i18n'
import './chart.css'

// Character chart: a mastery map whose rows toggle what is practised.
export default function Chart({ st, current, onGroup, onToggleRow, onSelect }) {
  const t = useT()
  const group = GROUPS.find((g) => g.key === st.group)
  const rows = rowsFor(scriptOf(st)).filter((r) => r.group === group.key)

  return (
    <section className="chart" aria-label={t('chart')}>
      <div className="chead">
        <h2>{t('chartTitle')}</h2>
        <SegmentedControl label={t('chartGroup')} options={GROUPS.map((g) => ({ key: g.key, label: t(g.key) }))} value={group.key} onChange={onGroup} />
      </div>

      <div className="tbl" lang={scriptByKey(scriptOf(st)).lang}>
        {rows.map((r) => (
          <div key={r.key} className={`r${st.on[r.key] ? '' : ' off'}`} style={{ '--n': group.cols }}>
            <button className="rl" aria-pressed={!!st.on[r.key]} onClick={() => onToggleRow(r.key)}>
              {r.key}
            </button>
            {r.cells.map((c, i) => {
              if (!c) return <span className="e" key={i} />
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

import './SegmentedControl.css'

// A row of toggle buttons where one option is pressed.
// options: [{ key, label, content?, lang? }] — content overrides label when given.
export default function SegmentedControl({ label, options, value, onChange, className = '' }) {
  return (
    <div className={`seg ${className}`.trim()} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.key} lang={o.lang} aria-pressed={o.key === value} onClick={() => onChange(o.key)}>
          {o.content ?? o.label}
        </button>
      ))}
    </div>
  )
}

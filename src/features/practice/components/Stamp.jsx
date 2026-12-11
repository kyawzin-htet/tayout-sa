// The vermilion 正 seal pressed on a correct answer.
export default function Stamp({ on }) {
  return (
    <svg className={`stamp${on ? ' on' : ''}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" />
      <circle cx="50" cy="50" r="37" style={{ strokeWidth: 1.5 }} />
      <text x="50" y="66" textAnchor="middle">
        正
      </text>
    </svg>
  )
}

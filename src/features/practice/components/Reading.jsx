import { meaningOf } from '@/data'
import { useT } from '@/shared/i18n'

// Pinyin and meaning under the character; empty until shown.
export default function Reading({ item, show = true, pinyin = true }) {
  const t = useT()
  return (
    <div className="read">
      {show && (
        <>
          {pinyin && <b>{item.r}</b>}
          <span>{meaningOf(item, t.lang)}</span>
        </>
      )}
    </div>
  )
}

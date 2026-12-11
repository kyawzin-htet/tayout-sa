import { speakItem } from '@/shared/lib/speech.js'
import SpeakIcon from '@/shared/components/icons/SpeakIcon.jsx'
import Stamp from './Stamp.jsx'
import { useT } from '@/shared/i18n'

// The practice square: row and level tag, optional sound button, and the seal.
export default function Sheet({ item, level, stamped, sound = true, children }) {
  const t = useT()
  return (
    <div className="sheet">
      <span className="tag">
        {t('tag', item.row, level)}
      </span>
      {sound && (
        <button className="btn ico say" aria-label={t('playSound')} onClick={() => speakItem(item)}>
          <SpeakIcon />
        </button>
      )}
      {children}
      <Stamp on={stamped} />
    </div>
  )
}

export function EmptySheet() {
  const t = useT()
  return (
    <div className="sheet">
      <div className="empty">
        {t('noRows')}
        <br />
        {t('noRowsHint')}
      </div>
    </div>
  )
}

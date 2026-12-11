import { noteFor, scriptByKey } from '@/data'
import { useT } from '@/shared/i18n'
import { speak } from '@/shared/lib/speech.js'
import SpeakIcon from '@/shared/components/icons/SpeakIcon.jsx'

// The example word for a character (tap to hear it), and any note about the character.
export default function Example({ item }) {
  const t = useT()
  const { w } = item
  const script = scriptByKey(item.script)
  const note = noteFor(item, t.lang)
  if (!w && !note) return null
  return (
    <div className="ex">
      {w && (
        <button className="exw" onClick={() => speak(w.j, script.speech)} aria-label={t('exampleLabel', w.j, w.r)}>
          <span className="exk">{t('example')}</span>
          <span className="hz" lang={script.lang}>{w.j}</span>
          <b lang="zh-Latn-pinyin">{w.r}</b>
          <span className="exm">{t.lang === 'my' ? w.my : w.en}</span>
          <SpeakIcon />
        </button>
      )}
      {note && <p className="note">{note}</p>}
    </div>
  )
}

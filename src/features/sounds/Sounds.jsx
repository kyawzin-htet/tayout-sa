import { scriptByKey, soundsFor } from '@/data'
import { scriptOf } from '@/features/progress'
import { useT } from '@/shared/i18n'
import { speakItem } from '@/shared/lib/speech.js'
import './sounds.css'

const HEAD = { simp: { initials: '声母', finals: '韵母' }, trad: { initials: '聲母', finals: '韻母' } }

// Pinyin reference: consonants (initials) and vowels (finals), each with an example character to hear it.
export default function Sounds({ st }) {
  const t = useT()
  const script = scriptByKey(scriptOf(st))
  const sounds = soundsFor(script.key)

  return (
    <section className="sounds" aria-labelledby="sounds-title">
      <h2 id="sounds-title">{t('soundsTitle')}</h2>
      <p className="sintro">{t('soundsIntro')}</p>
      <div className="scols">
        {['initials', 'finals'].map((kind) => (
          <div key={kind}>
            <h3>
              {t(kind)} <span className="hz" lang={script.lang}>{HEAD[script.key][kind]}</span>
            </h3>
            {sounds[kind].map((g) => (
              <div key={g.key} className="sg">
                <span className="sgl">{t('sg_' + g.key)}</span>
                <div className="scells">
                  {g.cells.map((c) => (
                    <button key={c.sound} className="snd" aria-label={t('soundLabel', c.sound, c.j, c.r)} onClick={() => speakItem(c)}>
                      <b lang="zh-Latn-pinyin">{c.sound}</b>
                      <small>
                        <span className="hz" lang={script.lang}>{c.j}</span> <span lang="zh-Latn-pinyin">{c.r}</span>
                      </small>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

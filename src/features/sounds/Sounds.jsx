import { scriptByKey, soundsFor, tonesFor } from '@/data'
import { scriptOf } from '@/features/progress'
import { useT } from '@/shared/i18n'
import { speakItem } from '@/shared/lib/speech.js'
import './sounds.css'

const HEAD = { simp: { initials: '声母', finals: '韵母', tones: '声调' }, trad: { initials: '聲母', finals: '韻母', tones: '聲調' } }

// A small pitch line for a tone: x across the syllable, y from pitch 1 (bottom) to 5 (top).
const contourPath = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${4 + (i * 40) / (pts.length - 1)} ${44 - (p - 1) * 10}`).join(' ')

// Pinyin reference: consonants (initials) and vowels (finals), each with an example character to hear it.
export default function Sounds({ st }) {
  const t = useT()
  const script = scriptByKey(scriptOf(st))
  const sounds = soundsFor(script.key)

  return (
    <section className="sounds" id="sounds" aria-labelledby="sounds-title">
      <h2 id="sounds-title">{t('soundsTitle')}</h2>
      <p className="sintro">{t('soundsIntro')}</p>
      <h3>
        {t('tones')} <span className="hz" lang={script.lang}>{HEAD[script.key].tones}</span>
      </h3>
      <div className="tones">
        {tonesFor(script.key).map((c) => (
          <button key={c.tone} className="tone" aria-label={t('toneLabel', c.tone, c.r, c.j)} onClick={() => speakItem(c)}>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M4 4H44M4 24H44M4 44H44" className="tg" />
              <path d={contourPath(c.contour)} className="tl" />
            </svg>
            <b lang="zh-Latn-pinyin">{c.r}</b>
            <span className="hz" lang={script.lang}>{c.j}</span>
            <small>{t('tone' + c.tone)}</small>
          </button>
        ))}
      </div>
      <p className="hint">{t('tonesHint')}</p>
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

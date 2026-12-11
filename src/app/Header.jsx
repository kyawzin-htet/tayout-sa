import { SCRIPTS } from '@/data'
import { Stats } from '@/features/stats'
import SegmentedControl from '@/shared/components/SegmentedControl.jsx'
import { LANGS, useLang, useT } from '@/shared/i18n'

const LANG_OPTIONS = LANGS.map((l) => ({ ...l, lang: l.key }))

export default function Header({ st, script, onScript }) {
  const t = useT()
  const { lang, setLang } = useLang()
  const scriptOptions = SCRIPTS.map((s) => ({
    key: s.key,
    content: (
      <>
        <span className="hz" lang={s.lang}>{s.name}</span>
        {t(s.key)}
      </>
    ),
  }))

  return (
    <>
      <div className="top">
        <p className="brand">
          <span className="seal" aria-hidden="true">汉</span>
          Tayout Sa <span lang="my">တရုတ်စာ</span>
        </p>
        <SegmentedControl className="lang" label={t('language')} options={LANG_OPTIONS} value={lang} onChange={setLang} />
      </div>
      <header>
        <div>
          <SegmentedControl className="script" label={t('script')} options={scriptOptions} value={script.key} onChange={onScript} />
          <h1>
            <span className="hz" lang={script.lang}>{script.name}</span>
            {t('practiceTitle', t(script.key))}
          </h1>
          <p>{t('intro')}</p>
        </div>
        <Stats st={st} />
      </header>
    </>
  )
}

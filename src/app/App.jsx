import { scriptByKey } from '@/data'
import { Chart } from '@/features/chart'
import { PracticePanel, useDeck } from '@/features/practice'
import { scriptOf, useProgress } from '@/features/progress'
import { Sounds } from '@/features/sounds'
import { LangProvider, useT } from '@/shared/i18n'
import { speakItem } from '@/shared/lib/speech.js'
import Footer from './Footer.jsx'
import Guide from './Guide.jsx'
import Header from './Header.jsx'
import { useScriptHash } from './hooks/useScriptHash.js'

export default function App() {
  return (
    <LangProvider>
      <Main />
    </LangProvider>
  )
}

// On phones, scroll the practice area to the top so the card and its buttons fit on screen.
function focusPractice() {
  if (!matchMedia('(max-width: 820px)').matches) return
  const el = document.getElementById('practice')
  if (!el || Math.abs(el.getBoundingClientRect().top) < 24) return
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
}

function Main() {
  const t = useT()
  const [st, dispatch] = useProgress()
  const deck = useDeck(st, dispatch)
  const script = scriptByKey(scriptOf(st))
  const setScript = (key) => dispatch({ type: 'script', script: key })
  useScriptHash(script, t(script.key), setScript)

  const setMode = (mode) => {
    dispatch({ type: 'mode', mode })
    deck.next()
    focusPractice()
  }
  // Tapping a character on the chart opens it as a revealed study card.
  const select = (item) => {
    dispatch({ type: 'mode', mode: 'learn' })
    deck.show(item, true)
    speakItem(item)
    // On a single-column layout the card is above the chart: bring it into view.
    focusPractice()
  }

  return (
    <div className="wrap">
      <Header st={st} script={script} onScript={setScript} />
      <Guide />

      <div className="grid">
        <PracticePanel st={st} deck={deck} onMode={setMode} />
        <Chart
          st={st}
          current={deck.card.item}
          onGroup={(group) => dispatch({ type: 'group', group })}
          onSetRows={(rows, on) => dispatch({ type: 'setRows', rows, on })}
          onToggleRow={(row) => dispatch({ type: 'toggleRow', row })}
          onSelect={select}
        />
      </div>

      <Sounds st={st} />

      <Footer sample={st.sample} onAllBasic={() => dispatch({ type: 'allBasic' })} onReset={() => dispatch({ type: 'reset' })} />
    </div>
  )
}

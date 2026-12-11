import { level } from '@/features/progress'
import { useT } from '@/shared/i18n'
import { speakItem } from '@/shared/lib/speech.js'
import SegmentedControl from '@/shared/components/SegmentedControl.jsx'
import { EmptySheet } from './components/Sheet.jsx'
import { MODES, modeByKey } from './modes/index.js'
import './practice.css'

export default function PracticePanel({ st, deck, onMode }) {
  const t = useT()
  const { card } = deck
  const { View } = modeByKey(st.mode)

  return (
    <section id="practice" aria-label={t('practice')}>
      <SegmentedControl label={t('mode')} options={MODES.map((m) => ({ key: m.key, label: t(m.key) }))} value={st.mode} onChange={onMode} />
      {card.item ? (
        <View
          key={`${st.mode}-${card.id}`}
          card={card}
          level={level(st, card.item.j)}
          stamped={deck.stamped}
          onReveal={() => {
            deck.reveal()
            speakItem(card.item)
          }}
          onScore={deck.score}
          onAdvance={deck.advance}
          onNext={deck.next}
        />
      ) : (
        <EmptySheet />
      )}
    </section>
  )
}

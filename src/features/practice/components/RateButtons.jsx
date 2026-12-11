import { useT } from '@/shared/i18n'

export default function RateButtons({ onRate }) {
  const t = useT()
  return (
    <>
      <button className="btn bad" onClick={() => onRate(false)}>
        {t('again')}<kbd>1</kbd>
      </button>
      <button className="btn pri" onClick={() => onRate(true)}>
        {t('gotIt')}<kbd>2</kbd>
      </button>
    </>
  )
}

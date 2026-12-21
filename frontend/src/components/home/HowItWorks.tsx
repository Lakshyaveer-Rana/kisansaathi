import { useTranslation } from 'react-i18next'
import { useSeenOnce } from '../../hooks/useSeenOnce'

const STEPS = [
  { key: 'photo', emoji: '📷' },
  { key: 'advice', emoji: '💡' },
  { key: 'sell', emoji: '💰' },
] as const

export function HowItWorks() {
  const { t } = useTranslation()
  const { ref, seen } = useSeenOnce<HTMLDivElement>()

  return (
    <section className="page-width pb-12">
      <h2 className="text-3xl md:text-center md:text-4xl">{t('howItWorks.title')}</h2>
      <div ref={ref} data-visible={seen} className="relative mt-6">
        {/* Runs through the circle centres: down the left on phones, across on desktop. */}
        <div
          aria-hidden="true"
          className="draw-line absolute top-10 bottom-10 left-[38px] border-l-4 border-dotted border-terracotta md:right-[16.67%] md:bottom-auto md:left-[16.67%] md:border-t-4 md:border-l-0"
        />
        <ol className="relative grid gap-8 md:grid-cols-3">
          {STEPS.map(({ key, emoji }) => (
            <li key={key} className="flex items-center gap-5 md:flex-col md:gap-3 md:text-center">
              <span
                aria-hidden="true"
                className="grid size-20 shrink-0 place-items-center rounded-full border-4 border-terracotta bg-cream text-4xl"
              >
                {emoji}
              </span>
              <span className="font-display text-xl leading-snug font-bold">
                {t(`howItWorks.${key}`)}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

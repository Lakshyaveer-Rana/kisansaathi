import { useTranslation } from 'react-i18next'

const BADGES = [
  { key: 'noMiddlemen', emoji: '🤝' },
  { key: 'fairPrice', emoji: '⚖️' },
  { key: 'fresh', emoji: '🥬' },
  { key: 'languages', emoji: '🗣️' },
] as const

export function TrustStrip() {
  const { t } = useTranslation()

  return (
    <section aria-label={t('trust.label')} className="bg-turmeric py-8">
      <ul className="page-width grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4">
        {BADGES.map(({ key, emoji }) => (
          <li key={key} className="flex flex-col items-center gap-2 text-center">
            <span
              aria-hidden="true"
              className="grid size-16 place-items-center rounded-full bg-cream text-3xl"
            >
              {emoji}
            </span>
            <span className="font-display text-lg leading-tight font-bold">
              {t(`trust.${key}`)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

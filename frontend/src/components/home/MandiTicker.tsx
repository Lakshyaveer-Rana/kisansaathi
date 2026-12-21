import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatRupees } from '../../data/prices'
import { SAMPLE_MANDI_PRICES } from '../../data/sample'

/** Scrolling price board. It shows SAMPLE prices until the Phase 2 API exists. */
export function MandiTicker() {
  const { t } = useTranslation()
  const [isPaused, setIsPaused] = useState(false)

  return (
    <section
      aria-label={t('ticker.sampleLabel')}
      className="border-y-4 border-turmeric bg-soil text-cream"
    >
      <div className="page-width flex min-h-12 items-center justify-between">
        <p className="rounded-full bg-turmeric px-4 font-display text-base font-bold text-soil">
          {t('ticker.sampleLabel')}
        </p>
        <button
          type="button"
          aria-label={t(isPaused ? 'ticker.play' : 'ticker.pause')}
          onClick={() => setIsPaused(!isPaused)}
          className="ticker-toggle size-12 cursor-pointer items-center justify-center"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="currentColor">
            <path d={isPaused ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} />
          </svg>
        </button>
      </div>
      {/* Tapping the moving prices also pauses them. The button above does it for keyboards. */}
      <div className="ticker pb-3" data-paused={isPaused} onClick={() => setIsPaused(!isPaused)}>
        <div className="ticker-track flex w-max">
          <PriceList />
          {/* Copies make the loop seamless: the track moves by exactly half its width. */}
          <PriceList isCopy />
          <PriceList isCopy />
          <PriceList isCopy />
        </div>
      </div>
    </section>
  )
}

function PriceList({ isCopy = false }: { isCopy?: boolean }) {
  const { t } = useTranslation()

  return (
    <ul aria-hidden={isCopy} className={isCopy ? 'ticker-copy' : 'flex'}>
      {SAMPLE_MANDI_PRICES.map(({ crop, emoji, pricePerQuintal, changePercent }) => {
        const isUp = changePercent >= 0
        return (
          <li
            key={crop}
            className="flex items-center gap-2 px-5 font-display text-xl font-semibold"
          >
            <span aria-hidden="true">{emoji}</span>
            <span>{t(`crops.${crop}`)}</span>
            <span>{t('units.perQuintal', { price: formatRupees(pricePerQuintal) })}</span>
            <span className={isUp ? 'text-rise' : 'text-fall'}>
              <span aria-hidden="true">{isUp ? '▲' : '▼'}</span>
              <span className="sr-only">{t(isUp ? 'ticker.up' : 'ticker.down')} </span>
              {Math.abs(changePercent)}%
            </span>
          </li>
        )
      })}
    </ul>
  )
}

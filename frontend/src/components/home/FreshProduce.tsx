import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { formatRupees, percentDifference } from '../../data/prices'
import { SAMPLE_LISTINGS, type ProduceListing } from '../../data/sample'
import { toLanguageCode } from '../../i18n/languages'
import { RevealItem } from '../RevealItem'

/** Produce for consumers. It shows SAMPLE listings until the Phase 4 market exists. */
export function FreshProduce() {
  const { t } = useTranslation()

  return (
    <section className="bg-leaf/10 py-12">
      <div className="page-width">
        <h2 className="text-3xl md:text-4xl">{t('produce.title')}</h2>
        <p className="mt-3 inline-block rounded-full bg-turmeric px-4 font-display text-base font-bold">
          {t('produce.sampleLabel')}
        </p>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {SAMPLE_LISTINGS.map((listing, index) => (
            <RevealItem key={listing.crop} order={index}>
              <ProduceCard listing={listing} />
            </RevealItem>
          ))}
        </ul>
        <Link
          to="/market"
          className="lift mt-8 flex min-h-14 items-center justify-center rounded-2xl bg-terracotta-dark px-8 font-display text-xl font-bold text-white shadow-md md:mx-auto md:w-fit"
        >
          {t('produce.explore')}
        </Link>
      </div>
    </section>
  )
}

function ProduceCard({ listing }: { listing: ProduceListing }) {
  const { t, i18n } = useTranslation()
  const language = toLanguageCode(i18n.language)
  const { crop, emoji, farmer, village, distanceKm, mandiPrice, ourPrice, shopPrice } = listing

  return (
    <article className="h-full rounded-3xl bg-white p-5 shadow-md">
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="grid size-20 shrink-0 place-items-center rounded-2xl bg-turmeric/25 text-5xl md:max-lg:size-16"
        >
          {emoji}
        </span>
        <div>
          <h3 className="text-2xl">{t(`crops.${crop}`)}</h3>
          <p className="font-display text-2xl leading-tight font-extrabold whitespace-nowrap text-leaf">
            {t('units.perKg', { price: formatRupees(ourPrice) })}
          </p>
        </div>
      </div>
      <p className="mt-3 leading-snug">
        <span aria-hidden="true">🧑‍🌾</span> {farmer[language]}, {village[language]}
      </p>
      <p className="mt-1 inline-block rounded-full bg-indigo/10 px-3 text-base text-indigo">
        <span aria-hidden="true">📍</span> {t('produce.distance', { km: distanceKm })}
      </p>
      <dl className="mt-4 border-t-2 border-dashed border-soil/25 pt-3">
        <PriceRow label={t('produce.mandiPrice')} price={mandiPrice} />
        <PriceRow label={t('produce.ourPrice')} price={ourPrice} isHighlighted />
        <PriceRow label={t('produce.shopPrice')} price={shopPrice} />
      </dl>
      <ul className="mt-3 grid gap-2 font-display leading-tight font-bold">
        <li className="rounded-xl bg-leaf px-3 py-2 text-white">
          {t('produce.farmerEarns', { percent: percentDifference(ourPrice, mandiPrice) })}
        </li>
        <li className="rounded-xl bg-turmeric px-3 py-2">
          {t('produce.youSave', { percent: -percentDifference(ourPrice, shopPrice) })}
        </li>
      </ul>
    </article>
  )
}

type PriceRowProps = { label: string; price: number; isHighlighted?: boolean }

function PriceRow({ label, price, isHighlighted = false }: PriceRowProps) {
  return (
    <div className={`flex justify-between ${isHighlighted ? 'font-display font-bold' : ''}`}>
      <dt>{label}</dt>
      <dd>₹{formatRupees(price)}</dd>
    </div>
  )
}

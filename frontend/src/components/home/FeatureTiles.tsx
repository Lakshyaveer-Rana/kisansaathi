import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useSecondLanguage } from '../../hooks/useSecondLanguage'
import { LeafLensArt, PriceChartArt, SackHandshakeArt } from '../art/TileArt'
import { RevealItem } from '../RevealItem'

const TILES = [
  { path: '/crop-doctor', key: 'cropDoctor', Art: LeafLensArt, colours: 'bg-leaf text-white' },
  { path: '/prices', key: 'prices', Art: PriceChartArt, colours: 'bg-turmeric text-soil' },
  {
    path: '/market',
    key: 'market',
    Art: SackHandshakeArt,
    colours: 'bg-terracotta-dark text-white',
  },
] as const

export function FeatureTiles() {
  const { t } = useTranslation()
  const { secondLanguage, tSecond } = useSecondLanguage()

  return (
    <section className="page-width py-10 md:py-14">
      <h2 className="text-3xl md:text-4xl">{t('tiles.label')}</h2>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {TILES.map(({ path, key, Art, colours }, index) => (
          <RevealItem key={key} order={index}>
            <Link
              to={path}
              className={`lift flex h-full items-center gap-4 rounded-3xl p-5 shadow-lg hover:shadow-2xl md:flex-col md:items-start md:p-7 ${colours}`}
            >
              <Art />
              <div>
                <h3 className="text-2xl lg:text-3xl">{t(`tiles.${key}.title`)}</h3>
                <p lang={secondLanguage} className="font-display text-lg font-semibold">
                  {tSecond(`tiles.${key}.title`)}
                </p>
                <p className="mt-1 leading-snug lg:text-xl">{t(`tiles.${key}.line`)}</p>
              </div>
            </Link>
          </RevealItem>
        ))}
      </ul>
    </section>
  )
}

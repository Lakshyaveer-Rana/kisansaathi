import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'
import { BasketIcon, ChartIcon, HomeIcon, LeafIcon } from './art/icons'

const NAV_ITEMS = [
  { path: '/', labelKey: 'nav.home', Icon: HomeIcon },
  { path: '/crop-doctor', labelKey: 'cropDoctor.title', Icon: LeafIcon },
  { path: '/prices', labelKey: 'prices.title', Icon: ChartIcon },
  { path: '/market', labelKey: 'market.title', Icon: BasketIcon },
] as const

function navLinkClass({ isActive }: { isActive: boolean }) {
  const colours = isActive ? 'bg-leaf text-white' : 'text-soil hover:bg-turmeric/30'
  return `flex min-h-14 flex-1 flex-col items-center justify-center rounded-xl px-1 text-center font-display text-[15px] leading-tight font-bold lg:min-h-12 lg:flex-none lg:flex-row lg:gap-2 lg:px-4 lg:text-lg ${colours}`
}

/** One menu for every screen: a fixed bottom bar on phones, part of the header on desktop. */
export function Navigation() {
  const { t } = useTranslation()

  return (
    <nav
      aria-label={t('nav.label')}
      className="fixed inset-x-0 bottom-0 z-20 flex gap-1 border-t-4 border-turmeric bg-cream px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] lg:static lg:border-0 lg:bg-transparent lg:p-0"
    >
      {NAV_ITEMS.map(({ path, labelKey, Icon }) => (
        <NavLink key={path} to={path} className={navLinkClass}>
          <Icon />
          {t(labelKey)}
        </NavLink>
      ))}
    </nav>
  )
}

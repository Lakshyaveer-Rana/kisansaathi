import { useTranslation } from 'react-i18next'
import { Link, Outlet, ScrollRestoration } from 'react-router'
import { SproutLogo } from './art/icons'
import { Footer } from './Footer'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Navigation } from './Navigation'

export function Layout() {
  const { t } = useTranslation()

  return (
    // Bottom padding keeps the footer clear of the phone menu bar.
    <div className="flex min-h-screen flex-col pb-[4.5rem] lg:pb-0">
      <header>
        <div className="page-width flex items-center justify-between gap-2 py-3">
          <Link to="/" className="flex min-h-12 items-center gap-2 text-leaf">
            <SproutLogo />
            <span className="font-display leading-none font-extrabold">
              <span className="block text-xl md:text-2xl">{t('app.name')}</span>
              <span lang="hi" className="block text-base font-semibold text-soil">
                {t('app.nameDevanagari')}
              </span>
            </span>
          </Link>
          <Navigation />
          <LanguageSwitcher />
        </div>
        <div className="toran" />
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

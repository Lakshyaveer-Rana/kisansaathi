import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-soil pt-3 text-cream">
      <div className="warli-border" />
      <div className="page-width py-6 text-center">
        <p className="font-display text-2xl font-bold">{t('app.name')}</p>
        <p className="mt-1">{t('footer.madeWith')}</p>
      </div>
    </footer>
  )
}

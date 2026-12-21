import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <div className="page-width py-10">
      <h1 className="text-4xl">{t('notFound.title')}</h1>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-leaf px-6 font-display font-bold text-white"
      >
        {t('notFound.backHome')}
      </Link>
    </div>
  )
}

import { useTranslation } from 'react-i18next'

type ComingSoonProps = { title: string; description: string }

/** Placeholder for a module that has not been built yet. */
export function ComingSoon({ title, description }: ComingSoonProps) {
  const { t } = useTranslation()

  return (
    <div className="page-width py-10">
      <h1 className="text-4xl">{title}</h1>
      <p className="mt-3 text-xl">{description}</p>
      <p className="mt-6 inline-block rounded-full bg-turmeric px-5 py-2 font-display font-bold">
        {t('common.comingSoon')}
      </p>
    </div>
  )
}

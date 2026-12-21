import { useTranslation } from 'react-i18next'
import { ComingSoon } from '../components/ComingSoon'

export function PricesPage() {
  const { t } = useTranslation()

  return <ComingSoon title={t('prices.title')} description={t('prices.description')} />
}

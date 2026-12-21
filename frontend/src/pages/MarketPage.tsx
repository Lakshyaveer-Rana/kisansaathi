import { useTranslation } from 'react-i18next'
import { ComingSoon } from '../components/ComingSoon'

export function MarketPage() {
  const { t } = useTranslation()

  return <ComingSoon title={t('market.title')} description={t('market.description')} />
}

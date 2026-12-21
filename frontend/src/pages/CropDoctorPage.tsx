import { useTranslation } from 'react-i18next'
import { ComingSoon } from '../components/ComingSoon'

export function CropDoctorPage() {
  const { t } = useTranslation()

  return <ComingSoon title={t('cropDoctor.title')} description={t('cropDoctor.description')} />
}

import { useTranslation } from 'react-i18next'
import type { LanguageCode } from '../i18n/languages'

/** The smaller second line of bilingual text: English, or Hindi when English is selected. */
export function useSecondLanguage() {
  const { i18n } = useTranslation()
  const secondLanguage: LanguageCode = i18n.language === 'en' ? 'hi' : 'en'
  return { secondLanguage, tSecond: i18n.getFixedT(secondLanguage) }
}

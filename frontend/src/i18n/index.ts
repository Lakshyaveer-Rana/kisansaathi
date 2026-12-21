import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LANGUAGE, getSavedLanguage, LANGUAGE_STORAGE_KEY } from './languages'
import en from './locales/en.json'
import hi from './locales/hi.json'
import mr from './locales/mr.json'

i18n.on('languageChanged', (language) => {
  // Screen readers and browser fonts depend on the page's lang attribute.
  document.documentElement.lang = language
  localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
})

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    mr: { translation: mr },
  },
  lng: getSavedLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: { escapeValue: false }, // React already escapes values
})

export default i18n

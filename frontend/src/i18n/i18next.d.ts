import 'i18next'
import type en from './locales/en.json'

// Makes t('some.key') a type error when the key is not in en.json.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: typeof en }
  }
}

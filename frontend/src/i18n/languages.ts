// Each name is written in its own language so speakers can always find theirs.
export const LANGUAGES = [
  { code: 'en', name: 'English', shortName: 'EN' },
  { code: 'hi', name: 'हिंदी', shortName: 'हिंदी' },
  { code: 'mr', name: 'मराठी', shortName: 'मराठी' },
] as const

export type LanguageCode = (typeof LANGUAGES)[number]['code']

export const DEFAULT_LANGUAGE: LanguageCode = 'en'
export const LANGUAGE_STORAGE_KEY = 'kisansaathi.language'

/** Return a supported language code, or English for anything else. */
export function toLanguageCode(value: string | null): LanguageCode {
  return LANGUAGES.find(({ code }) => code === value)?.code ?? DEFAULT_LANGUAGE
}

/** Return the language saved in this browser, or English if there is no valid one. */
export function getSavedLanguage(): LanguageCode {
  return toLanguageCode(localStorage.getItem(LANGUAGE_STORAGE_KEY))
}

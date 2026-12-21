import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../i18n/languages'

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()

  return (
    <div role="group" aria-label={t('language.label')} className="flex gap-1">
      {LANGUAGES.map(({ code, name, shortName }) => {
        const isSelected = i18n.language === code
        const colours = isSelected
          ? 'bg-indigo text-white'
          : 'bg-white text-soil ring-2 ring-soil/25 ring-inset'
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-label={name}
            aria-pressed={isSelected}
            onClick={() => void i18n.changeLanguage(code)}
            className={`min-h-12 min-w-12 cursor-pointer rounded-full px-2 font-display text-base font-bold md:px-4 ${colours}`}
          >
            {shortName}
          </button>
        )
      })}
    </div>
  )
}

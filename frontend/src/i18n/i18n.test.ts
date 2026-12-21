import { describe, expect, it } from 'vitest'
import { getSavedLanguage, LANGUAGE_STORAGE_KEY } from './languages'
import en from './locales/en.json'
import hi from './locales/hi.json'
import mr from './locales/mr.json'

/** Turn nested translations into sorted [dotted key, text] pairs. */
function flatten(node: object, prefix = ''): [string, string][] {
  return Object.entries(node)
    .flatMap(([key, value]): [string, string][] =>
      typeof value === 'string' ? [[prefix + key, value]] : flatten(value, `${prefix}${key}.`),
    )
    .sort(([a], [b]) => a.localeCompare(b))
}

describe.each([
  ['hi', hi],
  ['mr', mr],
])('%s translations', (_, translations) => {
  it('have exactly the same keys as English', () => {
    expect(flatten(translations).map(([key]) => key)).toEqual(flatten(en).map(([key]) => key))
  })

  it('have no empty text', () => {
    expect(flatten(translations).filter(([, text]) => text.trim() === '')).toEqual([])
  })
})

describe('getSavedLanguage', () => {
  it('falls back to English when the saved value is not supported', () => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'xx')

    expect(getSavedLanguage()).toBe('en')
  })
})

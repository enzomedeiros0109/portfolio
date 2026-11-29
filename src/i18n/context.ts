import { createContext, useContext } from 'react'
import { en } from './en'
import { pt, type Dict } from './pt'

export type Lang = 'pt' | 'en'
export type Localized<T> = Record<Lang, T>

export const dictionaries: Record<Lang, Dict> = { pt, en }

export interface I18n {
  lang: Lang
  t: Dict
  setLang: (lang: Lang) => void
}

export const I18nContext = createContext<I18n | null>(null)

export function useI18n(): I18n {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n precisa estar dentro de <LanguageProvider>')
  return value
}

const STORAGE_KEY = 'lang'

export function readStoredLang(): Lang | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'pt' || stored === 'en' ? stored : null
  } catch {
    return null
  }
}

export function storeLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Armazenamento bloqueado: o idioma vale só para esta visita.
  }
}

export function detectLang(): Lang {
  const stored = readStoredLang()
  if (stored) return stored
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  const first = preferred.find((l) => /^(pt|en)\b/i.test(l))
  return first?.toLowerCase().startsWith('en') ? 'en' : 'pt'
}

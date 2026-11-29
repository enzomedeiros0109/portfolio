import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, detectLang, dictionaries, storeLang, type Lang } from './context'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)
  const t = dictionaries[lang]

  useEffect(() => {
    document.documentElement.lang = t.meta.locale
    document.title = t.meta.title
  }, [t])

  const value = useMemo(
    () => ({
      lang,
      t,
      setLang: (next: Lang) => {
        setLangState(next)
        storeLang(next)
      },
    }),
    [lang, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

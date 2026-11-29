import { useI18n, type Lang } from '../i18n/context'
import s from './LanguageToggle.module.css'

const options: { value: Lang; label: string; name: string; hreflang: string }[] = [
  { value: 'pt', label: 'PT', name: 'Português', hreflang: 'pt-BR' },
  { value: 'en', label: 'EN', name: 'English', hreflang: 'en' },
]

export function LanguageToggle({ onInk }: { onInk?: boolean }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t.lang.label} className={`${s.group} ${onInk ? s.onInk : ''}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={s.option}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          lang={o.hreflang}
        >
          <span aria-hidden="true">{o.label}</span>
          <span className="visually-hidden">{o.name}</span>
        </button>
      ))}
    </div>
  )
}

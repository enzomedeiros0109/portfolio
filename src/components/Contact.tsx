import { useState } from 'react'
import { profile } from '../data/profile'
import { useI18n } from '../i18n/context'
import { btn } from './buttons'
import { LanguageToggle } from './LanguageToggle'
import { Eyebrow, ExternalLink } from './ui'
import s from './Contact.module.css'

type CopyState = 'idle' | 'copied' | 'failed'

const YEAR = new Date().getFullYear()

export function Contact() {
  const { t } = useI18n()
  const c = t.contact
  const [copy, setCopy] = useState<CopyState>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  return (
    <footer id="contato" className={s.footer} aria-labelledby="contact-title">
      <div className="container">
        <Eyebrow onInk>{c.eyebrow}</Eyebrow>
        <h2 id="contact-title" className={s.title}>
          {c.title}
        </h2>

        <ul className={s.grid}>
          <li className={s.item}>
            <span className={s.label}>{c.email}</span>
            <a href={`mailto:${profile.email}`} className={s.value}>
              {profile.email}
            </a>
            <button type="button" className={`${btn('onInk')} ${s.copy}`} onClick={copyEmail}>
              {c.copy}
            </button>
            <p className={s.status} aria-live="polite">
              {copy === 'copied' ? c.copied : copy === 'failed' ? c.copyFailed : ''}
            </p>
          </li>
          <li className={s.item}>
            <span className={s.label}>{c.linkedin}</span>
            <ExternalLink href={profile.linkedin.url} className={s.value}>
              {profile.linkedin.handle}{' '}
            </ExternalLink>
          </li>
          <li className={s.item}>
            <span className={s.label}>{c.github}</span>
            <ExternalLink href={profile.github.url} className={s.value}>
              {profile.github.handle}{' '}
            </ExternalLink>
          </li>
          <li className={s.item}>
            <span className={s.label}>{c.location}</span>
            <span className={s.plain}>{c.locationValue}</span>
          </li>
        </ul>

        <div className={s.bottom}>
          <p>
            © {YEAR} {c.rights}
          </p>
          <LanguageToggle onInk />
          <a href="#inicio" className={s.top}>
            {c.top} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

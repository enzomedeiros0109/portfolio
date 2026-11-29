import { useRef } from 'react'
import { useI18n } from '../i18n/context'
import { LanguageToggle } from './LanguageToggle'
import s from './Nav.module.css'

export function Nav() {
  const { t } = useI18n()
  const menuRef = useRef<HTMLDialogElement>(null)

  const links = [
    { href: '#projetos', label: t.nav.projects },
    { href: '#sobre', label: t.nav.about },
    { href: '#contato', label: t.nav.contact },
  ]

  const closeMenu = () => menuRef.current?.close()

  return (
    <header className={s.wrap}>
      <nav className={s.pill} aria-label={t.nav.label}>
        <a href="#inicio" className={s.brand} aria-label={t.nav.home} translate="no">
          Enzo Sá
        </a>

        <ul className={s.links}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={s.link}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={s.end}>
          <LanguageToggle />
          <button
            type="button"
            className={s.menuButton}
            aria-label={t.nav.openMenu}
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>

      <dialog ref={menuRef} className={s.menu} aria-label={t.nav.label}>
        <div className={s.menuTop}>
          <span className={s.brand} translate="no">Enzo Sá</span>
          <button type="button" className={s.menuButton} aria-label={t.nav.closeMenu} onClick={closeMenu}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <ul className={s.menuLinks}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={s.menuLink} onClick={closeMenu}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle />
      </dialog>
    </header>
  )
}

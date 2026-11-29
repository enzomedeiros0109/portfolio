import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useI18n } from '../i18n/context'
import s from './ui.module.css'

export function Eyebrow({
  children,
  onInk,
  as: Tag = 'p',
  id,
}: {
  children: ReactNode
  onInk?: boolean
  as?: 'p' | 'span' | 'h2' | 'h3'
  id?: string
}) {
  return (
    <Tag id={id} className={`${s.eyebrow} ${onInk ? s.eyebrowOnInk : ''}`}>
      {children}
    </Tag>
  )
}

/** Link para fora do site: abre em nova aba e avisa leitores de tela. */
export function ExternalLink({
  children,
  className,
  label,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  /** Nome acessível completo, quando o texto visível sozinho é ambíguo. */
  label?: string
}) {
  const { t } = useI18n()
  return (
    <a
      {...rest}
      className={className}
      target="_blank"
      rel="noreferrer"
      aria-label={label ? `${label} ${t.newTab}` : undefined}
    >
      {children}
      <span aria-hidden="true" className={s.arrow}>
        ↗
      </span>
      {!label && <span className="visually-hidden">{t.newTab}</span>}
    </a>
  )
}

export function Chips({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className={s.chips} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={s.chip} translate="no">
          {item}
        </li>
      ))}
    </ul>
  )
}

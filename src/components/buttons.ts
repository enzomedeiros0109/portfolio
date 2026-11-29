import s from './ui.module.css'

type Variant = 'primary' | 'secondary' | 'onInk'

/** Classes dos botões pílula do DESIGN.md (raio 20px; "large" usa 40px). */
export function btn(variant: Variant, size?: 'large') {
  return [s.btn, s[variant], size === 'large' && s.large].filter(Boolean).join(' ')
}

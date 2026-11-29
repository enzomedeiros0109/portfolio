import type { CSSProperties } from 'react'
import { profile } from '../data/profile'
import { formatMonth, projects } from '../data/projects'
import { useI18n } from '../i18n/context'
import { btn } from './buttons'
import { LoopVideo } from './LoopVideo'
import { Eyebrow, ExternalLink } from './ui'
import s from './Hero.module.css'

export function Hero({ onOpenCase }: { onOpenCase: (slug: string) => void }) {
  const { t, lang } = useI18n()
  const latest = projects[0]

  return (
    <section id="inicio" className={s.hero} aria-labelledby="hero-title">
      <div className="container">
        <div className={s.intro}>
          <div className="rise">
            <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            <h1 id="hero-title" className={s.title}>
              {t.hero.title}
            </h1>
          </div>
          <div className={`${s.aside} rise`} style={{ '--delay': '120ms' } as CSSProperties}>
            <p className={s.text}>{t.hero.text}</p>
            <div className={s.ctas}>
              <a href="#projetos" className={btn('primary')}>
                {t.hero.ctaProjects}
              </a>
              <ExternalLink href={profile.github.url} className={btn('secondary')}>
                {t.hero.ctaGithub}
              </ExternalLink>
            </div>
          </div>
        </div>

        {latest.media.video && (
          <figure className={`${s.stage} rise`} style={{ '--delay': '240ms' } as CSSProperties}>
            <LoopVideo
              source={latest.media.video}
              label={`${latest.name}: ${latest.summary[lang]}`}
              className={s.video}
            />
            <figcaption className={s.caption}>
              <span className={s.tag}>
                {t.hero.latest}: {latest.name}
              </span>
              <button
                type="button"
                className={`${btn('primary', 'large')} ${s.open}`}
                onClick={() => onOpenCase(latest.slug)}
                aria-haspopup="dialog"
              >
                {t.hero.openCase}
              </button>
            </figcaption>
          </figure>
        )}

        <h2 className="visually-hidden">{t.hero.highlights}</h2>
        <ul className={s.highlights}>
          {projects.map((p) => (
            <li key={p.slug}>
              <a href={`#${p.slug}`} className={s.highlight}>
                <span className={s.hDate}>{formatMonth(p.created, t.meta.locale)}</span>
                <span className={s.hName} translate="no">{p.name}</span>
                <span className={s.hSummary}>{p.summary[lang]}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

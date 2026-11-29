import { formatMonth, projects, type Project } from '../data/projects'
import { useI18n } from '../i18n/context'
import { btn } from './buttons'
import { Picture } from './Picture'
import { Chips, Eyebrow, ExternalLink } from './ui'
import s from './Projects.module.css'

const CARD_TOOLS = 5

export function Projects({ onOpenCase }: { onOpenCase: (slug: string) => void }) {
  const { t } = useI18n()
  return (
    <section id="projetos" className={s.section} aria-labelledby="projects-title">
      <div className="container">
        <header className={s.head}>
          <div>
            <Eyebrow>{t.projects.eyebrow}</Eyebrow>
            <h2 id="projects-title" className={s.title}>
              {t.projects.title}
            </h2>
          </div>
          <p className={s.intro}>{t.projects.intro}</p>
        </header>

        <ol className={s.grid}>
          {projects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} onOpenCase={onOpenCase} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ProjectCard({
  project: p,
  onOpenCase,
}: {
  project: Project
  onOpenCase: (slug: string) => void
}) {
  const { t, lang } = useI18n()
  const extra = p.stack.length - CARD_TOOLS

  return (
    <article id={p.slug} className={s.card} aria-labelledby={`${p.slug}-title`}>
      <div className={s.media}>
        <Picture
          picture={p.media.desktop}
          alt={`${t.caseStudy.desktop}: ${p.name}`}
          sizes="(min-width: 1344px) 600px, (min-width: 900px) 46vw, 92vw"
          className={s.image}
        />
      </div>
      <div className={s.body}>
        <Eyebrow>{formatMonth(p.created, t.meta.locale)}</Eyebrow>
        <h3 id={`${p.slug}-title`} className={s.name} translate="no">
          {p.name}
        </h3>
        <p className={s.summary}>{p.summary[lang]}</p>
        <Chips
          label={t.projects.tools}
          items={extra > 0 ? [...p.stack.slice(0, CARD_TOOLS), `+${extra}`] : p.stack}
        />
        <div className={s.actions}>
          <button
            type="button"
            className={btn('primary')}
            onClick={() => onOpenCase(p.slug)}
            aria-haspopup="dialog"
            aria-label={`${t.projects.caseStudy}: ${p.name}`}
          >
            {t.projects.caseStudy}
          </button>
          <ExternalLink
            href={p.live}
            className={btn('secondary')}
            label={`${t.projects.live}: ${p.name}`}
          >
            {t.projects.live}
          </ExternalLink>
          <ExternalLink
            href={p.repo}
            className={btn('secondary')}
            label={`${t.projects.code}: ${p.name}`}
          >
            {t.projects.code}
          </ExternalLink>
        </div>
      </div>
    </article>
  )
}

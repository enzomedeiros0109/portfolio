import { useEffect, useRef } from 'react'
import { formatMonth, type Project } from '../data/projects'
import { useI18n } from '../i18n/context'
import { btn } from './buttons'
import { LoopVideo } from './LoopVideo'
import { Picture } from './Picture'
import { Chips, Eyebrow, ExternalLink } from './ui'
import s from './CaseStudyDialog.module.css'

/**
 * Estudo de caso em <dialog> nativo: prende o foco, fecha com Esc e devolve o
 * foco ao botão que abriu.
 */
export function CaseStudyDialog({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  const { t, lang } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !project) return
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
  }, [project])

  const p = project
  const titleId = 'case-study-title'

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // Clique no fundo escuro (fora do conteúdo) fecha.
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      {p && (
        <div className={s.content}>
          <header className={s.head}>
            <div>
              <Eyebrow>{formatMonth(p.created, t.meta.locale)}</Eyebrow>
              <h2 id={titleId} className={s.title} translate="no">
                {p.name}
              </h2>
              <p className={s.summary}>{p.summary[lang]}</p>
            </div>
            <button
              type="button"
              className={s.close}
              aria-label={t.caseStudy.close}
              onClick={() => ref.current?.close()}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </header>

          {p.media.video ? (
            <LoopVideo
              source={p.media.video}
              label={`${p.name}: ${p.summary[lang]}`}
              className={s.lead}
            />
          ) : (
            <div className={s.lead}>
              <Picture
                picture={p.media.desktop}
                alt={`${t.caseStudy.desktop}: ${p.name}`}
                sizes="(min-width: 1040px) 960px, 92vw"
                className={s.leadImage}
              />
            </div>
          )}
          {p.mediaNote && <p className={s.note}>{p.mediaNote[lang]}</p>}

          <div className={s.columns}>
            <div className={s.text}>
              <section aria-labelledby={`${titleId}-context`}>
                <h3 id={`${titleId}-context`} className={s.h3}>
                  {t.caseStudy.context}
                </h3>
                <p>{p.context[lang]}</p>
              </section>
              <section aria-labelledby={`${titleId}-role`}>
                <h3 id={`${titleId}-role`} className={s.h3}>
                  {t.caseStudy.role}
                </h3>
                <p>{p.role[lang]}</p>
              </section>
              <section aria-labelledby={`${titleId}-built`}>
                <h3 id={`${titleId}-built`} className={s.h3}>
                  {t.caseStudy.built}
                </h3>
                <ul className={s.list}>
                  {p.features[lang].map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby={`${titleId}-decisions`}>
                <h3 id={`${titleId}-decisions`} className={s.h3}>
                  {t.caseStudy.decisions}
                </h3>
                <ul className={s.list}>
                  {p.decisions[lang].map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className={s.side}>
              <div className={s.phone}>
                <Picture
                  picture={p.media.mobile}
                  alt={`${t.caseStudy.mobile}: ${p.name}`}
                  sizes="260px"
                  className={s.phoneImage}
                />
              </div>
              <section aria-labelledby={`${titleId}-tools`}>
                <h3 id={`${titleId}-tools`} className={s.h3}>
                  {t.caseStudy.tools}
                </h3>
                <Chips items={p.stack} />
              </section>
              <div className={s.links}>
                <ExternalLink href={p.live} className={btn('primary')}>
                  {t.projects.live}
                </ExternalLink>
                <ExternalLink href={p.repo} className={btn('secondary')}>
                  {t.projects.code}
                </ExternalLink>
              </div>
            </aside>
          </div>
        </div>
      )}
    </dialog>
  )
}

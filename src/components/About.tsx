import { media } from '../data/media'
import { profile } from '../data/profile'
import { useI18n } from '../i18n/context'
import { Picture } from './Picture'
import { Eyebrow } from './ui'
import s from './About.module.css'

export function About() {
  const { t } = useI18n()
  const a = t.about

  return (
    <section id="sobre" className={s.section} aria-labelledby="about-title">
      <p className={s.watermark} aria-hidden="true">
        {a.watermark}
      </p>

      <div className={`container ${s.layout}`}>
        <div className={s.portraitCol}>
          <svg className={s.orbit} viewBox="0 0 900 420" fill="none" aria-hidden="true">
            <path
              d="M40 360 C 140 120, 330 40, 520 70 S 820 190, 880 30"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
          <figure className={s.portrait}>
            <Picture
              picture={media.avatar}
              alt={a.photoAlt}
              sizes="(min-width: 768px) 320px, 240px"
              className={s.photo}
            />
            <a
              href={profile.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className={s.satellite}
              aria-label={`${a.linkedin} ${t.newTab}`}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </figure>
        </div>

        <div className={s.copy}>
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h2 id="about-title" className={s.title}>
            {a.title}
          </h2>
          {a.paragraphs.map((text) => (
            <p key={text} className={s.paragraph}>
              {text}
            </p>
          ))}
        </div>
      </div>

      <div className={`container ${s.details}`}>
        <section aria-labelledby="skills-title">
          <h3 id="skills-title" className={s.h3}>
            {a.skillsTitle}
          </h3>
          <dl className={s.skills}>
            {a.skills.map((g) => (
              <div key={g.group} className={s.skillRow}>
                <dt>{g.group}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className={s.stack}>
          <section aria-labelledby="timeline-title">
            <h3 id="timeline-title" className={s.h3}>
              {a.timelineTitle}
            </h3>
            <ol className={s.timeline}>
              {a.timeline.map((step) => (
                <li key={step.title} className={s.step}>
                  <span className={s.when}>{step.when}</span>
                  <span className={s.what}>{step.title}</span>
                  <span className={s.where}>{step.place}</span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="certifications-title">
            <h3 id="certifications-title" className={s.h3}>
              {a.certificationsTitle}
            </h3>
            <ul className={s.timeline}>
              {a.certifications.map((c) => (
                <li key={c} className={s.cert}>
                  {c}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}

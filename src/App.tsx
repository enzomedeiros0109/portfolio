import { useState } from 'react'
import { About } from './components/About'
import { CaseStudyDialog } from './components/CaseStudyDialog'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { projects } from './data/projects'
import { useI18n } from './i18n/context'

export default function App() {
  const { t } = useI18n()
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const open = projects.find((p) => p.slug === openSlug) ?? null

  return (
    <>
      <a href="#conteudo" className="skip-link">
        {t.skip}
      </a>
      <Nav />
      <main id="conteudo" tabIndex={-1}>
        <Hero onOpenCase={setOpenSlug} />
        <Projects onOpenCase={setOpenSlug} />
        <About />
      </main>
      <Contact />
      <CaseStudyDialog project={open} onClose={() => setOpenSlug(null)} />
    </>
  )
}

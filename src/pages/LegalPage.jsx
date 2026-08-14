import Reveal from '../components/Reveal'
import { legalCopy } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

export default function LegalPage({ type }) {
  const page = legalCopy[type]
  usePageMeta(`${page.title} — Whiskey`, `${page.title} placeholder information for the Whiskey concept website.`)
  return (
    <section className="text-page section-shell">
      <Reveal><span className="eyebrow">Legal information</span><h1>{page.title}</h1><p className="text-page__intro">{page.intro}</p></Reveal>
      {page.sections.map(([title, copy], index) => <Reveal className="text-page__section" key={title} delay={index * 0.06}><h2>{title}</h2>{copy.split('\n').map((line) => <p key={line}>{line}</p>)}</Reveal>)}
    </section>
  )
}

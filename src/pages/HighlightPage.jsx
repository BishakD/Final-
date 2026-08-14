import { ArrowRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import EnquiryBand from '../components/EnquiryBand'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Starburst from '../components/Starburst'
import { highlights } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

export default function HighlightPage() {
  const { slug } = useParams()
  const item = highlights.find((highlight) => highlight.slug === slug)
  usePageMeta(item ? `${item.name} — Whiskey` : 'Highlights — Whiskey', item?.copy || 'Explore Whiskey.')
  if (!item) return <Navigate to="/highlights/garden" replace />

  return (
    <>
      <section className="highlight-page">
        <Reveal className="highlight-page__content" direction="left">
          <div className="highlight-page__image"><SmartImage src={item.image} alt={`${item.name} at Whiskey`} eager /><Starburst /></div>
          <span className="eyebrow">{item.eyebrow}</span><h1>{item.title}</h1><p>{item.copy}</p>
          <p>We shape each experience around the day in front of you: the weather, the season and how much—or how little—you feel like doing.</p>
          <Link className="text-link" to="/contact">Ask us about {item.name.toLowerCase()} <ArrowRight /></Link>
        </Reveal>
        <Reveal className="highlight-page__nav" direction="right" delay={0.12}>
          <span className="eyebrow">Highlights</span>
          {highlights.map((highlight, index) => <Link key={highlight.slug} to={`/highlights/${highlight.slug}`} className={highlight.slug === slug ? 'is-active' : ''}><span>{String(index + 1).padStart(2, '0')}</span><strong>{highlight.name}</strong><ArrowRight /></Link>)}
        </Reveal>
      </section>
      <section className="highlight-quote"><Reveal><p>“The best moments are often the ones nobody schedules.”</p><span>— The Whiskey way</span></Reveal></section>
      <EnquiryBand />
    </>
  )
}

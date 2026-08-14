import Reveal from './Reveal'
import SmartImage from './SmartImage'

export default function PageHero({ eyebrow, title, copy, image, imageAlt, tone = 'cream' }) {
  return (
    <section className={`page-hero page-hero--${tone}`}>
      <Reveal className="page-hero__copy" direction="left">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {copy && <p>{copy}</p>}
      </Reveal>
      <Reveal className="page-hero__media" direction="right" delay={0.12}>
        <SmartImage src={image} alt={imageAlt} eager />
      </Reveal>
    </section>
  )
}

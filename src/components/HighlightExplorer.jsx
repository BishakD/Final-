import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { highlights } from '../data/content'
import Reveal from './Reveal'
import SmartImage from './SmartImage'
import Starburst from './Starburst'

export default function HighlightExplorer({ initial = 'garden', linkMode = false }) {
  const initialIndex = Math.max(0, highlights.findIndex((item) => item.slug === initial))
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const active = highlights[activeIndex]
  const reduceMotion = useReducedMotion()

  return (
    <section className="highlight-explorer">
      <Reveal className="highlight-explorer__visual" direction="left">
        <div className="highlight-explorer__image">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              className="highlight-explorer__image-inner"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <SmartImage src={active.image} alt={`${active.name} at Whiskey`} />
            </motion.div>
          </AnimatePresence>
          <Starburst />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={`${active.slug}-copy`} className="highlight-explorer__copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.15 : 0.45 }}>
            <span className="eyebrow">{active.eyebrow}</span>
            <h2>{active.title}</h2>
            <p>{active.copy}</p>
            <Link to={`/highlights/${active.slug}`} className="text-link">Explore {active.name.toLowerCase()} <ArrowRight /></Link>
          </motion.div>
        </AnimatePresence>
      </Reveal>
      <Reveal className="highlight-explorer__nav" direction="right" delay={0.12}>
        <span className="eyebrow">Choose your pace</span>
        {highlights.map((item, index) => {
          const contents = <><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.name}</strong><ArrowRight /></>
          if (linkMode) return <Link key={item.slug} className={index === activeIndex ? 'is-active' : ''} to={`/highlights/${item.slug}`}>{contents}</Link>
          return (
            <button
              key={item.slug}
              className={index === activeIndex ? 'is-active' : ''}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
            >{contents}</button>
          )
        })}
      </Reveal>
    </section>
  )
}

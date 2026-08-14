import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import EnquiryBand from '../components/EnquiryBand'
import HighlightExplorer from '../components/HighlightExplorer'
import Reveal from '../components/Reveal'
import RoomsTeaser from '../components/RoomsTeaser'
import SmartImage from '../components/SmartImage'
import Starburst from '../components/Starburst'
import { heroSlides, offers } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

export default function HomePage() {
  usePageMeta('Whiskey — Quiet luxury, real warmth', 'A fictional luxury boutique hotel concept with rooms, cuisine, wellbeing and unhurried mountain stays.')
  const [slide, setSlide] = useState(0)
  const reduceMotion = useReducedMotion()
  const current = heroSlides[slide]
  const next = () => setSlide((value) => (value + 1) % heroSlides.length)
  const previous = () => setSlide((value) => (value - 1 + heroSlides.length) % heroSlides.length)

  useEffect(() => {
    if (reduceMotion) return undefined
    const timer = window.setInterval(next, 6000)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  return (
    <>
      <section className="home-hero" aria-label="Hotel introduction">
        <div className="home-hero__sharp">
          <div className="hero-wordmark"><strong>WHISKEY</strong><span>quiet luxury, real warmth</span></div>
          <AnimatePresence mode="wait">
            <motion.div key={current.image} className="home-hero__sharp-image" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.15 : 1.6 }}>
              <SmartImage src={current.image} alt={current.alt} eager />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="home-hero__blurred">
          <AnimatePresence mode="wait">
            <motion.div key={`${current.image}-blur`} className="home-hero__blurred-image" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.15 : 1.6 }}>
              <SmartImage src={current.image} alt="" aria-hidden="true" eager />
            </motion.div>
          </AnimatePresence>
          <motion.h1 key={`${current.accent}-title`} initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}><span>{current.kicker}</span>{current.accent}</motion.h1>
        </div>
        <motion.div className="home-hero__card" initial={reduceMotion ? false : { opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
          <SmartImage src="/images/hero-detail.jpg" alt="A quiet outdoor moment at Whiskey" eager />
          <div className="hero-controls"><button onClick={previous} aria-label="Previous hero image"><ArrowLeft /></button><span>{String(slide + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}</span><button onClick={next} aria-label="Next hero image"><ArrowRight /></button></div>
        </motion.div>
      </section>

      <section className="intro-story section-shell">
        <Reveal>
          <span className="eyebrow">[ A mountain hideaway ]</span>
          <h2>You feel it as soon as you arrive: something inside you loosens.</h2>
          <p>Whiskey is a fictional boutique retreat imagined for slow mornings, candlelit dinners and the wonderful relief of having nowhere else to be. Warmth here is felt, never performed.</p>
          <ButtonLink to="/rooms" arrow>Find your room</ButtonLink>
        </Reveal>
      </section>

      <div className="marquee" aria-hidden="true"><div>ROOM TO BREATHE · REAL WARMTH · ROOM TO BREATHE · REAL WARMTH ·&nbsp;</div><div>ROOM TO BREATHE · REAL WARMTH · ROOM TO BREATHE · REAL WARMTH ·&nbsp;</div></div>

      <HighlightExplorer />

      <section className="warmth-section">
        <Reveal className="warmth-section__copy" direction="down">
          <span className="eyebrow">Hospitality, without theatre</span>
          <h2>No script.<br />Just real warmth.</h2>
          <p>There is no choreography to feeling welcome. It is the coffee remembered, the fire already lit and a table held because the sunset took longer than expected.</p>
          <Link className="text-link" to="/contact">Meet Whiskey <ArrowUpRight /></Link>
        </Reveal>
        <Reveal className="warmth-section__media" direction="up" delay={0.12}>
          <SmartImage src="/images/warmth-host.jpg" alt="A warm welcome beside the hotel garden" />
          <div className="warmth-section__polaroid"><SmartImage src="/images/warmth-detail.jpg" alt="A tactile detail from the hotel" /><Starburst /></div>
        </Reveal>
      </section>

      <section className="soft-rooms">
        <Reveal className="soft-rooms__soft" direction="left">
          <SmartImage src="/images/room-soft.jpg" alt="A softly focused guest room" />
          <div><span className="eyebrow">Made for settling in</span><h2>Not just rooms and suites.</h2><p>Small worlds of their own, with views worth waking for and materials that feel better the longer you stay.</p></div>
        </Reveal>
        <Reveal className="soft-rooms__sharp" direction="right" delay={0.12}><SmartImage src="/images/room-sharp.jpg" alt="A precise, warmly detailed Whiskey guest room" /></Reveal>
      </section>

      <RoomsTeaser />

      <section className="offer-teaser section-shell">
        <Reveal className="offer-teaser__primary" direction="left">
          <SmartImage src={offers[0].portrait} alt="Wine served for the Long Table offer" />
          <div><span className="eyebrow">[ {offers[0].tag} ]</span><h2>{offers[0].name}</h2><p>{offers[0].copy}</p><span>{offers[0].price}</span><ButtonLink to="/offers" arrow>See the offer</ButtonLink></div>
        </Reveal>
        <Reveal className="offer-teaser__secondary" direction="up" delay={0.18}>
          <SmartImage src={offers[0].landscape} alt="An intimate seasonal dinner" />
          <Starburst />
        </Reveal>
      </section>

      <EnquiryBand />
    </>
  )
}

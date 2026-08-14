import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import EnquiryBand from '../components/EnquiryBand'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Starburst from '../components/Starburst'
import { gallery } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

const filters = ['all', 'hotel', 'rooms', 'cuisine', 'wellbeing']

export default function GalleryPage() {
  usePageMeta('Pictures — Whiskey', 'Explore the rooms, cuisine, wellbeing and atmosphere of the fictional Whiskey hotel concept.')
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const reduceMotion = useReducedMotion()
  const images = useMemo(() => filter === 'all' ? gallery : gallery.filter((image) => image.category === filter), [filter])

  useEffect(() => {
    if (selected === null) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'ArrowRight') setSelected((value) => (value + 1) % images.length)
      if (event.key === 'ArrowLeft') setSelected((value) => (value - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey) }
  }, [selected, images.length])

  return (
    <>
      <section className="gallery-intro section-shell">
        <Reveal><span className="eyebrow">A look around</span><h1>Pictures</h1><p>Light changing across a room. Dinner just before the first taste. The view when the path turns. A few glimpses of Whiskey.</p></Reveal>
      </section>
      <section className="gallery-section section-shell">
        <div className="gallery-filters" role="group" aria-label="Filter pictures">
          {filters.map((item) => <button key={item} className={item === filter ? 'is-active' : ''} onClick={() => { setFilter(item); setSelected(null) }} aria-pressed={item === filter}>{item === 'all' ? 'All' : item}</button>)}
        </div>
        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {images.map((image, index) => (
              <motion.button
                layout
                key={image.src}
                className={`${image.wide ? 'is-wide' : ''} ${image.tall ? 'is-tall' : ''}`}
                onClick={() => setSelected(index)}
                aria-label={`Open image: ${image.alt}`}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: reduceMotion ? 0.15 : 0.65, delay: reduceMotion ? 0 : (index % 3) * 0.06 }}
              >
                <SmartImage src={image.src} alt={image.alt} />
                {index % 5 === 2 && <Starburst />}
                <span>{image.category}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <AnimatePresence>
        {selected !== null && images[selected] && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Picture viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="lightbox__close" onClick={() => setSelected(null)} aria-label="Close picture"><X /></button>
            <button onClick={() => setSelected((selected - 1 + images.length) % images.length)} aria-label="Previous picture"><ArrowLeft /></button>
            <div><SmartImage src={images[selected].src} alt={images[selected].alt} eager /><p>{images[selected].alt}</p></div>
            <button onClick={() => setSelected((selected + 1) % images.length)} aria-label="Next picture"><ArrowRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
      <EnquiryBand />
    </>
  )
}

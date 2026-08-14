import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { rooms } from '../data/content'
import Reveal from './Reveal'
import ShowRoomBadge from './ShowRoomBadge'
import SmartImage from './SmartImage'

export default function RoomsTeaser() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = rooms[activeIndex]
  const reduceMotion = useReducedMotion()

  return (
    <section className="rooms-teaser section-shell">
      <Reveal className="rooms-teaser__list" direction="left">
        <span className="eyebrow">Rooms & suites</span>
        <h2>A room that meets you where you are.</h2>
        <div className="rooms-teaser__rows">
          {rooms.map((room, index) => (
            <Link
              to={`/rooms/${room.slug}`}
              key={room.slug}
              className={index === activeIndex ? 'is-active' : ''}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              <span>{room.name}<small>[ {room.tag} ]</small></span><ArrowRight />
            </Link>
          ))}
        </div>
        <Link className="text-link" to="/rooms">Show all rooms and suites <ArrowRight /></Link>
      </Reveal>
      <Reveal className="rooms-teaser__media" direction="right" delay={0.12}>
        <Link to={`/rooms/${active.slug}`} aria-label={`View ${active.name}`}>
          <AnimatePresence mode="wait">
            <motion.div key={active.slug} className="rooms-teaser__image" initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.15 : 0.5 }}>
              <SmartImage src={active.image} alt={active.name} />
            </motion.div>
          </AnimatePresence>
          <ShowRoomBadge />
        </Link>
        <div className="rooms-teaser__meta"><span>{active.size}</span><span>{active.occupancy}</span><span>{active.price}</span></div>
      </Reveal>
    </section>
  )
}

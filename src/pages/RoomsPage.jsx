import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import EnquiryBand from '../components/EnquiryBand'
import Reveal from '../components/Reveal'
import RoomCard from '../components/RoomCard'
import ShowRoomBadge from '../components/ShowRoomBadge'
import SmartImage from '../components/SmartImage'
import { rooms } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

export default function RoomsPage() {
  usePageMeta('Rooms & Suites — Whiskey', 'Explore the fictional Whiskey rooms and suites, with editable example prices and details.')
  const [activeIndex, setActiveIndex] = useState(0)
  const active = rooms[activeIndex]
  const reduceMotion = useReducedMotion()

  return (
    <>
      <section className="rooms-index-hero">
        <div className="rooms-index-hero__soft">
          <SmartImage src="/images/rooms-hero-soft.jpg" alt="Softly focused view into a Whiskey suite" eager />
          <Reveal><span className="eyebrow">Your own quiet corner</span><h1>Not just rooms<br />and suites.</h1><p>Spaces with a point of view—and windows that have an even better one.</p></Reveal>
        </div>
        <div className="rooms-index-hero__sharp"><SmartImage src="/images/rooms-hero-chair.jpg" alt="Olive chair beside a hotel window" eager /></div>
      </section>

      <section className="room-selector section-shell">
        <Reveal className="room-selector__list" direction="left">
          <span className="eyebrow">Choose a room</span>
          {rooms.map((room, index) => (
            <Link key={room.slug} to={`/rooms/${room.slug}`} className={index === activeIndex ? 'is-active' : ''} onMouseEnter={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)}>
              <span><small>[ {room.tag} ]</small>{room.name}</span><ArrowRight />
            </Link>
          ))}
        </Reveal>
        <Reveal className="room-selector__feature" direction="right" delay={0.12}>
          <Link to={`/rooms/${active.slug}`} aria-label={`Open ${active.name}`}>
            <AnimatePresence mode="wait"><motion.div key={active.slug} initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.15 : 0.5 }}><SmartImage src={active.image} alt={active.name} /></motion.div></AnimatePresence>
            <ShowRoomBadge />
          </Link>
          <div><h2>{active.name}</h2><p>{active.summary}</p><span>{active.size}</span><span>{active.occupancy}</span><strong>{active.price} per person/night incl. breakfast</strong></div>
        </Reveal>
      </section>

      <section className="room-grid-section section-shell">
        <Reveal className="section-heading"><span className="eyebrow">All rooms</span><h2>Stay exactly as you like.</h2><p>Example room details and prices are placeholders for this concept website.</p></Reveal>
        <div className="room-grid">{rooms.map((room, index) => <RoomCard key={room.slug} room={room} index={index} />)}</div>
      </section>
      <EnquiryBand />
    </>
  )
}

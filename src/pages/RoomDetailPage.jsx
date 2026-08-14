import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import EnquiryBand from '../components/EnquiryBand'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Starburst from '../components/Starburst'
import { rooms } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

export default function RoomDetailPage() {
  const { slug } = useParams()
  const room = rooms.find((item) => item.slug === slug)
  const [imageIndex, setImageIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  usePageMeta(room ? `${room.name} — Whiskey` : 'Room — Whiskey', room?.summary || 'Whiskey room details.')
  if (!room) return <Navigate to="/rooms" replace />

  const previous = () => setImageIndex((value) => (value - 1 + room.gallery.length) % room.gallery.length)
  const next = () => setImageIndex((value) => (value + 1) % room.gallery.length)

  return (
    <>
      <section className="room-detail-title">
        <Link to="/rooms"><ArrowLeft /> Back to room overview</Link>
        <Reveal><span className="eyebrow">[ {room.tag} ]</span><h1>{room.name}</h1><p>{room.summary}</p></Reveal>
      </section>
      <section className="room-detail-composition">
        <Reveal className="room-detail-composition__main" direction="left">
          <AnimatePresence mode="wait"><motion.div key={room.gallery[imageIndex]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.15 : 0.55 }}><SmartImage src={room.gallery[imageIndex]} alt={`${room.name}, view ${imageIndex + 1}`} eager /></motion.div></AnimatePresence>
          <div className="gallery-controls"><button onClick={previous} aria-label="Previous room image"><ArrowLeft /></button><span>{imageIndex + 1} / {room.gallery.length}</span><button onClick={next} aria-label="Next room image"><ArrowRight /></button></div>
        </Reveal>
        <Reveal className="room-detail-composition__side" direction="right" delay={0.12}>
          <div className="room-detail-composition__secondary"><SmartImage src={room.secondary} alt={`Detail of ${room.name}`} /><Starburst /></div>
          <div className="room-detail-composition__copy"><span className="eyebrow">For everyone who wants to…</span><h2>Arrive, exhale, and feel entirely at home.</h2><p>{room.description}</p></div>
        </Reveal>
      </section>
      <section className="room-facts section-shell">
        <Reveal className="room-facts__intro"><span className="eyebrow">The useful details</span><h2>Everything you need.<br />Nothing you do not.</h2><div><span>{room.size}<small>Room size</small></span><span>{room.occupancy}<small>Occupancy</small></span><span>{room.bed}<small>Sleeping</small></span></div></Reveal>
        <Reveal className="room-facts__amenities" delay={0.12}><h3>Included in your stay</h3><ul>{room.amenities.map((item) => <li key={item}><Check />{item}</li>)}</ul><p className="room-price"><small>Example rate</small>{room.price}<span>per person/night incl. breakfast</span></p></Reveal>
        <aside className="room-booking-card"><span className="eyebrow">Ready when you are</span><p>This concept has no live inventory or booking engine. Send a non-binding enquiry instead.</p><ButtonLink to={`/contact?room=${room.slug}`} variant="gold">Enquire</ButtonLink><ButtonLink to="/contact?intent=booking">Booking request</ButtonLink></aside>
      </section>
      <EnquiryBand />
    </>
  )
}

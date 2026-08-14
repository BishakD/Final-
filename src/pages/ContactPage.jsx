import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { contact, offers, rooms } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

export default function ContactPage() {
  usePageMeta('Contact & Enquiry — Whiskey', 'Contact the fictional Whiskey hotel concept or explore the demonstration enquiry form.')
  const [params] = useSearchParams()
  const [notice, setNotice] = useState(false)
  const room = rooms.find((item) => item.slug === params.get('room'))
  const offer = offers.find((item) => item.slug === params.get('offer'))

  const submit = (event) => {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setNotice(true)
  }

  return (
    <section className="contact-page">
      <Reveal className="contact-page__intro" direction="left">
        <span className="eyebrow">We are listening</span><h1>Tell us what your stay could feel like.</h1><p>This concept uses placeholder contact information. The form demonstrates the intended experience but does not transmit or store your details.</p>
        <div className="contact-details">
          <a href={`tel:${contact.phoneHref}`}><Phone /><span>{contact.phoneLabel}<small>Call reservations</small></span></a>
          <a href={`mailto:${contact.email}`}><Mail /><span>{contact.email}<small>Email the hotel</small></span></a>
          <div><MapPin /><span>{contact.address}<small>Replace with the real address</small></span></div>
        </div>
        <div className="map-placeholder" role="img" aria-label="Map placeholder for the hotel location"><span>Map placeholder</span><strong>[DESTINATION]</strong></div>
      </Reveal>
      <Reveal className="contact-page__form" direction="right" delay={0.12}>
        <form onSubmit={submit}>
          <span className="eyebrow">Non-binding enquiry</span>
          <h2>{room ? `Enquire about ${room.name}` : offer ? `Enquire about ${offer.name}` : params.get('intent') === 'booking' ? 'Booking request' : 'How can we help?'}</h2>
          <div className="form-grid">
            <label>First name<input name="firstName" autoComplete="given-name" required /></label>
            <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" /></label>
            <label>Arrival<input name="arrival" type="date" /></label>
            <label>Departure<input name="departure" type="date" /></label>
            <label>Guests<select name="guests" defaultValue="2"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option></select></label>
            <label>Interest<select name="interest" defaultValue={room?.name || offer?.name || 'General stay'}><option>General stay</option>{rooms.map((item) => <option key={item.slug}>{item.name}</option>)}{offers.map((item) => <option key={item.slug}>{item.name}</option>)}</select></label>
          </div>
          <label>Your message<textarea name="message" rows="5" placeholder="Tell us what would make your time away feel just right…" /></label>
          <label className="checkbox"><input type="checkbox" required /><span>I understand this is a demonstration form and no information will be sent.</span></label>
          <button className="form-submit" type="submit">Review demo enquiry <ArrowUpRight /></button>
          {notice && <div className="form-notice" role="status"><CheckCircle2 /><span><strong>Demonstration complete.</strong> Your information was not sent or stored. Connect a real form service before publishing.</span></div>}
        </form>
      </Reveal>
    </section>
  )
}

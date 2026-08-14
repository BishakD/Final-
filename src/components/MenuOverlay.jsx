import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Camera, Share2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { contact, highlights } from '../data/content'
import SmartImage from './SmartImage'

const menuLinks = [
  ['Home', '/'], ['Rooms & Suites', '/rooms'], ['Offers', '/offers'], ['Highlights', '/highlights/garden'], ['Pictures', '/pictures'], ['Cuisine', '/highlights/cuisine'], ['Contact', '/contact'],
]

export default function MenuOverlay({ open, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return undefined
    const prior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const focusable = [...panelRef.current.querySelectorAll('a, button')]
        const first = focusable[0]
        const last = focusable.at(-1)
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prior; window.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          ref={panelRef}
          initial={reduceMotion ? { opacity: 0 } : { y: '-105%' }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: '-105%' }}
          transition={{ duration: reduceMotion ? 0.2 : 0.72, ease: [0.77, 0, 0.18, 1] }}
        >
          <div className="menu-overlay__links">
            <Link to="/" onClick={onClose} className="menu-brand"><span>WHISKEY</span><small>quiet luxury, real warmth</small></Link>
            <nav aria-label="Overlay navigation">
              {menuLinks.map(([label, to], index) => (
                <motion.div key={to} initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.18 + index * 0.055 }}>
                  <NavLink to={to} onClick={onClose}>{label}<ArrowUpRight size={19} /></NavLink>
                </motion.div>
              ))}
            </nav>
          </div>
          <div className="menu-overlay__image">
            <SmartImage src={highlights[1].image} alt="A warm, quiet hotel lounge" eager />
          </div>
          <div className="menu-overlay__utility">
            <button ref={closeRef} className="menu-close" onClick={onClose} aria-label="Close menu"><X /><span>Close</span></button>
            <div className="menu-overlay__contact">
              <span className="eyebrow">Reservations</span>
              <a href={`tel:${contact.phoneHref}`}>{contact.phoneLabel}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <p>{contact.address}</p>
            </div>
            <div className="menu-socials">
              <a href={contact.instagram} aria-label="Instagram"><Camera /></a>
              <a href={contact.facebook} aria-label="Facebook"><Share2 /></a>
            </div>
            <Link to="/contact" onClick={onClose} className="menu-enquire">Enquire <ArrowUpRight /></Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


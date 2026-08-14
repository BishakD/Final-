import { Gift, Menu, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { contact } from '../data/content'

export default function Navbar({ onMenu }) {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const overlay = pathname === '/' && !scrolled

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''} ${overlay ? 'site-header--overlay' : ''}`}>
      <div className="site-header__inner">
        <div className="site-header__left">
          <button className="language" aria-label="Choose language">EN <span aria-hidden="true">⌄</span></button>
          <Link to="/" className="wordmark" aria-label="Whiskey home"><strong>WHISKEY</strong><span>quiet luxury, real warmth</span></Link>
        </div>
        <div className="site-header__actions">
          <a className="header-icon" href={`tel:${contact.phoneHref}`} aria-label={`Call ${contact.phoneLabel}`}><Phone /></a>
          <Link className="header-icon" to="/vouchers" aria-label="Vouchers"><Gift /></Link>
          <Link className="header-action header-action--enquire" to="/contact">Enquire</Link>
          <Link className="header-action header-action--book" to="/contact?intent=booking">Book</Link>
          <button className="header-action header-action--menu" onClick={onMenu}><Menu /><span>Menu</span></button>
        </div>
      </div>
    </header>
  )
}

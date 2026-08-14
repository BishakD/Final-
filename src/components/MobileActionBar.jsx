import { Gift, Menu, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contact } from '../data/content'

export default function MobileActionBar({ onMenu }) {
  return (
    <nav className="mobile-actions" aria-label="Quick actions">
      <a href={`tel:${contact.phoneHref}`} aria-label="Call"><Phone /></a>
      <Link to="/vouchers" aria-label="Vouchers"><Gift /></Link>
      <Link to="/contact" className="mobile-actions__enquire">Enquire</Link>
      <Link to="/contact?intent=booking">Book</Link>
      <button onClick={onMenu} aria-label="Open menu"><Menu /></button>
    </nav>
  )
}

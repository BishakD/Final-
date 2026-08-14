import { Camera, Share2, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contact } from '../data/content'

const legal = [['How to reach us', '/contact'], ['Pictures', '/pictures'], ['Last minute', '/offers'], ['Vouchers', '/vouchers'], ['Imprint', '/imprint'], ['Privacy', '/privacy'], ['Site map', '/sitemap'], ['Accessibility', '/accessibility']]

export default function Footer() {
  const submit = (event) => event.preventDefault()
  return (
    <footer className="site-footer">
      <div className="site-footer__headline"><span>Stay a little longer.</span><Link to="/contact">Plan your stay <ArrowUpRight /></Link></div>
      <div className="site-footer__grid">
        <div className="footer-brand">
          <strong>WHISKEY</strong>
          <p>{contact.owner}<br />{contact.address}</p>
          <p>{contact.vat}</p>
          <a href={`tel:${contact.phoneHref}`}>{contact.phoneLabel}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <div className="footer-newsletter">
          <span className="eyebrow">Letters from Whiskey</span>
          <h2>A little warmth, occasionally.</h2>
          <form onSubmit={submit}>
            <label htmlFor="newsletter-email">Email address</label>
            <div><input id="newsletter-email" type="email" placeholder="you@example.com" /><button type="submit">Sign up</button></div>
          </form>
          <small>Demonstration only — this form does not send or store information.</small>
        </div>
        <div className="footer-links">
          <details><summary>Partners</summary><a href="#partner-placeholder">[TOURISM PARTNER]</a><a href="#partner-placeholder">[BOOKING PARTNER]</a></details>
          <details><summary>Interesting pages</summary><Link to="/rooms">Rooms & Suites</Link><Link to="/offers">Offers</Link><Link to="/highlights/cuisine">Cuisine</Link></details>
          <div className="footer-socials"><a href={contact.instagram} aria-label="Instagram"><Camera /></a><a href={contact.facebook} aria-label="Facebook"><Share2 /></a></div>
        </div>
      </div>
      <div className="site-footer__legal">
        <div>{legal.map(([label, to]) => <Link to={to} key={to}>{label}</Link>)}</div>
        <span>© 2026 Whiskey. Concept website.</span>
      </div>
    </footer>
  )
}



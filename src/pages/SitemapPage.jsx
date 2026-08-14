import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { highlights, rooms } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

const primary = [['Home', '/'], ['Rooms & Suites', '/rooms'], ['Offers', '/offers'], ['Pictures', '/pictures'], ['Contact', '/contact'], ['Vouchers', '/vouchers']]
const utility = [['Imprint', '/imprint'], ['Privacy', '/privacy'], ['Accessibility', '/accessibility']]

export default function SitemapPage() {
  usePageMeta('Site map — Whiskey', 'Browse every page in the Whiskey concept website.')
  return (
    <section className="sitemap-page section-shell">
      <Reveal><span className="eyebrow">Every path</span><h1>Site map</h1></Reveal>
      <div className="sitemap-grid">
        <Reveal><h2>Explore</h2>{primary.map(([name, to]) => <Link key={to} to={to}>{name}<ArrowUpRight /></Link>)}</Reveal>
        <Reveal delay={0.1}><h2>Rooms</h2>{rooms.map((room) => <Link key={room.slug} to={`/rooms/${room.slug}`}>{room.name}<ArrowUpRight /></Link>)}</Reveal>
        <Reveal delay={0.2}><h2>Highlights</h2>{highlights.map((item) => <Link key={item.slug} to={`/highlights/${item.slug}`}>{item.name}<ArrowUpRight /></Link>)}</Reveal>
        <Reveal delay={0.3}><h2>Information</h2>{utility.map(([name, to]) => <Link key={to} to={to}>{name}<ArrowUpRight /></Link>)}</Reveal>
      </div>
    </section>
  )
}

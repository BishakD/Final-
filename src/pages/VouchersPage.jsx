import { ArrowUpRight } from 'lucide-react'
import ButtonLink from '../components/ButtonLink'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Starburst from '../components/Starburst'
import { contact } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

export default function VouchersPage() {
  usePageMeta('Vouchers — Whiskey', 'Gift-voucher enquiry information for the Whiskey hotel concept.')
  return (
    <section className="voucher-page">
      <Reveal className="voucher-page__image" direction="left"><SmartImage src="/images/voucher.jpg" alt="A thoughtful hotel gift presented at a warm table" eager /><Starburst /></Reveal>
      <Reveal className="voucher-page__copy" direction="right" delay={0.12}><span className="eyebrow">Give them time</span><h1>A stay is a lovely thing to unwrap.</h1><p>This front-end concept does not sell vouchers or take payment. In the production site, connect this page to a secure voucher provider—or invite guests to arrange one directly with the hotel.</p><ButtonLink to={`mailto:${contact.email}?subject=Whiskey voucher enquiry`} variant="gold" arrow>Email a voucher enquiry</ButtonLink><a className="text-link" href={`tel:${contact.phoneHref}`}>Call {contact.phoneLabel} <ArrowUpRight /></a></Reveal>
    </section>
  )
}

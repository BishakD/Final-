import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function EnquiryBand() {
  return (
    <Reveal className="enquiry-band">
      <span className="eyebrow">Your stay, your way</span>
      <h2>Tell us what would make it feel effortless.</h2>
      <Link to="/contact">Start an enquiry <ArrowUpRight /></Link>
    </Reveal>
  )
}

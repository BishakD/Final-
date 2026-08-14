import ButtonLink from '../components/ButtonLink'
import EnquiryBand from '../components/EnquiryBand'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Starburst from '../components/Starburst'
import { offers } from '../data/content'
import usePageMeta from '../hooks/usePageMeta'

export default function OffersPage() {
  usePageMeta('Offers — Whiskey', 'Seasonal example stay packages for the fictional Whiskey hotel concept.')
  return (
    <>
      <PageHero eyebrow="A reason to linger" title="Offers with room to breathe." copy="A few thoughtful ways to spend longer at Whiskey. All prices and inclusions are editable examples, not live offers." image="/images/offers-hero.jpg" imageAlt="Wine and seasonal ingredients on a quiet table" />
      <section className="offers-list section-shell">
        {offers.map((offer, index) => (
          <article className={`offer-row ${index % 2 ? 'offer-row--reverse' : ''}`} key={offer.slug}>
            <Reveal className="offer-row__portrait" direction={index % 2 ? 'right' : 'left'}><SmartImage src={offer.portrait} alt={`${offer.name} lifestyle detail`} /><Starburst /></Reveal>
            <Reveal className="offer-row__copy" delay={0.1}><span className="eyebrow">[ {offer.tag} ]</span><h2>{offer.name}</h2><p>{offer.copy}</p><strong>{offer.price}</strong><ButtonLink to={`/contact?offer=${offer.slug}`} variant="gold">Enquire</ButtonLink></Reveal>
            <Reveal className="offer-row__landscape" direction="up" delay={0.2}><SmartImage src={offer.landscape} alt={`${offer.name} experience`} /></Reveal>
          </article>
        ))}
      </section>
      <EnquiryBand />
    </>
  )
}

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import ShowRoomBadge from './ShowRoomBadge'
import SmartImage from './SmartImage'

export default function RoomCard({ room, index = 0 }) {
  return (
    <Reveal className="room-card" delay={(index % 3) * 0.08}>
      <Link to={`/rooms/${room.slug}`} className="room-card__image" aria-label={`View ${room.name}`}>
        <SmartImage src={room.image} alt={room.name} />
        <span className="room-card__enquire">Enquire</span>
        <ShowRoomBadge />
      </Link>
      <div className="room-card__top"><span className="eyebrow">[ {room.tag} ]</span><span>{room.price}</span></div>
      <h2><Link to={`/rooms/${room.slug}`}>{room.name} <ArrowRight /></Link></h2>
      <p>{room.summary}</p>
      <div className="room-card__facts"><span>{room.size}</span><span>{room.occupancy}</span><span>{room.bed}</span></div>
    </Reveal>
  )
}

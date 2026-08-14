import { ArrowUpRight } from 'lucide-react'

export default function ShowRoomBadge() {
  return (
    <span className="show-room-badge" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <defs><path id="badge-circle" d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" /></defs>
        <text><textPath href="#badge-circle" startOffset="1%">SHOW ROOM · SHOW ROOM · </textPath></text>
      </svg>
      <ArrowUpRight size={20} />
    </span>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ButtonLink({ to, children, variant = 'outline', className = '', arrow = false, ...props }) {
  const classes = `button button--${variant} ${className}`.trim()

  if (to?.startsWith('mailto:') || to?.startsWith('tel:') || to?.startsWith('http')) {
    return <a href={to} className={classes} {...props}>{children}{arrow && <ArrowUpRight aria-hidden="true" size={16} />}</a>
  }

  return <Link to={to} className={classes} {...props}>{children}{arrow && <ArrowUpRight aria-hidden="true" size={16} />}</Link>
}

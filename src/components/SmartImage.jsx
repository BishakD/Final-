import { useState } from 'react'

export default function SmartImage({ src, alt, className = '', eager = false, ...props }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div className={`image-fallback ${className}`} role="img" aria-label={`${alt} — photography placeholder`}><span>Whiskey<br />photography</span></div>
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      {...props}
    />
  )
}

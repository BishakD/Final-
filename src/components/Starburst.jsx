export default function Starburst({ className = '' }) {
  return (
    <svg className={`starburst ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 0 56 37 78 8 63 42 99 28 67 48 98 63 61 55 76 92 55 62 50 100 44 63 22 92 38 57 1 72 34 51 2 36 39 44 24 8 45 38Z" fill="currentColor" />
    </svg>
  )
}

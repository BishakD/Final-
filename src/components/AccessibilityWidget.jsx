import { Accessibility, Contrast, Minus, Plus, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false)
  const [fontScale, setFontScale] = useState(1)
  const [contrast, setContrast] = useState(false)

  useEffect(() => {
    document.documentElement.style.setProperty('--user-font-scale', fontScale)
    document.documentElement.classList.toggle('high-contrast', contrast)
  }, [fontScale, contrast])

  return (
    <div className="accessibility-widget">
      {open && (
        <div className="accessibility-panel" role="dialog" aria-label="Accessibility options">
          <div><strong>Accessibility</strong><button onClick={() => setOpen(false)} aria-label="Close accessibility options"><X /></button></div>
          <p>Adjust this presentation for easier reading.</p>
          <div className="accessibility-row">
            <span>Text size</span>
            <button onClick={() => setFontScale(Math.max(0.9, fontScale - 0.1))} aria-label="Decrease text size"><Minus /></button>
            <button onClick={() => setFontScale(Math.min(1.2, fontScale + 0.1))} aria-label="Increase text size"><Plus /></button>
          </div>
          <button className="contrast-toggle" onClick={() => setContrast((value) => !value)} aria-pressed={contrast}><Contrast /> High contrast</button>
        </div>
      )}
      <button className="accessibility-trigger" onClick={() => setOpen((value) => !value)} aria-label="Open accessibility options" aria-expanded={open}><Accessibility /></button>
    </div>
  )
}


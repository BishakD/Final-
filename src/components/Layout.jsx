import { useCallback, useState } from 'react'
import AccessibilityWidget from './AccessibilityWidget'
import Footer from './Footer'
import MenuOverlay from './MenuOverlay'
import MobileActionBar from './MobileActionBar'
import Navbar from './Navbar'

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <Navbar onMenu={openMenu} />
      <MenuOverlay open={menuOpen} onClose={closeMenu} />
      <main id="main-content">{children}</main>
      <Footer />
      <AccessibilityWidget />
      <MobileActionBar onMenu={openMenu} />
    </>
  )
}

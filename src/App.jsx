import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import AccessibilityPage from './pages/AccessibilityPage'
import ContactPage from './pages/ContactPage'
import GalleryPage from './pages/GalleryPage'
import HighlightPage from './pages/HighlightPage'
import HomePage from './pages/HomePage'
import LegalPage from './pages/LegalPage'
import OffersPage from './pages/OffersPage'
import RoomDetailPage from './pages/RoomDetailPage'
import RoomsPage from './pages/RoomsPage'
import SitemapPage from './pages/SitemapPage'
import VouchersPage from './pages/VouchersPage'

function App() {
  const location = useLocation()

  return (
    <Layout>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:slug" element={<RoomDetailPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/highlights/:slug" element={<HighlightPage />} />
            <Route path="/pictures" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/vouchers" element={<VouchersPage />} />
            <Route path="/imprint" element={<LegalPage type="imprint" />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
            <Route path="/sitemap" element={<SitemapPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Layout>
  )
}

export default App

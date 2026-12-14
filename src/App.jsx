import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SHOP_CONFIG from './config/shop'
import { CartProvider } from './context/CartContext'
import { useCart } from './context/useCart'
import { Header } from './components/Header'
import { CartBar } from './components/CartBar'
import { CartDrawer } from './components/CartDrawer'
import { MenuPage } from './pages/MenuPage'

const CustomCakePage = lazy(() =>
  import('./pages/CustomCakePage').then((m) => ({ default: m.CustomCakePage })),
)
const QrPage = lazy(() =>
  import('./pages/QrPage').then((m) => ({ default: m.QrPage })),
)

function RouteObserver() {
  const location = useLocation()
  const { syncTableFromSearch } = useCart()

  useEffect(() => {
    syncTableFromSearch(location.search)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.search, syncTableFromSearch])

  return null
}

function PageLoader() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="inline-block w-8 h-8 border-4 border-[var(--brand-primary)] border-t-transparent rounded-full animate-spin" />
      <p className="mt-3 text-sm font-medium text-stone-600">Loading...</p>
    </div>
  )
}

export function App() {
  // Apply brand colors & metadata from SHOP_CONFIG so editing shop.js re-brands everything
  useEffect(() => {
    const root = document.documentElement
    const { colors } = SHOP_CONFIG
    if (colors) {
      root.style.setProperty('--brand-primary', colors.primary)
      root.style.setProperty('--brand-primaryDark', colors.primaryDark || colors.primary)
      root.style.setProperty('--brand-accent', colors.accent)
      root.style.setProperty('--brand-cream', colors.cream || '#FFFBF5')
      root.style.setProperty('--brand-surface', colors.surface || '#FFF6EB')
      root.style.setProperty('--brand-ink', colors.ink || '#2A1810')
    }
    document.title = `${SHOP_CONFIG.name} | Menu & Custom Cakes`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', SHOP_CONFIG.description)
    }
  }, [])

  return (
    <BrowserRouter>
      <CartProvider>
        <RouteObserver />
        <div className="min-h-screen bg-[var(--brand-cream)] text-[var(--brand-ink)] font-sans antialiased selection:bg-[var(--brand-primary)] selection:text-white">
          <Header />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<MenuPage />} />
              <Route path="/cake" element={<CustomCakePage />} />
              <Route path="/qr" element={<QrPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <CartBar />
          <CartDrawer />
        </div>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App

import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Cake, QrCode, UtensilsCrossed } from 'lucide-react'
import SHOP_CONFIG from '../config/shop'
import { getShopOpenStatus } from '../utils/hours'

export function Header() {
  const [status, setStatus] = useState(() => getShopOpenStatus(SHOP_CONFIG.openingHours))
  const location = useLocation()

  useEffect(() => {
    const update = () => setStatus(getShopOpenStatus(SHOP_CONFIG.openingHours))
    update()
    const timer = setInterval(update, 60000)
    return () => clearInterval(timer)
  }, [])

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'bg-[var(--brand-primary)] text-white shadow-sm'
        : 'text-[var(--brand-ink)] hover:bg-amber-100/70'
    }`

  return (
    <header className="sticky top-0 z-40 bg-[var(--brand-cream)]/92 backdrop-blur-md border-b border-amber-900/10 print:hidden">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        <Link
          to={`/${location.search}`}
          className="flex items-center gap-2.5 min-h-[44px] py-1 pr-2 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] rounded-lg"
        >
          <span
            className="w-9 h-9 rounded-xl bg-[var(--brand-primary)] text-white flex items-center justify-center font-serif font-bold text-lg shadow-sm group-hover:scale-105 transition-transform shrink-0"
            aria-hidden="true"
          >
            {SHOP_CONFIG.shortName.charAt(0)}
          </span>
          <div className="min-w-0">
            <span className="block font-serif font-bold text-base sm:text-lg leading-tight text-[var(--brand-ink)] truncate">
              {SHOP_CONFIG.shortName}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium leading-none">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  status.isOpen ? 'bg-emerald-600' : 'bg-rose-600'
                }`}
              />
              <span className={status.isOpen ? 'text-emerald-800' : 'text-rose-800'}>
                {status.label}
              </span>
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-1.5">
          <NavLink to={`/${location.search}`} end className={navLinkClass}>
            <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Menu</span>
          </NavLink>
          <NavLink to="/cake" className={navLinkClass}>
            <Cake className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">Custom Cake</span>
            <span className="xs:hidden sm:hidden">Cake</span>
          </NavLink>
          <NavLink to="/qr" className={navLinkClass}>
            <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">QR Kit</span>
            <span className="sm:hidden">QR</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

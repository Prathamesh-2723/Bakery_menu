import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Cake,
  Clock,
  MapPin,
  Phone,
  Search,
  Sparkles,
  Star,
  Utensils,
  X,
} from 'lucide-react'
import SHOP_CONFIG from '../config/shop'
import { CATEGORY_ICONS, MENU_CATEGORIES, MENU_ITEMS } from '../data/menu'
import { useCart } from '../context/useCart'
import { getShopOpenStatus, getWeeklySchedule } from '../utils/hours'
import { FoodMark } from '../components/FoodMark'
import { ImageWithFallback } from '../components/ImageWithFallback'
import { ItemDetailSheet } from '../components/ItemDetailSheet'
import { MenuCard } from '../components/MenuCard'
import { HeroCakeSection } from '../components/three/HeroCakeSection'

const DIETARY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'nonveg', label: 'Non-veg' },
  { id: 'eggless', label: 'Eggless' },
]

function slugifyCategory(cat) {
  return cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function MenuPage() {
  const { addItem, quantityMap, totalItems, orderType, tableNumber } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const [dietFilter, setDietFilter] = useState('all')
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0])
  const [selectedItem, setSelectedItem] = useState(null)
  const [openStatus, setOpenStatus] = useState(() =>
    getShopOpenStatus(SHOP_CONFIG.openingHours),
  )

  const sectionRefs = useRef({})
  const tabRefs = useRef({})

  useEffect(() => {
    const update = () => setOpenStatus(getShopOpenStatus(SHOP_CONFIG.openingHours))
    update()
    const id = setInterval(update, 60000)
    return () => clearInterval(id)
  }, [])

  const specials = useMemo(() => MENU_ITEMS.filter((i) => i.isSpecial), [])
  const bestsellers = useMemo(() => MENU_ITEMS.filter((i) => i.isBestseller), [])
  const weeklyHours = useMemo(() => getWeeklySchedule(SHOP_CONFIG.openingHours), [])

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return MENU_ITEMS.filter((item) => {
      if (dietFilter === 'veg' && item.type !== 'veg') return false
      if (dietFilter === 'nonveg' && item.type !== 'nonveg') return false
      if (dietFilter === 'eggless' && !item.eggless) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      )
    })
  }, [searchQuery, dietFilter])

  const groupedCategories = useMemo(() => {
    return MENU_CATEGORIES.map((category) => ({
      category,
      slug: slugifyCategory(category),
      items: filteredItems.filter((item) => item.category === category),
    })).filter((group) => group.items.length > 0)
  }, [filteredItems])

  // Scroll-spy across visible category sections
  useEffect(() => {
    if (groupedCategories.length === 0) return
    const handleScroll = () => {
      const offset = 195 // sticky header + sticky filter/category bar
      let current = groupedCategories[0].category
      for (const group of groupedCategories) {
        const el = sectionRefs.current[group.category]
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= offset) {
          current = group.category
        }
      }
      setActiveCategory(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [groupedCategories])

  // Keep active category tab centered in horizontal tab bar
  useEffect(() => {
    const tabEl = tabRefs.current[activeCategory]
    if (tabEl) {
      tabEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }, [activeCategory])

  const scrollToCategory = (category) => {
    setActiveCategory(category)
    const el = sectionRefs.current[category]
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 178
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
  }

  return (
    <main className={`pb-24 ${totalItems > 0 ? 'pb-28' : ''}`}>
      {/* ── Hero Section ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[var(--brand-surface)] via-[var(--brand-cream)] to-[var(--brand-cream)] border-b border-amber-900/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-7 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                  openStatus.isOpen
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                    : 'bg-rose-50 text-rose-900 border-rose-200'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    openStatus.isOpen ? 'bg-emerald-600 animate-pulse' : 'bg-rose-600'
                  }`}
                />
                <span>{openStatus.label}</span>
                <span className="opacity-70">•</span>
                <span className="font-medium">{openStatus.detail}</span>
              </span>

              {orderType === 'dine-in' && tableNumber && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-primary)] text-white shadow-sm">
                  <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Table {tableNumber}</span>
                </span>
              )}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)] mb-1.5">
                {SHOP_CONFIG.badgeText}
              </p>
              <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--brand-ink)] tracking-tight leading-[1.12]">
                {SHOP_CONFIG.name}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-stone-700 max-w-xl leading-relaxed">
                {SHOP_CONFIG.tagline}
              </p>
            </div>

            {/* Action Buttons (Call / Map / Instagram / Custom Cake) */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`tel:${SHOP_CONFIG.phone.replace(/\s+/g, '')}`}
                className="min-h-[44px] px-4 rounded-xl bg-white border border-amber-900/15 text-[var(--brand-ink)] text-sm font-semibold shadow-sm hover:bg-amber-50 transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={SHOP_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-xl bg-white border border-amber-900/15 text-[var(--brand-ink)] text-sm font-semibold shadow-sm hover:bg-amber-50 transition-colors inline-flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                <span>Directions</span>
              </a>

              <a
                href={SHOP_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-xl bg-white border border-amber-900/15 text-[var(--brand-ink)] text-sm font-semibold shadow-sm hover:bg-amber-50 transition-colors inline-flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 text-[var(--brand-primary)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>

              <Link
                to="/cake"
                className="min-h-[44px] px-4 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-bold shadow-md hover:bg-[var(--brand-primaryDark)] transition-colors inline-flex items-center gap-2"
              >
                <Cake className="w-4 h-4" aria-hidden="true" />
                <span>Design Custom Cake</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroCakeSection />
          </div>
        </div>
      </section>

      {/* ── Today's Special Horizontal Carousel ─────────────────────────────── */}
      {specials.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-7" aria-labelledby="specials-heading">
          <div className="flex items-center justify-between mb-3">
            <h2
              id="specials-heading"
              className="font-serif font-bold text-xl sm:text-2xl text-[var(--brand-ink)] flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-[var(--brand-accent)]" aria-hidden="true" />
              <span>Today&apos;s Special</span>
            </h2>
            <span className="text-xs font-medium text-stone-500">Fresh batch</span>
          </div>

          <div className="flex gap-3.5 overflow-x-auto pb-3 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {specials.map((item) => {
              const qty = quantityMap[item.id] || 0
              const isAvail = item.available !== false
              return (
                <motion.div
                  key={item.id}
                  whileTap={{ scale: 0.985 }}
                  className="snap-start shrink-0 w-64 sm:w-72 rounded-2xl bg-white border border-amber-900/10 shadow-sm overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-left focus-visible:outline-2 focus-visible:outline-[var(--brand-primary)]"
                  >
                    <div className="relative h-36 w-full">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        emoji={item.emoji}
                        grayscale={!isAvail}
                        className="w-full h-full"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[var(--brand-primary)] text-white text-[10px] font-bold uppercase tracking-wider shadow">
                        Chef&apos;s Special
                      </span>
                    </div>
                  </button>

                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                    <div>
                      <div className="mb-1">
                        <FoodMark type={item.type} eggless={item.eggless} />
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="text-left font-serif font-bold text-base text-[var(--brand-ink)] hover:text-[var(--brand-primary)] line-clamp-1"
                      >
                        {item.name}
                      </button>
                      <p className="mt-0.5 text-xs text-stone-600 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold text-base text-[var(--brand-ink)] tabular-nums">
                        {SHOP_CONFIG.currency}
                        {item.price}
                      </span>
                      <button
                        type="button"
                        disabled={!isAvail}
                        onClick={() => addItem(item)}
                        className="min-h-[44px] px-4 rounded-xl bg-[var(--brand-surface)] text-[var(--brand-primary)] border border-[var(--brand-primary)]/30 font-bold text-xs hover:bg-[var(--brand-primary)] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {!isAvail ? 'Sold Out' : qty > 0 ? `In Cart (${qty}) +` : 'Add +'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>
      )}

      {/* ── Bestsellers Row ─────────────────────────────────────────────────── */}
      {bestsellers.length > 0 && (
        <section
          className="max-w-6xl mx-auto px-4 sm:px-6 pt-6"
          aria-labelledby="bestsellers-heading"
        >
          <div className="flex items-center justify-between mb-3">
            <h2
              id="bestsellers-heading"
              className="font-serif font-bold text-xl sm:text-2xl text-[var(--brand-ink)] flex items-center gap-2"
            >
              <Star className="w-5 h-5 fill-amber-500 text-amber-500" aria-hidden="true" />
              <span>Bestsellers</span>
            </h2>
            <span className="text-xs font-medium text-stone-500">Guest favourites</span>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {bestsellers.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="snap-start shrink-0 w-52 sm:w-56 min-h-[76px] p-2.5 rounded-2xl bg-white border border-amber-900/10 shadow-sm hover:border-amber-900/25 transition-all flex items-center gap-3 text-left"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  emoji={item.emoji}
                  className="w-16 h-16 rounded-xl shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1 mb-0.5">
                    <FoodMark type={item.type} showEggless={false} />
                    <span className="text-[10px] font-bold uppercase tracking-wide text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                      Top
                    </span>
                  </div>
                  <p className="font-semibold text-xs sm:text-sm text-[var(--brand-ink)] line-clamp-2 leading-tight">
                    {item.name}
                  </p>
                  <p className="mt-1 font-bold text-xs text-[var(--brand-primary)] tabular-nums">
                    {SHOP_CONFIG.currency}
                    {item.price}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── Sticky Search + Dietary Filters + Scroll-Spy Category Tabs ──────── */}
      <div className="sticky top-16 z-30 mt-6 bg-[var(--brand-cream)]/95 backdrop-blur-md border-y border-amber-900/10 shadow-[0_4px_14px_rgba(42,24,16,0.04)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 space-y-2.5">
          <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center sm:justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="menu-search" className="sr-only">
                Search menu items
              </label>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pastries, sourdough, coffee..."
                className="w-full min-h-[44px] pl-10 pr-10 rounded-xl bg-white border border-amber-900/15 text-sm text-[var(--brand-ink)] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-stone-500 hover:text-[var(--brand-ink)]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Dietary Filter Pills */}
            <div
              role="group"
              aria-label="Dietary filters"
              className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide"
            >
              {DIETARY_FILTERS.map((filter) => {
                const active = dietFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDietFilter(filter.id)}
                    className={`min-h-[44px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap inline-flex items-center gap-1.5 ${
                      active
                        ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-sm'
                        : 'bg-white text-[var(--brand-ink)] border-amber-900/15 hover:bg-amber-50'
                    }`}
                  >
                    {filter.id === 'veg' && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                    )}
                    {filter.id === 'nonveg' && (
                      <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
                    )}
                    <span>{filter.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Category Tabs (Scroll-Spy) */}
          {groupedCategories.length > 0 && (
            <nav
              aria-label="Menu categories"
              className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pt-0.5"
            >
              {groupedCategories.map(({ category, items }) => {
                const active = activeCategory === category
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabRefs.current[category] = el
                    }}
                    type="button"
                    onClick={() => scrollToCategory(category)}
                    className={`min-h-[44px] px-3.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all inline-flex items-center gap-1.5 ${
                      active
                        ? 'bg-amber-900/10 text-[var(--brand-primary)] ring-1 ring-[var(--brand-primary)]/40'
                        : 'text-stone-600 hover:bg-amber-100/50'
                    }`}
                  >
                    <span aria-hidden="true">{CATEGORY_ICONS[category] || '🍽️'}</span>
                    <span>{category}</span>
                    <span className="text-[11px] opacity-70">({items.length})</span>
                  </button>
                )
              })}
            </nav>
          )}
        </div>
      </div>

      {/* ── Categorized Menu Sections ───────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-10">
        {groupedCategories.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-3xl border border-amber-900/10 px-4">
            <span className="text-4xl block mb-2" aria-hidden="true">
              🔍
            </span>
            <h2 className="font-serif font-bold text-xl text-[var(--brand-ink)]">
              No matching dishes found
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Try clearing your search or switching dietary filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setDietFilter('all')
              }}
              className="mt-4 min-h-[44px] px-5 rounded-xl bg-[var(--brand-primary)] text-white font-semibold text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          groupedCategories.map(({ category, slug, items }) => (
            <section
              key={category}
              id={`cat-${slug}`}
              ref={(el) => {
                sectionRefs.current[category] = el
              }}
              aria-labelledby={`heading-${slug}`}
              className="scroll-mt-44"
            >
              <div className="flex items-baseline justify-between mb-4 border-b border-amber-900/10 pb-2">
                <h2
                  id={`heading-${slug}`}
                  className="font-serif font-bold text-2xl text-[var(--brand-ink)] flex items-center gap-2"
                >
                  <span aria-hidden="true">{CATEGORY_ICONS[category]}</span>
                  <span>{category}</span>
                </h2>
                <span className="text-xs font-semibold text-stone-500">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} onSelect={setSelectedItem} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {/* ── Shop Hours & Footer Info ────────────────────────────────────────── */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 mt-14 pt-8 border-t border-amber-900/15">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white rounded-3xl p-5 sm:p-7 border border-amber-900/10 shadow-sm">
          <div className="space-y-3">
            <h2 className="font-serif font-bold text-xl text-[var(--brand-ink)]">
              Visit {SHOP_CONFIG.name}
            </h2>
            <p className="text-sm text-stone-700 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{SHOP_CONFIG.address}</span>
            </p>
            <p className="text-sm text-stone-700 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
              <a
                href={`tel:${SHOP_CONFIG.phone.replace(/\s+/g, '')}`}
                className="hover:underline font-medium"
              >
                {SHOP_CONFIG.phone}
              </a>
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <Link
                to="/cake"
                className="min-h-[44px] px-4 rounded-xl bg-[var(--brand-surface)] text-[var(--brand-primary)] font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-amber-100"
              >
                <Cake className="w-4 h-4" aria-hidden="true" />
                <span>Custom Cake Order</span>
              </Link>
              <Link
                to="/qr"
                className="min-h-[44px] px-4 rounded-xl bg-[var(--brand-surface)] text-[var(--brand-primary)] font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-amber-100"
              >
                <span>Printable QR Kit</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-serif font-bold text-base text-[var(--brand-ink)] flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
              <span>Opening Hours</span>
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm">
              {weeklyHours.map((day) => {
                const isToday = day.key === openStatus.todayKey
                return (
                  <div
                    key={day.key}
                    className={`flex items-center justify-between py-1 border-b border-amber-900/5 ${
                      isToday ? 'font-bold text-[var(--brand-primary)]' : 'text-stone-700'
                    }`}
                  >
                    <dt>{day.label}</dt>
                    <dd className="tabular-nums">{day.hoursText}</dd>
                  </div>
                )
              })}
            </dl>
          </div>
        </div>
      </footer>

      <ItemDetailSheet item={selectedItem} onClose={() => setSelectedItem(null)} />
    </main>
  )
}

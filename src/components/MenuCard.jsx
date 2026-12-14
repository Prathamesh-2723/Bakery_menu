import { motion } from 'framer-motion'
import { Minus, Plus, Sparkles, Star } from 'lucide-react'
import SHOP_CONFIG from '../config/shop'
import { useCart } from '../context/useCart'
import { FoodMark } from './FoodMark'
import { ImageWithFallback } from './ImageWithFallback'

export function MenuCard({ item, onSelect }) {
  const { quantityMap, addItem, updateQuantity } = useCart()
  const qty = quantityMap[item.id] || 0
  const isAvailable = item.available !== false

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(item)
    }
  }

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className={`group relative rounded-2xl border transition-all flex gap-3 sm:gap-4 p-3 sm:p-4 ${
        isAvailable
          ? 'bg-white border-amber-900/10 shadow-[0_2px_10px_rgba(42,24,16,0.04)] hover:shadow-[0_6px_22px_rgba(42,24,16,0.08)] hover:border-amber-900/20'
          : 'bg-stone-100/90 border-stone-200 opacity-65'
      }`}
    >
      {/* Clickable card overlay for accessibility & tap-to-view details */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(item)}
        onKeyDown={handleCardKeyDown}
        aria-label={`View details for ${item.name}, ${SHOP_CONFIG.currency}${item.price}${
          !isAvailable ? ', Sold out' : ''
        }`}
        className="flex-1 min-w-0 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-primary)] rounded-xl"
      >
        <div>
          <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
            <FoodMark type={item.type} eggless={item.eggless} />
            {item.isBestseller && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-amber-500/15 text-amber-900">
                <Star className="w-2.5 h-2.5 fill-amber-600 text-amber-600" aria-hidden="true" />
                Bestseller
              </span>
            )}
            {item.isSpecial && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-rose-500/10 text-rose-900">
                <Sparkles className="w-2.5 h-2.5 text-rose-700" aria-hidden="true" />
                Special
              </span>
            )}
            {!isAvailable && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-stone-300 text-stone-800">
                Sold Out
              </span>
            )}
          </div>

          <h3 className="font-serif font-bold text-base sm:text-[17px] leading-snug text-[var(--brand-ink)] group-hover:text-[var(--brand-primary)] transition-colors">
            {item.name}
          </h3>

          <p className="mt-1 text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-bold text-base sm:text-lg text-[var(--brand-ink)] tabular-nums">
            {SHOP_CONFIG.currency}
            {item.price}
          </span>
          <span className="text-[11px] font-medium text-stone-500 hidden sm:inline">
            Tap for details
          </span>
        </div>
      </div>

      {/* Right column: Image + Add / Stepper control */}
      <div className="flex flex-col items-center justify-between shrink-0 w-[108px] sm:w-[122px]">
        <button
          type="button"
          onClick={() => onSelect(item)}
          tabIndex={-1}
          aria-hidden="true"
          className="w-[108px] h-[96px] sm:w-[122px] sm:h-[108px] rounded-xl overflow-hidden shadow-sm focus:outline-none"
        >
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            emoji={item.emoji}
            grayscale={!isAvailable}
            className="w-full h-full"
            imgClassName="group-hover:scale-105 transition-transform duration-300"
          />
        </button>

        <div className="-mt-4 z-10 w-full flex justify-center">
          {!isAvailable ? (
            <button
              type="button"
              disabled
              className="min-h-[44px] px-4 rounded-xl bg-stone-200 text-stone-600 text-xs font-bold uppercase tracking-wide border border-stone-300 cursor-not-allowed shadow-sm"
            >
              Sold Out
            </button>
          ) : qty === 0 ? (
            <button
              type="button"
              onClick={() => addItem(item)}
              aria-label={`Add ${item.name} to cart`}
              className="min-h-[44px] min-w-[92px] px-4 rounded-xl bg-white text-[var(--brand-primary)] border-2 border-[var(--brand-primary)] font-bold text-sm shadow-md hover:bg-[var(--brand-primary)] hover:text-white active:scale-95 transition-all inline-flex items-center justify-center gap-1"
            >
              <span>Add</span>
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <div
              className="min-h-[44px] rounded-xl bg-[var(--brand-primary)] text-white shadow-md inline-flex items-center overflow-hidden border border-[var(--brand-primaryDark)]"
              role="group"
              aria-label={`Quantity controls for ${item.name}`}
            >
              <button
                type="button"
                onClick={() => updateQuantity(item.id, -1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="min-w-[38px] min-h-[44px] flex items-center justify-center hover:bg-black/15 active:bg-black/25 transition-colors"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span
                className="min-w-[24px] text-center font-bold text-sm tabular-nums"
                aria-live="polite"
              >
                {qty}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(item.id, 1)}
                aria-label={`Increase quantity of ${item.name}`}
                className="min-w-[38px] min-h-[44px] flex items-center justify-center hover:bg-black/15 active:bg-black/25 transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Sparkles, Star, X } from 'lucide-react'
import SHOP_CONFIG from '../config/shop'
import { useCart } from '../context/useCart'
import { FoodMark } from './FoodMark'
import { ImageWithFallback } from './ImageWithFallback'

export function ItemDetailSheet({ item, onClose }) {
  const { quantityMap, addItem, updateQuantity } = useCart()

  useEffect(() => {
    if (!item) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  const qty = item ? quantityMap[item.id] || 0 : 0
  const isAvailable = item?.available !== false

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-detail-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Sheet / Modal */}
          <motion.div
            initial={{ y: '100%', opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.9 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative z-10 w-full max-w-lg bg-[var(--brand-cream)] rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl border border-amber-900/15 max-h-[90vh] flex flex-col"
          >
            <div className="relative h-56 sm:h-64 w-full shrink-0">
              <ImageWithFallback
                src={item.image}
                alt={item.name}
                emoji={item.emoji}
                grayscale={!isAvailable}
                priority
                className="w-full h-full"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close item details"
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-white/95 text-[var(--brand-ink)] shadow-lg flex items-center justify-center hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              {!isAvailable && (
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-stone-900/85 text-white text-xs font-bold uppercase tracking-wide">
                  Currently Sold Out
                </div>
              )}
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <FoodMark type={item.type} eggless={item.eggless} showLabel />
                {item.isBestseller && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-900">
                    <Star className="w-3 h-3 fill-amber-600 text-amber-600" aria-hidden="true" />
                    Bestseller
                  </span>
                )}
                {item.isSpecial && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-900">
                    <Sparkles className="w-3 h-3 text-rose-700" aria-hidden="true" />
                    Today&apos;s Special
                  </span>
                )}
              </div>

              <h2
                id="item-detail-title"
                className="font-serif font-bold text-2xl text-[var(--brand-ink)] leading-snug"
              >
                {item.name}
              </h2>

              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-stone-500">
                {item.category}
              </p>

              <p className="mt-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                {item.description}
              </p>

              <div className="mt-6 pt-4 border-t border-amber-900/10 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-xs text-stone-500 font-medium">Price</span>
                  <span className="font-bold text-2xl text-[var(--brand-ink)] tabular-nums">
                    {SHOP_CONFIG.currency}
                    {item.price}
                  </span>
                </div>

                {!isAvailable ? (
                  <button
                    type="button"
                    disabled
                    className="min-h-[48px] px-6 rounded-2xl bg-stone-200 text-stone-600 font-bold text-sm cursor-not-allowed"
                  >
                    Sold Out
                  </button>
                ) : qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => addItem(item)}
                    className="min-h-[48px] px-7 rounded-2xl bg-[var(--brand-primary)] text-white font-bold text-base shadow-lg hover:bg-[var(--brand-primaryDark)] active:scale-95 transition-all inline-flex items-center gap-2"
                  >
                    <span>Add to Order</span>
                    <Plus className="w-5 h-5" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="min-h-[48px] rounded-2xl bg-[var(--brand-primary)] text-white shadow-lg inline-flex items-center overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="min-w-[48px] min-h-[48px] flex items-center justify-center hover:bg-black/15"
                    >
                      <Minus className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <span className="min-w-[32px] text-center font-bold text-base tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="min-w-[48px] min-h-[48px] flex items-center justify-center hover:bg-black/15"
                    >
                      <Plus className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, ShoppingBag } from 'lucide-react'
import SHOP_CONFIG from '../config/shop'
import { useCart } from '../context/useCart'

export function CartBar() {
  const { totalItems, subtotal, setIsCartOpen, orderType, tableNumber } = useCart()

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', damping: 24, stiffness: 280 }}
          className="fixed bottom-3 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none print:hidden"
        >
          <div className="max-w-2xl mx-auto pointer-events-auto">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="w-full min-h-[58px] px-4 sm:px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] text-white shadow-[0_12px_32px_rgba(42,24,16,0.28)] hover:bg-[var(--brand-primaryDark)] active:scale-[0.99] transition-all flex items-center justify-between gap-3 border border-white/15"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="text-left min-w-0">
                  <div className="font-bold text-sm sm:text-base leading-tight flex items-center gap-2">
                    <span>
                      {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
                    </span>
                    <span className="opacity-60">•</span>
                    <span className="tabular-nums">
                      {SHOP_CONFIG.currency}
                      {subtotal}
                    </span>
                  </div>
                  <div className="text-xs text-amber-100/90 truncate">
                    {orderType === 'dine-in' && tableNumber
                      ? `Dine-in • Table ${tableNumber}`
                      : orderType === 'takeaway'
                        ? 'Takeaway Order'
                        : orderType === 'delivery'
                          ? 'Home Delivery'
                          : 'Tap to review & order on WhatsApp'}
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 font-bold text-sm bg-white text-[var(--brand-primary)] px-3.5 py-2 rounded-xl shrink-0">
                <span>View Cart</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

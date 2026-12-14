import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Utensils,
  X,
} from 'lucide-react'
import SHOP_CONFIG from '../config/shop'
import { useCart } from '../context/useCart'
import { buildMenuOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp'
import { FoodMark } from './FoodMark'

const ORDER_TYPES = [
  { id: 'dine-in', label: 'Dine-in', icon: Utensils },
  { id: 'takeaway', label: 'Takeaway', icon: Store },
  { id: 'delivery', label: 'Delivery', icon: MapPin },
]

export function CartDrawer() {
  const {
    items,
    subtotal,
    orderType,
    tableNumber,
    notes,
    customer,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    clearCart,
    setOrderType,
    setTableNumber,
    setNotes,
    setCustomerField,
  } = useCart()

  const [errors, setErrors] = useState({})
  const [lastOrderUrl, setLastOrderUrl] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!isCartOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isCartOpen, setIsCartOpen])

  const validate = () => {
    const nextErrors = {}
    if (orderType === 'dine-in' && !String(tableNumber || '').trim()) {
      nextErrors.tableNumber = 'Please enter your table number.'
    }
    if (orderType === 'delivery') {
      if (!customer.name.trim()) nextErrors.name = 'Name is required for delivery.'
      const digits = customer.phone.replace(/\D/g, '')
      if (digits.length < 10) {
        nextErrors.phone = 'Enter a valid 10-digit phone number.'
      }
      if (!customer.address.trim() || customer.address.trim().length < 8) {
        nextErrors.address = 'Please enter your complete delivery address.'
      }
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const message = buildMenuOrderMessage({
    shop: SHOP_CONFIG,
    items,
    orderType,
    tableNumber,
    customer,
    notes,
    total: subtotal,
  })
  const whatsappUrl = buildWhatsAppUrl(SHOP_CONFIG.whatsapp, message)

  const handleOrderSubmit = (e) => {
    e.preventDefault()
    if (items.length === 0) return
    if (!validate()) return
    setLastOrderUrl(whatsappUrl)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unsupported
    }
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative z-10 w-full sm:max-w-md bg-[var(--brand-cream)] rounded-t-3xl sm:rounded-none sm:rounded-l-3xl shadow-2xl flex flex-col max-h-[92vh] sm:max-h-full h-auto sm:h-full"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-amber-900/10 flex items-center justify-between gap-3 bg-white/70 rounded-t-3xl sm:rounded-tl-3xl">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[var(--brand-primary)]" aria-hidden="true" />
                <h2
                  id="cart-drawer-title"
                  className="font-serif font-bold text-xl text-[var(--brand-ink)]"
                >
                  Your Order
                </h2>
              </div>
              <div className="flex items-center gap-1">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="min-h-[44px] px-2.5 rounded-xl text-xs font-semibold text-rose-700 hover:bg-rose-50 inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close cart"
                  className="w-11 h-11 rounded-full hover:bg-amber-100/80 flex items-center justify-center text-[var(--brand-ink)]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="p-8 text-center flex-1 flex flex-col items-center justify-center">
                <span className="text-5xl mb-3" aria-hidden="true">
                  🥐
                </span>
                <p className="font-serif font-bold text-lg text-[var(--brand-ink)]">
                  Your basket is empty
                </p>
                <p className="mt-1 text-sm text-stone-600 max-w-xs">
                  Add freshly baked pastries, sandwiches, or coffee from the menu to start your order.
                </p>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="mt-5 min-h-[44px] px-6 rounded-xl bg-[var(--brand-primary)] text-white font-semibold text-sm"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
                  {/* Items list */}
                  <ul className="space-y-3" aria-label="Cart items">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="bg-white rounded-2xl p-3 border border-amber-900/10 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <FoodMark type={item.type} eggless={item.eggless} showEggless={false} />
                            <span className="font-semibold text-sm text-[var(--brand-ink)] truncate">
                              {item.name}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-stone-600 tabular-nums">
                            {SHOP_CONFIG.currency}
                            {item.price} each •{' '}
                            <strong className="text-[var(--brand-ink)]">
                              {SHOP_CONFIG.currency}
                              {item.price * item.quantity}
                            </strong>
                          </div>
                        </div>

                        <div className="inline-flex items-center rounded-xl bg-[var(--brand-surface)] border border-amber-900/15 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-10 h-11 flex items-center justify-center text-[var(--brand-primary)] hover:bg-amber-100 rounded-l-xl"
                          >
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <span className="min-w-[24px] text-center font-bold text-sm tabular-nums text-[var(--brand-ink)]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-10 h-11 flex items-center justify-center text-[var(--brand-primary)] hover:bg-amber-100 rounded-r-xl"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Order Type selector */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                      Order Type
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {ORDER_TYPES.map((type) => {
                        const Icon = type.icon
                        const active = orderType === type.id
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => {
                              setOrderType(type.id)
                              setErrors({})
                            }}
                            className={`min-h-[44px] px-2 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                              active
                                ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-sm'
                                : 'bg-white text-[var(--brand-ink)] border-amber-900/15 hover:bg-amber-50'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{type.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Conditional Dine-in Table or Delivery Fields */}
                  {orderType === 'dine-in' && (
                    <div>
                      <label
                        htmlFor="cart-table-number"
                        className="block text-sm font-semibold text-[var(--brand-ink)] mb-1"
                      >
                        Table Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="cart-table-number"
                        type="number"
                        min="1"
                        max="999"
                        inputMode="numeric"
                        placeholder="e.g. 5"
                        value={tableNumber}
                        onChange={(e) => {
                          setTableNumber(e.target.value)
                          if (errors.tableNumber) setErrors({ ...errors, tableNumber: undefined })
                        }}
                        className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-amber-900/20 text-[var(--brand-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                      />
                      {errors.tableNumber && (
                        <p className="mt-1 text-xs text-rose-700 font-medium">
                          {errors.tableNumber}
                        </p>
                      )}
                    </div>
                  )}

                  {orderType === 'delivery' && (
                    <div className="space-y-3">
                      <div>
                        <label
                          htmlFor="cart-customer-name"
                          className="block text-sm font-semibold text-[var(--brand-ink)] mb-1"
                        >
                          Your Name <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="cart-customer-name"
                          type="text"
                          placeholder="Full name"
                          value={customer.name}
                          onChange={(e) => setCustomerField('name', e.target.value)}
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-rose-700 font-medium">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="cart-customer-phone"
                          className="block text-sm font-semibold text-[var(--brand-ink)] mb-1"
                        >
                          Phone Number <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="cart-customer-phone"
                          type="tel"
                          inputMode="tel"
                          placeholder="10-digit mobile number"
                          value={customer.phone}
                          onChange={(e) => setCustomerField('phone', e.target.value)}
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-rose-700 font-medium">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="cart-customer-address"
                          className="block text-sm font-semibold text-[var(--brand-ink)] mb-1"
                        >
                          Delivery Address <span className="text-rose-600">*</span>
                        </label>
                        <textarea
                          id="cart-customer-address"
                          rows={2}
                          placeholder="Flat / House No., Street, Landmark"
                          value={customer.address}
                          onChange={(e) => setCustomerField('address', e.target.value)}
                          className="w-full p-3 rounded-xl bg-white border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                        />
                        {errors.address && (
                          <p className="mt-1 text-xs text-rose-700 font-medium">{errors.address}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Cooking / Special Notes */}
                  <div>
                    <label
                      htmlFor="cart-notes"
                      className="block text-sm font-semibold text-[var(--brand-ink)] mb-1"
                    >
                      Special Instructions (optional)
                    </label>
                    <textarea
                      id="cart-notes"
                      rows={2}
                      placeholder="Less sugar, extra napkins, cutlery, birthday candle..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    />
                  </div>

                  {lastOrderUrl && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1.5">
                      <p className="font-semibold">WhatsApp order link ready!</p>
                      <div className="flex items-center gap-3 flex-wrap">
                        <a
                          href={lastOrderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold underline text-emerald-800"
                        >
                          <span>Open WhatsApp Link</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:underline"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <span>Copy order text</span>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sticky Footer with Total & WhatsApp CTA */}
                <div className="p-5 border-t border-amber-900/10 bg-white space-y-3">
                  <div className="flex items-center justify-between text-base">
                    <span className="font-medium text-stone-600">Total Payable</span>
                    <span className="font-serif font-bold text-2xl text-[var(--brand-ink)] tabular-nums">
                      {SHOP_CONFIG.currency}
                      {subtotal}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[50px] px-5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-base shadow-lg active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

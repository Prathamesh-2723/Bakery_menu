import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Check, ExternalLink, MessageCircle, Sparkles } from 'lucide-react'
import SHOP_CONFIG from '../config/shop'
import { buildCustomCakeMessage, buildWhatsAppUrl } from '../utils/whatsapp'
import { CakeBuilderPreview } from '../components/three/CakeBuilderPreview'

function getMinDeliveryDate(minLeadDays = 1) {
  const date = new Date()
  date.setDate(date.getDate() + minLeadDays)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function CustomCakePage() {
  const cfg = SHOP_CONFIG.customCake
  const minDate = useMemo(() => getMinDeliveryDate(cfg.minLeadDays), [cfg.minLeadDays])

  const [occasion, setOccasion] = useState(cfg.occasions[0])
  const [flavourId, setFlavourId] = useState(cfg.flavours[0].id)
  const [weight, setWeight] = useState(1)
  const [tiers, setTiers] = useState(1)
  const [icingColor, setIcingColor] = useState(cfg.icingPalette[0].hex)
  const [icingLabel, setIcingLabel] = useState(cfg.icingPalette[0].name)
  const [toppingId, setToppingId] = useState('cherries')
  const [eggless, setEggless] = useState(true)
  const [message, setMessage] = useState('Happy Birthday!')
  const [deliveryDate, setDeliveryDate] = useState(minDate)
  const [timeSlot, setTimeSlot] = useState(cfg.timeSlots[1])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState({})
  const [submittedUrl, setSubmittedUrl] = useState('')

  const selectedFlavour = useMemo(
    () => cfg.flavours.find((f) => f.id === flavourId) || cfg.flavours[0],
    [cfg.flavours, flavourId],
  )
  const selectedTopping = useMemo(
    () => cfg.toppings.find((t) => t.id === toppingId) || cfg.toppings[0],
    [cfg.toppings, toppingId],
  )

  const weightOptions = useMemo(() => {
    const opts = []
    for (let w = cfg.minWeight; w <= cfg.maxWeight + 0.001; w += cfg.weightStep) {
      opts.push(Number(w.toFixed(1)))
    }
    return opts
  }, [cfg.minWeight, cfg.maxWeight, cfg.weightStep])

  // Live price calculation from weight, tiers, flavour, topping & eggless
  const priceBreakdown = useMemo(() => {
    const base = Math.round(selectedFlavour.pricePerKg * weight)
    const tierFee = cfg.tierSurcharge[tiers] || 0
    const toppingFee = selectedTopping.extraPrice || 0
    const egglessFee = eggless ? cfg.egglessSurcharge || 0 : 0
    return {
      base,
      tierFee,
      toppingFee,
      egglessFee,
      total: base + tierFee + toppingFee + egglessFee,
    }
  }, [selectedFlavour, weight, tiers, selectedTopping, eggless, cfg.tierSurcharge, cfg.egglessSurcharge])

  const validate = () => {
    const next = {}
    if (!occasion) next.occasion = 'Select an occasion.'
    if (weight < cfg.minWeight || weight > cfg.maxWeight) {
      next.weight = `Weight must be between ${cfg.minWeight} and ${cfg.maxWeight} kg.`
    }
    if (tiers === 3 && weight < 2) {
      next.tiers = '3-tier cakes require at least 2 kg weight.'
    } else if (tiers === 2 && weight < 1) {
      next.tiers = '2-tier cakes require at least 1 kg weight.'
    }
    if (!deliveryDate || deliveryDate < minDate) {
      next.deliveryDate = `Please pick a date at least ${cfg.minLeadDays} day(s) ahead.`
    }
    if (!timeSlot) next.timeSlot = 'Select a delivery time slot.'
    if (!name.trim()) next.name = 'Please enter your name.'
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10) next.phone = 'Enter a valid 10-digit mobile number.'
    if (!address.trim() || address.trim().length < 8) {
      next.address = 'Please enter your full delivery address.'
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const orderMessage = buildCustomCakeMessage({
      shop: SHOP_CONFIG,
      cakeOrder: {
        occasion,
        flavourLabel: selectedFlavour.label,
        weight,
        tiers,
        icingLabel,
        icingColor,
        toppingLabel: selectedTopping.label,
        eggless,
        message,
        deliveryDate,
        timeSlot,
        name,
        phone,
        address,
      },
      priceEstimate: priceBreakdown.total,
    })

    const url = buildWhatsAppUrl(SHOP_CONFIG.whatsapp, orderMessage)
    setSubmittedUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] hover:underline min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Menu</span>
          </Link>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[var(--brand-ink)]">
            Custom Cake Studio
          </h1>
          <p className="mt-1 text-sm sm:text-base text-stone-600">
            Design your celebration cake in real time and send the specification directly on WhatsApp.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-amber-900/15 px-5 py-3 shadow-sm">
          <span className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
            Estimated Total
          </span>
          <span
            className="font-serif font-bold text-2xl sm:text-3xl text-[var(--brand-primary)] tabular-nums"
            aria-live="polite"
          >
            {SHOP_CONFIG.currency}
            {priceBreakdown.total}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Sticky 3D Preview Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <CakeBuilderPreview
            tiers={tiers}
            weight={weight}
            icingColor={icingColor}
            flavourConfig={selectedFlavour}
            topping={toppingId}
            message={message}
            eggless={eggless}
          />

          {/* Live Price Breakdown Card */}
          <div className="rounded-2xl bg-white border border-amber-900/10 p-4 shadow-sm text-sm space-y-2">
            <h2 className="font-serif font-bold text-base text-[var(--brand-ink)] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
              <span>Live Estimate Breakdown</span>
            </h2>
            <div className="flex justify-between text-stone-700">
              <span>
                {selectedFlavour.label} ({weight} kg × {SHOP_CONFIG.currency}
                {selectedFlavour.pricePerKg}/kg)
              </span>
              <span className="font-semibold tabular-nums">
                {SHOP_CONFIG.currency}
                {priceBreakdown.base}
              </span>
            </div>
            {priceBreakdown.tierFee > 0 && (
              <div className="flex justify-between text-stone-700">
                <span>{tiers}-Tier Structural Crafting</span>
                <span className="font-semibold tabular-nums">
                  +{SHOP_CONFIG.currency}
                  {priceBreakdown.tierFee}
                </span>
              </div>
            )}
            {priceBreakdown.toppingFee > 0 && (
              <div className="flex justify-between text-stone-700">
                <span>Topping ({selectedTopping.label})</span>
                <span className="font-semibold tabular-nums">
                  +{SHOP_CONFIG.currency}
                  {priceBreakdown.toppingFee}
                </span>
              </div>
            )}
            <div className="pt-2 border-t border-amber-900/10 flex justify-between font-bold text-base text-[var(--brand-ink)]">
              <span>Estimated Total</span>
              <span className="tabular-nums">
                {SHOP_CONFIG.currency}
                {priceBreakdown.total}
              </span>
            </div>
          </div>
        </div>

        {/* Custom Cake Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white rounded-3xl border border-amber-900/10 p-5 sm:p-7 shadow-sm space-y-6"
        >
          {/* 1. Occasion & Flavour */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cake-occasion"
                className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5"
              >
                Occasion
              </label>
              <select
                id="cake-occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              >
                {cfg.occasions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5">
                Dietary Preference
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={eggless}
                onClick={() => setEggless((v) => !v)}
                className={`w-full min-h-[44px] px-4 rounded-xl border text-sm font-semibold flex items-center justify-between transition-colors ${
                  eggless
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-[var(--brand-cream)] border-amber-900/20 text-stone-700'
                }`}
              >
                <span>{eggless ? '100% Eggless' : 'Classic (Contains Egg)'}</span>
                <span
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                    eggless ? 'bg-emerald-600 justify-end' : 'bg-stone-300 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow" />
                </span>
              </button>
            </div>
          </div>

          {/* 2. Flavour */}
          <div>
            <span className="block text-sm font-bold text-[var(--brand-ink)] mb-2">
              Cake Flavour
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {cfg.flavours.map((flav) => {
                const active = flav.id === flavourId
                return (
                  <button
                    key={flav.id}
                    type="button"
                    onClick={() => setFlavourId(flav.id)}
                    className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-[var(--brand-surface)] border-[var(--brand-primary)] ring-1 ring-[var(--brand-primary)]'
                        : 'bg-white border-amber-900/15 hover:bg-amber-50/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-5 h-5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: flav.spongeColor }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-[var(--brand-ink)]">
                        {flav.label}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[var(--brand-primary)] tabular-nums">
                      {SHOP_CONFIG.currency}
                      {flav.pricePerKg}/kg
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 3. Weight & Tiers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="cake-weight"
                  className="text-sm font-bold text-[var(--brand-ink)]"
                >
                  Weight (kg)
                </label>
                <span className="text-sm font-bold text-[var(--brand-primary)] tabular-nums">
                  {weight} kg
                </span>
              </div>
              <select
                id="cake-weight"
                value={weight}
                onChange={(e) => {
                  const nextW = Number(e.target.value)
                  setWeight(nextW)
                  if (errors.tiers || errors.weight) setErrors({ ...errors, tiers: undefined, weight: undefined })
                }}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              >
                {weightOptions.map((w) => (
                  <option key={w} value={w}>
                    {w} kg ({Math.round(w * 10)}–{Math.round(w * 12)} servings)
                  </option>
                ))}
              </select>
              {errors.weight && (
                <p className="mt-1 text-xs text-rose-700 font-medium">{errors.weight}</p>
              )}
            </div>

            <div>
              <span className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5">
                Tiers
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((t) => {
                  const active = tiers === t
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setTiers(t)
                        // Auto-bump weight to realistic minimum if user picks 2 or 3 tiers
                        if (t === 2 && weight < 1) setWeight(1)
                        if (t === 3 && weight < 2) setWeight(2)
                        if (errors.tiers) setErrors({ ...errors, tiers: undefined })
                      }}
                      className={`min-h-[44px] rounded-xl text-sm font-bold border transition-all ${
                        active
                          ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                          : 'bg-[var(--brand-cream)] text-[var(--brand-ink)] border-amber-900/15 hover:bg-amber-100/60'
                      }`}
                    >
                      {t} {t === 1 ? 'Tier' : 'Tiers'}
                    </button>
                  )
                })}
              </div>
              {errors.tiers && (
                <p className="mt-1 text-xs text-rose-700 font-medium">{errors.tiers}</p>
              )}
            </div>
          </div>

          {/* 4. Icing Colour Picker & Topping */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <span className="block text-sm font-bold text-[var(--brand-ink)] mb-2">
                Icing Colour: <span className="font-medium text-stone-600">{icingLabel}</span>
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {cfg.icingPalette.map((swatch) => {
                  const selected = icingColor.toLowerCase() === swatch.hex.toLowerCase()
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      title={swatch.name}
                      aria-label={`Select icing colour ${swatch.name}`}
                      onClick={() => {
                        setIcingColor(swatch.hex)
                        setIcingLabel(swatch.name)
                      }}
                      className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-transform ${
                        selected
                          ? 'border-[var(--brand-primary)] scale-110 shadow-md'
                          : 'border-stone-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {selected && (
                        <Check
                          className="w-4 h-4 text-stone-800 drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )
                })}

                <label
                  className="w-11 h-11 rounded-full border-2 border-dashed border-stone-400 flex items-center justify-center cursor-pointer overflow-hidden bg-gradient-to-tr from-rose-200 via-amber-200 to-sky-200"
                  title="Pick custom icing colour"
                >
                  <span className="sr-only">Custom icing colour picker</span>
                  <input
                    type="color"
                    value={icingColor}
                    onChange={(e) => {
                      setIcingColor(e.target.value)
                      setIcingLabel('Custom Shade')
                    }}
                    className="opacity-0 w-full h-full cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div>
              <span className="block text-sm font-bold text-[var(--brand-ink)] mb-2">
                Topping
              </span>
              <div className="flex flex-wrap gap-2">
                {cfg.toppings.map((top) => {
                  const active = top.id === toppingId
                  return (
                    <button
                      key={top.id}
                      type="button"
                      onClick={() => setToppingId(top.id)}
                      className={`min-h-[44px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                        active
                          ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                          : 'bg-[var(--brand-cream)] text-[var(--brand-ink)] border-amber-900/15 hover:bg-amber-100/60'
                      }`}
                    >
                      {top.label}
                      {top.extraPrice > 0 ? ` (+${SHOP_CONFIG.currency}${top.extraPrice})` : ''}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* 5. Message on Cake */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="cake-message"
                className="text-sm font-bold text-[var(--brand-ink)]"
              >
                Message on Cake
              </label>
              <span className="text-xs text-stone-500">{message.length}/40</span>
            </div>
            <input
              id="cake-message"
              type="text"
              maxLength={40}
              placeholder="e.g. Happy Birthday Aarav!"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            />
          </div>

          {/* 6. Delivery Date & Time Slot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cake-date"
                className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5"
              >
                Delivery Date <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Calendar
                  className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="cake-date"
                  type="date"
                  min={minDate}
                  value={deliveryDate}
                  onChange={(e) => {
                    setDeliveryDate(e.target.value)
                    if (errors.deliveryDate) setErrors({ ...errors, deliveryDate: undefined })
                  }}
                  className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                />
              </div>
              {errors.deliveryDate && (
                <p className="mt-1 text-xs text-rose-700 font-medium">{errors.deliveryDate}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="cake-timeslot"
                className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5"
              >
                Time Slot <span className="text-rose-600">*</span>
              </label>
              <select
                id="cake-timeslot"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              >
                {cfg.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 7. Customer Contact & Address */}
          <div className="pt-2 border-t border-amber-900/10 space-y-4">
            <h2 className="font-serif font-bold text-lg text-[var(--brand-ink)]">
              Delivery Contact Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="cake-customer-name"
                  className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5"
                >
                  Your Name <span className="text-rose-600">*</span>
                </label>
                <input
                  id="cake-customer-name"
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors({ ...errors, name: undefined })
                  }}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-700 font-medium">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cake-customer-phone"
                  className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5"
                >
                  Phone Number <span className="text-rose-600">*</span>
                </label>
                <input
                  id="cake-customer-phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value)
                    if (errors.phone) setErrors({ ...errors, phone: undefined })
                  }}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-700 font-medium">{errors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="cake-customer-address"
                className="block text-sm font-bold text-[var(--brand-ink)] mb-1.5"
              >
                Delivery Address <span className="text-rose-600">*</span>
              </label>
              <textarea
                id="cake-customer-address"
                rows={2}
                placeholder="House/Flat No., Apartment, Street, Landmark"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value)
                  if (errors.address) setErrors({ ...errors, address: undefined })
                }}
                className="w-full p-3.5 rounded-xl bg-[var(--brand-cream)] border border-amber-900/20 text-sm text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              />
              {errors.address && (
                <p className="mt-1 text-xs text-rose-700 font-medium">{errors.address}</p>
              )}
            </div>
          </div>

          {submittedUrl && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 flex items-center justify-between gap-2 flex-wrap">
              <span className="font-semibold">Custom cake WhatsApp order prepared!</span>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold underline text-emerald-800"
              >
                <span>Open WhatsApp</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[52px] px-6 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-base shadow-lg active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>
              Order Custom Cake on WhatsApp ({SHOP_CONFIG.currency}
              {priceBreakdown.total})
            </span>
          </button>
        </form>
      </div>
    </main>
  )
}

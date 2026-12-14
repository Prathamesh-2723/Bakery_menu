const DAY_KEYS = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
]

function toMinutes(timeStr) {
  if (!timeStr) return 0
  const [h, m] = timeStr.split(':').map(Number)
  return h * 60 + (m || 0)
}

export function formatTime12h(timeStr) {
  if (!timeStr) return ''
  const [hStr, mStr] = timeStr.split(':')
  const h = Number(hStr)
  const m = Number(mStr || 0)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 || 12
  return m === 0 ? `${hour12}:00 ${suffix}` : `${hour12}:${String(m).padStart(2, '0')} ${suffix}`
}

/**
 * Calculates live Open/Closed status from SHOP_CONFIG.openingHours.
 */
export function getShopOpenStatus(openingHours, now = new Date()) {
  const dayIdx = now.getDay()
  const todayKey = DAY_KEYS[dayIdx]
  const todayConfig = openingHours?.[todayKey]
  const currentMinutes = now.getHours() * 60 + now.getMinutes()

  // Check if still open from yesterday's overnight shift
  const prevKey = DAY_KEYS[(dayIdx + 6) % 7]
  const prevConfig = openingHours?.[prevKey]
  if (prevConfig && !prevConfig.closed) {
    const prevOpen = toMinutes(prevConfig.open)
    const prevClose = toMinutes(prevConfig.close)
    if (prevClose < prevOpen && currentMinutes < prevClose) {
      return {
        isOpen: true,
        label: 'Open Now',
        detail: `Closes at ${formatTime12h(prevConfig.close)}`,
        todayKey,
        todayConfig,
      }
    }
  }

  if (todayConfig && !todayConfig.closed) {
    const openMin = toMinutes(todayConfig.open)
    const closeMin = toMinutes(todayConfig.close)
    const isOvernight = closeMin < openMin

    const isOpenToday = isOvernight
      ? currentMinutes >= openMin
      : currentMinutes >= openMin && currentMinutes < closeMin

    if (isOpenToday) {
      return {
        isOpen: true,
        label: 'Open Now',
        detail: `Closes at ${formatTime12h(todayConfig.close)}`,
        todayKey,
        todayConfig,
      }
    }

    if (currentMinutes < openMin) {
      return {
        isOpen: false,
        label: 'Closed',
        detail: `Opens today at ${formatTime12h(todayConfig.open)}`,
        todayKey,
        todayConfig,
      }
    }
  }

  // Find next open day
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextKey = DAY_KEYS[(dayIdx + offset) % 7]
    const nextConfig = openingHours?.[nextKey]
    if (nextConfig && !nextConfig.closed) {
      const when = offset === 1 ? 'tomorrow' : nextConfig.label
      return {
        isOpen: false,
        label: 'Closed',
        detail: `Opens ${when} at ${formatTime12h(nextConfig.open)}`,
        todayKey,
        todayConfig,
      }
    }
  }

  return {
    isOpen: false,
    label: 'Closed',
    detail: 'Check back soon',
    todayKey,
    todayConfig,
  }
}

export function getWeeklySchedule(openingHours) {
  const orderedKeys = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ]
  return orderedKeys.map((key) => {
    const cfg = openingHours?.[key] || { label: key, closed: true }
    return {
      key,
      label: cfg.label || key,
      closed: Boolean(cfg.closed),
      hoursText: cfg.closed
        ? 'Closed'
        : `${formatTime12h(cfg.open)} – ${formatTime12h(cfg.close)}`,
    }
  })
}

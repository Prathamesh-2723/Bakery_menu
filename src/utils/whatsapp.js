export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = String(whatsappNumber || '').replace(/\D/g, '')
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}

export function buildMenuOrderMessage({
  shop,
  items,
  orderType,
  tableNumber,
  customer,
  notes,
  total,
}) {
  const currency = shop.currency || '₹'
  const orderTypeLabel =
    orderType === 'dine-in'
      ? `Dine-in (Table ${tableNumber || '-'})`
      : orderType === 'takeaway'
        ? 'Takeaway'
        : 'Delivery'

  const lines = [
    `Hello *${shop.name}*!`,
    `I'd like to place an order:`,
    ``,
    `*Order Type:* ${orderTypeLabel}`,
  ]

  if (orderType === 'delivery') {
    lines.push(`*Customer:* ${customer.name?.trim()}`)
    lines.push(`*Phone:* ${customer.phone?.trim()}`)
    lines.push(`*Delivery Address:* ${customer.address?.trim()}`)
  } else if (customer.name?.trim() || customer.phone?.trim()) {
    if (customer.name?.trim()) lines.push(`*Name:* ${customer.name.trim()}`)
    if (customer.phone?.trim()) lines.push(`*Phone:* ${customer.phone.trim()}`)
  }

  lines.push(``, `*Order Items:*`)
  items.forEach((item, index) => {
    const lineTotal = item.price * item.quantity
    lines.push(
      `${index + 1}. ${item.name} — ${item.quantity} × ${currency}${item.price} = ${currency}${lineTotal}`,
    )
  })

  lines.push(``, `*Total:* ${currency}${total}`)

  if (notes && notes.trim()) {
    lines.push(`*Notes:* ${notes.trim()}`)
  }

  lines.push(``, `Please confirm my order. Thank you!`)
  return lines.join('\n')
}

export function buildCustomCakeMessage({ shop, cakeOrder, priceEstimate }) {
  const currency = shop.currency || '₹'
  const lines = [
    `Hello *${shop.name}*!`,
    `I'd like to order a *Custom Celebration Cake*:`,
    ``,
    `*Occasion:* ${cakeOrder.occasion}`,
    `*Flavour:* ${cakeOrder.flavourLabel}`,
    `*Weight:* ${cakeOrder.weight} kg`,
    `*Tiers:* ${cakeOrder.tiers} ${cakeOrder.tiers === 1 ? 'Tier' : 'Tiers'}`,
    `*Icing Colour:* ${cakeOrder.icingLabel} (${cakeOrder.icingColor})`,
    `*Topping:* ${cakeOrder.toppingLabel}`,
    `*Eggless:* ${cakeOrder.eggless ? 'Yes (100% Eggless)' : 'No (Contains Egg)'}`,
    `*Message on Cake:* ${cakeOrder.message?.trim() ? `"${cakeOrder.message.trim()}"` : 'None'}`,
    ``,
    `*Delivery Date:* ${cakeOrder.deliveryDate}`,
    `*Time Slot:* ${cakeOrder.timeSlot}`,
    `*Customer:* ${cakeOrder.name.trim()}`,
    `*Phone:* ${cakeOrder.phone.trim()}`,
    `*Address:* ${cakeOrder.address.trim()}`,
    ``,
    `*Estimated Price:* ${currency}${priceEstimate}`,
    `Please confirm availability & final quote. Thank you!`,
  ]
  return lines.join('\n')
}

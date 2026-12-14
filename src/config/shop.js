/**
 * ============================================================================
 * SHOP CONFIGURATION — Edit this file + src/data/menu.js to re-brand the site
 * ============================================================================
 */

export const SHOP_CONFIG = {
  // Brand identity
  name: 'Sweet Crumbs Bakery & Café',
  shortName: 'Sweet Crumbs',
  tagline: 'Handcrafted pastries, stone-baked breads & specialty brews daily',
  description:
    'Order fresh artisanal cakes, pastries, sourdough, sandwiches, wood-fired pizzas, and specialty coffee from Sweet Crumbs Bakery & Café.',
  badgeText: 'Freshly Baked Every Morning',

  // Contact & Ordering
  phone: '+91 98204 51234',
  whatsapp: '919999999999', // Country code + number, digits only (no + or spaces)
  address: '14 Maple Lane, 100 Feet Road, Indiranagar, Bengaluru 560038',
  googleMapsUrl: 'https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru',
  instagramUrl: 'https://instagram.com/sweetcrumbs.cafe',
  instagramHandle: '@sweetcrumbs.cafe',

  // Currency & Dining setup
  currency: '₹',
  tableCount: 20, // Used to generate Table 1..N QR codes on /qr

  // Brand colours — applied dynamically as CSS custom properties
  colors: {
    primary: '#7C2D12', // Warm cocoa terracotta (AA contrast on cream/white)
    primaryDark: '#581C0C',
    accent: '#D97706', // Golden caramel / honey
    cream: '#FFFBF5', // Page background
    surface: '#FFF6EB', // Warm tinted surface
    ink: '#2A1810', // Deep espresso text
  },

  // Opening hours per weekday (24-hour "HH:MM" format)
  // Keys correspond to JavaScript Date.getDay() order or weekday slugs:
  openingHours: {
    monday: { label: 'Monday', open: '08:00', close: '22:00', closed: false },
    tuesday: { label: 'Tuesday', open: '08:00', close: '22:00', closed: false },
    wednesday: { label: 'Wednesday', open: '08:00', close: '22:00', closed: false },
    thursday: { label: 'Thursday', open: '08:00', close: '22:00', closed: false },
    friday: { label: 'Friday', open: '08:00', close: '23:00', closed: false },
    saturday: { label: 'Saturday', open: '08:00', close: '23:00', closed: false },
    sunday: { label: 'Sunday', open: '09:00', close: '22:00', closed: false },
  },

  // Custom Cake Builder (/cake) configuration
  customCake: {
    minLeadDays: 1, // Minimum 1 day ahead
    minWeight: 0.5,
    maxWeight: 5,
    weightStep: 0.5,
    tierSurcharge: {
      1: 0,
      2: 450,
      3: 950,
    },
    egglessSurcharge: 0, // Complimentary eggless option, or set e.g. 100
    occasions: [
      'Birthday',
      'Anniversary',
      'Wedding / Engagement',
      'Baby Shower',
      'Graduation',
      'Farewell',
      'Just Because',
    ],
    flavours: [
      {
        id: 'chocolate',
        label: 'Belgian Chocolate',
        pricePerKg: 950,
        spongeColor: '#4A2511',
        dripColor: '#2B1408',
      },
      {
        id: 'vanilla',
        label: 'Madagascar Vanilla',
        pricePerKg: 800,
        spongeColor: '#F3DFB8',
        dripColor: '#FDECC8',
      },
      {
        id: 'butterscotch',
        label: 'Salted Butterscotch',
        pricePerKg: 850,
        spongeColor: '#DDA15E',
        dripColor: '#B86B1B',
      },
      {
        id: 'red-velvet',
        label: 'Classic Red Velvet',
        pricePerKg: 1050,
        spongeColor: '#8B1E24',
        dripColor: '#FFF5EB',
      },
      {
        id: 'black-forest',
        label: 'Black Forest',
        pricePerKg: 900,
        spongeColor: '#3B1E14',
        dripColor: '#241009',
      },
    ],
    icingPalette: [
      { name: 'Vanilla Cream', hex: '#FFF4E0' },
      { name: 'Blush Rose', hex: '#F6C2C7' },
      { name: 'Cocoa Truffle', hex: '#5C3321' },
      { name: 'Pistachio Mint', hex: '#BFE3C0' },
      { name: 'Sky Pastel', hex: '#BFDDF6' },
      { name: 'Lavender Mist', hex: '#D8C7F0' },
      { name: 'Honey Gold', hex: '#F5C469' },
    ],
    toppings: [
      { id: 'cherries', label: 'Fresh Cherries', extraPrice: 120 },
      { id: 'sprinkles', label: 'Rainbow Sprinkles', extraPrice: 60 },
      { id: 'none', label: 'Minimal / Classic', extraPrice: 0 },
    ],
    timeSlots: [
      '10:00 AM – 1:00 PM',
      '1:00 PM – 4:00 PM',
      '4:00 PM – 7:00 PM',
      '7:00 PM – 9:30 PM',
    ],
  },
}

export default SHOP_CONFIG

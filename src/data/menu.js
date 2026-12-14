/**
 * ============================================================================
 * MENU DATA — Edit this file + src/config/shop.js to customize items & prices
 * ============================================================================
 */

export const MENU_CATEGORIES = [
  'Cakes & Pastries',
  'Breads & Cookies',
  'Snacks & Sandwiches',
  'Pizza & Burgers',
  'Beverages',
]

export const CATEGORY_ICONS = {
  'Cakes & Pastries': '🍰',
  'Breads & Cookies': '🥐',
  'Snacks & Sandwiches': '🥪',
  'Pizza & Burgers': '🍕',
  Beverages: '☕',
}

export const MENU_ITEMS = [
  // ── Cakes & Pastries (6 items) ─────────────────────────────────────────────
  {
    id: 'cp-belgian-truffle',
    name: 'Belgian Dark Truffle Pastry',
    description:
      'Three layers of moist cocoa sponge finished with 54% Belgian dark chocolate ganache.',
    price: 185,
    category: 'Cakes & Pastries',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    emoji: '🍫',
    type: 'veg',
    eggless: true,
    isSpecial: true,
    isBestseller: true,
    available: true,
  },
  {
    id: 'cp-biscoff-cheesecake',
    name: 'Lotus Biscoff Baked Cheesecake',
    description:
      'Creamy Philadelphia-style cheesecake on a spiced speculoos crust topped with warm Biscoff spread.',
    price: 245,
    category: 'Cakes & Pastries',
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
    emoji: '🍰',
    type: 'veg',
    eggless: true,
    isSpecial: true,
    isBestseller: true,
    available: true,
  },
  {
    id: 'cp-tiramisu-tub',
    name: 'Classic Espresso Tiramisu',
    description:
      'Mascarpone mousse layered over house-baked savoiardi soaked in single-origin Chikmagalur espresso.',
    price: 230,
    category: 'Cakes & Pastries',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
    emoji: '🍮',
    type: 'veg',
    eggless: false,
    isSpecial: false,
    isBestseller: true,
    available: true,
  },
  {
    id: 'cp-red-velvet',
    name: 'Red Velvet Cream Cheese Slice',
    description:
      'Velvety cocoa-crimson sponge paired with tangy whipped cream cheese frosting.',
    price: 195,
    category: 'Cakes & Pastries',
    image:
      'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=600&q=80',
    emoji: '❤️',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'cp-blueberry-muffin',
    name: 'Wild Blueberry Crumb Muffin',
    description:
      'Golden buttermilk muffin bursting with wild blueberries and a cinnamon streusel top.',
    price: 130,
    category: 'Cakes & Pastries',
    image:
      'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80',
    emoji: '🫐',
    type: 'veg',
    eggless: false,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'cp-mango-tres-leches',
    name: 'Alphonso Mango Tres Leches',
    description:
      'Saffron-milk soaked sponge topped with whipped vanilla cream and fresh Ratnagiri mango compote.',
    price: 215,
    category: 'Cakes & Pastries',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
    emoji: '🥭',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: false, // Sold out showcase item
  },

  // ── Breads & Cookies (6 items) ─────────────────────────────────────────────
  {
    id: 'bc-butter-croissant',
    name: 'French Cultured Butter Croissant',
    description:
      '27 flaky, honeycombed laminated layers baked golden with Normandy-style cultured butter.',
    price: 145,
    category: 'Breads & Cookies',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    emoji: '🥐',
    type: 'veg',
    eggless: true,
    isSpecial: true,
    isBestseller: true,
    available: true,
  },
  {
    id: 'bc-pain-au-chocolat',
    name: 'Pain au Chocolat',
    description:
      'Crisp butter pastry wrapped around two batons of rich 70% couverture dark chocolate.',
    price: 165,
    category: 'Breads & Cookies',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    emoji: '🥐',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'bc-country-sourdough',
    name: '36-Hour Country Sourdough Loaf',
    description:
      'Naturally leavened stone-milled wheat loaf with a blistered crust and open, chewy crumb (450g).',
    price: 220,
    category: 'Breads & Cookies',
    image:
      'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80',
    emoji: '🍞',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'bc-chocochip-cookie',
    name: 'Sea Salt Brown Butter Cookie',
    description:
      'Gooey centre, crisp caramelised edges, loaded with dark chocolate chunks and flaky sea salt.',
    price: 110,
    category: 'Breads & Cookies',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
    emoji: '🍪',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: true,
    available: true,
  },
  {
    id: 'bc-garlic-babka',
    name: 'Roasted Garlic & Herb Brioche Roll',
    description:
      'Pillowy hand-braided brioche swirled with confit garlic butter, oregano, and aged cheddar.',
    price: 155,
    category: 'Breads & Cookies',
    image:
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80',
    emoji: '🥖',
    type: 'veg',
    eggless: false,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'bc-almond-biscotti',
    name: 'Twice-Baked Pistachio Almond Biscotti',
    description:
      'Crunchy Italian coffee-dipping cookies studded with roasted almonds and green pistachios (pack of 4).',
    price: 160,
    category: 'Breads & Cookies',
    image:
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80',
    emoji: '🥨',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: false, // Sold out showcase item
  },

  // ── Snacks & Sandwiches (6 items) ──────────────────────────────────────────
  {
    id: 'ss-pesto-caprese',
    name: 'Basil Pesto & Burrata Focaccia',
    description:
      'Warm rosemary focaccia layered with fresh basil pesto, vine tomatoes, and creamy mozzarella.',
    price: 265,
    category: 'Snacks & Sandwiches',
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    emoji: '🥪',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: true,
    available: true,
  },
  {
    id: 'ss-peri-paneer-panini',
    name: 'Charred Peri-Peri Paneer Panini',
    description:
      'Pressed sourdough panini stuffed with smoked cottage cheese, caramelised onions, and chipotle mayo.',
    price: 240,
    category: 'Snacks & Sandwiches',
    image:
      'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=600&q=80',
    emoji: '🧀',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'ss-truffle-mushroom-toast',
    name: 'Wild Mushroom & Truffle Sourdough Toast',
    description:
      'Garlic-rubbed sourdough topped with thyme-roasted button mushrooms, truffle oil, and microgreens.',
    price: 255,
    category: 'Snacks & Sandwiches',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    emoji: '🍄',
    type: 'veg',
    eggless: true,
    isSpecial: true,
    isBestseller: false,
    available: true,
  },
  {
    id: 'ss-chicken-club',
    name: 'Herb Roast Chicken Club Sandwich',
    description:
      'Triple-decker toasted milk bread with pulled herb chicken, fried egg, crisp lettuce, and mustard aioli.',
    price: 285,
    category: 'Snacks & Sandwiches',
    image:
      'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=600&q=80',
    emoji: '🍗',
    type: 'nonveg',
    eggless: false,
    isSpecial: false,
    isBestseller: true,
    available: true,
  },
  {
    id: 'ss-smoked-chicken-croissant',
    name: 'Smoked Chicken & Cheddar Croissant',
    description:
      'Buttery croissant filled with pepper-smoked chicken breast, melted cheddar, and pickled jalapeños.',
    price: 270,
    category: 'Snacks & Sandwiches',
    image:
      'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?auto=format&fit=crop&w=600&q=80',
    emoji: '🥐',
    type: 'nonveg',
    eggless: false,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'ss-masala-omelette-bun',
    name: 'Bombay Masala Omelette Brioche',
    description:
      'Fluffy two-egg masala omelette with green chilli, coriander, and melted cheese in a toasted brioche bun.',
    price: 190,
    category: 'Snacks & Sandwiches',
    image:
      'https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?auto=format&fit=crop&w=600&q=80',
    emoji: '🍳',
    type: 'nonveg',
    eggless: false,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'ss-chicken-keema-puff',
    name: 'Spiced Chicken Keema Puff',
    description:
      'Crisp golden puff pastry filled with slow-cooked minced chicken, roasted cumin, and caramelised onions.',
    price: 135,
    category: 'Snacks & Sandwiches',
    image:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    emoji: '🥟',
    type: 'nonveg',
    eggless: false,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },

  // ── Pizza & Burgers (5 items) ──────────────────────────────────────────────
  {
    id: 'pb-margherita-sourdough',
    name: 'Wood-Fired Burrata Margherita (10")',
    description:
      '48-hour fermented sourdough crust topped with San Marzano sauce, fresh basil, and buffalo mozzarella.',
    price: 380,
    category: 'Pizza & Burgers',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
    emoji: '🍕',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: true,
    available: true,
  },
  {
    id: 'pb-farmhouse-pesto',
    name: 'Roasted Bell Pepper & Pesto Pizza (10")',
    description:
      'Charred bell peppers, Kalamata olives, baby corn, and red paprika over thin-crust artisanal dough.',
    price: 410,
    category: 'Pizza & Burgers',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    emoji: '🍕',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'pb-bbq-chicken-pizza',
    name: 'Smoky BBQ Chicken & Onion Pizza (10")',
    description:
      'Hickory BBQ pulled chicken, caramelised red onions, and aged mozzarella on blistered sourdough crust.',
    price: 460,
    category: 'Pizza & Burgers',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    emoji: '🍕',
    type: 'nonveg',
    eggless: false,
    isSpecial: true,
    isBestseller: false,
    available: true,
  },
  {
    id: 'pb-crispy-chicken-burger',
    name: 'Buttermilk Crispy Chicken Burger',
    description:
      'Crunchy spiced chicken thigh, slaw, house dill pickles, and sriracha honey glaze in a sesame brioche bun.',
    price: 310,
    category: 'Pizza & Burgers',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    emoji: '🍔',
    type: 'nonveg',
    eggless: false,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'pb-lamb-smash-burger',
    name: 'Double Lamb Smash & Caramelised Onion Burger',
    description:
      'Juicy seared lamb patties, aged cheddar, gherkins, and smoked garlic aioli served with skin-on fries.',
    price: 365,
    category: 'Pizza & Burgers',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
    emoji: '🍔',
    type: 'nonveg',
    eggless: false,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'pb-pepperoni-pizza',
    name: 'Classic Pepperoni & Jalapeño Pizza (10")',
    description:
      'Crispy smoked chicken pepperoni, pickled jalapeños, and aged mozzarella on blistered sourdough.',
    price: 475,
    category: 'Pizza & Burgers',
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80',
    emoji: '🍕',
    type: 'nonveg',
    eggless: false,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },

  // ── Beverages (5 items) ────────────────────────────────────────────────────
  {
    id: 'bv-vietnamese-iced',
    name: 'Vietnamese Condensed Milk Iced Coffee',
    description:
      'Double shot dark-roast Chikmagalur espresso poured over ice and silky sweetened condensed milk.',
    price: 175,
    category: 'Beverages',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    emoji: '🧋',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: true,
    available: true,
  },
  {
    id: 'bv-hazelnut-cappuccino',
    name: 'Roasted Hazelnut Cappuccino',
    description:
      'Velvety microfoam steamed milk over rich arabica espresso with house-made roasted hazelnut praline syrup.',
    price: 165,
    category: 'Beverages',
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80',
    emoji: '☕',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'bv-belgian-hot-choc',
    name: 'Spiced Belgian Hot Chocolate',
    description:
      'Thick, melted 54% couverture chocolate whisked with warm milk, cinnamon hint, and toasted marshmallow.',
    price: 210,
    category: 'Beverages',
    image:
      'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80',
    emoji: '🍫',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'bv-matcha-latte',
    name: 'Iced Ceremonial Matcha Latte',
    description:
      'Uji ceremonial-grade green tea whisked to order over chilled oat or dairy milk with light vanilla.',
    price: 225,
    category: 'Beverages',
    image:
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80',
    emoji: '🍵',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
  {
    id: 'bv-peach-hibiscus-tea',
    name: 'Sparkling Peach & Hibiscus Iced Tea',
    description:
      'Slow-brewed Assam black tea shaken with hibiscus infusion, peach purée, and fresh mint.',
    price: 150,
    category: 'Beverages',
    image:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80',
    emoji: '🍑',
    type: 'veg',
    eggless: true,
    isSpecial: false,
    isBestseller: false,
    available: true,
  },
]

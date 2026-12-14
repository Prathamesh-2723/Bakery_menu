# Bakery & Café QR-Menu Template

A mobile-first, zero-backend QR menu, WhatsApp ordering storefront, live 3D custom cake builder, and printable QR table-kit built with **Vite + React + Tailwind CSS + Framer Motion + Three.js (`@react-three/fiber` & `@react-three/drei`) + `qrcode`**.

Designed as a reusable template: edit **`src/config/shop.js`** and **`src/data/menu.js`** to re-brand the entire site for any bakery, café, or bistro.

---

## Features

- **QR Menu (`/`)**:
  - Shop hero with live **Open / Closed** badge calculated from weekday hours, Call / Google Maps / Instagram links, and a lazy-loaded procedural 3D hero cake.
  - **Today's Special** horizontal carousel and **Bestsellers** row.
  - Sticky search bar, dietary filters (**All / Veg / Non-veg / Eggless**), standard Indian Veg (green dot) & Non-veg (red dot) marks, and scroll-spy category tabs.
  - Item cards with lazy-loaded images, skeleton loaders, gradient + emoji `onError` fallbacks, sold-out state, `– qty +` steppers, and a tap-to-open detail bottom sheet.
- **WhatsApp Ordering**:
  - Sticky bottom cart bar & cart drawer persisted in `localStorage`.
  - Supports **Dine-in** (auto-fills table number from `?table=N`), **Takeaway**, and **Delivery** (validated name, phone, address).
  - Opens `https://wa.me/<number>?text=...` with an itemised, formatted WhatsApp order message.
- **Live 3D Custom Cake Studio (`/cake`)**:
  - Real-time procedural 3D cake preview with `OrbitControls` (drag-to-rotate, zoom disabled so page scrolling stays smooth).
  - Customise occasion, flavour, weight (`0.5`–`5` kg), tiers (`1`–`3`), icing colour, topping (`cherries`, `sprinkles`, `none`), eggless toggle, cake message overlay plaque, delivery date (`>= 1` day ahead), time slot, and contact details.
  - Live price estimate and validated WhatsApp order submission.
- **QR Code & Print Kit (`/qr`)**:
  - Editable deployed site URL (defaults to `window.location.origin`).
  - Printable **A5 table-card** layout with `@media print` styling and **Download PNG** export.
  - Printable **Table 1–20** QR sheet linking to `/?table=1` through `/?table=20`.
- **Performance-Safe 3D**:
  - 3D chunks are code-split and lazy-loaded (`React.lazy` + `Suspense`), DPR capped at `1.5`, paused when off-screen, and automatically fall back to a static SVG cake illustration on low-end devices, missing WebGL, or `prefers-reduced-motion: reduce`.

---

## 1. How to Run Locally

**Prerequisites:** Node.js `18+` (tested on Node `22.20`) and `npm`.

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint & create production build
npm run lint
npm run build

# Preview production build locally
npm run preview
```

---

## 2. How to Re-brand for Another Shop

All shop branding, contact details, hours, colours, and menu items live in **two files**:

1. **`src/config/shop.js`** — Edit `SHOP_CONFIG`:
   - `name`, `shortName`, `tagline`, `description`, `badgeText`
   - `phone`, `whatsapp` (digits only with country code, e.g. `919876543210`), `address`, `googleMapsUrl`, `instagramUrl`
   - `currency` (e.g. `₹`, `$`, `£`), `tableCount` (number of table QR codes on `/qr`)
   - `colors` (`primary`, `primaryDark`, `accent`, `cream`, `surface`, `ink`) — injected dynamically as CSS variables across the entire UI
   - `openingHours` per weekday (`monday`..`sunday` with `open`, `close`, `closed`)
   - `customCake` (occasions, flavours & per-kg rates, tier surcharges, icing palette, toppings, time slots)

2. **`src/data/menu.js`** — Edit `MENU_CATEGORIES`, `CATEGORY_ICONS`, and `MENU_ITEMS`:
   - Each item has `{ id, name, description, price, category, image, emoji, type: 'veg' | 'nonveg', eggless, isSpecial, isBestseller, available }`.
   - Set `available: false` to mark an item as sold out.
   - The `emoji` field powers the automatic gradient fallback if an image fails to load.

*(Optional for static social share previews)*: Update `<meta>` tags in `index.html`, `public/manifest.webmanifest`, `public/favicon.svg`, and `public/og-image.svg` if you want static link-preview crawlers to show the new shop name before JavaScript executes.

---

## 3. How to Generate & Print QR Codes

1. Deploy the site (or open it locally) and navigate to **`/qr`**.
2. Enter your live deployed URL (e.g. `https://your-bakery.vercel.app`) in **Deployed Site URL** (it defaults to `window.location.origin`).
3. **A5 Counter / Table Card**:
   - Click **Download PNG** to save a high-resolution branded QR card image.
   - Click **Print A5 Card** to print using the built-in A5 print stylesheet.
4. **Per-Table QR Stickers (Tables 1–20)**:
   - Switch to the **Tables 1–20 Sheet (?table=N)** tab.
   - Click **Print Table Sheet** to print all table QR codes. When a guest scans `https://your-site/?table=5`, the menu automatically selects **Dine-in** and pre-fills **Table 5** in the cart.

---

## 4. How to Deploy on Vercel (or Netlify)

This project is a 100% static Vite SPA with no backend or database required. `vercel.json` (and `public/_redirects` for Netlify) are already included so direct visits to `/cake` and `/qr` resolve cleanly.

### Deploy on Vercel (Recommended)

**Option A — GitHub Integration:**
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

**Option B — Vercel CLI:**
```bash
npm i -g vercel
vercel --prod
```

### Deploy on Netlify
Drag and drop the `dist/` folder after `npm run build`, or connect your Git repo with build command `npm run build` and publish directory `dist`. `public/_redirects` handles SPA routing automatically.

# Sāra Coffee Roasters

A premium, multi-page digital flagship for **Sāra Coffee Roasters** — a fictional specialty coffee brand based in Bengaluru. Built as a portfolio-grade React SPA with an editorial visual system, a working demo storefront flow, and local-only persistence.

> **Fictional brand / frontend demo.** Sāra Coffee Roasters is not a real business. Products, prices, reviews, team details, addresses, hours, and order numbers are sample content. Sign-in, cart, wishlist, and checkout run only in your browser. No real payment is taken and no order is shipped.

## Redesign

[Design research and audit](docs/design-intelligence.md) · [Desktop pages](docs/redesign/desktop.jpg) · [Mobile pages](docs/redesign/mobile.jpg)

![Sāra home](docs/redesign/home.jpg)

## Features

- **Complete storefront routes** — Home, Shop, dynamic Product Detail, Our Story, Journal listing, Journal article, Cart, Checkout, Order Confirmation, Account, Wishlist, Help/FAQ, and a branded 404.
- **Home** opens with a full-height stack of café photos with original SVG doodles, drag gestures, direct slide selection and pausable autoplay. The illustrated opening hours, drinks and bakes lead to the shop and coffee finder, followed by the limited lot, brew guides, journal, gallery and newsletter. The guide to growing regions lives in Our Story.
- **Shop catalogue** — 15 products across Coffee Beans, Brew Bar, Bakery, and Tools. Category filtering, in-stock filter, price range, sorting, search, bestseller/new/limited/low-stock/sold-out labels, and INR pricing.
- **Product detail** — image gallery, tasting notes, origin/details, size/type-appropriate customisation (drink options only where they make sense), quantity selector, add-to-bag, related products, and sample customer reviews.
- **Cart & checkout** — persistent cart drawer + full cart page, quantity edits, line-item customisation edits, remove, coupon codes (`WELCOME15`, `BREW10`), delivery calculation, validated checkout form, and a local demo order confirmation.
- **Account (demo)** — sign in/register/forgot-password UI with local-only demo auth (no real backend, no passwords stored). Sample account `aarav.mehta@example.com` (any 6+ char password) includes a sample order. Registered users can view local profile and order history.
- **Wishlist** — persistent saved items with quick add-to-bag.
- **Motion** includes keyboard-accessible rails, image transitions, page entrances and reduced motion support.
- **Theme** — light/dark mode toggle with persistence, applied before first paint by a tiny inline script.
- **Responsive layouts** checked in Chrome at 360, 390, 768, 1024, 1280 and 1440 CSS pixels.
- **SEO / performance** — per-route document titles, Open Graph/Twitter meta, canonical URL, self-hosted preloaded fonts, local optimised WebP images (`srcset`), code-split routes and overlays, idle-mounted home sections, and long-cache headers for static assets on Vercel. See [Performance & loading](#performance--loading).

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8** (Rolldown) + **@vitejs/plugin-react**
- **React Router 7** for client-side routing
- **Tailwind CSS 4** (`@tailwindcss/vite`) with custom design tokens
- **Framer Motion** for below-the-fold reveals, dialogs and carousels (the hero, magnetic buttons and scroll-progress hairline use CSS/pointer events to stay off the critical path)
- **Zustand** for cart/wishlist/account/UI/toast state (persisted where appropriate)
- **React Hook Form** + **Zod** for checkout and account form validation (the newsletter form uses native validation so its dependencies stay off the home page)
- **Lucide React** for icons
- **Self-hosted fonts** — Baloo 2, Caveat and Nunito variable fonts (sourced from `@fontsource`, no runtime font CDN)
- **sharp** (dev script) for image optimisation

## Architecture

```text
.
├── docs/screenshots/          # README screenshots
├── public/
│   ├── fonts/                 # Legacy font files
│   ├── images/                # Optimised local WebP assets (640/1280 variants + hero set)
│   └── favicon.svg
├── scripts/
│   └── optimize-images.mjs    # Regenerates responsive WebP assets
├── src/
│   ├── components/
│   │   ├── cart/              # Drawer, line items, coupon, edit modal
│   │   ├── home/              # Home page sections (HomeSections mounts in idle batches)
│   │   ├── layout/            # Header, footer, lazy overlays, page shell
│   │   ├── motion/            # MagneticButton, TiltCard, ParallaxFrame, TextMaskReveal, KineticMarquee, ScrollProgress
│   │   ├── products/          # Product cards/grid/options/gallery/reviews
│   │   └── ui/                # Shared UI primitives (dialog, buttons, fields, etc.)
│   ├── data/                  # Product, journal, testimonial, FAQ content
│   ├── hooks/                 # Scroll utilities, SEO meta, commerce actions, scroll lock
│   ├── lib/                   # Commerce/pricing, orders, route + overlay loaders, utilities
│   ├── pages/                 # Route-level pages
│   ├── store/                 # Zustand stores (cart, wishlist, auth, ui, toast)
│   ├── types/                 # Shared TypeScript types
│   ├── App.tsx                # Route map, lazy page loading, gated prefetching
│   ├── main.tsx               # App bootstrap
│   └── index.css              # Tailwind/theme tokens, @font-face, CSS motion
├── index.html                 # Shell, boot loader, home image preload, SEO/social meta
├── vercel.json                # SPA rewrite + static asset cache headers
└── vite.config.ts             # Vite/Tailwind config and vendor chunk splitting
```

### Notes

- **State persistence** uses localStorage keys: `sara-cart`, `sara-wishlist`, `sara-account`, `sara-ui` (theme), `sara-newsletter`. Toasts and quick-view state are session-only.
- **Commerce logic** is centralised in `src/lib/commerce.ts` (pricing, option normalisation, delivery, totals, coupons, ETA).
- **Content/data** is local TypeScript data (`src/data`) so the UI can be reviewed without a backend.
- **Routing** uses lazy-loaded page chunks (with an intent-prefetch and idle-prefetch strategy) and a lightweight CSS page enter transition that only runs when the pathname changes (hash-only jumps such as “Find your brew” do not re-trigger the 14px slide-in). `vercel.json` rewrites all paths to `index.html` for SPA deep links.
- **Visual system** uses self-hosted Baloo 2, Caveat and Nunito, white reading areas, espresso navigation, caramel accents and illustrated coffee waves, and a fixed masthead. See src/index.css for tokens and shared controls.

## Performance & loading

The HTML shell preloads the opening photograph on the home route. React renders the spread and loads the remaining sections in five idle batches. Hash destinations can request the entire page immediately.

- **Lazy overlays** — the mobile menu, search overlay, quick-view modal, cart drawer and every non-home route are separate chunks. They load on hover/focus/touch intent, and are warmed during idle time on fast connections.
- **Connection-aware prefetching** — background prefetching is skipped when `navigator.connection` reports `saveData`, a 2G-class connection or `downlink < 2.5 Mbps`, so it never competes with fonts and the hero on constrained devices.
- **Fonts and images** use bundled WOFF2 files and responsive WebP photography. The cover preloads only on the home route.

## Setup

### Prerequisites

- Node.js 20+ (recommended: current LTS)
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print the local URL (typically `http://localhost:5173`).

## Scripts

```bash
npm run dev             # Start the Vite dev server
npm run typecheck       # TypeScript check (no emit)
npm run build           # Typecheck + production build
npm run preview         # Preview the production build locally
npm run optimize:images # Rebuild responsive WebP images (requires source assets/network as configured)
```

## Deploy (Vercel)

This project is Vercel-compatible as a static Vite SPA.

1. Import the repository into Vercel.
2. Framework preset: **Vite** (auto-detected).
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy.

`vercel.json` includes:

- SPA rewrite: `/(.*) -> /index.html` (supports deep links like `/shop/house-blend-no-1`)
- long-lived cache headers for `/images/*` and `/assets/*`

## Frontend-only demo limitations

- **No real authentication.** Sign-in/register accepts demo credentials locally; passwords are not stored or verified by a server.
- **No real payments or orders.** Checkout creates a sample order in local browser storage only.
- **No backend/CMS.** Products, articles, reviews, and FAQs are local sample content.
- **No real email delivery.** Newsletter/contact flows are UI demos (mailto/contact details are sample addresses).
- **Fictional content.** Brand identity, people, reviews, endorsements, locations, and business claims are invented for portfolio demonstration.

## Image/licensing note

The filter coffee and cardamom bun illustration is AI-generated for Sāra. Product/editorial photography assets in `public/images` are local optimised WebP derivatives generated for this demo. The original hero source (`bg.png`) is included from the initial project assets. If you reuse this project publicly, review/replace images with assets you have rights to use and update attribution as needed.

Baloo 2, Caveat and Nunito are bundled by Vite from Fontsource under the SIL Open Font License. The legacy font files in `public/fonts/` are redistributed from the `@fontsource` packages for Instrument Serif and Manrope Variable, both licensed under the SIL Open Font License 1.1.

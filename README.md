# Sāra Coffee Roasters

A premium, multi-page digital flagship for **Sāra Coffee Roasters** — a fictional specialty coffee brand based in Bengaluru. Built as a portfolio-grade React SPA with an editorial visual system, a working demo storefront flow, and local-only persistence.

> **Fictional brand / frontend demo.** Sāra Coffee Roasters is not a real business. Products, prices, reviews, team details, addresses, hours, and order numbers are sample content. Sign-in, cart, wishlist, and checkout run only in your browser. No real payment is taken and no order is shipped.

## Screenshots

### Desktop
![Home hero (desktop)](docs/screenshots/1440-home-top.png)
![Shop (desktop)](docs/screenshots/1440-shop.png)
![Product detail (desktop)](docs/screenshots/1440-product.png)
![Our Story (desktop)](docs/screenshots/1440-story.png)
![Journal (desktop)](docs/screenshots/1440-journal.png)
![Cart (desktop)](docs/screenshots/1440-cart.png)
![Checkout (desktop)](docs/screenshots/1440-checkout-filled.png)

### Mobile
![Home hero (mobile)](docs/screenshots/390-home-top.png)
![Shop (mobile)](docs/screenshots/390-shop.png)
![Product detail (mobile)](docs/screenshots/390-product.png)
![Cart (mobile)](docs/screenshots/390-cart.png)

### Home chapters
The hero and seven `.home-panel` chapters are full-viewport (`min-height: 100svh`, growing with content on short or narrow screens); the manifesto, limited lot and Sunday letter are editorial bands that flow at natural height. The Collections chapter is a four-up tilt-card showcase grid, while the shelf and gallery remain drag/scroll rails with visible arrow controls:
![Collections (desktop)](docs/screenshots/1440-home-collections.png)
![Product shelf rail (desktop)](docs/screenshots/1440-home-shelf.png)
![Brew compass (desktop)](docs/screenshots/1440-home-brew-compass.png)
![Sourcing origins (desktop)](docs/screenshots/1440-home-origin.png)
![Testimonials (desktop)](docs/screenshots/1440-home-testimonials.png)
![Collections (mobile)](docs/screenshots/390-home-collections.png)
![Product shelf rail (mobile)](docs/screenshots/390-home-shelf.png)
![Brew compass (mobile)](docs/screenshots/390-home-brew-compass.png)
![Sunday letter signup (mobile)](docs/screenshots/390-home-newsletter.png)

### Dark mode
![Home hero (dark desktop)](docs/screenshots/1440-dark-home-top.png)
![Product shelf rail (dark desktop)](docs/screenshots/1440-dark-home-shelf.png)
![Home hero (dark mobile)](docs/screenshots/390-dark-home-top.png)

## Features

- **Complete storefront routes** — Home, Shop, dynamic Product Detail, Our Story, Journal listing, Journal article, Cart, Checkout, Order Confirmation, Account, Wishlist, Help/FAQ, and a branded 404.
- **Full-viewport home chapters** — the home page is composed as eleven chapters: a full-screen hero followed by seven `.home-panel` chapters (collections, shelf, brew compass, journal, origins, gallery, testimonials) that each keep a `min-height` of one viewport (`100svh`) and grow with their content on short or narrow screens instead of clipping copy. The manifesto, limited lot and Sunday letter sit between them as editorial bands at natural height. Header clearance comes from a `--panel-top` variable on `.home-panel`.
- **Showcase grid + draggable rails** — Collections is a four-up editorial showcase of tilt cards, while the filterable shelf, shelf filter chips, brew-method tabs and the gallery film strip use the same `useDragScroll` hook: mouse/pen drag with frame snapping, native touch momentum, left/right arrow keys, always-visible arrow buttons, progress indicators, and click suppression so dragging a card never navigates. The gallery is a horizontal film strip at every breakpoint, with a caption, counter and progress bar.
- **Shop catalogue** — 15 products across Coffee Beans, Brew Bar, Bakery, and Tools. Category filtering, in-stock filter, price range, sorting, search, bestseller/new/limited/low-stock/sold-out labels, and INR pricing.
- **Product detail** — image gallery, tasting notes, origin/details, size/type-appropriate customisation (drink options only where they make sense), quantity selector, add-to-bag, related products, and sample customer reviews.
- **Cart & checkout** — persistent cart drawer + full cart page, quantity edits, line-item customisation edits, remove, coupon codes (`WELCOME15`, `BREW10`), delivery calculation, validated checkout form, and a local demo order confirmation.
- **Account (demo)** — sign in/register/forgot-password UI with local-only demo auth (no real backend, no passwords stored). Sample account `aarav.mehta@example.com` (any 6+ char password) includes a sample order. Registered users can view local profile and order history.
- **Wishlist** — persistent saved items with quick add-to-bag.
- **Motion & polish** — restrained hero entrance, page transitions, masked heading reveals, scroll progress hairline, kinetic marquee, parallax image frames, magnetic CTAs, 3D tilt cards, animated drawers/modals, toasts, counters, testimonial carousel, drag-to-scroll rails with keyboard support, and `prefers-reduced-motion` support.
- **Theme** — light/dark mode toggle with persistence, applied before first paint by a tiny inline script.
- **Responsive & accessible** — layouts verified from 320px phones through 1920px desktops, plus landscape phones (640×360, 912×512) and short laptops (1024×600, 1366×650); semantic landmarks, keyboard/focus-visible styles, labelled form controls, dialog focus trapping/restore, skip link, and accessible carousel/menu controls.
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
- **Self-hosted fonts** — Instrument Serif and Manrope Variable `.woff2` files in `public/fonts/` (sourced from `@fontsource`, no runtime font CDN)
- **sharp** (dev script) for image optimisation

## Architecture

```text
.
├── docs/screenshots/          # README screenshots
├── public/
│   ├── fonts/                 # Self-hosted Instrument Serif + Manrope Variable woff2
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
├── index.html                 # Shell, boot loader, first-paint home hero, SEO/social meta
├── vercel.json                # SPA rewrite + static asset cache headers
└── vite.config.ts             # Vite/Tailwind config and vendor chunk splitting
```

### Notes

- **State persistence** uses localStorage keys: `sara-cart`, `sara-wishlist`, `sara-account`, `sara-ui` (theme), `sara-newsletter`. Toasts and quick-view state are session-only.
- **Commerce logic** is centralised in `src/lib/commerce.ts` (pricing, option normalisation, delivery, totals, coupons, ETA).
- **Content/data** is local TypeScript data (`src/data`) so the UI can be reviewed without a backend.
- **Routing** uses lazy-loaded page chunks (with an intent-prefetch and idle-prefetch strategy) and a lightweight CSS page enter transition that only runs when the pathname changes (hash-only jumps such as “Find your brew” do not re-trigger the 14px slide-in). `vercel.json` rewrites all paths to `index.html` for SPA deep links.
- **Home chapter system** — the hero uses `min-h-svh` (`100svh`) and `src/index.css` defines `.home-panel` (`display:flex; flex-direction:column; justify-content:center; min-height:100vh; min-height:100svh; padding-top:var(--panel-top)`) so each panel fills the viewport and grows naturally when content is taller. Unlayered viewport rules adjust spacing and media on compact phones, tablets and short desktops. `src/components/home/HomeSections.tsx` mounts the ten below-the-fold chapters in five idle batches.
- **Editorial surface system** — a warm alabaster/espresso palette with caramel and sage accents, rounded-2xl photography cards, pill CTAs (`.btn`), glass header (`bg-bg/96 backdrop-blur-md`), hairline borders and flat surfaces for fields, chips and icon controls (`.arrow-btn`, `.chip`, `.btn`, `.icon-btn`). `src/lib/overlayLoaders.ts` keeps overlays lazy; `src/hooks/useDragScroll.ts` powers every horizontal rail.
- **Anchors** — home in-page anchors align a panel's top edge with the top of the viewport (no scroll padding on home); non-home anchor targets such as `#reviews` on product pages carry their own `scroll-mt-24` clearance for the sticky header.

## Performance & loading

The home page is tuned to show real content almost immediately, even on a slow phone:

- **First-paint home shell** — on viewports up to 1023px, `index.html` paints the real hero (text, buttons, image markup and header) from static HTML as soon as the stylesheet arrives, without waiting for the React bundle. React replaces it in place, skips a second entrance animation, and the shell flag is cleared. Other routes keep the branded boot screen, which React's Suspense fallback reuses, so there is no layout jump between loading states.
- **Critical CSS motion** — the hero entrance and small header/toast micro-interactions are CSS keyframes; Framer Motion only loads with the deferred below-the-fold sections and overlays. The hero paragraph uses a transform-only rise so it registers as largest contentful paint as soon as it appears.
- **Split shell** — `HomePage` renders the hero immediately; the ten below-the-fold chapters (starting with the manifesto and its marquee strip) live in a separate `HomeSections` chunk that is requested after first paint and mounted in five idle batches. Anchor links and `/` hash deep links mount every batch at once so scroll targets exist before the browser scrolls.
- **Lazy overlays** — the mobile menu, search overlay, quick-view modal, cart drawer and every non-home route are separate chunks. They load on hover/focus/touch intent, and are warmed during idle time on fast connections.
- **Connection-aware prefetching** — background prefetching is skipped when `navigator.connection` reports `saveData`, a 2G-class connection or `downlink < 2.5 Mbps`, so it never competes with fonts and the hero on constrained devices.
- **Fonts & images** — six self-hosted `.woff2` files with preload hints; hero photo has mobile/960/1440/1920 WebP variants, is preloaded only on the home route, and uses `fetchpriority="high"`. Every below-the-fold image reserves its aspect ratio, and every `ResponsiveImage` lazily loads with a soft fade.
- **Zero layout shift** — loading shells match the final page height, and the hero shell/React hand-off keeps CLS at 0.

Measured locally against `vite preview` with Playwright + Chrome:

| Scenario | FCP | LCP | CLS | Transfer |
| --- | --- | --- | --- | --- |
| Desktop cold, 1440×900 | ~0.38 s | ~0.77 s | 0 | ~593 KB |
| Mobile cold, 390×844 | ~0.17 s | ~0.36 s | 0 | ~436 KB |
| Mobile Slow 4G + 4× CPU throttle | ~1.31 s | ~1.58 s | 0 | ~436 KB |

(Timings vary by machine; the throttled run emulates 1.6 Mbps down / 150 ms latency and 4× CPU slowdown.)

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

Product/editorial photography assets in `public/images` are local optimised WebP derivatives generated for this demo. The original hero source (`bg.png`) is included from the initial project assets. If you reuse this project publicly, review/replace images with assets you have rights to use and update attribution as needed.

The self-hosted font files in `public/fonts/` are redistributed from the `@fontsource` packages for Instrument Serif and Manrope Variable, both licensed under the SIL Open Font License 1.1.

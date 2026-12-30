# Sāra Coffee Roasters

[Visit the live site](https://sara-roasters.vercel.app/) · [Browse the shop](https://sara-roasters.vercel.app/shop) · [Read the journal](https://sara-roasters.vercel.app/journal)

Sāra is a fictional Bengaluru coffee shop. Find an Indian coffee for your brewer, buy it with the matching grind and make a cup using the recipe and timer.

![Sāra homepage with illustrated coffee beans, taped café photographs and handwritten lettering](docs/redesign/home.jpg)

**Sāra is a test store.** Use made-up contact details and Razorpay test payment methods. The bag and saved items stay in your browser. Configured deployments record test orders in Postgres. Nothing is shipped.

## What the project demonstrates

- **A guided coffee purchase.** The finder uses your brew method, taste and serving preference to pick an in-stock bean. The recipe, bean and grind travel in shareable URLs. Pour-over and French press have countdown timers.
- **A mobile product page that shares its purchase state.** The compact add-to-bag bar uses the same price, grind and quantity as the main controls. Original coffee doodles call out details in the three signature product photos.
- **A server-owned total.** Vercel Functions check the bag against the catalogue and apply WELCOME15 only to a first paid order. A Razorpay test webhook confirms payment before the browser removes the purchased items.
- **Repeatable checks.** Playwright covers the finder, grind, bag edits, persistent state, coupons and checkout at 390px and 1280px. Backend tests cover pricing, Postgres order state and signed webhooks.

## Finder to timer on mobile

![Three mobile screens showing French press selected in the finder, the four-minute timer in the brew guide and the matching grind selected on the product page](docs/showcase/mobile-finder-to-timer.jpg)

### Before and after

Adding the brewer to the finder gives each recommendation a direct path to its recipe and the corresponding grind.

![Finder before and after adding the brewing method, grind suggestion and guide link](docs/showcase/finder-before-after.jpg)

Keeping the selected grind and total within reach lets shoppers add their coffee while reading the roaster’s notes.

![Mobile product notes before and after adding the compact purchase bar](docs/showcase/product-before-after.jpg)

[Desktop gallery](docs/redesign/desktop.jpg) · [Mobile gallery](docs/redesign/mobile.jpg) · [Design notes](docs/design-intelligence.md)

## Run locally

Use Node.js 24 and npm. The catalogue, finder and recipes run without API keys.

```sh
npm ci
npm run dev
```

The production build runs TypeScript checks and writes the site to `dist/`. Use `npm run build` followed by `npm run preview` to inspect it locally.

## Run a test payment

1. Apply the Postgres schema and configure the four environment variables. Follow the [test checkout setup](docs/test-checkout.md).
2. At checkout, enter made-up details and review the server-calculated total.
3. Open Razorpay Test Checkout and choose a [test payment method](https://razorpay.com/docs/payments/payments/test-card-details/).
4. Wait for the confirmation page to show that the test payment is confirmed. The bag stays available while an attempt is pending, failed or cancelled.

```mermaid
flowchart LR
  Guest["Guest checkout"] -->|"IDs, options, quantities, coupon and delivery"| API["Vercel checkout function"]
  API -->|"Create order at the server-calculated total"| Gateway["Razorpay Test Mode"]
  API -->|"Save pending order"| DB[("Postgres")]
  Gateway -->|"Send signed payment event"| Webhook["Vercel webhook function"]
  Webhook -->|"Verify signature, amount and currency before marking paid"| DB
  Guest -->|"Poll with private token"| API
  DB -->|"Return payment status"| API
  API -->|"Confirm payment so the browser can update the bag"| Guest
```

## Run the checks

```sh
npm run typecheck
npm run build
npm run test:backend
npx playwright install chromium
npm test
```

GitHub Actions runs these checks on pushes and pull requests. The browser tests use a Razorpay fixture and the backend tests use an isolated PostgreSQL engine. Both run without payment or database credentials.

## Where to make changes

| Area | Files |
| --- | --- |
| Products, options and stock | [Catalogue](src/data/products.ts) |
| Recipes, gallery, story and FAQs | [Café content](src/data/content.ts) |
| Discounts and delivery | [Commerce calculations](src/lib/commerce.ts) |
| Test checkout and payment status | [API functions](api) and [Postgres schema](server/schema.sql) |
| Typography, colour and motion | [Stylesheet](src/index.css) and [doodles](src/components/ui/Doodle.tsx) |

React and TypeScript power the storefront, Vite splits the routes into bundles, and Tailwind CSS and Framer Motion handle layout and transitions. Zustand keeps the bag and saved items in the browser.

## Assets

The [image script](scripts/optimize-images.mjs) maps photographs from [Unsplash](https://unsplash.com/license), [Pexels](https://www.pexels.com/license/) and [StockSnap](https://stocksnap.io/license) to local WebP files. Run `npm run optimize:images` when regenerating responsive photos. It downloads the sources and overwrites the local variants.

The filter coffee and cardamom bun illustration was AI-generated for Sāra. Baloo 2, Caveat and Nunito are self-hosted through Fontsource under the SIL Open Font License.

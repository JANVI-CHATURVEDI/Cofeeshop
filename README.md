# Sāra Coffee Roasters

A storefront for a fictional Bengaluru café. Choose how you brew, find an Indian coffee that suits your taste, and open the matching recipe or order the beans ground for your brewer.

[Live demo](https://sara-roasters.vercel.app/) · [20-second walkthrough](docs/showcase/final-demo.mp4) · [Checkout setup](docs/test-checkout.md)

![Sāra Coffee homepage with hand-drawn coffee beans and café photographs](docs/redesign/home.jpg)

## From coffee finder to brew timer

<p align="center">
  <img src="docs/showcase/finder-to-timer.gif" width="260" alt="Selecting French press, getting a recommendation for Araku Valley Natural and starting the four-minute timer">
</p>

## Features

- **Coffee finder** suggests an in-stock bean and grind for how you brew.
- **Brew guide** includes four recipes and timers for pour-over and French press.
- **Shop and bag** let you choose a grind and quantity. Your bag survives a refresh.
- **Test checkout** checks stock and calculates the total on the server.
- **WELCOME15** gives customers 15% off their first paid order if the subtotal is at least ₹500.
- **Payment verification** requires a valid Razorpay webhook signature and a matching amount and currency before an order is marked paid.

## Test checkout

**Use made-up contact details and a [Razorpay test payment method](https://razorpay.com/docs/payments/payments/test-card-details/).** No money changes hands and nothing ships.

```mermaid
flowchart LR
  Guest[Guest checkout] -->|Bag and delivery| API[Vercel API]
  API -->|Create order| Pay[Razorpay Test Mode]
  API -->|Pending order| DB[(Postgres)]
  Pay -->|Signed event| Hook[Webhook]
  Hook -->|Verified payment| DB
```

The confirmation page checks status with a private token. Purchased items leave the bag only after payment is confirmed.

## What I learned

- **Payment integration** — I connected Razorpay in Test Mode and followed each order from creation to payment confirmation.
- **Webhooks** — I verified Razorpay’s signature against the raw request body and handled duplicate events.
- **Server-side checks** — I used the server’s catalogue to validate stock and calculate prices for each bag.
- **Database** — I stored orders and tracked payment status in PostgreSQL.
- **State management** — I used Zustand to restore the bag after a refresh.
- **Mobile design** — I kept the selected grind, quantity and price in sync as shoppers scrolled.
- **Testing** — I tested backend pricing and payment logic and used Playwright to check mobile and desktop shopping flows.

## Local development

The storefront uses React, TypeScript, Vite, Tailwind CSS, Framer Motion and Zustand. Install Node.js 24 and run the following commands.

```sh
npm ci
npm run dev
```

The shop, finder and brew guide run without credentials. For payments, follow the [Postgres and Razorpay setup guide](docs/test-checkout.md).

## Testing

GitHub Actions runs these checks on pushes and pull requests. Playwright covers mobile and desktop flows at 390px and 1280px. Backend tests use an isolated Postgres instance. Neither suite needs real credentials.

```sh
npm run typecheck
npm run build
npm run test:backend
npx playwright install chromium
npm test
```

<details>
<summary>Image and font credits</summary>

[Photo sources](scripts/optimize-images.mjs) include [Unsplash](https://unsplash.com/license), [Pexels](https://www.pexels.com/license/) and [StockSnap](https://stocksnap.io/license). The filter coffee and cardamom bun illustration was AI-generated for Sāra. Baloo 2, Caveat and Nunito are self-hosted through Fontsource under the SIL Open Font License.

</details>

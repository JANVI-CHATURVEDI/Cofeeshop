# Sāra Coffee Roasters

[Visit the live site](https://cofeeshop-kappa.vercel.app/) · [Browse the shop](https://cofeeshop-kappa.vercel.app/shop) · [Read the journal](https://cofeeshop-kappa.vercel.app/journal)

Sāra is a fictional coffee shop in Bengaluru. Pick a bag of Indian coffee, choose a grind for your brewer and follow a timed recipe. Or skip the brewing and put a jaggery cappuccino and a butter croissant in your bag.

[![Sāra homepage with illustrated coffee beans, taped café photographs and handwritten lettering](docs/redesign/home.jpg)](https://cofeeshop-kappa.vercel.app/)

**This is an interactive storefront demo.** Use made-up details at checkout. Profiles, orders, saved items and the bag stay in the current browser. Sign-in is simulated. The site takes no payments, sends no order emails and ships no goods.

## A tour of the café

| Browse the menu | Choose a roast and grind |
| --- | --- |
| ![Shop filters and product grid](docs/redesign/shop.jpg) | ![House Blend product page](docs/redesign/product.jpg) |
| **Check opening hours** | **Meet the roasters** |
| ![Café illustration and opening hours](docs/redesign/cafe.jpg) | ![The story of Sāra](docs/redesign/story.jpg) |

[Mobile homepage](docs/redesign/home-mobile.jpg) · [Mobile gallery](docs/redesign/mobile.jpg) · [Desktop gallery](docs/redesign/desktop.jpg) · [Design notes and before-and-after views](docs/design-intelligence.md)

## Try it yourself

1. Swipe through the homepage photos or use the slide controls. The coffee finder helps narrow down the beans.
2. Search 15 products across coffee, drinks, bakery and equipment. Save a favourite or customise a bag of House Blend No. 1.
3. Change the quantity in your bag. Try `WELCOME15` on a subtotal of ₹500 or more, or `BREW10` from ₹900.
4. Complete the demo checkout to see an order confirmation. Refresh to check what persists.
5. Return to the brew guide, select your equipment and start the timer.

## Run locally

Use Node.js 24 and npm. The storefront runs from the checked-in catalogue and images without API keys.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production preview, run the following commands in order.

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and writes the production site to `dist/`. Run `npm run typecheck` for a faster check while editing.

## Where to make changes

| Area | Files |
| --- | --- |
| Products, prices, options and stock | [Product catalogue](src/data/products.ts) |
| Recipes, gallery, story and FAQs | [Café content](src/data/content.ts) |
| Articles | [Journal](src/data/journal.ts) |
| Discounts and delivery | [Commerce calculations](src/lib/commerce.ts) |
| Page routes and loading | [App](src/App.tsx) and [route modules](src/lib/routeModules.ts) |
| Colours, typography and motion | [Stylesheet](src/index.css) and [doodles](src/components/ui/Doodle.tsx) |
| Browser persistence | [Zustand stores](src/store) |

React 19 and React Router render the pages. Vite splits the routes into separate bundles. Tailwind CSS and Framer Motion handle layout and transitions, with reduced-motion support. React Hook Form and Zod validate the forms.

## Deployment and checks

Vercel serves `dist/` after `npm run build`. [vercel.json](vercel.json) routes direct visits to the React app, caches hashed bundles and revalidates photos that keep the same filename.

The release check covered 34 URLs in Chrome at widths of 360, 390, 768, 1024, 1280 and 1440 pixels. It checked for broken images, missing alt attributes, page errors and horizontal overflow. The checkout test covered a discount and order confirmation.

A real shop would need server-side authentication, secure order storage, inventory and price verification, and a payment provider before accepting purchases.

## Assets

Photography comes from [Unsplash](https://unsplash.com/license), [Pexels](https://www.pexels.com/license/) and [StockSnap](https://stocksnap.io/license). The [image script](scripts/optimize-images.mjs) maps the sources to local WebP files. Run `npm run optimize:images` only when regenerating the photos. It downloads originals and overwrites the responsive variants.

The filter coffee and cardamom bun illustration was AI-generated for Sāra. Baloo 2, Caveat and Nunito are self-hosted through Fontsource under the SIL Open Font License.

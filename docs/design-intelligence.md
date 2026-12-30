# Sāra design intelligence

## Reference review

- [Coffeebar](https://coffeebar.com/) separates café visits, retail coffee and subscriptions, then uses short headings and specific actions to explain each. The founder story gives those choices context. Give the four Sāra collections direct destinations. Avoid the deep navigation tree and subscription prompts for a store without recurring orders. Chrome returned 403, so this assessment covers the web reader's structure and content only.
- [Ginger & White](https://www.gingerandwhite.com/) pairs domestic table photography with a relaxed serif, a compact graphic wordmark and a clear switch to a single menu button on phones. A location leads the home narrative and practical hours reappear in the footer. Use the Ashok Nagar counter, the roast schedule and actual products to tell Sāra's story. Avoid a second row of navigation and long photo overlays on mobile.
- [Dark Moon](https://darkmooncoffee.com/product/nova-blend/) has a strong graphic silhouette. The product view groups images, price, tasting notes, provenance and options in reading order, with the gallery above the text on mobile. Preserve that comparison path. Keep facts in selectable text and avoid baking labels into photographs or opening with review counters.
- [Harmony of Taste](https://www.behance.net/gallery/247583019/HARMONY-OF-TASTEOnline-Store-of-tea-coffee-and-sweets) was listed in Behance search, but the project itself did not load. Its typography, grid and interactions remain unverified.

## Audit and art direction

Chrome captures at 1440 and 390 show a readable but repetitive shell across the 13 routes and fallback. A dark wash obscures the extraction photo. The long mobile shop lead and duplicate empty-state messages delay the first useful action. Full-height chapters, moving type, floating buttons and small tracked labels compete for attention. The Vite React app uses route chunks, Tailwind, Motion, local Zustand stores, React Hook Form and Zod. Preserve the demo boundary, storage, option pricing, coupons and order history. That review predates the test checkout implementation.

The current design uses Baloo 2 for the wordmark and headings and Nunito for shopping, navigation and body copy. The full-height cover pairs three swipeable café prints with original SVG drawings, handwritten Caveat captions and paper tape. The Ashok Nagar introduction includes an original AI-generated watercolour of filter coffee and a cardamom bun. The menu, shop and coffee finder follow. An espresso header puts shop categories, opening hours and account access in a single row. The bag subtotal appears on wide screens. Caramel waves and coffee beans frame the cover and return in smaller details around the shop, journal and order pages. The coffee finder ranks available beans by taste, serving style and brewing method, then passes the recommended grind and recipe through the URL. The brew guide includes countdowns for pour-over and French press. Moving to a different recipe resets the timer. Reduced motion disables the photo entrance and doodle animations.

See the [mobile finder and purchase comparisons](../README.md#before-and-after) for the later portfolio upgrade.

## Browser verification

[Before on desktop](redesign/before-desktop.jpg) · [After on desktop](redesign/desktop.jpg) · [Before on mobile](redesign/before-mobile.jpg) · [After on mobile](redesign/mobile.jpg)

The production preview was checked in headless Chrome at 1440, 1280, 1024, 768, 390 and 360 CSS pixels. The 34 URLs included the 15 coffees, drinks, bakes and tools, seven articles, every static page, the explicit 404 and an unmatched path. The second pass waited for the deferred homepage sections. Across 204 checks, no missing images, missing alt attributes, console errors, uncaught page errors or document overflow were detected. The checks used reduced motion. Separate interaction runs used standard motion.

Interaction checks covered the desktop shop menu, mobile drawer, theme changes, search, catalogue filters and sorting, quick view, wishlist, size and grind, cart edits, a WELCOME15 discount, required field errors, checkout and confirmation. Additional checks covered demo sign-in, registration, recovery, profile edits, sign-out, newsletter validation and submission, article filters, FAQ, gallery, shelf, origin tabs and brew guides. Keyboard checks included Escape and tab-list arrow keys. These checks did not include screen reader testing or physical devices.

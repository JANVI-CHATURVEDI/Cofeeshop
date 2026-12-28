import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Leaf,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import type { Product, SelectedOptions } from '@/types/commerce';
import { Breadcrumbs } from '@/components/layout/PageIntro';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { StarRating } from '@/components/ui/StarRating';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { Reveal } from '@/components/ui/Reveal';
import { OptionsSelector } from '@/components/products/OptionsSelector';
import { ProductCard } from '@/components/products/ProductCard';
import { productBySlug, products } from '@/data/products';
import {
  CATEGORY_META,
  computeUnitPrice,
  describeOptions,
  getDefaultOptions,
} from '@/lib/commerce';
import { cn, formatDate, formatINR } from '@/lib/utils';
import { useAddToBag, useToggleWishlist } from '@/hooks/useCommerceActions';
import { useSeo } from '@/hooks/useSeo';
import { useWishlistStore } from '@/store/wishlistStore';

const STORY_HEADINGS: Record<Product['type'], { lead: string; em: string }> = {
  beans: { lead: 'From the hills,', em: 'to your cup.' },
  drink: { lead: 'Made at the bar,', em: 'your way.' },
  food: { lead: 'Baked this morning,', em: 'gone by noon.' },
  tool: { lead: 'Made to be used,', em: 'not admired.' },
};

const PERKS = [
  { icon: PackageCheck, title: 'Roasted & packed to order', body: 'Small batches, stamped with the roast date.' },
  { icon: Truck, title: 'Free delivery over ₹999', body: 'Standard delivery across India in 3–5 days.' },
  { icon: Leaf, title: 'Plastic-free packaging', body: 'Kraft, paper tape and moulded pulp.' },
];

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? productBySlug(slug) : undefined;

  useSeo({
    title: product ? `${product.name} — ${CATEGORY_META[product.category].label}` : 'Product not found',
    description: product
      ? `${product.tagline} ${product.description}`.slice(0, 158)
      : 'The piece you were looking for could not be found.',
    image: product ? `/images/${product.images[0].name}-1280.webp` : undefined,
    type: 'product',
  });

  if (!product) {
    return <Navigate to="/404" replace />;
  }

  return <ProductDetail key={product.id} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const [selected, setSelected] = useState<SelectedOptions>(() => getDefaultOptions(product));
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const addToBag = useAddToBag();
  const toggleWishlist = useToggleWishlist();
  const saved = useWishlistStore((state) => state.ids.includes(product.id));
  const reduce = useReducedMotion();

  const category = CATEGORY_META[product.category];
  const image = product.images[activeImage] ?? product.images[0];
  const unitPrice = useMemo(() => computeUnitPrice(product, selected), [product, selected]);
  const hasCustomPrice = unitPrice !== product.price;
  const heading = STORY_HEADINGS[product.type];

  const related = useMemo(() => {
    const picked: Product[] = [];
    const seen = new Set<string>([product.id]);
    for (const relSlug of product.pairsWith ?? []) {
      const match = productBySlug(relSlug);
      if (match && !seen.has(match.id)) {
        picked.push(match);
        seen.add(match.id);
      }
    }
    for (const fallback of products) {
      if (picked.length >= 4) break;
      if (seen.has(fallback.id)) continue;
      if (fallback.category === product.category || fallback.badges.includes('bestseller')) {
        picked.push(fallback);
        seen.add(fallback.id);
      }
    }
    for (const fallback of products) {
      if (picked.length >= 4) break;
      if (seen.has(fallback.id)) continue;
      picked.push(fallback);
      seen.add(fallback.id);
    }
    return picked.slice(0, 4);
  }, [product]);

  const reviewCount = product.reviews.length;
  const ratingRows = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: product.reviews.filter((review) => review.rating === stars).length,
  }));

  return (
    <>
      <div className="wrap pt-28 sm:pt-36 lg:pt-40">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            { label: category.label, to: `/shop?category=${product.category}` },
            { label: product.name },
          ]}
        />
      </div>

      <section aria-labelledby="product-heading" className="pb-16 pt-6 sm:pt-8 lg:pb-20 lg:pt-9">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Gallery */}
          <div className="grid gap-3 sm:grid-cols-[82px_minmax(0,1fr)] lg:col-span-7 xl:grid-cols-[92px_minmax(0,1fr)]">
            <div className="order-2 flex gap-2.5 sm:order-1 sm:flex-col">
              {product.images.map((img, index) => (
                <button
                  key={img.name}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1} of ${product.images.length}: ${img.alt}`}
                  aria-pressed={activeImage === index}
                  className={cn(
                    'relative aspect-square w-[72px] shrink-0 overflow-hidden border bg-surface2 transition-all duration-300 sm:aspect-[4/5] sm:w-full',
                    activeImage === index
                      ? 'border-fg opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-100',
                  )}
                >
                  <ResponsiveImage name={img.name} alt="" sizes="96px" />
                </button>
              ))}
              <span className="ml-auto hidden self-end text-[10px] font-bold uppercase tracking-[0.16em] text-muted sm:ml-0 sm:block sm:text-center">
                {String(activeImage + 1).padStart(2, '0')} / {String(product.images.length).padStart(2, '0')}
              </span>
            </div>

            <div className="relative order-1 aspect-[4/5] overflow-hidden bg-surface2 sm:order-2">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={image.name}
                  initial={reduce ? false : { opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <ResponsiveImage
                    name={image.name}
                    alt={image.alt}
                    sizes="(min-width: 1280px) 720px, (min-width: 1024px) 56vw, (min-width: 640px) 82vw, 92vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap gap-2">
                {!product.inStock && (
                  <span className="bg-bg/94 px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-fg backdrop-blur-sm">
                    Sold out
                  </span>
                )}
                {product.badges.includes('limited') && (
                  <span className="bg-espresso px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-ivory">
                    Limited lot
                  </span>
                )}
                {product.badges.includes('bestseller') && (
                  <span className="bg-espresso px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-ivory">
                    Bestseller
                  </span>
                )}
                {product.badges.includes('new') && (
                  <span className="bg-caramel px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-espresso">
                    New
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                aria-pressed={saved}
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-line bg-bg/92 text-fg shadow-[0_6px_18px_rgba(20,12,8,0.12)] transition-all duration-300 hover:border-fg hover:bg-bg active:scale-95"
              >
                <Heart
                  size={19}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={cn('transition-colors', saved && 'fill-accent text-accent')}
                />
              </button>

              <p className="pointer-events-none absolute bottom-4 left-4 right-4 hidden text-[10.5px] leading-relaxed text-ivory/85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] sm:block">
                {image.alt} · sample image
              </p>
            </div>
          </div>

          {/* Buy box */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-bold uppercase tracking-[0.17em] text-muted">
              <Link to={`/shop?category=${product.category}`} className="text-accent transition-colors hover:text-fg">
                {category.label}
              </Link>
              {product.origin && (
                <>
                  <span className="info-dot" />
                  <span>{product.origin}</span>
                </>
              )}
              {product.roast && (
                <>
                  <span className="info-dot" />
                  <span>{product.roast} roast</span>
                </>
              )}
            </div>

            <h1 id="product-heading" className="display mt-3 text-[clamp(2.9rem,5vw,4.5rem)]">
              {product.name}
            </h1>
            <p className="mt-3 font-serif text-[1.45rem] italic leading-[1.25] text-fg/75 sm:text-[1.65rem]">
              {product.tagline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <StarRating rating={product.rating} size={14} showValue />
              <a
                href="#reviews"
                className="min-h-8 text-xs text-muted underline decoration-line underline-offset-4 transition-colors hover:text-fg"
              >
                {reviewCount} sample {reviewCount === 1 ? 'review' : 'reviews'}
              </a>
              <span className="info-dot text-muted" />
              <span className={cn('text-xs font-semibold', product.inStock ? 'text-accent' : 'text-muted')}>
                {product.inStock ? 'In stock · roasted to order' : 'Sold out'}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y border-line py-4">
              <p className="font-serif text-[2.5rem] leading-none tabular-nums">{formatINR(unitPrice)}</p>
              <p className="text-xs text-muted">
                {hasCustomPrice ? 'for your selection' : product.type === 'beans' ? 'per 250 g bag' : 'incl. all options'}
              </p>
            </div>

            <p className="mt-5 text-[15px] leading-[1.8] text-fg/82">{product.description}</p>

            {product.notes && product.notes.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Tasting notes</span>
                {product.notes.map((note) => (
                  <span
                    key={note}
                    className="inline-flex min-h-8 items-center border border-line px-3 py-1 text-[11px] font-semibold text-fg"
                  >
                    {note}
                  </span>
                ))}
              </div>
            )}

            {product.optionGroups.length > 0 && (
              <div className="mt-7 border-t border-line pt-7">
                <OptionsSelector product={product} selected={selected} onChange={setSelected} />
              </div>
            )}

            <div className="mt-6 border border-line bg-surface/60 p-4">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Your pick</p>
              <p className="mt-1 text-[13px] font-medium leading-relaxed text-fg">
                {describeOptions(product, selected)}
              </p>
              {!product.inStock && product.stockMessage && (
                <p className="mt-2 border-t border-line pt-2 text-xs leading-relaxed text-accent">{product.stockMessage}</p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <QuantityStepper value={quantity} onChange={setQuantity} label="Quantity" />
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                  aria-pressed={saved}
                  className="flex h-12 w-12 shrink-0 items-center justify-center border border-line transition-colors hover:border-fg"
                >
                  <Heart
                    size={18}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className={cn(saved && 'fill-accent text-accent')}
                  />
                </button>
              </div>
              <button
                type="button"
                onClick={() => addToBag(product.id, selected, quantity)}
                disabled={!product.inStock}
                className="btn btn-ink flex-1"
              >
                <ShoppingBag size={15} aria-hidden="true" />
                {product.inStock ? `Add to bag · ${formatINR(unitPrice * quantity)}` : 'Sold out'}
              </button>
            </div>

            <ul className="mt-7 space-y-3.5 border-t border-line pt-6">
              {PERKS.map((perk) => (
                <li key={perk.title} className="flex items-start gap-3">
                  <perk.icon size={17} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <p className="text-[13px] font-semibold leading-snug text-fg">{perk.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{perk.body} Sample policy.</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Story, details & ingredients */}
      <section aria-labelledby="story-heading" className="border-t border-line bg-surface py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6 xl:col-span-6">
            <p className="eyebrow text-muted">The story</p>
            <h2 id="story-heading" className="display mt-4 text-[clamp(2.5rem,4.6vw,4.4rem)]">
              {heading.lead} <em className="italic text-accent">{heading.em}</em>
            </h2>
            <p className="mt-6 text-[17px] font-light leading-[1.7] text-fg sm:text-[19px]">{product.story}</p>
            {product.origin && (
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
                {product.origin && (
                  <div>
                    <dt className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Origin</dt>
                    <dd className="mt-1.5 font-serif text-[1.3rem] leading-tight">{product.origin}</dd>
                  </div>
                )}
                {product.altitude && (
                  <div>
                    <dt className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Altitude</dt>
                    <dd className="mt-1.5 font-serif text-[1.3rem] leading-tight">{product.altitude}</dd>
                  </div>
                )}
                {product.process && (
                  <div>
                    <dt className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Process</dt>
                    <dd className="mt-1.5 font-serif text-[1.3rem] leading-tight">{product.process}</dd>
                  </div>
                )}
              </dl>
            )}
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="border border-line bg-bg p-6 sm:p-8">
              <p className="eyebrow text-muted">The fine print</p>
              <dl className="mt-5 divide-y divide-line border-y border-line">
                {product.details.map((row) => (
                  <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-[148px_1fr] sm:gap-5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted sm:pt-1">{row.label}</dt>
                    <dd className="text-sm leading-[1.65] text-fg">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {product.ingredients && product.ingredients.length > 0 && (
                <div className="mt-7">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.17em] text-muted">Ingredients</h3>
                  <p className="mt-2 text-sm leading-[1.7] text-fg/85">{product.ingredients.join(' · ')}</p>
                  {product.allergens && product.allergens.length > 0 && (
                    <>
                      <h3 className="mt-5 text-[10px] font-bold uppercase tracking-[0.17em] text-muted">
                        Allergens &amp; notes
                      </h3>
                      <ul className="mt-2 space-y-1.5">
                        {product.allergens.map((allergen) => (
                          <li key={allergen} className="flex items-start gap-2 text-sm leading-relaxed text-fg/85">
                            <ShieldCheck size={15} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                            {allergen}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}
              <p className="mt-6 flex items-start gap-2 text-[11px] leading-relaxed text-muted">
                <Check size={13} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                Sample product information for a fictional brand. Always check real-world packaging for allergens.
              </p>
            </div>
          </Reveal>
        </div>

        {product.brewGuide && product.brewGuide.length > 0 && (
          <div className="wrap mt-14">
            <Reveal>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow text-muted">Brew it at home</p>
                  <h3 className="mt-3 font-serif text-[2.2rem] leading-none sm:text-[2.7rem]">
                    Starting recipes for <em className="italic text-accent">{product.name}.</em>
                  </h3>
                </div>
                <p className="max-w-xs text-xs leading-relaxed text-muted sm:text-right">
                  Adjust one thing at a time — grind first, then water temperature, then time.
                </p>
              </div>
              <div className="mt-6 overflow-x-auto border border-line bg-bg">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <caption className="sr-only">Brew guide for {product.name}</caption>
                  <thead>
                    <tr className="border-b border-line bg-surface/70 text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">
                      <th scope="col" className="px-5 py-3.5 font-bold">Method</th>
                      <th scope="col" className="px-5 py-3.5 font-bold">Coffee</th>
                      <th scope="col" className="px-5 py-3.5 font-bold">Water</th>
                      <th scope="col" className="px-5 py-3.5 font-bold">Time</th>
                      <th scope="col" className="px-5 py-3.5 font-bold">Temp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {product.brewGuide.map((step) => (
                      <tr key={step.method}>
                        <th scope="row" className="px-5 py-4 font-serif text-[1.3rem] font-normal leading-none">
                          {step.method}
                        </th>
                        <td className="px-5 py-4 text-sm tabular-nums text-fg/85">{step.dose}</td>
                        <td className="px-5 py-4 text-sm tabular-nums text-fg/85">{step.water}</td>
                        <td className="px-5 py-4 text-sm tabular-nums text-fg/85">{step.time}</td>
                        <td className="px-5 py-4 text-sm tabular-nums text-fg/85">{step.temp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        )}
      </section>

      {/* Reviews */}
      <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-muted">Sample reviews</p>
            <h2 id="reviews-heading" className="display mt-4 text-[clamp(2.5rem,4.4vw,4.1rem)]">
              What the regulars <em className="italic text-accent">say.</em>
            </h2>
            <div className="mt-7 flex items-end gap-5 border-y border-line py-6">
              <p className="font-serif text-[4.4rem] leading-[0.8] tabular-nums">{product.rating.toFixed(1)}</p>
              <div className="pb-1">
                <StarRating rating={product.rating} size={16} />
                <p className="mt-1.5 text-xs text-muted">
                  Based on {reviewCount} sample {reviewCount === 1 ? 'review' : 'reviews'}
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-2.5">
              {ratingRows.map((row) => (
                <div key={row.stars} className="flex items-center gap-3">
                  <span className="flex w-8 shrink-0 items-center gap-1 text-[11px] font-semibold tabular-nums text-muted">
                    {row.stars}
                    <Star size={10} aria-hidden="true" className="fill-current" />
                  </span>
                  <div className="h-[4px] flex-1 overflow-hidden bg-line" aria-hidden="true">
                    <div
                      className="h-full bg-accent"
                      style={{ width: `${reviewCount ? (row.count / reviewCount) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="w-5 shrink-0 text-right text-[11px] tabular-nums text-muted">{row.count}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted">
              These reviews are fictional sample content written for this portfolio project. They are not verified
              purchases or real customer endorsements.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-line border-y border-line">
              {product.reviews.map((review, index) => (
                <Reveal key={review.id} delay={index * 0.05} y={18} amount={0.1}>
                  <li className="py-7 first:pt-6">
                    <article aria-labelledby={`review-title-${review.id}`}>
                      <header className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="flex h-11 w-11 shrink-0 items-center justify-center bg-surface2 font-serif text-base italic text-fg"
                          >
                            {review.initials}
                          </span>
                          <div>
                            <p className="text-sm font-semibold leading-tight text-fg">{review.author}</p>
                            <p className="mt-0.5 text-[11px] text-muted">
                              Sample reviewer · {formatDate(review.date)}
                            </p>
                          </div>
                        </div>
                        <StarRating rating={review.rating} size={13} />
                      </header>
                      <h3
                        id={`review-title-${review.id}`}
                        className="mt-4 font-serif text-[1.55rem] leading-[1.15] text-fg"
                      >
                        “{review.title}”
                      </h3>
                      <p className="mt-2 max-w-[680px] text-[15px] leading-[1.75] text-fg/78">{review.body}</p>
                    </article>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-heading" className="border-t border-line bg-surface py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div>
              <p className="eyebrow text-muted">Pairs well with</p>
              <h2 id="related-heading" className="display mt-4 text-[clamp(2.5rem,4.6vw,4.3rem)]">
                One more thing for <em className="italic text-accent">the table.</em>
              </h2>
            </div>
            <Link to="/shop" className="link-line w-fit shrink-0">
              Back to the shop
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-9 grid grid-cols-2 gap-x-3 gap-y-11 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7">
            <Link to="/shop" className="inline-flex min-h-11 items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-fg transition-colors hover:text-accent">
              <ArrowLeft size={14} aria-hidden="true" />
              All pieces
            </Link>
            <Link
              to={`/shop?category=${product.category}`}
              className="inline-flex min-h-11 items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-fg transition-colors hover:text-accent"
            >
              More {category.label.toLowerCase()}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

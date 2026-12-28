import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home, ShoppingBag } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { bestsellers } from '@/data/products';
import { useSeo } from '@/hooks/useSeo';

export default function NotFoundPage() {
  useSeo({
    title: 'Page not found',
    description:
      'This page has wandered off. Find your way back to the Sāra Coffee Roasters shop, Journal or home page.',
  });

  const picks = bestsellers.slice(0, 3);

  return (
    <>
      <section aria-labelledby="not-found-heading" className="relative overflow-hidden border-b border-line bg-surface">
        <div aria-hidden="true" className="fine-grid pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-accent/[0.07] blur-[110px]"
        />
        <div className="wrap relative pb-16 pt-32 sm:pb-20 sm:pt-38 lg:pb-24 lg:pt-44">
          <p className="eyebrow text-muted">Error 404 · Page not found</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p
                aria-hidden="true"
                className="select-none font-serif text-[clamp(7rem,21vw,17rem)] italic leading-[0.74] tracking-[-0.04em] text-accent"
              >
                404
              </p>
            </div>
            <div className="lg:col-span-5 lg:pb-3">
              <h1 id="not-found-heading" className="display text-[clamp(2.6rem,5vw,4.6rem)]">
                This page has <em className="italic text-accent">wandered off.</em>
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-muted">
                Maybe the link is old, or the address has a typo. The coffee is still where you left it — pick a
                route back below and we will pour you something.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/" className="btn btn-ink">
                  <Home size={15} aria-hidden="true" />
                  Back to home
                </Link>
                <Link to="/shop" className="btn btn-outline">
                  <ShoppingBag size={15} aria-hidden="true" />
                  Visit the shop
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
            <span className="inline-flex items-center gap-2 text-fg">
              <Compass size={14} aria-hidden="true" className="text-accent" />
              Popular routes
            </span>
            <Link to="/journal" className="min-h-8 transition-colors hover:text-fg">
              The Journal
            </Link>
            <Link to="/story" className="min-h-8 transition-colors hover:text-fg">
              Our Story
            </Link>
            <Link to="/help" className="min-h-8 transition-colors hover:text-fg">
              Help &amp; FAQ
            </Link>
            <Link to="/account" className="min-h-8 transition-colors hover:text-fg">
              Account
            </Link>
            <Link to="/wishlist" className="min-h-8 transition-colors hover:text-fg">
              Wishlist
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="not-found-picks" className="py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-muted">While you are here</p>
              <h2 id="not-found-picks" className="mt-3 font-serif text-[2.2rem] leading-[1.02] sm:text-[2.7rem]">
                Three cups worth <em className="italic text-accent">finding.</em>
              </h2>
            </div>
            <Link to="/shop" className="link-line w-fit shrink-0">
              Browse the full shelf
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-11 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-6">
            {picks.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { useDragScroll } from '@/hooks/useDragScroll';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';
import { products } from '@/data/products';

/** Horizontal snap carousel of the four shop collections. */
export function CollectionsCarousel() {
  const { ref: trackRef, dragProps } = useDragScroll<HTMLDivElement>();
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const ratio = max > 0 ? el.scrollLeft / max : 0;
    setProgress(ratio);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, [trackRef]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, [trackRef, update]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-collection-card]');
    const gap = 20;
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <section aria-labelledby="collections-heading" className="home-panel border-y border-line bg-surface">
      <div className="wrap flex flex-1 flex-col justify-center">
        <Reveal className="flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[720px]">
            <p className="eyebrow text-muted">The shop</p>
            <h2
              id="collections-heading"
              className="display mt-3 text-[clamp(2.45rem,min(5.2vw,8.4svh),4.9rem)]"
            >
              Choose your ritual.
            </h2>
            <p className="collections-intro mt-3 max-w-[460px] text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
              Four collections for the counter, the kitchen and the quiet ten minutes before the day begins.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden h-[2px] w-32 overflow-hidden bg-line-strong sm:block" aria-hidden="true">
              <div
                className="h-full bg-fg transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${Math.max(0.12, progress)})`, transformOrigin: 'left center' }}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={atStart}
                aria-label="Previous collections"
                className="arrow-btn h-11 w-11"
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={atEnd}
                aria-label="More collections"
                className="arrow-btn h-11 w-11"
              >
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} y={26}>
          <div
            ref={trackRef}
            {...dragProps}
            role="region"
            aria-label="Collections carousel — drag, swipe or use the arrows"
            tabIndex={0}
            className="collections-rail drag-scroll no-scrollbar -mx-1 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-1 outline-none focus-visible:ring-2 focus-visible:ring-accent sm:mt-7 sm:gap-5"
          >
            {CATEGORY_ORDER.map((category, index) => {
              const meta = CATEGORY_META[category];
              const count = products.filter((product) => product.category === category).length;
              return (
                <Link
                  key={category}
                  data-collection-card
                  to={`/shop?category=${category}`}
                  className="collection-card group relative aspect-[4/5] w-[82%] shrink-0 snap-start overflow-hidden bg-espresso text-ivory sm:w-[52%] lg:w-[min(37.5%,40svh)] xl:w-[min(31.5%,44svh)]"
                >
                  <ResponsiveImage
                    name={meta.image}
                    alt={meta.imageAlt}
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 38vw, (min-width: 640px) 52vw, 82vw"
                    imgClassName="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,11,7,0.42)_0%,rgba(20,11,7,0.02)_38%,rgba(20,11,7,0.86)_100%)]"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5 text-[10px] font-bold uppercase tracking-[0.18em] text-ivory/75 sm:p-6">
                    <span>0{index + 1} / 04</span>
                    <span className="border border-ivory/25 bg-espresso/25 px-2.5 py-1 backdrop-blur-sm">
                      {String(count).padStart(2, '0')} {count === 1 ? 'piece' : 'pieces'}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-7">
                    <h3 className="font-serif text-[2.2rem] leading-[0.92] tracking-[-0.015em] sm:text-[2.5rem] xl:text-[2.7rem]">
                      {meta.label}
                    </h3>
                    <p className="mt-2.5 max-w-[290px] text-[13px] leading-[1.65] text-ivory/72">
                      {meta.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ivory">
                      Explore {meta.shortLabel.toLowerCase()}
                      <span className="flex h-8 w-8 items-center justify-center border border-ivory/30 transition-colors duration-300 group-hover:border-caramel group-hover:bg-caramel group-hover:text-espresso">
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

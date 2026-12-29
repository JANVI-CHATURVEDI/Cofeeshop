import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { CategoryId } from '@/types/commerce';
import { ProductCard } from '@/components/products/ProductCard';
import { Reveal } from '@/components/ui/Reveal';
import { useDragScroll } from '@/hooks/useDragScroll';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';
import { products } from '@/data/products';
import { cn } from '@/lib/utils';

type ShelfFilter = 'all' | CategoryId;

const CURATED_ALL = [
  'house-blend',
  'signature-latte',
  'winter-bloom',
  'butter-croissant',
  'baba-budangiri-washed',
  'cardamom-filter-coffee',
  'slow-morning-brew-kit',
  'araku-valley-natural',
];

const FILTERS: { id: ShelfFilter; label: string }[] = [
  { id: 'all', label: 'Most loved' },
  ...CATEGORY_ORDER.map((category) => ({ id: category as ShelfFilter, label: CATEGORY_META[category].shortLabel })),
];

function productsFor(filter: ShelfFilter) {
  if (filter === 'all') {
    return CURATED_ALL.map((id) => products.find((product) => product.id === id)).filter(
      (product): product is (typeof products)[number] => Boolean(product),
    );
  }
  return products.filter((product) => product.category === filter);
}

export function Shelf() {
  const [filter, setFilter] = useState<ShelfFilter>('all');
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const { ref: trackRef, dragProps } = useDragScroll<HTMLDivElement>();
  const { ref: filterRef, dragProps: filterDragProps } = useDragScroll<HTMLDivElement>();
  const reduce = useReducedMotion();
  const shown = productsFor(filter);

  const updateEdges = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(max <= 0 || el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    const onScroll = () => updateEdges(el);
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const observer = new ResizeObserver(onScroll);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer.disconnect();
    };
  }, [filter, trackRef, updateEdges]);

  const changeFilter = (next: ShelfFilter) => {
    setFilter(next);
    window.requestAnimationFrame(() => {
      const el = trackRef.current;
      if (!el) return;
      el.scrollLeft = 0;
      updateEdges(el);
    });
  };

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-shelf-card]');
    const gap = 24;
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <section aria-labelledby="shelf-heading" className="home-panel">
      <div className="wrap flex flex-1 flex-col justify-center">
        <Reveal>
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-muted">On the shelf</p>
            <Link to="/shop" className="link-line w-fit shrink-0">
              View all fifteen
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h2
              id="shelf-heading"
              className="shelf-heading display text-[clamp(2.45rem,min(4.9vw,8.2svh),4.6rem)]"
            >
              What we are pouring <em className="italic text-accent">this week.</em>
            </h2>
            <p className="hidden max-w-[290px] shrink-0 text-sm leading-relaxed text-muted lg:block lg:pb-1 lg:text-right">
              Fifteen considered things, from single-estate beans to the cup you pour them into.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="shelf-filters mt-6 flex items-center justify-between gap-4 border-b border-line pb-0 lg:mt-8">
            <div
              ref={filterRef}
              {...filterDragProps}
              className="drag-scroll no-scrollbar -mb-px flex flex-1 gap-6 overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-8"
              role="group"
              aria-label="Filter products by collection"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => changeFilter(item.id)}
                    aria-pressed={active}
                    className={cn(
                      'relative inline-flex shrink-0 items-baseline gap-2 pb-3.5 pt-2 text-[11px] font-bold uppercase tracking-[0.18em] whitespace-nowrap transition-colors',
                      active ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {item.label}
                    <span className="text-[9.5px] tabular-nums opacity-55">
                      {String(productsFor(item.id).length).padStart(2, '0')}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="shelf-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="hidden shrink-0 items-center gap-1.5 pb-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={atStart}
                aria-label="Previous products"
                className="arrow-btn h-10 w-10"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={atEnd}
                aria-label="More products"
                className="arrow-btn h-10 w-10"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <motion.div
          key={filter}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="shelf-track mt-4 lg:mt-5"
        >
          <div
            ref={trackRef}
            {...dragProps}
            role="region"
            aria-label="Product shelf — drag, swipe, scroll or use the arrow keys"
            tabIndex={0}
            className="drag-scroll no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 outline-none focus-visible:ring-2 focus-visible:ring-accent sm:-mx-8 sm:gap-5 sm:px-8 lg:mx-0 lg:gap-6 lg:px-0"
          >
            {shown.map((product) => (
              <div
                key={product.id}
                data-shelf-card
                className="shelf-card w-[68%] shrink-0 snap-start sm:w-[38%] lg:w-[calc((100%-4.5rem)/4)]"
              >
                <ProductCard product={product} compact />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

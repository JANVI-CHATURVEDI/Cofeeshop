import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, PackageOpen, Search, SlidersHorizontal, X } from 'lucide-react';
import type { CategoryId } from '@/types/commerce';
import { PageIntro } from '@/components/layout/PageIntro';
import { Dialog } from '@/components/ui/Dialog';
import { ProductCard } from '@/components/products/ProductCard';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';
import { MAX_PRODUCT_PRICE, products } from '@/data/products';
import { formatINR } from '@/lib/utils';
import { useSeo } from '@/hooks/useSeo';

type SortId = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
type CategoryFilter = 'all' | CategoryId;

const MIN_PRICE = 150;

const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest first' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'rating', label: 'Top rated' },
];

const VALID_CATEGORIES = new Set<string>(['all', ...CATEGORY_ORDER]);
const VALID_SORTS = new Set<string>(SORT_OPTIONS.map((option) => option.id));

function parseCategory(value: string | null): CategoryFilter {
  return value && VALID_CATEGORIES.has(value) ? (value as CategoryFilter) : 'all';
}

function parseSort(value: string | null): SortId {
  return value && VALID_SORTS.has(value) ? (value as SortId) : 'featured';
}

function parseMax(value: string | null): number {
  const parsed = Number(value);
  if (!value || Number.isNaN(parsed)) return MAX_PRODUCT_PRICE;
  return Math.min(MAX_PRODUCT_PRICE, Math.max(MIN_PRICE, Math.round(parsed)));
}

interface FilterPanelProps {
  idPrefix: string;
  category: CategoryFilter;
  maxPrice: number;
  inStockOnly: boolean;
  onCategory: (value: CategoryFilter) => void;
  onMaxPrice: (value: number) => void;
  onInStockOnly: (value: boolean) => void;
  onClear: () => void;
  activeCount: number;
}

function FilterPanel({
  idPrefix,
  category,
  maxPrice,
  inStockOnly,
  onCategory,
  onMaxPrice,
  onInStockOnly,
  onClear,
  activeCount,
}: FilterPanelProps) {
  const categoryCounts: Record<CategoryFilter, number> = useMemo(() => {
    const counts = { all: products.length } as Record<CategoryFilter, number>;
    for (const id of CATEGORY_ORDER) {
      counts[id] = products.filter((product) => product.category === id).length;
    }
    return counts;
  }, []);

  return (
    <div className="space-y-8">
      <fieldset className="border-0 p-0">
        <legend className="eyebrow mb-3 text-muted">Collection</legend>
        <div className="border-t border-line">
          {(['all', ...CATEGORY_ORDER] as CategoryFilter[]).map((id) => {
            const selected = category === id;
            const label = id === 'all' ? 'Everything' : CATEGORY_META[id].label;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                onClick={() => onCategory(id)}
                className={`flex min-h-12 w-full items-center justify-between gap-3 border-b border-line py-2.5 text-left transition-colors ${
                  selected ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      selected ? 'bg-accent' : 'bg-transparent'
                    }`}
                  />
                  <span className={`font-serif text-[1.4rem] leading-none ${selected ? 'italic' : ''}`}>{label}</span>
                </span>
                <span className="text-[10px] font-bold tabular-nums tracking-[0.14em] text-muted">
                  {String(categoryCounts[id]).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <p className="eyebrow text-muted">Price</p>
          <p className="text-xs font-semibold tabular-nums text-fg">
            {maxPrice >= MAX_PRODUCT_PRICE ? 'Any price' : `Up to ${formatINR(maxPrice)}`}
          </p>
        </div>
        <label htmlFor={`${idPrefix}-price`} className="sr-only">
          Maximum base price
        </label>
        <input
          id={`${idPrefix}-price`}
          type="range"
          min={MIN_PRICE}
          max={MAX_PRODUCT_PRICE}
          step={50}
          value={maxPrice}
          onChange={(event) => onMaxPrice(Number(event.target.value))}
          className="range"
          aria-valuetext={maxPrice >= MAX_PRODUCT_PRICE ? 'Any price' : `Up to ${formatINR(maxPrice)}`}
        />
        <div className="mt-2.5 flex justify-between text-[10px] font-semibold tabular-nums tracking-[0.08em] text-muted">
          <span>{formatINR(MIN_PRICE)}</span>
          <span>{formatINR(MAX_PRODUCT_PRICE)}+</span>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-muted">
          Filters by base price; customisations and add-ons are added at the bag.
        </p>
      </div>

      <div>
        <p className="eyebrow mb-3 text-muted">Availability</p>
        <button
          type="button"
          aria-pressed={inStockOnly}
          onClick={() => onInStockOnly(!inStockOnly)}
          className="flex min-h-12 w-full items-center justify-between gap-3 border border-line px-3.5 py-2.5 text-left transition-colors hover:border-line-strong"
        >
          <span className="text-[13px] font-semibold text-fg">In stock only</span>
          <span
            aria-hidden="true"
            className={`flex h-5 w-5 items-center justify-center border transition-colors ${
              inStockOnly ? 'border-fg bg-fg text-bg' : 'border-line-strong'
            }`}
          >
            {inStockOnly && <Check size={12} strokeWidth={3} />}
          </span>
        </button>
      </div>

      {activeCount > 0 && (
        <button type="button" onClick={onClear} className="link-line">
          Reset filters
          <X size={13} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default function ShopPage() {
  useSeo({
    title: 'Shop Coffee, Brew Bar, Bakery & Tools',
    description:
      'Shop Sāra Coffee Roasters: single-estate Indian coffee roasted to order, brew-bar favourites, fresh bakery and considered brewing tools. A fictional demo shop with INR pricing.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const reduce = useReducedMotion();

  const category = parseCategory(searchParams.get('category'));
  const query = searchParams.get('q') ?? '';
  const sort = parseSort(searchParams.get('sort'));
  const maxPrice = parseMax(searchParams.get('max'));
  const inStockOnly = searchParams.get('stock') === '1';

  const writeParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(updates)) {
      const isDefault =
        value === null ||
        value === '' ||
        (key === 'category' && value === 'all') ||
        (key === 'sort' && value === 'featured') ||
        (key === 'max' && Number(value) >= MAX_PRODUCT_PRICE) ||
        (key === 'stock' && value !== '1');
      if (isDefault) next.delete(key);
      else next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) + (maxPrice < MAX_PRODUCT_PRICE ? 1 : 0) + (inStockOnly ? 1 : 0);

  const results = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filtered = products.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (product.price > maxPrice) return false;
      if (inStockOnly && !product.inStock) return false;
      if (words.length) {
        const haystack = [
          product.name,
          product.tagline,
          product.description,
          product.origin ?? '',
          product.roast ?? '',
          ...(product.notes ?? []),
          CATEGORY_META[product.category].label,
        ]
          .join(' ')
          .toLowerCase();
        if (!words.every((word) => haystack.includes(word))) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case 'newest':
          return b.addedAt.localeCompare(a.addedAt);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating || b.reviews.length - a.reviews.length;
        case 'featured':
        default: {
          const scoreA = (a.featured ? 0 : 2) + (a.badges.includes('bestseller') ? -1 : 0);
          const scoreB = (b.featured ? 0 : 2) + (b.badges.includes('bestseller') ? -1 : 0);
          return scoreA - scoreB || b.addedAt.localeCompare(a.addedAt);
        }
      }
    });
  }, [category, maxPrice, inStockOnly, query, sort]);

  const activeChips: { key: string; label: string; clear: () => void }[] = [];
  if (category !== 'all') {
    activeChips.push({
      key: 'category',
      label: CATEGORY_META[category].label,
      clear: () => writeParams({ category: null }),
    });
  }
  if (query.trim()) {
    activeChips.push({ key: 'q', label: `“${query.trim()}”`, clear: () => writeParams({ q: null }) });
  }
  if (maxPrice < MAX_PRODUCT_PRICE) {
    activeChips.push({
      key: 'max',
      label: `Up to ${formatINR(maxPrice)}`,
      clear: () => writeParams({ max: null }),
    });
  }
  if (inStockOnly) {
    activeChips.push({ key: 'stock', label: 'In stock only', clear: () => writeParams({ stock: null }) });
  }

  const filterProps: FilterPanelProps = {
    idPrefix: 'desktop-filter',
    category,
    maxPrice,
    inStockOnly,
    onCategory: (value) => writeParams({ category: value === 'all' ? null : value }),
    onMaxPrice: (value) => writeParams({ max: String(value) }),
    onInStockOnly: (value) => writeParams({ stock: value ? '1' : null }),
    onClear: () => writeParams({ category: null, max: null, stock: null }),
    activeCount: activeFilterCount,
  };

  return (
    <>
      <PageIntro
        eyebrow="The shop"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Shop' }]}
        title={
          <>
            Good coffee, <em className="italic text-accent">chosen slowly.</em>
          </>
        }
        description={
          <>
            <p>
              Fifteen pieces, made in small batches: single-estate beans, brew-bar classics, bakery from the
              kitchen and tools for the morning ritual.
            </p>
            <p className="mt-3 text-xs text-muted/85">
              All products, prices and availability are sample content for this fictional shop.
            </p>
          </>
        }
      />

      <section aria-label="Shop catalogue" className="pb-24 pt-10 sm:pt-12 lg:pb-32 lg:pt-14">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <aside className="hidden lg:col-span-3 lg:block" aria-label="Shop filters">
            <div className="sticky top-28">
              <FilterPanel {...filterProps} />
              <div className="mt-9 border border-line bg-surface/55 p-5">
                <p className="eyebrow text-muted">Not sure where to start?</p>
                <p className="mt-2 font-serif text-[1.5rem] italic leading-[1.15]">
                  House Blend No. 1 is the cup we make for ourselves.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Milk chocolate, roasted almond and orange peel. Forgiving in every brewer.
                </p>
                <button
                  type="button"
                  onClick={() => writeParams({ category: 'coffee', q: 'house blend', sort: null, max: null, stock: null })}
                  className="link-line mt-4"
                >
                  Show the House Blend
                </button>
              </div>
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-9">
            <div className="flex flex-col gap-4 border-b border-line pb-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-1 flex-wrap items-center gap-2.5">
                <div className="relative min-w-0 flex-1 basis-full sm:basis-[300px] sm:flex-none">
                  <label htmlFor="shop-search" className="sr-only">
                    Search the shop
                  </label>
                  <Search
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    id="shop-search"
                    type="search"
                    value={query}
                    onChange={(event) => writeParams({ q: event.target.value })}
                    placeholder="Search beans, notes, tools…"
                    autoComplete="off"
                    className="field min-h-12 w-full py-2.5 pl-10 pr-9 text-sm"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => writeParams({ q: null })}
                      aria-label="Clear search"
                      className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-muted transition-colors hover:text-fg"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="btn btn-outline btn-sm lg:hidden"
                  aria-haspopup="dialog"
                >
                  <SlidersHorizontal size={14} aria-hidden="true" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center bg-accent px-1 text-[9px] font-bold text-accent-ink">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <p className="text-xs text-muted lg:hidden" aria-live="polite">
                  {results.length} {results.length === 1 ? 'piece' : 'pieces'}
                </p>
                <div className="flex items-center gap-2">
                  <label htmlFor="shop-sort" className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-muted sm:block">
                    Sort
                  </label>
                  <select
                    id="shop-sort"
                    value={sort}
                    onChange={(event) =>
                      writeParams({ sort: event.target.value === 'featured' ? null : event.target.value })
                    }
                    className="field min-h-12 w-auto py-2.5 pr-9 text-[13px] font-medium"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="hidden text-xs text-muted lg:block" aria-live="polite">
                Showing <span className="font-semibold text-fg">{String(results.length).padStart(2, '0')}</span> of{' '}
                {products.length} pieces
                {query.trim() ? ` for “${query.trim()}”` : ''}
              </p>
              <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
                <AnimatePresence initial={false}>
                  {activeChips.map((chip) => (
                    <motion.button
                      key={chip.key}
                      type="button"
                      layout
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.2 }}
                      onClick={chip.clear}
                      className="inline-flex min-h-9 items-center gap-1.5 bg-fg px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.11em] text-bg transition-colors hover:bg-accent hover:text-accent-ink"
                      aria-label={`Remove filter ${chip.label}`}
                    >
                      {chip.label}
                      <X size={12} aria-hidden="true" />
                    </motion.button>
                  ))}
                </AnimatePresence>
                {activeChips.length > 1 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="min-h-9 px-2 text-[10px] font-bold uppercase tracking-[0.13em] text-muted underline decoration-line underline-offset-4 hover:text-fg"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>

            {results.length > 0 ? (
              <motion.div
                key={`${category}|${sort}|${maxPrice}|${inStockOnly}|${query.trim().toLowerCase()}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 grid grid-cols-2 gap-x-3 gap-y-11 sm:gap-x-5 sm:gap-y-14 xl:grid-cols-3"
              >
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <div className="mt-10 flex flex-col items-center border border-line bg-surface/55 px-6 py-16 text-center sm:py-20">
                <span className="flex h-16 w-16 items-center justify-center border border-line bg-bg text-muted">
                  <PackageOpen size={25} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <p className="eyebrow mt-5 text-muted">Nothing on this shelf</p>
                <h2 className="mt-3 font-serif text-[2.2rem] leading-[1] sm:text-[2.7rem]">
                  No lots match <em className="italic">that combination.</em>
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Try a broader search, raise the price ceiling or clear a filter. The full shelf has fifteen
                  pieces to browse.
                </p>
                <button type="button" onClick={clearAll} className="btn btn-ink mt-6">
                  Clear all filters
                </button>
              </div>
            )}

            <div className="mt-16 border-t border-line pt-8">
              <p className="text-xs leading-relaxed text-muted">
                Looking for something specific?{' '}
                <a
                  href="mailto:hello@saracoffee.example"
                  className="font-semibold text-fg underline decoration-line underline-offset-4 hover:decoration-fg"
                >
                  hello@saracoffee.example
                </a>{' '}
                — our fictional bar team replies within one working day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filter the shop" side="left">
        <div className="flex min-h-full flex-col p-5 sm:p-6">
          <FilterPanel {...filterProps} idPrefix="mobile-filter" />
          <div className="mt-auto pt-8">
            <button type="button" onClick={() => setFiltersOpen(false)} className="btn btn-ink w-full">
              Show {results.length} {results.length === 1 ? 'piece' : 'pieces'}
            </button>
            <button
              type="button"
              onClick={() => {
                writeParams({ category: null, max: null, stock: null });
              }}
              className="mt-2 min-h-11 w-full text-[10px] font-bold uppercase tracking-[0.15em] text-muted underline decoration-line underline-offset-4 hover:text-fg"
            >
              Clear filters
            </button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

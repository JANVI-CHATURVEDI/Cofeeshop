import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { products } from '@/data/products';
import { CATEGORY_META } from '@/lib/commerce';
import { formatINR } from '@/lib/utils';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const POPULAR_TERMS = ['Single origin', 'Filter coffee', 'Cold brew', 'Croissant', 'Brew kit'];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const words = q.split(/\s+/);
    return products
      .map((product) => {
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
        const matches = words.filter((word) => haystack.includes(word)).length;
        return { product, matches };
      })
      .filter((entry) => entry.matches > 0)
      .sort((a, b) => b.matches - a.matches || a.product.name.localeCompare(b.product.name));
  }, [query]);

  const goToResults = (event?: FormEvent) => {
    event?.preventDefault();
    const q = query.trim();
    onClose();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  const categoryLinks = (Object.keys(CATEGORY_META) as (keyof typeof CATEGORY_META)[]).slice(0, 4);

  return (
    <Dialog open={open} onClose={onClose} title="Search Sāra" side="center" showHeader={false}>
      <div className="px-5 pb-8 pt-16 sm:px-8 sm:pb-10 sm:pt-16">
        <form onSubmit={goToResults} role="search" className="flex items-center gap-3 border-b border-fg pb-3 sm:gap-4">
          <Search size={24} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted" />
          <label htmlFor="site-search" className="sr-only">
            Search coffee, drinks, bakery and tools
          </label>
          <input
            ref={inputRef}
            id="site-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search coffee, drinks, bakery…"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent py-1 font-serif text-[1.7rem] leading-tight text-fg outline-none placeholder:text-muted/60 sm:text-[2.5rem]"
          />
          <button type="submit" aria-label="See all search results" className="btn btn-ink btn-sm shrink-0">
            <span className="hidden sm:inline">See all</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </form>

        {!query.trim() ? (
          <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_1.05fr] sm:gap-10">
            <div>
              <p className="eyebrow mb-4 text-muted">Popular right now</p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TERMS.map((term) => (
                  <button key={term} type="button" onClick={() => setQuery(term)} className="chip">
                    {term}
                  </button>
                ))}
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                Search by coffee, tasting note, brew method or bakery. Try “strawberry”, “oat” or “cardamom”.
              </p>
            </div>
            <div>
              <p className="eyebrow mb-4 text-muted">Browse the shop</p>
              <ul className="divide-y divide-line border-y border-line">
                {categoryLinks.map((category) => (
                  <li key={category}>
                    <Link
                      to={`/shop?category=${category}`}
                      onClick={onClose}
                      className="group flex items-center justify-between gap-4 py-3"
                    >
                      <span className="font-serif text-[1.55rem] leading-none transition-colors group-hover:text-accent">
                        {CATEGORY_META[category].label}
                      </span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : results.length > 0 ? (
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="eyebrow text-muted">
                {results.length} {results.length === 1 ? 'match' : 'matches'} for “{query.trim()}”
              </p>
              <button type="button" onClick={() => goToResults()} className="link-line">
                View all in shop
              </button>
            </div>
            <ul className="divide-y divide-line border-y border-line" aria-live="polite">
              {results.slice(0, 5).map(({ product }) => (
                <li key={product.id}>
                  <Link
                    to={`/shop/${product.slug}`}
                    onClick={onClose}
                    className="group flex items-center gap-4 py-3"
                  >
                    <div className="h-[68px] w-[58px] shrink-0 overflow-hidden bg-surface">
                      <ResponsiveImage
                        name={product.images[0].name}
                        alt={product.images[0].alt}
                        sizes="58px"
                        className="media-zoom"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-muted">
                        {CATEGORY_META[product.category].label}
                        {!product.inStock && ' · Sold out'}
                      </p>
                      <p className="mt-0.5 truncate font-serif text-[1.35rem] leading-tight transition-colors group-hover:text-accent">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-muted">{product.tagline}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-sm font-semibold tabular-nums">{formatINR(product.price)}</span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="opacity-45 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-8 border border-line bg-surface/60 p-7 text-center" aria-live="polite">
            <p className="font-serif text-[1.9rem] leading-tight">Nothing brewing for “{query.trim()}”.</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Try a broader word like “coffee”, “cardamom” or “cold brew”, or browse the full shop.
            </p>
            <button type="button" onClick={() => setQuery('')} className="btn btn-ink btn-sm mt-5">
              Clear search
            </button>
          </div>
        )}
      </div>
    </Dialog>
  );
}

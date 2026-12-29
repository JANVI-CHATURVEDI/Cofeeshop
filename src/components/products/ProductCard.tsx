import { Link } from 'react-router-dom';
import { Eye, Heart, Plus, Star } from 'lucide-react';
import type { BadgeId, Product } from '@/types/commerce';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { CATEGORY_META } from '@/lib/commerce';
import { cn, formatINR } from '@/lib/utils';
import { useAddToBag, useToggleWishlist } from '@/hooks/useCommerceActions';
import { useWishlistStore } from '@/store/wishlistStore';
import { useUIStore } from '@/store/uiStore';

const BADGE_LABELS: Record<BadgeId, string> = {
  bestseller: 'Bestseller',
  new: 'New',
  limited: 'Limited lot',
};

interface ProductCardProps {
  product: Product;
  className?: string;
  /** Hide the quick-view button when a card appears inside an already modal context. */
  hideQuickView?: boolean;
  /** Tighter home-shelf treatment: landscape media on desktop, shorter copy. */
  compact?: boolean;
}

export function ProductCard({
  product,
  className,
  hideQuickView = false,
  compact = false,
}: ProductCardProps) {
  const addToBag = useAddToBag();
  const toggleWishlist = useToggleWishlist();
  const saved = useWishlistStore((state) => state.ids.includes(product.id));
  const openQuickView = useUIStore((state) => state.openQuickView);

  const primary = product.images[0];
  const secondary = product.images[1];
  const category = CATEGORY_META[product.category];
  const metaLine = product.origin ?? (product.category === 'coffee' ? category.shortLabel : category.label);

  return (
    <article className={cn('group relative flex min-w-0 flex-col', className)}>
      <div
        className={cn(
          'product-card-media relative overflow-hidden rounded-xl bg-surface',
          compact ? 'aspect-[4/5] lg:aspect-[4/3]' : 'aspect-[4/5]',
        )}
      >
        <Link
          to={`/shop/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 z-10 block"
        >
          <ResponsiveImage
            name={primary.name}
            alt={primary.alt}
            sizes="(min-width: 1280px) 360px, (min-width: 768px) 32vw, (min-width: 480px) 48vw, 92vw"
            imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />
          {secondary && (
            <ResponsiveImage
              name={secondary.name}
              alt=""
              sizes="(min-width: 1280px) 360px, (min-width: 768px) 32vw, (min-width: 480px) 48vw, 92vw"
              className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              imgClassName="scale-[1.02]"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 right-12 top-3 z-20 flex flex-wrap gap-1.5">
          {!product.inStock && (
            <span className="bg-bg/95 px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.18em] text-fg">
              Sold out
            </span>
          )}
          {product.badges.map((badge) => (
            <span
              key={badge}
              className={cn(
                'px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.18em]',
                badge === 'bestseller' && 'bg-espresso/92 text-ivory',
                badge === 'new' && 'bg-caramel text-espresso',
                badge === 'limited' && 'bg-ivory/95 text-espresso',
              )}
            >
              {BADGE_LABELS[badge]}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={cn(
            'absolute right-2.5 top-2.5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-bg/82 text-fg backdrop-blur-sm transition-all duration-300 hover:bg-bg active:scale-95',
            saved ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100',
          )}
        >
          <Heart
            size={16}
            strokeWidth={1.7}
            aria-hidden="true"
            className={cn('transition-colors', saved && 'fill-accent text-accent')}
          />
        </button>

        {!hideQuickView && (
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            aria-label={`Quick view: ${product.name}`}
            title="Quick view"
            className="absolute bottom-3 left-3 right-3 z-20 flex h-10 items-center justify-center gap-2 bg-bg/94 text-[10px] font-bold uppercase tracking-[0.18em] text-fg backdrop-blur-sm transition-all duration-300 hover:bg-espresso hover:text-ivory active:scale-[0.98] lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100"
          >
            <Eye size={14} aria-hidden="true" />
            Quick view
          </button>
        )}
      </div>

      <div className={cn('flex flex-1 flex-col border-b border-line pb-4', compact ? 'pt-3.5' : 'pt-4')}>
        <div className="flex items-center justify-between gap-3 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-muted">
          <span className="truncate">{metaLine}</span>
          <span className="inline-flex shrink-0 items-center gap-1 text-fg/75">
            <Star size={10} aria-hidden="true" className="fill-caramel text-caramel" />
            <span className="tabular-nums">{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3
          className={cn(
            'mt-2 font-serif leading-[1.06]',
            compact ? 'text-[1.45rem] xl:text-[1.55rem]' : 'text-[1.6rem]',
          )}
        >
          <Link
            to={`/shop/${product.slug}`}
            className="transition-colors duration-300 hover:text-accent focus-visible:text-accent"
          >
            {product.name}
          </Link>
        </h3>
        <p
          className={cn(
            'mt-1 text-muted',
            compact
              ? 'line-clamp-1 text-[12.5px] leading-relaxed'
              : 'line-clamp-2 text-[13px] leading-relaxed',
          )}
        >
          {product.notes?.length ? product.notes.join(' · ') : product.tagline}
        </p>

        <div className={cn('mt-auto flex items-center justify-between gap-3', compact ? 'pt-3' : 'pt-4')}>
          <p className="flex items-baseline gap-1.5">
            <span className="text-[15px] font-semibold tabular-nums text-fg">{formatINR(product.price)}</span>
            {product.type === 'beans' && (
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">/ 250 g</span>
            )}
          </p>
          <button
            type="button"
            onClick={() => addToBag(product.id)}
            disabled={!product.inStock}
            aria-label={product.inStock ? `Add ${product.name} to bag` : `${product.name} is sold out`}
            title={product.inStock ? 'Add to bag' : 'Sold out'}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-surface px-3.5 text-[10px] font-bold uppercase tracking-[0.14em] text-fg transition-colors duration-300 hover:bg-fg hover:text-bg active:scale-95 disabled:opacity-35 disabled:hover:bg-surface disabled:hover:text-fg"
          >
            <Plus size={14} aria-hidden="true" />
            <span>{product.inStock ? 'Add' : 'Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

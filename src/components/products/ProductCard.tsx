import { Doodle, hasProductPhotoInk, PhotoInk } from '@/components/ui/Doodle';
import { Link } from 'react-router-dom';
import { Eye, Heart, Plus } from 'lucide-react';
import type { Product } from '@/types/commerce';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { CATEGORY_META } from '@/lib/commerce';
import { cn, formatINR } from '@/lib/utils';
import { useAddToBag, useToggleWishlist } from '@/hooks/useCommerceActions';
import { useWishlistStore } from '@/store/wishlistStore';
import { useUIStore } from '@/store/uiStore';

interface ProductCardProps {
  product: Product;
  className?: string;
  hideQuickView?: boolean;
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
  const annotated = hasProductPhotoInk(primary.name);
  const secondary = product.images[1];
  const category = CATEGORY_META[product.category];
  const metaLine = product.origin ?? (product.category === 'coffee' ? category.shortLabel : category.label);

  return (
    <article className={cn('group relative flex min-w-0 flex-col', className)}>
      <div
        className={cn(
          'product-card-media relative overflow-hidden bg-surface',
          annotated ? 'aspect-square' : compact ? 'aspect-square lg:aspect-[4/3]' : 'aspect-[5/6]',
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
            imgClassName={annotated ? undefined : 'transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]'}
          />
          {secondary && !annotated && (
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
          {annotated
            ? <PhotoInk image={primary.name} product />
            : <Doodle kind={product.category === 'bakery' ? 'heart' : 'star'} className="product-mark" />}
        </Link>

        <div className="pointer-events-none absolute left-3 right-12 top-3 z-20 flex flex-wrap gap-1.5">
          {!product.inStock && (
            <span className="bg-bg/95 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-fg">
              Sold out
            </span>
          )}
          {product.inStock && product.badges.includes('limited') && (
            <span className="bg-ivory/95 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-espresso">
              Limited lot
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute right-2.5 top-2.5 z-20 flex h-10 w-10 rounded-full items-center justify-center bg-bg/90 text-fg backdrop-blur-sm transition-all duration-300 hover:bg-bg active:scale-95"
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
            className="absolute bottom-3 left-3 right-3 z-20 flex h-10 rounded-full items-center justify-center gap-2 bg-bg/94 text-sm font-bold text-fg backdrop-blur-sm transition-all duration-300 hover:bg-espresso hover:text-ivory active:scale-[0.98] lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100"
          >
            <Eye size={14} aria-hidden="true" />
            Quick view
          </button>
        )}
      </div>

      <div className={cn('flex flex-1 flex-col border-b border-line pb-4', compact ? 'pt-3.5' : 'pt-4')}>
        <div className="flex items-center justify-between gap-3 text-xs font-bold text-muted">
          <span className="sm:hidden">{metaLine.split(',')[0].replace('Chikmagalur & Araku Valley', 'Chikmagalur & Araku')}</span>
          <span className="hidden sm:inline">{metaLine}</span>

        </div>

        <h3
          className={cn(
            'mt-2 font-display font-bold tracking-tight leading-tight',
            compact ? 'text-xl xl:text-2xl' : 'text-base sm:text-xl',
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
            className="inline-flex h-11 rounded-full min-w-11 justify-center items-center gap-1.5 border border-line-strong px-2 sm:px-3.5 text-sm font-bold text-fg transition-colors duration-300 hover:bg-fg hover:text-bg active:scale-95 disabled:opacity-35 disabled:hover:bg-surface disabled:hover:text-fg"
          >
            <Plus size={14} aria-hidden="true" />
            <span className="hidden sm:inline">{product.inStock ? 'Add' : 'Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

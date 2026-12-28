import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Heart, ShoppingBag } from 'lucide-react';
import type { Product, SelectedOptions } from '@/types/commerce';
import { Dialog } from '@/components/ui/Dialog';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { StarRating } from '@/components/ui/StarRating';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { OptionsSelector } from '@/components/products/OptionsSelector';
import { productById } from '@/data/products';
import {
  CATEGORY_META,
  computeUnitPrice,
  describeOptions,
  getDefaultOptions,
} from '@/lib/commerce';
import { cn, formatINR } from '@/lib/utils';
import { useAddToBag, useToggleWishlist } from '@/hooks/useCommerceActions';
import { useUIStore } from '@/store/uiStore';
import { useWishlistStore } from '@/store/wishlistStore';

export function QuickViewModal() {
  const productId = useUIStore((state) => state.quickViewProductId);
  const closeQuickView = useUIStore((state) => state.closeQuickView);
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!productId) return;
    const next = productById(productId);
    if (next) setProduct(next);
  }, [productId]);

  return (
    <Dialog
      open={Boolean(productId && product)}
      onClose={closeQuickView}
      title={product ? `Quick view — ${product.name}` : 'Quick view'}
      side="center"
      showHeader={false}
    >
      {product && <QuickViewContent key={product.id} product={product} onClose={closeQuickView} />}
    </Dialog>
  );
}

function QuickViewContent({ product, onClose }: { product: Product; onClose: () => void }) {
  const [selected, setSelected] = useState<SelectedOptions>(() => getDefaultOptions(product));
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const addToBag = useAddToBag();
  const toggleWishlist = useToggleWishlist();
  const saved = useWishlistStore((state) => state.ids.includes(product.id));

  const price = useMemo(() => computeUnitPrice(product, selected), [product, selected]);
  const category = CATEGORY_META[product.category];
  const image = product.images[activeImage] ?? product.images[0];
  const availability = product.inStock ? 'In stock' : 'Sold out';

  const handleAdd = () => {
    const key = addToBag(product.id, selected, quantity);
    if (key) onClose();
  };

  return (
    <div className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <div className="bg-surface2 p-3 sm:p-4 lg:p-5">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface sm:aspect-[4/4] lg:aspect-[4/5]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={image.name}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <ResponsiveImage
                name={image.name}
                alt={image.alt}
                sizes="(min-width: 1024px) 440px, 92vw"
                priority
              />
            </motion.div>
          </AnimatePresence>
          {!product.inStock && (
            <span className="absolute left-3 top-3 bg-bg/92 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] backdrop-blur-sm">
              Sold out
            </span>
          )}
        </div>
        <div className="mt-3 flex gap-2">
          {product.images.map((img, index) => (
            <button
              key={img.name}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Show image ${index + 1} of ${product.name}`}
              aria-pressed={activeImage === index}
              className={cn(
                'relative h-16 w-14 overflow-hidden border transition-all duration-300 sm:h-20 sm:w-16',
                activeImage === index ? 'border-fg' : 'border-transparent opacity-60 hover:opacity-100',
              )}
            >
              <ResponsiveImage name={img.name} alt="" sizes="80px" />
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pb-8 pt-12 sm:px-8 sm:pb-9 sm:pt-14 lg:px-9 lg:pt-12">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-muted">
          <span>{category.label}</span>
          {product.origin && (
            <>
              <span className="info-dot" />
              <span>{product.origin}</span>
            </>
          )}
        </div>

        <h2 className="mt-2 font-serif text-[2.25rem] leading-[0.95] sm:text-[2.7rem]">{product.name}</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{product.tagline}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <StarRating rating={product.rating} showValue />
          <span className="text-xs text-muted">
            {product.reviews.length} sample {product.reviews.length === 1 ? 'review' : 'reviews'}
          </span>
          <span className="info-dot text-muted" />
          <span className={cn('text-xs font-semibold', product.inStock ? 'text-accent' : 'text-muted')}>
            {availability}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-fg/80">{product.description}</p>

        {product.notes && (
          <div className="mt-5 flex flex-wrap gap-2">
            {product.notes.map((note) => (
              <span key={note} className="chip pointer-events-none min-h-0 px-3 py-1.5 text-[9.5px]">
                {note}
              </span>
            ))}
          </div>
        )}

        {product.optionGroups.length > 0 && (
          <div className="mt-7 border-t border-line pt-6">
            <OptionsSelector product={product} selected={selected} onChange={setSelected} className="space-y-6" />
          </div>
        )}

        <p className="mt-5 text-xs text-muted">
          <span className="font-semibold text-fg">Your pick:</span> {describeOptions(product, selected)}
        </p>

        {!product.inStock && product.stockMessage && (
          <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-muted">{product.stockMessage}</p>
        )}

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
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
            onClick={handleAdd}
            disabled={!product.inStock}
            className="btn btn-ink flex-1"
          >
            <ShoppingBag size={15} aria-hidden="true" />
            {product.inStock ? `Add to bag · ${formatINR(price * quantity)}` : 'Sold out'}
          </button>
        </div>

        <Link to={`/shop/${product.slug}`} onClick={onClose} className="link-line mt-6">
          Full details &amp; reviews
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

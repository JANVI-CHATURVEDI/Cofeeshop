import { Link } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import type { CartItem } from '@/types/commerce';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { productById } from '@/data/products';
import { describeOptions } from '@/lib/commerce';
import { cn, formatINR } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { pushToast } from '@/store/toastStore';

interface CartLineItemProps {
  item: CartItem;
  variant?: 'drawer' | 'page';
  onEdit: (key: string) => void;
}

/** A single bag line, shared by the drawer and the full bag page. */
export function CartLineItem({ item, variant = 'drawer', onEdit }: CartLineItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const product = productById(item.productId);
  if (!product) return null;

  const image = product.images[0];
  const optionsLabel = describeOptions(product, item.options);
  const isPage = variant === 'page';

  return (
    <div className={cn('grid gap-4', isPage ? 'grid-cols-[104px_1fr] py-7 sm:grid-cols-[150px_1fr] sm:gap-7' : 'grid-cols-[82px_1fr] py-5')}>
      <Link
        to={`/shop/${product.slug}`}
        aria-label={`View ${product.name}`}
        className={cn(
          'group block overflow-hidden bg-surface2',
          isPage ? 'aspect-[4/5] w-full' : 'h-[104px] w-[82px]',
        )}
      >
        <ResponsiveImage
          name={image.name}
          alt={image.alt}
          sizes={isPage ? '150px' : '82px'}
          className="media-zoom"
        />
      </Link>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
              {product.badges.includes('limited') ? 'Limited lot' : product.category === 'coffee' ? 'Coffee beans' : product.category === 'brew-bar' ? 'Brew bar' : product.category === 'bakery' ? 'Bakery' : 'Brewing tools'}
            </p>
            <h3 className={cn('mt-1 font-serif leading-[1.05]', isPage ? 'text-[1.7rem] sm:text-[2rem]' : 'text-[1.3rem]')}>
              <Link to={`/shop/${product.slug}`} className="transition-colors hover:text-accent">
                {product.name}
              </Link>
            </h3>
          </div>
          <p className={cn('shrink-0 text-right font-semibold tabular-nums', isPage ? 'text-base' : 'text-sm')}>
            {formatINR(item.unitPrice * item.quantity)}
          </p>
        </div>

        <p className={cn('mt-1.5 leading-relaxed text-muted', isPage ? 'text-sm' : 'text-xs')}>{optionsLabel}</p>
        {!isPage && (
          <p className="mt-0.5 text-[11px] text-muted">
            {formatINR(item.unitPrice)} each
          </p>
        )}

        <div className={cn('mt-auto flex flex-wrap items-center gap-y-1 pt-3', isPage ? 'gap-x-4 pt-5' : 'gap-x-2')}>
          <QuantityStepper
            value={item.quantity}
            onChange={(next) => updateQuantity(item.key, next)}
            label={`${product.name} quantity`}
            compact={!isPage}
            className={isPage ? 'h-12' : 'h-11'}
          />
          <button
            type="button"
            onClick={() => onEdit(item.key)}
            className="inline-flex min-h-11 items-center gap-1.5 px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
          >
            <Pencil size={12} aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => {
              removeItem(item.key);
              pushToast('Removed from your bag', { description: product.name, variant: 'info' });
            }}
            aria-label={`Remove ${product.name} from bag`}
            className="inline-flex min-h-11 items-center gap-1.5 px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
          >
            <Trash2 size={12} aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

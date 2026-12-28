import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag, Trash2 } from 'lucide-react';
import type { SelectedOptions } from '@/types/commerce';
import { Dialog } from '@/components/ui/Dialog';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { OptionsSelector } from '@/components/products/OptionsSelector';
import { productById } from '@/data/products';
import {
  computeUnitPrice,
  describeOptions,
  getDefaultOptions,
  normalizeOptions,
} from '@/lib/commerce';
import { formatINR } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { pushToast } from '@/store/toastStore';

interface EditItemModalProps {
  itemKey: string | null;
  onClose: () => void;
}

/** Lets a shopper change the options or quantity of an existing bag line. */
export function EditItemModal({ itemKey, onClose }: EditItemModalProps) {
  const items = useCartStore((state) => state.items);
  const updateOptions = useCartStore((state) => state.updateOptions);
  const removeItem = useCartStore((state) => state.removeItem);
  const item = itemKey ? items.find((line) => line.key === itemKey) : undefined;
  const product = item ? productById(item.productId) : undefined;

  const [selected, setSelected] = useState<SelectedOptions>({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item || !product) return;
    setSelected(normalizeOptions(product, item.options));
    setQuantity(item.quantity);
    // Only reset when a different bag line is opened.
  }, [itemKey, item?.productId]);

  const unitPrice = useMemo(
    () => (product ? computeUnitPrice(product, selected) : 0),
    [product, selected],
  );

  if (!product) {
    return (
      <Dialog open={false} onClose={onClose} title="Edit item" side="center">
        <div />
      </Dialog>
    );
  }

  const defaults = getDefaultOptions(product);
  const changed =
    JSON.stringify(normalizeOptions(product, selected)) !== JSON.stringify(defaults);

  const handleSave = () => {
    if (!itemKey) return;
    updateOptions(itemKey, product.id, selected, quantity);
    pushToast('Bag updated', {
      description: `${product.name} · ${describeOptions(product, selected)}`,
      variant: 'success',
    });
    onClose();
  };

  return (
    <Dialog open={Boolean(itemKey && item)} onClose={onClose} title={`Edit ${product.name}`} side="center">
      <div className="grid gap-6 p-5 sm:grid-cols-[200px_1fr] sm:gap-8 sm:p-8 lg:grid-cols-[240px_1fr]">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-surface2 sm:sticky sm:top-0">
            <ResponsiveImage
              name={product.images[0].name}
              alt={product.images[0].alt}
              sizes="(min-width: 640px) 240px, 92vw"
            />
          </div>
          <p className="mt-3 hidden text-xs leading-relaxed text-muted sm:block">
            {product.tagline}
          </p>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-muted">Customise your line</p>
              <h3 className="mt-2 font-serif text-[2rem] leading-none sm:text-[2.3rem]">{product.name}</h3>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!itemKey) return;
                removeItem(itemKey);
                pushToast('Removed from your bag', { description: product.name, variant: 'info' });
                onClose();
              }}
              className="inline-flex min-h-11 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
            >
              <Trash2 size={13} aria-hidden="true" />
              Remove line
            </button>
          </div>

          <OptionsSelector
            product={product}
            selected={selected}
            onChange={setSelected}
            className="mt-6"
          />

          <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="field-label mb-1.5">Quantity</p>
                <QuantityStepper value={quantity} onChange={setQuantity} label="Quantity" />
              </div>
              <div className="text-right">
                <p className="field-label mb-1">Line total</p>
                <p className="font-serif text-[2rem] leading-none tabular-nums">
                  {formatINR(unitPrice * quantity)}
                </p>
                <p className="mt-1 text-xs text-muted">{formatINR(unitPrice)} each</p>
              </div>
            </div>

            <button type="button" onClick={handleSave} className="btn btn-ink mt-1 w-full">
              <ShoppingBag size={15} aria-hidden="true" />
              {changed ? 'Save changes' : 'Update bag'}
            </button>
            <p className="text-center text-[11px] leading-relaxed text-muted">
              {changed
                ? 'Your selection differs from the standard serve. We will brew it exactly this way.'
                : 'Choose any options above, then save. Identical picks are merged in your bag.'}
            </p>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

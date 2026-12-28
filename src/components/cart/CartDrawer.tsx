import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, LockKeyhole } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { CouponForm } from '@/components/cart/CouponForm';
import { EmptyBag } from '@/components/cart/EmptyBag';
import { EditItemModal } from '@/components/cart/EditItemModal';
import { FREE_DELIVERY_THRESHOLD, calculateTotals } from '@/lib/commerce';
import { clamp, formatINR } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';

/** The persistent bag drawer, opened from the header, quick view and add-to-bag. */
export function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const [editingKey, setEditingKey] = useState<string | null>(null);

  const totals = calculateTotals(items, couponCode, 'standard');
  const payableGoods = totals.subtotal - totals.discount;
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - payableGoods);
  const progress = clamp((payableGoods / FREE_DELIVERY_THRESHOLD) * 100, 0, 100);

  return (
    <>
      <Dialog
        open={isOpen}
        onClose={closeCart}
        title="Your bag"
        side="right"
        headerAction={
          items.length > 0 ? (
            <span className="mr-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted">
              {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
            </span>
          ) : undefined
        }
      >
        {items.length === 0 ? (
          <EmptyBag compact onNavigate={closeCart} />
        ) : (
          <div className="flex min-h-full flex-col">
            <div className="border-b border-line bg-surface/55 px-5 py-4 sm:px-7">
              {remaining > 0 ? (
                <p className="text-xs leading-relaxed text-muted">
                  You are <span className="font-semibold text-fg">{formatINR(remaining)}</span> away from
                  complimentary standard delivery.
                </p>
              ) : (
                <p className="text-xs font-semibold leading-relaxed text-accent">
                  Complimentary standard delivery unlocked.
                </p>
              )}
              <div
                className="mt-2.5 h-[3px] w-full overflow-hidden bg-line"
                role="progressbar"
                aria-label="Progress towards complimentary standard delivery"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
              >
                <div
                  className="h-full bg-accent transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-line px-5 sm:px-7">
              {items.map((item) => (
                <li key={item.key}>
                  <CartLineItem item={item} variant="drawer" onEdit={setEditingKey} />
                </li>
              ))}
            </ul>

            <div className="border-t border-line bg-surface/40 px-5 pb-6 pt-5 sm:px-7">
              <CouponForm />

              <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="font-semibold tabular-nums">{formatINR(totals.subtotal)}</dd>
                </div>
                {totals.discount > 0 && (
                  <div className="flex items-center justify-between gap-4 text-accent">
                    <dt>Promo discount</dt>
                    <dd className="font-semibold tabular-nums">−{formatINR(totals.discount)}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Standard delivery</dt>
                  <dd className="font-semibold tabular-nums">
                    {totals.delivery === 0 ? 'Complimentary' : formatINR(totals.delivery)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3">
                  <dt className="font-serif text-2xl leading-none">Total</dt>
                  <dd className="font-serif text-[1.7rem] leading-none tabular-nums">
                    {formatINR(totals.total)}
                  </dd>
                </div>
              </dl>

              <Link to="/checkout" onClick={closeCart} className="btn btn-ink mt-5 w-full">
                <LockKeyhole size={14} aria-hidden="true" />
                Checkout · {formatINR(totals.total)}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <Link to="/cart" onClick={closeCart} className="link-line">
                  View full bag
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={closeCart}
                  className="min-h-11 text-[10px] font-bold uppercase tracking-[0.15em] text-muted underline decoration-line underline-offset-4 hover:text-fg"
                >
                  Keep browsing
                </button>
              </div>
              <p className="mt-3 text-center text-[10.5px] leading-relaxed text-muted">
                Demo checkout. No payment is taken and no order is shipped.
              </p>
            </div>
          </div>
        )}
      </Dialog>

      <EditItemModal itemKey={editingKey} onClose={() => setEditingKey(null)} />
    </>
  );
}

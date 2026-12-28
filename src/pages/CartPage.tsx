import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, LockKeyhole, Plus, ShieldCheck, Truck } from 'lucide-react';
import { PageIntro } from '@/components/layout/PageIntro';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { CouponForm } from '@/components/cart/CouponForm';
import { EmptyBag } from '@/components/cart/EmptyBag';
import { EditItemModal } from '@/components/cart/EditItemModal';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { CATEGORY_META, FREE_DELIVERY_THRESHOLD, calculateTotals } from '@/lib/commerce';
import { bestsellers } from '@/data/products';
import { formatINR } from '@/lib/utils';
import { useAddToBag } from '@/hooks/useCommerceActions';
import { useSeo } from '@/hooks/useSeo';
import { useCartStore } from '@/store/cartStore';

export default function CartPage() {
  useSeo({
    title: 'Your Bag',
    description:
      'Review the pieces in your Sāra bag, adjust quantities and customisations, apply a promo code and continue to a demo checkout. No real payment is taken.',
  });

  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const addToBag = useAddToBag();

  const totals = calculateTotals(items, couponCode, 'standard');
  const payableGoods = totals.subtotal - totals.discount;
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - payableGoods);

  const suggestions = useMemo(() => {
    const inBag = new Set(items.map((item) => item.productId));
    return bestsellers.filter((product) => !inBag.has(product.id) && product.inStock).slice(0, 3);
  }, [items]);

  return (
    <>
      <PageIntro
        eyebrow="Your bag · Step 1 of 2"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Bag' }]}
        title={
          items.length ? (
            <>
              Your bag, <em className="italic text-accent">almost ready.</em>
            </>
          ) : (
            <>
              Your bag is <em className="italic text-accent">waiting.</em>
            </>
          )
        }
        description={
          <p>
            {items.length
              ? `${totals.itemCount} ${totals.itemCount === 1 ? 'piece' : 'pieces'} set aside for you. Nothing is charged until you complete the demo checkout — and nothing is ever really charged.`
              : 'Nothing in here yet. Explore single-estate coffee, brew-bar classics, bakery and tools for the morning ritual.'}
          </p>
        }
      />

      <section aria-label="Bag contents" className="pb-24 pt-10 sm:pt-12 lg:pb-32 lg:pt-14">
        <div className="wrap">
          {items.length === 0 ? (
            <div className="border border-line bg-surface/40">
              <EmptyBag />
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
              <div className="min-w-0 lg:col-span-7 xl:col-span-8">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
                  <h2 className="font-serif text-[2rem] leading-none sm:text-[2.3rem]">
                    In your bag <span className="text-muted">({totals.itemCount})</span>
                  </h2>
                  <Link to="/shop" className="link-line">
                    <ArrowLeft size={13} aria-hidden="true" />
                    Keep browsing
                  </Link>
                </div>

                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <li key={item.key}>
                      <CartLineItem item={item} variant="page" onEdit={setEditingKey} />
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-4 border border-line bg-surface/50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-start gap-3">
                    <Truck size={19} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-semibold">
                        {remaining > 0
                          ? `${formatINR(remaining)} from complimentary standard delivery`
                          : 'Complimentary standard delivery unlocked'}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        Standard delivery is ₹79, or free on payable goods over ₹999. Sample policy.
                      </p>
                    </div>
                  </div>
                  <Link to="/help" className="link-line w-fit shrink-0">
                    Delivery &amp; returns
                  </Link>
                </div>

                {suggestions.length > 0 && (
                  <div className="mt-10">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="eyebrow text-muted">One more thing?</p>
                        <h2 className="mt-2 font-serif text-[1.9rem] leading-none sm:text-[2.2rem]">
                          A little something <em className="italic text-accent">extra.</em>
                        </h2>
                      </div>
                    </div>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                      {suggestions.map((product) => (
                        <li key={product.id} className="flex items-center gap-3 border border-line p-3">
                          <Link
                            to={`/shop/${product.slug}`}
                            className="block h-[82px] w-[66px] shrink-0 overflow-hidden bg-surface2"
                            tabIndex={-1}
                            aria-hidden="true"
                          >
                            <ResponsiveImage name={product.images[0].name} alt="" sizes="70px" />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-muted">
                              {CATEGORY_META[product.category].shortLabel}
                            </p>
                            <h3 className="mt-0.5 truncate font-serif text-[1.2rem] leading-tight">
                              <Link to={`/shop/${product.slug}`} className="transition-colors hover:text-accent">
                                {product.name}
                              </Link>
                            </h3>
                            <div className="mt-1.5 flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold tabular-nums">{formatINR(product.price)}</span>
                              <button
                                type="button"
                                onClick={() => addToBag(product.id, undefined, 1, { openDrawer: false })}
                                aria-label={`Add ${product.name} to bag`}
                                className="flex h-8 w-8 items-center justify-center border border-line-strong transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                              >
                                <Plus size={13} aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <aside className="lg:col-span-5 xl:col-span-4" aria-label="Order summary">
                <div className="lg:sticky lg:top-28">
                  <div className="border border-line bg-surface p-5 sm:p-7">
                    <h2 className="font-serif text-[2rem] leading-none">Order summary</h2>
                    <p className="mt-1.5 text-xs text-muted">Prices include GST. Sample totals only.</p>

                    <CouponForm className="mt-6" />

                    <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">Subtotal ({totals.itemCount} {totals.itemCount === 1 ? 'piece' : 'pieces'})</dt>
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
                      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                        <dt className="font-serif text-[1.7rem] leading-none">Total</dt>
                        <dd className="font-serif text-[2rem] leading-none tabular-nums">{formatINR(totals.total)}</dd>
                      </div>
                    </dl>

                    {remaining > 0 && (
                      <p className="mt-4 border-l-2 border-accent pl-3 text-xs leading-relaxed text-muted">
                        Add {formatINR(remaining)} more to unlock complimentary standard delivery.
                      </p>
                    )}

                    <Link to="/checkout" className="btn btn-ink mt-6 w-full">
                      <LockKeyhole size={14} aria-hidden="true" />
                      Continue to checkout
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link to="/shop" className="btn btn-outline mt-2.5 w-full">
                      Add more pieces
                    </Link>

                    <p className="mt-4 flex items-start justify-center gap-2 text-center text-[11px] leading-relaxed text-muted">
                      <ShieldCheck size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                      Demo checkout: no payment details are requested or stored.
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 px-1 text-xs leading-relaxed text-muted">
                    <li>· Roasted Tuesdays &amp; Fridays; dispatched the next working day.</li>
                    <li>· Plastic-free packaging on every order.</li>
                    <li>· Coupon and bag live only in this browser.</li>
                  </ul>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      <EditItemModal itemKey={editingKey} onClose={() => setEditingKey(null)} />
    </>
  );
}

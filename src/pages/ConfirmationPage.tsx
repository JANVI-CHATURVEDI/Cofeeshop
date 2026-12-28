import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Info,
  Mail,
  MapPin,
  Package,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Breadcrumbs, PageIntro } from '@/components/layout/PageIntro';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { productById } from '@/data/products';
import { formatDate, formatINR } from '@/lib/utils';
import { useSeo } from '@/hooks/useSeo';
import { useAuthStore } from '@/store/authStore';

export default function ConfirmationPage() {
  useSeo({
    title: 'Order Confirmed — Demo',
    description:
      'Your Sāra demo order has been recorded in this browser. This is a sample confirmation — no payment was taken and nothing will be shipped.',
    noSuffix: false,
  });

  const orders = useAuthStore((state) => state.orders);
  const lastOrderId = useAuthStore((state) => state.lastOrderId);
  const user = useAuthStore((state) => state.user);
  const order = lastOrderId ? orders.find((entry) => entry.id === lastOrderId) : undefined;

  if (!order) {
    return (
      <>
        <PageIntro
          eyebrow="Order confirmation"
          crumbs={[{ label: 'Home', to: '/' }, { label: 'Order confirmation' }]}
          title={
            <>
              Nothing to <em className="italic text-accent">confirm yet.</em>
            </>
          }
          description={
            <p>
              There is no recent demo order in this browser. Build a bag and complete the sample checkout to see a
              confirmation here.
            </p>
          }
        />
        <section className="pb-24 pt-12 lg:pb-32">
          <div className="wrap">
            <div className="mx-auto flex max-w-xl flex-col items-center border border-line bg-surface/50 px-6 py-14 text-center">
              <span className="flex h-16 w-16 items-center justify-center border border-line bg-bg text-muted">
                <ShoppingBag size={25} strokeWidth={1.4} aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-serif text-[2.2rem] leading-[1.05]">
                Ready when you are.
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                Start with a bag of single-estate coffee or a brew-bar favourite. The demo checkout takes about a
                minute and never asks for payment details.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to="/shop" className="btn btn-ink">
                  Explore the shop
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/account" className="btn btn-outline">
                  View account
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  const { customer } = order;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div aria-hidden="true" className="fine-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="wrap relative pb-12 pt-32 sm:pb-16 sm:pt-38 lg:pb-20 lg:pt-44">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Bag', to: '/cart' },
              { label: 'Order confirmation' },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <span className="flex h-12 w-12 items-center justify-center bg-accent text-accent-ink">
                <Check size={22} strokeWidth={2.4} aria-hidden="true" />
              </span>
              <p className="eyebrow mt-6 text-muted">Demo order placed · {order.id}</p>
              <h1 className="display mt-4 text-[clamp(2.9rem,6.8vw,6.2rem)]">
                Thank you, <em className="italic text-accent">{customer.firstName}.</em>
              </h1>
              <p className="mt-5 max-w-[560px] text-[16px] leading-[1.8] text-muted">
                Your sample order is recorded. In a real roastery we would be firing up the drum roaster and sending
                a receipt to <span className="font-semibold text-fg">{customer.email}</span>. Here, everything stays
                on this device.
              </p>
            </div>

            <div className="lg:col-span-4">
              <dl className="border border-line bg-bg p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Order number</dt>
                  <dd className="text-sm font-bold tracking-[0.06em]">{order.id}</dd>
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-line pt-3.5">
                  <dt className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Placed</dt>
                  <dd className="text-sm font-medium">{formatDate(order.createdAt)}</dd>
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-line pt-3.5">
                  <dt className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Demo total</dt>
                  <dd className="font-serif text-[1.6rem] leading-none tabular-nums">{formatINR(order.total)}</dd>
                </div>
                <p className="mt-4 border-t border-line pt-3.5 text-[11px] leading-relaxed text-muted">
                  <span className="font-semibold text-fg">₹0 charged.</span> No payment was requested or processed.
                </p>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Order details" className="pb-24 pt-10 sm:pt-12 lg:pb-32 lg:pt-14">
        <div className="wrap">
          <div className="mb-10 flex flex-col gap-3 border border-accent/55 bg-accent/[0.07] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <p className="flex items-start gap-3 text-sm leading-relaxed text-fg">
              <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              <span>
                <span className="font-semibold">This is a demonstration confirmation.</span> No order was sent to a
                roastery, no email or SMS was dispatched, no money was taken and nothing will be shipped.
              </span>
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            <div className="min-w-0 lg:col-span-7 xl:col-span-8">
              <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
                <h2 className="font-serif text-[2rem] leading-none sm:text-[2.3rem]">
                  Your pieces <span className="text-muted">({order.lines.reduce((sum, line) => sum + line.quantity, 0)})</span>
                </h2>
                <span className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-muted sm:block">
                  Sample order
                </span>
              </div>

              <ul className="divide-y divide-line">
                {order.lines.map((line) => {
                  const lineProduct = productById(line.productId);
                  const lineHref = lineProduct ? `/shop/${lineProduct.slug}` : '/shop';
                  return (
                  <li key={line.key} className="grid grid-cols-[84px_1fr] gap-4 py-6 sm:grid-cols-[112px_1fr] sm:gap-6">
                    <Link
                      to={lineHref}
                      className="block aspect-[4/5] overflow-hidden bg-surface2"
                      aria-label={`View ${line.name}`}
                    >
                      <ResponsiveImage name={line.image} alt={line.name} sizes="112px" />
                    </Link>
                    <div className="flex min-w-0 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-serif text-[1.5rem] leading-[1.05] sm:text-[1.75rem]">
                            {line.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">{line.optionsLabel}</p>
                        </div>
                        <p className="shrink-0 text-sm font-semibold tabular-nums sm:text-base">
                          {formatINR(line.unitPrice * line.quantity)}
                        </p>
                      </div>
                      <p className="mt-2 text-xs text-muted">
                        Qty {line.quantity} · {formatINR(line.unitPrice)} each
                      </p>
                    </div>
                  </li>
                  );
                })}
              </ul>

              <div className="mt-8 grid gap-5 border-t border-line pt-8 sm:grid-cols-2">
                <div className="border border-line bg-surface/45 p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <MapPin size={17} strokeWidth={1.6} aria-hidden="true" className="text-accent" />
                    <h3 className="font-serif text-[1.5rem] leading-none">Delivery address</h3>
                  </div>
                  <address className="mt-4 text-sm not-italic leading-[1.75] text-fg/82">
                    <span className="font-semibold text-fg">
                      {customer.firstName} {customer.lastName}
                    </span>
                    <br />
                    {customer.address1}
                    {customer.address2 && (
                      <>
                        <br />
                        {customer.address2}
                      </>
                    )}
                    <br />
                    {customer.city}, {customer.state} {customer.pincode}
                    <br />
                    India
                    <br />
                    <span className="text-muted">
                      {customer.phone} · {customer.email}
                    </span>
                  </address>
                  {customer.notes && (
                    <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                      <span className="font-semibold text-fg">Notes:</span> {customer.notes}
                    </p>
                  )}
                </div>

                <div className="border border-line bg-surface/45 p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <Truck size={17} strokeWidth={1.6} aria-hidden="true" className="text-accent" />
                    <h3 className="font-serif text-[1.5rem] leading-none">Delivery method</h3>
                  </div>
                  <p className="mt-4 text-sm font-semibold">{order.deliveryLabel}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{order.eta}</p>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    In a real shop, coffee is roasted on Tuesdays and Fridays and packed within 24 hours. Sample
                    schedule only.
                  </p>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 xl:col-span-4" aria-label="Order summary and next steps">
              <div className="space-y-5 lg:sticky lg:top-28">
                <div className="border border-line bg-surface p-5 sm:p-7">
                  <h2 className="font-serif text-[2rem] leading-none">Order summary</h2>
                  <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">Subtotal</dt>
                      <dd className="font-semibold tabular-nums">{formatINR(order.subtotal)}</dd>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex items-center justify-between gap-4 text-accent">
                        <dt>Promo discount{order.couponCode ? ` (${order.couponCode})` : ''}</dt>
                        <dd className="font-semibold tabular-nums">−{formatINR(order.discount)}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">Delivery</dt>
                      <dd className="font-semibold tabular-nums">
                        {order.delivery === 0 ? 'Complimentary' : formatINR(order.delivery)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                      <dt className="font-serif text-[1.7rem] leading-none">Total</dt>
                      <dd className="font-serif text-[2rem] leading-none tabular-nums">{formatINR(order.total)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 rounded-none border border-dashed border-line px-3.5 py-3 text-xs">
                      <dt className="flex items-center gap-2 font-semibold text-fg">
                        <ShieldCheck size={14} aria-hidden="true" className="text-accent" />
                        Demo payment
                      </dt>
                      <dd className="font-semibold tabular-nums text-muted">₹0 charged</dd>
                    </div>
                  </dl>
                </div>

                <div className="border border-line p-5 sm:p-7">
                  <p className="eyebrow text-muted">What happens next · sample</p>
                  <ol className="mt-5 space-y-5">
                    <li className="flex gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-accent text-accent-ink">
                        <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-tight">Order recorded on this device</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          Saved to this browser. Sign in with {order.customer.email} to see it under Account.
                        </p>
                      </div>
                    </li>
                    <li className="flex gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-line-strong text-muted">
                        <Package size={14} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-tight text-fg/75">Roasted &amp; packed (not really)</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          A real order would be roasted on the next roast day, rested and packed plastic-free.
                        </p>
                      </div>
                    </li>
                    <li className="flex gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-line-strong text-muted">
                        <Clock size={14} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-tight text-fg/75">On its way (not really)</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{order.eta}</p>
                      </div>
                    </li>
                  </ol>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Link to="/shop" className="btn btn-ink w-full">
                    Continue shopping
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link to="/account" className="btn btn-outline w-full">
                    {user ? 'View order history' : 'Sign in to keep track'}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>

                <p className="px-1 text-[11px] leading-relaxed text-muted">
                  Need help with a real order? This is a fictional store, so there is nobody to call — but our{' '}
                  <Link to="/help" className="font-semibold text-fg underline decoration-line underline-offset-4 hover:decoration-fg">
                    Help page
                  </Link>{' '}
                  explains how everything works.
                </p>
              </div>
            </aside>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-7 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
            <Link to="/journal" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-fg">
              <ArrowLeft size={13} aria-hidden="true" />
              Read the Journal while you wait
            </Link>
            <a href="mailto:hello@saracoffee.example" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-fg">
              <Mail size={13} aria-hidden="true" />
              hello@saracoffee.example
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Loader2,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import type { CustomerDetails, DeliveryMethodId } from '@/types/commerce';
import { PageIntro } from '@/components/layout/PageIntro';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { EmptyBag } from '@/components/cart/EmptyBag';
import { productById } from '@/data/products';
import {
  DELIVERY_METHODS,
  calculateTotals,
  deliveryPriceFor,
  describeOptions,
} from '@/lib/commerce';
import { buildOrderLines } from '@/lib/orders';
import { addDays, cn, formatINR, formatShortDate } from '@/lib/utils';
import { useSeo } from '@/hooks/useSeo';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { pushToast } from '@/store/toastStore';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi NCR',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Other',
];

const checkoutSchema = z.object({
  email: z.email('Enter a valid email address, like name@example.com.'),
  phone: z
    .string()
    .min(1, 'Enter your mobile number.')
    .refine((value) => /^[6-9]\d{9}$/.test(value.replace(/[\s-]/g, '')), 'Enter a valid 10-digit Indian mobile number.'),
  firstName: z.string().min(2, 'Enter your first name (two letters or more).').max(50, 'That name is too long.'),
  lastName: z.string().min(1, 'Enter your last name.').max(50, 'That name is too long.'),
  address1: z.string().min(6, 'Enter your street, building and area.').max(160, 'That address is too long.'),
  address2: z.string().max(160, 'That address is too long.').optional(),
  city: z.string().min(2, 'Enter your city or town.').max(60, 'That city name is too long.'),
  state: z.string().min(1, 'Choose your state.'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Enter a valid 6-digit PIN code.'),
  notes: z.string().max(300, 'Please keep delivery notes under 300 characters.').optional(),
  terms: z.boolean().refine((value) => value === true, 'Please confirm you understand this is a demo order.'),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

function etaFor(method: DeliveryMethodId) {
  const now = new Date();
  const min = method === 'express' ? 1 : 3;
  const max = method === 'express' ? 2 : 5;
  return {
    range: `${formatShortDate(addDays(now, min).toISOString())} – ${formatShortDate(addDays(now, max).toISOString())}`,
    label: `Estimated arrival ${formatShortDate(addDays(now, max).toISOString())} (sample)`,
  };
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="field-error">
      {message}
    </p>
  );
}

function FormSection({
  step,
  title,
  description,
  icon,
  children,
}: {
  step: string;
  title: string;
  description?: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="border border-line bg-bg p-5 sm:p-7">
      <div className="flex items-start gap-4 border-b border-line pb-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-line-strong text-fg">
          {icon}
        </span>
        <div>
          <p className="text-[9.5px] font-bold uppercase tracking-[0.19em] text-muted">Step {step}</p>
          <h2 className="mt-1 font-serif text-[1.85rem] leading-none sm:text-[2.1rem]">{title}</h2>
          {description && <p className="mt-2 text-xs leading-relaxed text-muted">{description}</p>}
        </div>
      </div>
      <div className="pt-6">{children}</div>
    </section>
  );
}

export default function CheckoutPage() {
  useSeo({
    title: 'Checkout',
    description:
      'Complete a clearly-labelled demo checkout at Sāra Coffee Roasters. Validated contact and delivery details, order summary and confirmation — no real payment is taken.',
  });

  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const clearCart = useCartStore((state) => state.clearCart);
  const user = useAuthStore((state) => state.user);
  const placeOrder = useAuthStore((state) => state.placeOrder);

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethodId>('standard');

  const nameParts = (user?.name ?? '').trim().split(/\s+/).filter(Boolean);
  const defaultFirst = nameParts[0] ?? '';
  const defaultLast = nameParts.slice(1).join(' ');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onTouched',
    defaultValues: {
      email: user?.email ?? '',
      phone: '',
      firstName: defaultFirst,
      lastName: defaultLast,
      address1: '',
      address2: '',
      city: '',
      state: '',
      pincode: '',
      notes: '',
      terms: false,
    },
  });

  const totals = calculateTotals(items, couponCode, deliveryMethod);
  const payableGoods = totals.subtotal - totals.discount;
  const eta = etaFor(deliveryMethod);
  const errorCount = Object.keys(errors).length;

  const onSubmit = async (values: CheckoutValues) => {
    if (items.length === 0) return;
    // Small pause so the demo feels like a real hand-off; nothing leaves the browser.
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    const method = DELIVERY_METHODS.find((entry) => entry.id === deliveryMethod) ?? DELIVERY_METHODS[0];
    const customer: CustomerDetails = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.replace(/[\s-]/g, ''),
      address1: values.address1.trim(),
      address2: values.address2?.trim() || undefined,
      city: values.city.trim(),
      state: values.state,
      pincode: values.pincode.trim(),
      notes: values.notes?.trim() || undefined,
    };
    placeOrder({
      lines: buildOrderLines(items),
      customer,
      deliveryMethod,
      deliveryLabel: `${method.name} · ${method.eta}`,
      couponCode: couponCode ?? undefined,
      subtotal: totals.subtotal,
      discount: totals.discount,
      delivery: totals.delivery,
      total: totals.total,
      eta: eta.label,
    });
    pushToast('Demo order placed', {
      description: 'Recorded only in this browser. Nothing was charged or shipped.',
      variant: 'success',
    });
    clearCart();
    navigate('/order-confirmation', { replace: true });
  };

  return (
    <>
      <PageIntro
        eyebrow="Checkout · Step 2 of 2"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Bag', to: '/cart' }, { label: 'Checkout' }]}
        title={
          <>
            The last few <em className="italic text-accent">details.</em>
          </>
        }
        description={
          <>
            <p>
              This is a frontend-only demonstration checkout. No payment details are requested, nothing is charged
              and no order is shipped.
            </p>
          </>
        }
      />

      <section aria-label="Checkout" className="pb-24 pt-10 sm:pt-12 lg:pb-32 lg:pt-14">
        <div className="wrap">
          {items.length === 0 ? (
            <div className="border border-line bg-surface/40">
              <EmptyBag />
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
              <div className="min-w-0 space-y-5 lg:col-span-7">
                {submitCount > 0 && errorCount > 0 && (
                  <div role="alert" className="flex items-start gap-3 border border-[#b3402e]/50 bg-[#b3402e]/[0.06] px-4 py-3.5 text-sm leading-relaxed">
                    <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#9a3424] dark:text-[#f3a18f]" />
                    <p>
                      <span className="font-semibold">Almost there.</span> Please check the highlighted{' '}
                      {errorCount === 1 ? 'field' : `${errorCount} fields`} below before placing your demo order.
                    </p>
                  </div>
                )}

                <FormSection
                  step="01"
                  title="Contact"
                  description="We would send the receipt and roast updates here in a real shop. Nothing is sent in this demo."
                  icon={<UserRound size={19} strokeWidth={1.6} aria-hidden="true" />}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-email" className="field-label">
                        Email address
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="you@example.com"
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? 'checkout-email-error' : undefined}
                        {...register('email')}
                        className="field"
                      />
                      <FieldError id="checkout-email-error" message={errors.email?.message} />
                    </div>
                    <div>
                      <label htmlFor="checkout-phone" className="field-label">
                        Mobile number
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        autoComplete="tel-national"
                        inputMode="numeric"
                        placeholder="98765 43210"
                        aria-invalid={errors.phone ? true : undefined}
                        aria-describedby={errors.phone ? 'checkout-phone-error' : 'checkout-phone-hint'}
                        {...register('phone')}
                        className="field"
                      />
                      {errors.phone ? (
                        <FieldError id="checkout-phone-error" message={errors.phone.message} />
                      ) : (
                        <p id="checkout-phone-hint" className="mt-1.5 text-[11px] text-muted">
                          10 digits, without +91.
                        </p>
                      )}
                    </div>
                    <div className="hidden sm:block" aria-hidden="true">
                      <span className="field-label">Country</span>
                      <div className="field flex items-center justify-between bg-surface/60 text-muted">
                        India
                        <MapPin size={15} aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </FormSection>

                <FormSection
                  step="02"
                  title="Delivery address"
                  description="Sample address fields — stored only in this browser with your demo order."
                  icon={<MapPin size={19} strokeWidth={1.6} aria-hidden="true" />}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="checkout-first-name" className="field-label">
                        First name
                      </label>
                      <input
                        id="checkout-first-name"
                        type="text"
                        autoComplete="given-name"
                        placeholder="Meera"
                        aria-invalid={errors.firstName ? true : undefined}
                        aria-describedby={errors.firstName ? 'checkout-first-name-error' : undefined}
                        {...register('firstName')}
                        className="field"
                      />
                      <FieldError id="checkout-first-name-error" message={errors.firstName?.message} />
                    </div>
                    <div>
                      <label htmlFor="checkout-last-name" className="field-label">
                        Last name
                      </label>
                      <input
                        id="checkout-last-name"
                        type="text"
                        autoComplete="family-name"
                        placeholder="Krishnan"
                        aria-invalid={errors.lastName ? true : undefined}
                        aria-describedby={errors.lastName ? 'checkout-last-name-error' : undefined}
                        {...register('lastName')}
                        className="field"
                      />
                      <FieldError id="checkout-last-name-error" message={errors.lastName?.message} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-address1" className="field-label">
                        Street address
                      </label>
                      <input
                        id="checkout-address1"
                        type="text"
                        autoComplete="address-line1"
                        placeholder="House / flat, building, street, area"
                        aria-invalid={errors.address1 ? true : undefined}
                        aria-describedby={errors.address1 ? 'checkout-address1-error' : undefined}
                        {...register('address1')}
                        className="field"
                      />
                      <FieldError id="checkout-address1-error" message={errors.address1?.message} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-address2" className="field-label">
                        Landmark <span className="normal-case tracking-normal opacity-65">(optional)</span>
                      </label>
                      <input
                        id="checkout-address2"
                        type="text"
                        autoComplete="address-line2"
                        placeholder="Near the park, opposite the bakery…"
                        aria-invalid={errors.address2 ? true : undefined}
                        aria-describedby={errors.address2 ? 'checkout-address2-error' : undefined}
                        {...register('address2')}
                        className="field"
                      />
                      <FieldError id="checkout-address2-error" message={errors.address2?.message} />
                    </div>
                    <div>
                      <label htmlFor="checkout-city" className="field-label">
                        City
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        autoComplete="address-level2"
                        placeholder="Bengaluru"
                        aria-invalid={errors.city ? true : undefined}
                        aria-describedby={errors.city ? 'checkout-city-error' : undefined}
                        {...register('city')}
                        className="field"
                      />
                      <FieldError id="checkout-city-error" message={errors.city?.message} />
                    </div>
                    <div>
                      <label htmlFor="checkout-state" className="field-label">
                        State
                      </label>
                      <select
                        id="checkout-state"
                        autoComplete="address-level1"
                        aria-invalid={errors.state ? true : undefined}
                        aria-describedby={errors.state ? 'checkout-state-error' : undefined}
                        {...register('state')}
                        className="field"
                      >
                        <option value="">Choose a state</option>
                        {INDIAN_STATES.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                      <FieldError id="checkout-state-error" message={errors.state?.message} />
                    </div>
                    <div className="sm:max-w-[calc(50%-0.625rem)]">
                      <label htmlFor="checkout-pincode" className="field-label">
                        PIN code
                      </label>
                      <input
                        id="checkout-pincode"
                        type="text"
                        autoComplete="postal-code"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="560001"
                        aria-invalid={errors.pincode ? true : undefined}
                        aria-describedby={errors.pincode ? 'checkout-pincode-error' : undefined}
                        {...register('pincode')}
                        className="field"
                      />
                      <FieldError id="checkout-pincode-error" message={errors.pincode?.message} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-notes" className="field-label">
                        Delivery notes <span className="normal-case tracking-normal opacity-65">(optional)</span>
                      </label>
                      <textarea
                        id="checkout-notes"
                        rows={3}
                        placeholder="Gate code, safe place to leave the parcel, anything else we should know…"
                        aria-invalid={errors.notes ? true : undefined}
                        aria-describedby={errors.notes ? 'checkout-notes-error' : undefined}
                        {...register('notes')}
                        className="field resize-y"
                      />
                      <FieldError id="checkout-notes-error" message={errors.notes?.message} />
                    </div>
                  </div>
                </FormSection>

                <FormSection
                  step="03"
                  title="Delivery method"
                  description="Both options are sample services. Express delivery is always ₹149; standard is complimentary on payable goods over ₹999."
                  icon={<ArrowRight size={19} strokeWidth={1.6} aria-hidden="true" />}
                >
                  <fieldset className="border-0 p-0">
                    <legend className="sr-only">Choose a delivery method</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {DELIVERY_METHODS.map((method) => {
                        const active = deliveryMethod === method.id;
                        const price = deliveryPriceFor(method.id, payableGoods);
                        return (
                          <label
                            key={method.id}
                            className={cn(
                              'relative flex cursor-pointer flex-col border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                              active ? 'border-fg bg-surface' : 'border-line hover:border-line-strong',
                            )}
                          >
                            <input
                              type="radio"
                              name="deliveryMethod"
                              value={method.id}
                              checked={active}
                              onChange={() => setDeliveryMethod(method.id)}
                              className="sr-only"
                            />
                            <span className="flex items-start justify-between gap-3">
                              <span className="flex items-center gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    'flex h-[18px] w-[18px] shrink-0 items-center justify-center border transition-colors',
                                    active ? 'border-fg bg-fg text-bg' : 'border-line-strong',
                                  )}
                                >
                                  {active && <Check size={11} strokeWidth={3} />}
                                </span>
                                <span className="text-sm font-bold leading-tight text-fg">{method.name}</span>
                              </span>
                              <span className="shrink-0 text-sm font-semibold tabular-nums">
                                {price === 0 ? 'Complimentary' : formatINR(price)}
                              </span>
                            </span>
                            <span className="mt-2 pl-[28px] text-xs leading-relaxed text-muted">{method.description}</span>
                            <span className="mt-1.5 pl-[28px] text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                              {method.eta}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                  <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
                    <MapPin size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    Estimated arrival for this selection: <span className="font-semibold text-fg">{eta.range}</span>{' '}
                    (sample).
                  </p>
                </FormSection>

                <FormSection
                  step="04"
                  title="Payment"
                  description="There is no payment step. This build never asks for card details and has no payment gateway connected."
                  icon={<CreditCard size={19} strokeWidth={1.6} aria-hidden="true" />}
                >
                  <div className="flex items-start gap-3 border border-dashed border-accent/60 bg-accent/[0.06] p-4">
                    <LockKeyhole size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-semibold text-fg">Demo order — no payment required</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        Pressing the button below records a sample order in this browser, clears your bag and shows
                        a confirmation. No money changes hands and no product is dispatched.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="checkout-terms" className="flex cursor-pointer items-start gap-3">
                      <input
                        id="checkout-terms"
                        type="checkbox"
                        aria-invalid={errors.terms ? true : undefined}
                        aria-describedby={errors.terms ? 'checkout-terms-error' : undefined}
                        {...register('terms')}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
                      />
                      <span className="text-[13px] leading-relaxed text-fg/85">
                        I understand that Sāra is a fictional brand, this is a frontend demo, and no real order,
                        payment, delivery or return will take place.
                      </span>
                    </label>
                    <FieldError id="checkout-terms-error" message={errors.terms?.message} />
                  </div>

                  <button type="submit" disabled={isSubmitting} className="btn btn-ink mt-6 w-full">
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        Placing demo order…
                      </>
                    ) : (
                      <>
                        <LockKeyhole size={15} aria-hidden="true" />
                        Place demo order · {formatINR(totals.total)}
                        <ArrowRight size={15} aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
                    By placing this demo order you agree that nothing will be charged, emailed or shipped.
                  </p>
                </FormSection>

                <Link to="/cart" className="link-line">
                  <ArrowLeft size={13} aria-hidden="true" />
                  Back to your bag
                </Link>
              </div>

              <aside className="lg:col-span-5" aria-label="Order summary">
                <div className="lg:sticky lg:top-28">
                  <div className="border border-line bg-surface p-5 sm:p-7">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-serif text-[2rem] leading-none">Order summary</h2>
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">
                        {totals.itemCount} {totals.itemCount === 1 ? 'piece' : 'pieces'}
                      </span>
                    </div>

                    <ul className="mt-5 max-h-[340px] divide-y divide-line overflow-y-auto border-y border-line pr-1">
                      {items.map((item) => {
                        const product = productById(item.productId);
                        if (!product) return null;
                        return (
                          <li key={item.key} className="flex gap-3.5 py-4">
                            <div className="relative h-[74px] w-[58px] shrink-0 overflow-hidden bg-surface2">
                              <ResponsiveImage
                                name={product.images[0].name}
                                alt={product.images[0].alt}
                                sizes="60px"
                              />
                              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center bg-espresso px-1 text-[10px] font-bold text-ivory">
                                {item.quantity}
                              </span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-serif text-[1.2rem] leading-tight">{product.name}</p>
                              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted">
                                {describeOptions(product, item.options)}
                              </p>
                              <p className="mt-1 text-[11px] text-muted">{formatINR(item.unitPrice)} each</p>
                            </div>
                            <p className="shrink-0 text-sm font-semibold tabular-nums">
                              {formatINR(item.unitPrice * item.quantity)}
                            </p>
                          </li>
                        );
                      })}
                    </ul>

                    <dl className="mt-5 space-y-2.5 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">Subtotal</dt>
                        <dd className="font-semibold tabular-nums">{formatINR(totals.subtotal)}</dd>
                      </div>
                      {totals.discount > 0 && (
                        <div className="flex items-center justify-between gap-4 text-accent">
                          <dt>Promo discount{couponCode ? ` (${couponCode})` : ''}</dt>
                          <dd className="font-semibold tabular-nums">−{formatINR(totals.discount)}</dd>
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">
                          {deliveryMethod === 'express' ? 'Express delivery' : 'Standard delivery'}
                        </dt>
                        <dd className="font-semibold tabular-nums">
                          {totals.delivery === 0 ? 'Complimentary' : formatINR(totals.delivery)}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                        <dt className="font-serif text-[1.7rem] leading-none">Total</dt>
                        <dd className="font-serif text-[2rem] leading-none tabular-nums">{formatINR(totals.total)}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                      <p className="flex items-start gap-2">
                        <Check size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                        {deliveryMethod === 'express'
                          ? 'Express delivery in 1–2 working days (sample).'
                          : 'Standard delivery in 3–5 working days (sample).'}
                      </p>
                      <p className="mt-1.5 pl-[22px]">Estimated arrival: {eta.range}.</p>
                    </div>

                    <Link to="/cart" className="link-line mt-6">
                      Edit bag or promo code
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="mt-5 flex items-start gap-2.5 px-1 text-[11px] leading-relaxed text-muted">
                    <ShieldCheck size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    Your details, bag and order stay in this browser using local storage. Clearing site data
                    removes them.
                  </div>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

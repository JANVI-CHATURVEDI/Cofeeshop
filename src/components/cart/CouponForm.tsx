import { useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { findCoupon } from '@/lib/commerce';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { pushToast } from '@/store/toastStore';

interface CouponFormProps {
  className?: string;
}

/** Coupon entry with real validation against the shared cart totals. */
export function CouponForm({ className }: CouponFormProps) {
  const couponCode = useCartStore((state) => state.couponCode);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const removeCoupon = useCartStore((state) => state.removeCoupon);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const applied = couponCode ? findCoupon(couponCode) : undefined;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = applyCoupon(code);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError('');
    setCode('');
    pushToast('Promo code applied', { description: result.message, variant: 'success' });
  };

  if (applied) {
    return (
      <div className={cn('border border-dashed border-accent/55 bg-accent/[0.06] px-4 py-3.5', className)}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-accent text-accent-ink">
              <Check size={12} strokeWidth={3} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-fg">{applied.code} applied</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                {applied.label}. {applied.percent}% off your merchandise subtotal.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              removeCoupon();
              pushToast('Promo code removed', { variant: 'info' });
            }}
            aria-label={`Remove promo code ${applied.code}`}
            className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center text-muted transition-colors hover:bg-fg/5 hover:text-fg"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn('', className)} noValidate>
      <label htmlFor="coupon-code" className="field-label">
        Promo code
      </label>
      <div className="flex gap-2">
        <input
          id="coupon-code"
          name="coupon-code"
          type="text"
          value={code}
          onChange={(event) => {
            setCode(event.target.value.toUpperCase());
            if (error) setError('');
          }}
          placeholder="e.g. WELCOME15"
          autoComplete="off"
          autoCapitalize="characters"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'coupon-error' : 'coupon-hint'}
          className="field min-w-0 flex-1 uppercase tracking-[0.08em] placeholder:normal-case placeholder:tracking-normal"
        />
        <button type="submit" className="btn btn-ink btn-sm shrink-0 px-4">
          Apply
        </button>
      </div>
      {error ? (
        <p id="coupon-error" role="alert" className="field-error">
          {error}
        </p>
      ) : (
        <p id="coupon-hint" className="mt-2 text-[11px] leading-relaxed text-muted">
          New here? Try <span className="font-semibold text-fg">WELCOME15</span> for 15% off orders over ₹500.
        </p>
      )}
    </form>
  );
}

import { Doodle } from '@/components/ui/Doodle';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { pushToast } from '@/store/toastStore';

const STORAGE_KEY = 'sara-newsletter';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface NewsletterValues {
  name: string;
  email: string;
}

type NewsletterErrors = Partial<Record<keyof NewsletterValues, string>>;

function validateNewsletter(values: NewsletterValues): NewsletterErrors {
  const errors: NewsletterErrors = {};
  const name = values.name.trim();
  if (name.length < 2) {
    errors.name = 'Please tell us your first name (two letters or more).';
  } else if (name.length > 50) {
    errors.name = 'That name is a little long for our list.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address, like name@example.com.';
  }
  return errors;
}

/** Newsletter sign-up with validation, local persistence and coupon reveal. */
export function Newsletter() {
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<NewsletterValues>({ name: '', email: '' });
  const [errors, setErrors] = useState<NewsletterErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      setSubscribedEmail(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      // Local storage can be unavailable in privacy-restricted contexts.
    }
  }, []);

  const handleChange = (field: keyof NewsletterValues) => (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setValues((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateNewsletter(values);
    setErrors(nextErrors);
    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const cleanEmail = values.email.trim().toLowerCase();
      try {
        window.localStorage.setItem(STORAGE_KEY, cleanEmail);
      } catch {
        // Still confirm in-session if storage is unavailable.
      }
      setSubscribedEmail(cleanEmail);
      setSubmitting(false);
      setValues({ name: '', email: '' });
      setErrors({});
      pushToast('You are on the list', {
        description: 'Your welcome code WELCOME15 is ready below.',
        variant: 'success',
      });
    }, 650);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText('WELCOME15');
      setCopied(true);
      pushToast('Code copied', { description: 'WELCOME15 is on your clipboard.', variant: 'success' });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      pushToast('Could not copy automatically', {
        description: 'Select the code and copy it manually.',
        variant: 'info',
      });
    }
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="scroll-mt-20"
    >
      <div className="wrap">
        <div className="relative overflow-hidden py-12 text-espresso sm:py-16 lg:py-20">
          <div className="relative z-10 flex flex-1 flex-col justify-center">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-6 xl:col-span-5">
            <h2
              id="newsletter-heading"
              className="section-title text-espresso"
            >
              New to Sāra? <Doodle kind="heart" className="letter-heart" />
            </h2>
            <p className="mt-3 max-w-[470px] text-[14.5px] leading-[1.72] text-espresso/78 sm:block xl:text-[15px]">
              Take 15% off your first order when you spend ₹500 or more.
            </p>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
            {subscribedEmail ? (
              <div className="border border-espresso/25 bg-espresso/[0.07] p-5 sm:p-7 lg:p-8" role="status">
                <span className="flex h-10 w-10 items-center justify-center bg-espresso text-ivory">
                  <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                </span>
                <p className="mt-3 font-serif text-[1.85rem] leading-[1.05] sm:mt-4 sm:text-[2.3rem]">
                  Your code is ready.
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-espresso/75 sm:text-sm">
                  We saved <span className="font-semibold text-espresso">{subscribedEmail}</span> only in this browser.
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:items-center">
                  <div className="flex min-h-[52px] flex-1 items-center justify-between gap-4 border border-dashed border-espresso/55 bg-espresso/[0.06] px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-espresso/85">15% off</span>
                    <span className="font-serif text-[1.65rem] leading-none tracking-[0.06em] sm:text-[1.75rem]">
                      WELCOME15
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={copyCode}
                    className="btn btn-ink border-espresso bg-espresso text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso"
                  >
                    {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    {copied ? 'Copied' : 'Copy code'}
                  </button>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-espresso/85">
                  No email was sent.
                </p>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="border-t border-espresso/25 pt-6 sm:pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
              >
                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label
                      htmlFor="newsletter-name"
                      className="mb-1.5 block text-sm font-bold text-espresso/75 sm:mb-2"
                    >
                      First name
                    </label>
                    <input
                      ref={nameRef}
                      id="newsletter-name"
                      name="name"
                      type="text"
                      autoComplete="given-name"
                      placeholder="Meera"
                      value={values.name}
                      onChange={handleChange('name')}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? 'newsletter-name-error' : undefined}
                      className="min-h-[48px] w-full border-b border-espresso/40 bg-transparent px-0 py-3 text-base text-espresso outline-none transition-colors placeholder:text-espresso/70 focus:border-espresso sm:min-h-[52px]"
                    />
                    {errors.name && (
                      <p
                        id="newsletter-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-semibold leading-snug text-[#54190d]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="newsletter-email"
                      className="mb-1.5 block text-sm font-bold text-espresso/75 sm:mb-2"
                    >
                      Email address
                    </label>
                    <input
                      ref={emailRef}
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange('email')}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? 'newsletter-email-error' : undefined}
                      className="min-h-[48px] w-full border-b border-espresso/40 bg-transparent px-0 py-3 text-base text-espresso outline-none transition-colors placeholder:text-espresso/70 focus:border-espresso sm:min-h-[52px]"
                    />
                    {errors.email && (
                      <p
                        id="newsletter-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-semibold leading-snug text-[#54190d]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <MagneticButton strength={0.2}>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn btn-ink border-espresso bg-espresso text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso"
                    >
                      {submitting ? 'Adding you…' : 'Get my code'}
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </MagneticButton>
                  <p className="max-w-[240px] text-[11px] leading-[1.6] text-espresso/85">
                    Saved in this browser only. No emails sent.
                  </p>
                </div>
              </form>
            )}
          </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

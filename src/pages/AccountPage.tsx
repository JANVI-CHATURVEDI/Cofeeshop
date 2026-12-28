import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Heart,
  Info,
  KeyRound,
  LockKeyhole,
  LogOut,
  Mail,
  MapPin,
  Package,
  Pencil,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
} from 'lucide-react';
import type { Order } from '@/types/commerce';
import { PageIntro } from '@/components/layout/PageIntro';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { productById } from '@/data/products';
import { SAMPLE_EMAIL, makeSampleOrder } from '@/lib/orders';
import { cn, formatDate, formatINR, formatShortDate, initialsOf } from '@/lib/utils';
import { useSeo } from '@/hooks/useSeo';
import { useAuthStore } from '@/store/authStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { pushToast } from '@/store/toastStore';

type AuthMode = 'signin' | 'register' | 'forgot';

const MODE_COPY: Record<AuthMode, { tab: string; title: string; blurb: string; action: string }> = {
  signin: {
    tab: 'Sign in',
    title: 'Welcome back.',
    blurb: 'Pick up where you left off. Use any email you like — this demo keeps everything in your browser.',
    action: 'Sign in locally',
  },
  register: {
    tab: 'Create account',
    title: 'Pull up a chair.',
    blurb: 'A local profile remembers your name and shows your demo orders. No email is ever sent.',
    action: 'Create local account',
  },
  forgot: {
    tab: 'Forgot password',
    title: 'Happens to the best of us.',
    blurb: 'Enter your email and we will pretend to send a reset link. Nothing leaves this device.',
    action: 'Simulate reset email',
  },
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="field-error">
      {message}
    </p>
  );
}


/* Signed-out experience: local demo auth                              */


const signInSchema = z.object({
  email: z.email('Enter a valid email address, like name@example.com.'),
  password: z.string().min(6, 'Use at least 6 characters — any password works in this demo.'),
});

const registerSchema = z.object({
  name: z.string().min(2, 'Tell us what to call you (two letters or more).').max(50, 'That name is too long.'),
  email: z.email('Enter a valid email address, like name@example.com.'),
  password: z.string().min(6, 'Use at least 6 characters — do not reuse a real password.').max(72, 'Keep it under 72 characters.'),
  confirm: z.string().min(1, 'Type your password once more.'),
});

const forgotSchema = z.object({
  email: z.email('Enter a valid email address, like name@example.com.'),
});

type SignInValues = z.infer<typeof signInSchema>;
type RegisterValues = z.infer<typeof registerSchema>;
type ForgotValues = z.infer<typeof forgotSchema>;

function PasswordInput({
  id,
  autoComplete,
  placeholder,
  invalid,
  describedBy,
  registration,
}: {
  id: string;
  autoComplete: string;
  placeholder: string;
  invalid?: boolean;
  describedBy?: string;
  registration: UseFormRegisterReturn;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        {...registration}
        className="field pr-12"
      />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-muted transition-colors hover:text-fg"
      >
        {visible ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
      </button>
    </div>
  );
}

function SignInForm({ onSwitch }: { onSwitch: (mode: AuthMode) => void }) {
  const signIn = useAuthStore((state) => state.signIn);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: SignInValues) => {
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    signIn(values.email);
    const name = useAuthStore.getState().user?.name.split(' ')[0] ?? 'friend';
    pushToast(`Welcome back, ${name}`, {
      description: 'Signed in locally. No server was contacted and your password was not kept.',
      variant: 'success',
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="signin-email" className="field-label">
          Email address
        </label>
        <input
          id="signin-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'signin-email-error' : undefined}
          {...register('email')}
          className="field"
        />
        <FieldError id="signin-email-error" message={errors.email?.message} />
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="signin-password" className="field-label">
            Password
          </label>
          <button
            type="button"
            onClick={() => onSwitch('forgot')}
            className="mb-2 text-[11px] font-semibold text-muted underline decoration-line underline-offset-4 transition-colors hover:text-fg"
          >
            Forgot password?
          </button>
        </div>
        <PasswordInput
          id="signin-password"
          autoComplete="current-password"
          placeholder="Any 6+ characters"
          invalid={Boolean(errors.password)}
          describedBy={errors.password ? 'signin-password-error' : 'signin-password-hint'}
          registration={register('password')}
        />
        {errors.password ? (
          <FieldError id="signin-password-error" message={errors.password.message} />
        ) : (
          <p id="signin-password-hint" className="mt-1.5 text-[11px] leading-relaxed text-muted">
            This is a demo: any password of six characters or more is accepted and never stored.
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn btn-ink mt-7 w-full">
        {isSubmitting ? 'Opening your account…' : 'Sign in locally'}
        <ArrowRight size={15} aria-hidden="true" />
      </button>

      <p className="mt-4 text-center text-[12px] leading-relaxed text-muted">
        New here?{' '}
        <button
          type="button"
          onClick={() => onSwitch('register')}
          className="font-semibold text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
        >
          Create a local account
        </button>
      </p>

      <div className="mt-6 border border-dashed border-line bg-surface/60 p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Try the sample regular</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-fg/85">
          Sign in as <span className="font-semibold">{SAMPLE_EMAIL}</span> with any password to see a sample order
          in your history.
        </p>
      </div>
    </form>
  );
}

function RegisterForm({ onSwitch }: { onSwitch: (mode: AuthMode) => void }) {
  const registerAccount = useAuthStore((state) => state.register);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', password: '', confirm: '' },
  });

  const onSubmit = async (values: RegisterValues) => {
    if (values.password !== values.confirm) {
      setFormError('The two passwords do not match. Try typing them again.');
      return;
    }
    setFormError(null);
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    registerAccount(values.name, values.email);
    pushToast('Local account created', {
      description: 'Your name and email live in this browser only. No password was stored.',
      variant: 'success',
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {formError && (
        <p role="alert" className="mb-5 border border-[#b3402e]/50 bg-[#b3402e]/[0.06] px-4 py-3 text-sm text-[#9a3424] dark:text-[#f3a18f]">
          {formError}
        </p>
      )}
      <div>
        <label htmlFor="register-name" className="field-label">
          Your name
        </label>
        <input
          id="register-name"
          type="text"
          autoComplete="name"
          placeholder="Meera Krishnan"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'register-name-error' : undefined}
          {...register('name')}
          className="field"
        />
        <FieldError id="register-name-error" message={errors.name?.message} />
      </div>

      <div className="mt-5">
        <label htmlFor="register-email" className="field-label">
          Email address
        </label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'register-email-error' : undefined}
          {...register('email')}
          className="field"
        />
        <FieldError id="register-email-error" message={errors.email?.message} />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="register-password" className="field-label">
            Password
          </label>
          <PasswordInput
            id="register-password"
            autoComplete="new-password"
            placeholder="6+ characters"
            invalid={Boolean(errors.password)}
            describedBy={errors.password ? 'register-password-error' : 'register-password-hint'}
            registration={register('password')}
          />
          {errors.password ? (
            <FieldError id="register-password-error" message={errors.password.message} />
          ) : (
            <p id="register-password-hint" className="mt-1.5 text-[11px] leading-relaxed text-muted">
              Never stored, sent or checked. Use something you do not reuse.
            </p>
          )}
        </div>
        <div>
          <label htmlFor="register-confirm" className="field-label">
            Confirm password
          </label>
          <PasswordInput
            id="register-confirm"
            autoComplete="new-password"
            placeholder="Repeat password"
            invalid={Boolean(errors.confirm)}
            describedBy={errors.confirm ? 'register-confirm-error' : undefined}
            registration={register('confirm')}
          />
          <FieldError id="register-confirm-error" message={errors.confirm?.message} />
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className="btn btn-ink mt-7 w-full">
        {isSubmitting ? 'Creating local account…' : 'Create local account'}
        <ArrowRight size={15} aria-hidden="true" />
      </button>

      <p className="mt-4 text-center text-[12px] leading-relaxed text-muted">
        Already have a local profile?{' '}
        <button
          type="button"
          onClick={() => onSwitch('signin')}
          className="font-semibold text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
        >
          Sign in instead
        </button>
      </p>
    </form>
  );
}

function ForgotForm({ onSwitch }: { onSwitch: (mode: AuthMode) => void }) {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    mode: 'onTouched',
    defaultValues: { email: '' },
  });

  const onSubmit = async (values: ForgotValues) => {
    await new Promise((resolve) => window.setTimeout(resolve, 400));
    setSentTo(values.email.trim().toLowerCase());
  };

  if (sentTo) {
    return (
      <div role="status">
        <span className="flex h-12 w-12 items-center justify-center bg-accent text-accent-ink">
          <Mail size={20} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-serif text-[2rem] leading-[1.05]">Reset link “sent”.</h3>
        <p className="mt-3 text-sm leading-[1.75] text-muted">
          If this were a real storefront, a reset link would be on its way to{' '}
          <span className="font-semibold text-fg">{sentTo}</span>. In this frontend-only demo, no email is sent and
          no reset is needed — any password of six characters or more signs you in.
        </p>
        <div className="mt-6 border border-dashed border-line bg-surface/60 p-4 text-xs leading-relaxed text-muted">
          <span className="font-semibold text-fg">Why?</span> There are no accounts on a server, so there is nothing
          to recover. Passwords are never stored.
        </div>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button type="button" onClick={() => onSwitch('signin')} className="btn btn-ink flex-1">
            Back to sign in
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setSentTo(null)}
            className="btn btn-outline flex-1"
          >
            Use a different email
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="forgot-email" className="field-label">
          Email address
        </label>
        <input
          id="forgot-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'forgot-email-error' : 'forgot-email-hint'}
          {...register('email')}
          className="field"
        />
        {errors.email ? (
          <FieldError id="forgot-email-error" message={errors.email.message} />
        ) : (
          <p id="forgot-email-hint" className="mt-1.5 text-[11px] leading-relaxed text-muted">
            We will show what a reset confirmation would look like. Nothing is actually sent.
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn btn-ink mt-7 w-full">
        {isSubmitting ? 'Pretending to send…' : 'Simulate reset email'}
        <ArrowRight size={15} aria-hidden="true" />
      </button>

      <p className="mt-4 text-center text-[12px] leading-relaxed text-muted">
        Remembered it?{' '}
        <button
          type="button"
          onClick={() => onSwitch('signin')}
          className="font-semibold text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
        >
          Back to sign in
        </button>
      </p>
    </form>
  );
}

function AuthPanel() {
  const [mode, setMode] = useState<AuthMode>('signin');
  const copy = MODE_COPY[mode];

  return (
    <>
      <PageIntro
        eyebrow="Account · local demo"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Account' }]}
        title={
          <>
            Your corner of <em className="italic text-accent">the bar.</em>
          </>
        }
        description={
          <p>
            Keep your wishlist, profile and demo orders together. Accounts here are a frontend demonstration — a
            local profile stored in this browser, not a secure login.
          </p>
        }
      />

      <section aria-label="Account access" className="pb-24 pt-10 sm:pt-12 lg:pb-32 lg:pt-14">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-muted">How this works</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,4.4vw,3.8rem)]">
              A real welcome,
              <br />
              <em className="italic text-accent">a pretend account.</em>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-muted">
              There is no login server behind this page. Signing in creates a profile in local storage so you can
              try the account area, see order history and pick up a saved name at checkout.
            </p>

            <ul className="mt-8 divide-y divide-line border-y border-line">
              {[
                {
                  icon: ShieldCheck,
                  title: 'No password is ever kept',
                  body: 'The password field only checks length in your browser. Nothing is stored, sent or verified.',
                },
                {
                  icon: Package,
                  title: 'Demo orders, kept locally',
                  body: 'Orders placed in the demo checkout appear in your history on this device only.',
                },
                {
                  icon: Heart,
                  title: 'Wishlist stays yours',
                  body: 'Saved pieces live in this browser and follow you between visits — no sign-in required.',
                },
                {
                  icon: Info,
                  title: 'Not real authentication',
                  body: 'Anyone with access to this browser can open the account. Never use a real password.',
                },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-3.5 py-4.5">
                  <item.icon size={18} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-semibold leading-snug">{item.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-start gap-3 border-l-2 border-accent pl-4 text-[12px] leading-relaxed text-muted">
              <Info size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              <p>
                <span className="font-semibold text-fg">Frontend-only demo.</span> This is not secure
                authentication. Clearing site data removes your profile, wishlist and orders.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-line bg-surface">
              <div
                role="tablist"
                aria-label="Account options"
                className="grid grid-cols-3 border-b border-line"
              >
                {(['signin', 'register', 'forgot'] as AuthMode[]).map((item) => {
                  const active = mode === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      id={`auth-tab-${item}`}
                      aria-selected={active}
                      aria-controls="auth-panel"
                      onClick={() => setMode(item)}
                      className={cn(
                        'relative min-h-13 px-2 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.13em] transition-colors sm:text-[11.5px]',
                        active ? 'text-fg' : 'text-muted hover:text-fg',
                      )}
                    >
                      {MODE_COPY[item].tab}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-0 bottom-0 h-[2px] transition-colors',
                          active ? 'bg-accent' : 'bg-transparent',
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              <div
                id="auth-panel"
                role="tabpanel"
                aria-labelledby={`auth-tab-${mode}`}
                className="p-5 sm:p-8 lg:p-10"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-line-strong text-fg">
                  {mode === 'signin' ? (
                    <KeyRound size={19} strokeWidth={1.6} aria-hidden="true" />
                  ) : mode === 'register' ? (
                    <UserRound size={19} strokeWidth={1.6} aria-hidden="true" />
                  ) : (
                    <LockKeyhole size={19} strokeWidth={1.6} aria-hidden="true" />
                  )}
                </span>
                <h2 className="mt-4 font-serif text-[2.2rem] leading-[1.02] sm:text-[2.6rem]">
                  {mode === 'signin' ? (
                    <>
                      Welcome <em className="italic text-accent">back.</em>
                    </>
                  ) : mode === 'register' ? (
                    <>
                      Pull up <em className="italic text-accent">a chair.</em>
                    </>
                  ) : (
                    <>
                      Happens to the <em className="italic text-accent">best of us.</em>
                    </>
                  )}
                </h2>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-muted">{copy.blurb}</p>

                <div className="mt-7">
                  {mode === 'signin' && <SignInForm onSwitch={setMode} />}
                  {mode === 'register' && <RegisterForm onSwitch={setMode} />}
                  {mode === 'forgot' && <ForgotForm onSwitch={setMode} />}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


/* Signed-in dashboard                                                */


function OrderCard({ order, defaultOpen = false }: { order: Order; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const itemCount = order.lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <li className="border-b border-line">
      <article>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={`order-${order.id}`}
          className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-6 text-left sm:grid-cols-[150px_1fr_auto_auto] sm:gap-x-6"
        >
          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-muted">Order</p>
            <p className="mt-1 text-sm font-bold tracking-[0.04em]">{order.id}</p>
          </div>
          <div className="col-span-2 row-start-2 flex items-center gap-2.5 sm:col-span-1 sm:row-start-auto">
            <span className="flex -space-x-2" aria-hidden="true">
              {order.lines.slice(0, 3).map((line) => (
                <span key={line.key} className="block h-10 w-8 overflow-hidden border border-bg bg-surface2">
                  <ResponsiveImage name={line.image} alt="" sizes="36px" />
                </span>
              ))}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-fg/85">
                {order.lines[0]?.name ?? 'Sample order'}
                {order.lines.length > 1 ? ` + ${order.lines.length - 1} more` : ''}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                {formatShortDate(order.createdAt)} · {itemCount} {itemCount === 1 ? 'piece' : 'pieces'}
              </p>
            </div>
          </div>
          <div className="text-right sm:text-left">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-muted">Total</p>
            <p className="mt-1 text-sm font-semibold tabular-nums">{formatINR(order.total)}</p>
          </div>
          <span className="flex items-center gap-3 justify-self-end">
            {order.isSample ? (
              <span className="hidden border border-accent/60 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-accent md:inline-block">
                Sample
              </span>
            ) : (
              <span className="hidden border border-line-strong px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-muted md:inline-block">
                Demo
              </span>
            )}
            <span
              aria-hidden="true"
              className={cn(
                'flex h-10 w-10 items-center justify-center border border-line transition-all duration-300',
                open && 'rotate-180 border-fg bg-fg text-bg',
              )}
            >
              <ChevronDown size={16} />
            </span>
          </span>
        </button>

        {open && (
          <div id={`order-${order.id}`} className="pb-8">
            {order.isSample && (
              <p className="mb-5 flex items-start gap-2 border border-dashed border-accent/55 bg-accent/[0.05] px-4 py-3 text-xs leading-relaxed text-muted">
                <Info size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <span className="font-semibold text-fg">Sample order.</span> Included to show how order history
                  looks. It was never placed, charged or shipped.
                </span>
              </p>
            )}

            <ul className="divide-y divide-line border-y border-line">
              {order.lines.map((line) => {
                const lineProduct = productById(line.productId);
                const lineHref = lineProduct ? `/shop/${lineProduct.slug}` : '/shop';
                return (
                <li key={line.key} className="flex items-center gap-4 py-4">
                  <Link
                    to={lineHref}
                    aria-label={`View ${line.name}`}
                    className="block h-[72px] w-[58px] shrink-0 overflow-hidden bg-surface2"
                  >
                    <ResponsiveImage name={line.image} alt={line.name} sizes="60px" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-[1.3rem] leading-tight">
                      <Link to={lineHref} className="transition-colors hover:text-accent">
                        {line.name}
                      </Link>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{line.optionsLabel}</p>
                    <p className="mt-1 text-[11px] text-muted">
                      Qty {line.quantity} · {formatINR(line.unitPrice)} each
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold tabular-nums">
                    {formatINR(line.unitPrice * line.quantity)}
                  </p>
                </li>
                );
              })}
            </ul>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="space-y-3 text-xs leading-relaxed text-muted">
                <p className="flex items-start gap-2.5">
                  <MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="block font-semibold text-fg">
                      {order.customer.firstName} {order.customer.lastName}
                    </span>
                    {order.customer.address1}
                    {order.customer.address2 ? `, ${order.customer.address2}` : ''}, {order.customer.city},{' '}
                    {order.customer.state} {order.customer.pincode}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Truck size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="block font-semibold text-fg">{order.deliveryLabel}</span>
                    {order.eta}
                  </span>
                </p>
              </div>

              <dl className="space-y-2 border border-line bg-bg p-4 text-xs sm:p-5">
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
                <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3">
                  <dt className="font-serif text-[1.35rem] leading-none">Total</dt>
                  <dd className="font-serif text-[1.5rem] leading-none tabular-nums">{formatINR(order.total)}</dd>
                </div>
                <p className="border-t border-line pt-2.5 text-[10.5px] leading-relaxed text-muted">
                  {order.isSample ? 'Sample total' : 'Demo total'} · ₹0 charged. No payment was taken.
                </p>
              </dl>
            </div>
          </div>
        )}
      </article>
    </li>
  );
}

function ProfileCard() {
  const user = useAuthStore((state) => state.user);
  const updateName = useAuthStore((state) => state.updateName);
  const signOut = useAuthStore((state) => state.signOut);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [error, setError] = useState<string | null>(null);

  if (!user) return null;

  const saveName = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const clean = name.trim();
    if (clean.length < 2) {
      setError('Use at least two characters for your name.');
      return;
    }
    setError(null);
    updateName(clean);
    setEditing(false);
    pushToast('Profile updated', { description: 'Saved in this browser only.', variant: 'success' });
  };

  const cancelEdit = () => {
    setName(user.name);
    setError(null);
    setEditing(false);
  };

  const wishlistCount = useWishlistStore((state) => state.ids.length);

  return (
    <div className="border border-line bg-bg p-5 sm:p-7">
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center bg-espresso font-serif text-lg italic text-ivory"
        >
          {initialsOf(user.name) || 'SR'}
        </span>
        <div className="min-w-0">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-muted">Local profile</p>
          <h2 className="mt-1 truncate font-serif text-[1.8rem] leading-none">{user.name}</h2>
          <p className="mt-1.5 truncate text-xs text-muted">{user.email}</p>
        </div>
      </div>

      <dl className="mt-6 space-y-2.5 border-t border-line pt-5 text-xs">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Member since</dt>
          <dd className="font-medium">{formatDate(user.joinedAt)}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Account type</dt>
          <dd className="font-medium">Local demo profile</dd>
        </div>
      </dl>

      {editing ? (
        <form onSubmit={saveName} noValidate className="mt-5 border-t border-line pt-5">
          <label htmlFor="profile-name" className="field-label">
            Display name
          </label>
          <input
            id="profile-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'profile-name-error' : undefined}
            className="field"
            autoFocus
          />
          {error && (
            <p id="profile-name-error" role="alert" className="field-error">
              {error}
            </p>
          )}
          <div className="mt-3 flex gap-2.5">
            <button type="submit" className="btn btn-ink btn-sm flex-1">
              <Check size={14} aria-hidden="true" />
              Save name
            </button>
            <button type="button" onClick={cancelEdit} className="btn btn-outline btn-sm flex-1">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => {
            setName(user.name);
            setEditing(true);
          }}
          className="btn btn-outline btn-sm mt-5 w-full"
        >
          <Pencil size={13} aria-hidden="true" />
          Edit display name
        </button>
      )}

      <div className="mt-6 space-y-2 border-t border-line pt-5">
        <Link
          to="/wishlist"
          className="flex min-h-12 items-center justify-between gap-3 border border-line px-4 text-sm font-medium transition-colors hover:border-fg"
        >
          <span className="flex items-center gap-2.5">
            <Heart size={16} strokeWidth={1.7} aria-hidden="true" className="text-accent" />
            Wishlist
          </span>
          <span className="flex items-center gap-2 text-xs text-muted">
            {wishlistCount} {wishlistCount === 1 ? 'piece' : 'pieces'}
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </Link>
        <Link
          to="/help"
          className="flex min-h-12 items-center justify-between gap-3 border border-line px-4 text-sm font-medium transition-colors hover:border-fg"
        >
          <span className="flex items-center gap-2.5">
            <Info size={16} strokeWidth={1.7} aria-hidden="true" className="text-accent" />
            Help &amp; FAQ
          </span>
          <ArrowUpRight size={14} aria-hidden="true" className="text-muted" />
        </Link>
      </div>

      <button
        type="button"
        onClick={() => {
          signOut();
          pushToast('Signed out', {
            description: 'Your local profile stays on this device for next time.',
            variant: 'info',
          });
        }}
        className="mt-6 inline-flex min-h-11 items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.15em] text-muted transition-colors hover:text-fg"
      >
        <LogOut size={14} aria-hidden="true" />
        Sign out of this device
      </button>
    </div>
  );
}

function AccountDashboard() {
  const user = useAuthStore((state) => state.user);
  const orders = useAuthStore((state) => state.orders);
  const firstName = user?.name.split(' ')[0] ?? 'friend';

  const history = useMemo(() => {
    if (!user) return [];
    const mine = orders.filter((order) => order.customer.email.toLowerCase() === user.email.toLowerCase());
    const sample = user.email.toLowerCase() === SAMPLE_EMAIL ? [makeSampleOrder()] : [];
    const seen = new Set(mine.map((order) => order.id));
    return [...mine, ...sample.filter((order) => !seen.has(order.id))];
  }, [orders, user]);

  if (!user) return null;

  return (
    <>
      <PageIntro
        eyebrow="Account · local demo"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Account' }]}
        title={
          <>
            Welcome back, <em className="italic text-accent">{firstName}.</em>
          </>
        }
        description={
          <p>
            Your profile, wishlist and demo orders live in this browser. Nothing here is connected to a real
            account, payment system or delivery network.
          </p>
        }
      />

      <section aria-label="Account overview" className="pb-24 pt-10 sm:pt-12 lg:pb-32 lg:pt-14">
        <div className="wrap">
          <div className="mb-9 flex flex-col gap-3 border border-dashed border-accent/60 bg-accent/[0.06] p-4 text-sm leading-relaxed sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <p className="flex items-start gap-3">
              <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              <span>
                <span className="font-semibold">Insecure local demo account.</span> Stored unencrypted in this
                browser. No password is kept and no server knows you are signed in.
              </span>
            </p>
            <Link to="/help" className="link-line shrink-0">
              Read the demo notes
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            <div className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
                <div>
                  <p className="eyebrow text-muted">Order history</p>
                  <h2 className="mt-2 font-serif text-[2.2rem] leading-none sm:text-[2.6rem]">
                    Your <em className="italic text-accent">orders.</em>
                  </h2>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                  {String(history.length).padStart(2, '0')} {history.length === 1 ? 'order' : 'orders'}
                </span>
              </div>

              {history.length > 0 ? (
                <ul aria-label="Orders">
                  {history.map((order) => (
                    <OrderCard key={order.id} order={order} defaultOpen={order.id === history[0]?.id} />
                  ))}
                </ul>
              ) : (
                <div className="mt-8 flex flex-col items-center border border-line bg-surface/50 px-6 py-14 text-center">
                  <span className="flex h-16 w-16 items-center justify-center border border-line bg-bg text-muted">
                    <ShoppingBag size={25} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <p className="eyebrow mt-5 text-muted">No orders yet</p>
                  <h3 className="mt-3 font-serif text-[2rem] leading-[1.05]">
                    Your first bag is <em className="italic text-accent">waiting.</em>
                  </h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
                    Complete a sample checkout and it will appear here with its pieces, delivery details and demo
                    total. No payment is ever requested.
                  </p>
                  <Link to="/shop" className="btn btn-ink mt-6">
                    Explore the shop
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <p className="mt-4 text-[11px] text-muted">
                    Or sign in as {SAMPLE_EMAIL} to preview a sample order.
                  </p>
                </div>
              )}

              {history.length > 0 && (
                <p className="mt-6 text-xs leading-relaxed text-muted">
                  Orders placed while signed out are linked by email address. To see a newly placed order here, use
                  the same email at checkout as your profile.
                </p>
              )}
            </div>

            <aside className="lg:col-span-4" aria-label="Profile">
              <div className="lg:sticky lg:top-28">
                <ProfileCard />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default function AccountPage() {
  useSeo({
    title: 'Account',
    description:
      'Your local Sāra Coffee Roasters demo account: profile, wishlist and demo order history stored only in this browser. Frontend-only demonstration — not secure authentication.',
  });

  const user = useAuthStore((state) => state.user);
  return user ? <AccountDashboard /> : <AuthPanel />;
}

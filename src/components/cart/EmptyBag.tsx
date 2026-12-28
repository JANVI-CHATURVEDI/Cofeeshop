import { Link } from 'react-router-dom';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyBagProps {
  onNavigate?: () => void;
  compact?: boolean;
  className?: string;
}

export function EmptyBag({ onNavigate, compact = false, className }: EmptyBagProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center px-6 text-center', compact ? 'min-h-[420px] py-12' : 'py-20', className)}>
      <span className="flex h-20 w-20 items-center justify-center border border-line bg-surface text-muted">
        <ShoppingBag size={28} strokeWidth={1.3} aria-hidden="true" />
      </span>
      <p className="eyebrow mt-6 text-muted">Your bag is empty</p>
      <h2 className={cn('mt-3 font-serif leading-[0.98]', compact ? 'text-[2.2rem]' : 'text-[2.6rem] sm:text-[3.2rem]')}>
        Nothing to carry <em className="italic">yet.</em>
      </h2>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
        Start with a bag of single-estate coffee, a brew-bar favourite, or something warm from the bakery.
      </p>
      <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
        <Link to="/shop" onClick={onNavigate} className="btn btn-ink">
          Explore the shop
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link to="/shop?category=coffee" onClick={onNavigate} className="link-line">
          Shop coffee beans
        </Link>
      </div>
    </div>
  );
}

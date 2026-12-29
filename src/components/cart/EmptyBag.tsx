import { Doodle } from '@/components/ui/Doodle';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyBagProps {
  onNavigate?: () => void;
  compact?: boolean;
  className?: string;
}

export function EmptyBag({ onNavigate, compact = false, className }: EmptyBagProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center px-6 text-center', compact ? 'min-h-[420px] py-12' : 'empty-bag py-12 sm:py-16', className)}>
      <Doodle kind="cup" className="empty-sketch" />

      <h2 className={cn('mt-3 font-serif leading-[0.98]', compact ? 'text-[2.2rem]' : 'text-[2.6rem] sm:text-[3.2rem]')}>
        Your bag is empty
      </h2>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
        Fancy a bag of beans or a warm cardamom bun?
      </p>
      <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
        <Link to="/shop" onClick={onNavigate} className="btn btn-ink">
          Browse the shop
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link to="/shop?category=coffee" onClick={onNavigate} className="link-line">
          Shop coffee beans
        </Link>
      </div>
    </div>
  );
}

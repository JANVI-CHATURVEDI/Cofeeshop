import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  tone?: 'inherit' | 'ivory';
  compact?: boolean;
}

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="Sāra Coffee Roasters — home"
      className={cn('group inline-flex items-baseline gap-2.5 leading-none', className)}
    >
      <span className="font-serif text-[2rem] leading-[0.8] tracking-[0.055em] transition-opacity duration-300 group-hover:opacity-75">
        SĀRA
      </span>
      {!compact && (
        <span className="hidden text-[8.5px] font-bold uppercase leading-[1.45] tracking-[0.24em] opacity-70 sm:block">
          Coffee
          <br />
          Roasters
        </span>
      )}
    </Link>
  );
}

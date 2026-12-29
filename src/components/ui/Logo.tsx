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
      onClick={(event) => {
        if (window.location.pathname === '/' && !event.ctrlKey && !event.metaKey) {
          window.scrollTo({ top: 0 });
        }
      }}
      aria-label="Sāra Coffee Roasters — home"
      className={cn('group inline-flex items-baseline gap-2.5 leading-none', className)}
    >
      <span className="cafe-logo">Sāra{!compact && ' Coffee'}</span>
    </Link>
  );
}

import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Crumb {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  className?: string;
  tone?: 'default' | 'light';
}

export function Breadcrumbs({ items, className, tone = 'default' }: BreadcrumbsProps) {
  const light = tone === 'light';
  return (
    <nav aria-label="Breadcrumb" className={cn('min-w-0', className)}>
      <ol
        className={cn(
          'flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold uppercase tracking-[0.16em]',
          light ? 'text-ivory/55' : 'text-muted',
        )}
      >
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.to && !last ? (
                <Link
                  to={item.to}
                  className={cn('min-h-6 transition-colors', light ? 'hover:text-ivory' : 'hover:text-fg')}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={light ? 'text-ivory/85' : 'text-fg/80'}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronRight size={11} aria-hidden="true" className="opacity-50" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}

export function PageIntro({ eyebrow, title, description, crumbs, children, aside, className }: PageIntroProps) {
  return (
    <section className={cn('relative overflow-hidden border-b border-line bg-surface', className)}>
      <div aria-hidden="true" className="fine-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="wrap relative pb-12 pt-32 sm:pb-16 sm:pt-38 lg:pb-20 lg:pt-44">
        {crumbs && <Breadcrumbs items={crumbs} className="mb-7 sm:mb-9" />}
        <p className="eyebrow text-muted">{eyebrow}</p>
        <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="display text-[clamp(3rem,7.4vw,6.9rem)] lg:col-span-8">{title}</h1>
          {(description || aside) && (
            <div className="max-w-[430px] text-[15px] leading-[1.75] text-muted lg:col-span-4 lg:justify-self-end lg:pb-1.5">
              {description}
              {aside}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

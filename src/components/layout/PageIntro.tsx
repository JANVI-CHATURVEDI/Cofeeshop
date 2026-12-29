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
    <section className={cn('relative overflow-hidden border-b border-line bg-surface/65', className)}>
      <div className="wrap relative pb-12 pt-32 sm:pb-16 sm:pt-36 lg:pb-18 lg:pt-40">
        {crumbs && <Breadcrumbs items={crumbs} className="mb-8 sm:mb-10" />}
        <div className="flex flex-col gap-6 border-t border-line pt-7 sm:pt-8 lg:grid lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-accent">{eyebrow}</p>
            <h1 className="display mt-4 text-[clamp(2.9rem,6.8vw,6.2rem)]">{title}</h1>
          </div>
          {(description || aside) && (
            <div className="max-w-[410px] text-[14.5px] leading-[1.78] text-muted lg:col-span-4 lg:justify-self-end lg:pb-1">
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

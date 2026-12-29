import { Doodle } from '@/components/ui/Doodle';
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
          'flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium',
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
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  photo?: string;
  className?: string;
}

export function PageIntro({ eyebrow, title, description, crumbs, children, aside, photo, className }: PageIntroProps) {
  return (
    <section className={cn('page-intro border-b border-line', className)}>
      <div className="pt-[65px] lg:pt-[81px]">
        {photo ? (
          <div className="relative isolate flex min-h-[265px] items-end overflow-hidden bg-forest text-white md:min-h-[360px]">
            <img src={`/images/${photo}-1280.webp`} className="absolute inset-0 -z-20 h-full w-full object-cover" alt="" fetchPriority="high" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />
            <div className="wrap relative py-9 md:py-12">
              <Doodle kind="cup" className="page-cup" />
              <Doodle kind="heart" className="page-heart" />
              <h1 className="display text-[clamp(2.8rem,5.2vw,5.5rem)]">{title}</h1>
              <div className="mt-4 max-w-2xl text-base sm:text-lg">{description}{aside}</div>
            </div>
          </div>
        ) : (
          <div className="wrap py-9 text-center lg:py-12">
            {crumbs && <Breadcrumbs items={crumbs} className="sr-only focus-within:not-sr-only" />}
            {eyebrow && <p className="mb-3 text-sm text-muted">{eyebrow}</p>}
            <h1 className="display text-[clamp(2.6rem,4.2vw,4.2rem)]">{title}</h1>
            {(description || aside) && <div className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">{description}{aside}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

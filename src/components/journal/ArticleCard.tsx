import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { JournalArticle } from '@/types/commerce';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { formatShortDate, initialsOf } from '@/lib/utils';

interface JournalCardProps {
  article: JournalArticle;
}

export function JournalCard({ article }: JournalCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        to={`/journal/${article.slug}`}
        aria-label={`Read ${article.title}`}
        className="relative block aspect-[4/3] overflow-hidden bg-surface2"
      >
        <ResponsiveImage
          name={article.image}
          alt={article.imageAlt}
          sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 92vw"
          imgClassName="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
        <span className="absolute left-3.5 top-3.5 bg-bg/92 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-fg backdrop-blur-sm">
          {article.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-muted">
          <time dateTime={article.date}>{formatShortDate(article.date)}</time>
          <span className="info-dot" />
          <span>{article.readTime}</span>
        </div>
        <h3 className="mt-2.5 font-serif text-[1.75rem] leading-[1.04] sm:text-[1.95rem]">
          <Link to={`/journal/${article.slug}`} className="transition-colors duration-300 hover:text-accent">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.7] text-muted">{article.excerpt}</p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center bg-surface2 font-serif text-[11px] italic text-fg"
            >
              {initialsOf(article.author)}
            </span>
            <span className="truncate text-[11px] font-semibold text-fg/80">{article.author}</span>
          </div>
          <Link
            to={`/journal/${article.slug}`}
            aria-label={`Read ${article.title}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-line transition-colors group-hover:border-fg group-hover:bg-fg group-hover:text-bg"
          >
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

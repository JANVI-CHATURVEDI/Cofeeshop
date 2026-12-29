import { Link } from 'react-router-dom';
import type { JournalArticle } from '@/types/commerce';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { formatShortDate } from '@/lib/utils';

export function JournalCard({ article }: { article: JournalArticle }) {
  return (
    <article className="journal-card">
      <Link to={`/journal/${article.slug}`} className="group block" aria-label={`Read ${article.title}`}>
        <div className="aspect-[1.55] overflow-hidden rounded-md">
          <ResponsiveImage name={article.image} alt={article.imageAlt}
            sizes="(min-width: 768px) 32vw, 92vw"
            imgClassName="transition-transform duration-700 motion-safe:group-hover:scale-105" />
        </div>
        <div className="px-2 pb-3 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-muted">
            <span className="handwritten text-2xl text-accent">{article.category}</span>
            <time className="text-xs font-semibold" dateTime={article.date}>{formatShortDate(article.date)}</time>
          </div>
          <h3 className="mt-2 font-display text-[clamp(1.5rem,2vw,2rem)] font-bold leading-[1.1] tracking-tight group-hover:text-accent">
            {article.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">{article.excerpt}</p>
          <p className="mt-4 text-sm font-bold">{article.readTime} ↗</p>
        </div>
      </Link>
    </article>
  );
}

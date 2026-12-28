import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { journalArticles } from '@/data/journal';
import { formatShortDate } from '@/lib/utils';

/** Editorial preview of the three latest Journal stories. */
export function JournalPreview() {
  const [featured, ...rest] = journalArticles;
  const secondary = rest.slice(0, 2);

  return (
    <section aria-labelledby="journal-preview-heading" className="home-panel bg-bg">
      <div className="wrap flex flex-1 flex-col justify-center">
        <Reveal>
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-muted">The Sāra Journal</p>
            <Link to="/journal" className="link-line w-fit shrink-0">
              Read all stories
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <h2
            id="journal-preview-heading"
            className="display mt-3 text-[clamp(2.45rem,min(4.8vw,8.2svh),4.6rem)]"
          >
            Notes from the <em className="italic text-accent">roastery.</em>
          </h2>
        </Reveal>

        <div className="journal-grid mt-4 grid gap-5 sm:mt-6 sm:gap-7 lg:mt-5 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          <Reveal className="lg:col-span-7" y={24}>
            <article className="group">
              <Link
                to={`/journal/${featured.slug}`}
                aria-label={`Read ${featured.title}`}
                className="journal-feature-media relative block aspect-[2.1/1] overflow-hidden bg-surface2 sm:aspect-auto sm:h-[clamp(180px,28svh,420px)] lg:h-[clamp(220px,42svh,430px)]"
              >
                <ResponsiveImage
                  name={featured.image}
                  alt={featured.imageAlt}
                  sizes="(min-width: 1024px) 58vw, 92vw"
                  imgClassName="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 bg-bg/92 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.17em] text-fg backdrop-blur-sm sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[9.5px]">
                  {featured.category}
                </span>
              </Link>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-muted sm:mt-3.5 sm:text-[10px]">
                <time dateTime={featured.date}>{formatShortDate(featured.date)}</time>
                <span className="info-dot" />
                <span>{featured.readTime}</span>
              </div>
              <h3 className="mt-1.5 max-w-[640px] font-serif text-[clamp(1.6rem,min(3.2vw,5.2svh),2.9rem)] leading-[1.02]">
                <Link to={`/journal/${featured.slug}`} className="transition-colors duration-300 hover:text-accent">
                  {featured.title}
                </Link>
              </h3>
              <p className="journal-intro mt-2 line-clamp-2 max-w-[580px] text-[12.5px] leading-[1.65] text-muted sm:text-[14px] xl:text-[14.5px]">
                {featured.excerpt}
              </p>
              <Link to={`/journal/${featured.slug}`} className="link-line mt-3 sm:mt-4">
                Read the story
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </article>
          </Reveal>

          <div className="journal-secondary flex flex-col divide-y divide-line border-t border-line lg:col-span-5 lg:border-t-0">
            {secondary.map((article, index) => (
              <Reveal
                key={article.slug}
                delay={0.06 + index * 0.05}
                className="journal-secondary-item py-3 first:pt-0 last:pb-0 sm:py-4"
              >
                <article className="group grid grid-cols-[72px_1fr] items-start gap-3.5 sm:grid-cols-[104px_1fr] sm:gap-5 lg:grid-cols-[104px_1fr] xl:grid-cols-[136px_1fr]">
                  <Link
                    to={`/journal/${article.slug}`}
                    aria-label={`Read ${article.title}`}
                    className="relative block aspect-square overflow-hidden bg-surface2"
                    tabIndex={-1}
                  >
                    <ResponsiveImage
                      name={article.image}
                      alt={article.imageAlt}
                      sizes="(min-width: 640px) 140px, 72px"
                      imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
                    />
                  </Link>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[8.5px] font-bold uppercase tracking-[0.15em] text-muted sm:text-[9.5px] sm:tracking-[0.16em]">
                      <span className="text-accent">{article.category}</span>
                      <span className="info-dot" />
                      <time dateTime={article.date}>{formatShortDate(article.date)}</time>
                    </div>
                    <h3 className="mt-1.5 font-serif text-[1.2rem] leading-[1.06] sm:text-[1.6rem] lg:text-[1.3rem] xl:text-[1.55rem]">
                      <Link
                        to={`/journal/${article.slug}`}
                        className="transition-colors duration-300 hover:text-accent"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="journal-secondary-excerpt mt-1.5 hidden text-[12px] leading-[1.55] text-muted lg:line-clamp-2 xl:text-[12.5px]">
                      {article.excerpt}
                    </p>
                    <p className="journal-item-time mt-1.5 text-[8.5px] font-bold uppercase tracking-[0.15em] text-muted sm:mt-2 sm:text-[9.5px]">
                      {article.readTime}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={0.16} className="journal-promo pt-4">
              <div className="border border-line bg-surface/55 p-5 xl:p-6">
                <p className="eyebrow text-[10px] text-muted">Brew better, slowly</p>
                <p className="mt-2 font-serif text-[1.45rem] italic leading-[1.18] xl:text-[1.55rem]">
                  Seven stories on sourcing, roasting and the quiet craft of a good cup.
                </p>
                <Link to="/journal" className="link-line mt-3">
                  Open the Journal
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

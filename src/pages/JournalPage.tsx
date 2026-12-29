import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PageIntro } from '@/components/layout/PageIntro';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { JournalCard } from '@/components/journal/ArticleCard';
import { JOURNAL_CATEGORIES, journalArticles } from '@/data/journal';
import { cn, formatShortDate, initialsOf } from '@/lib/utils';
import { useSeo } from '@/hooks/useSeo';

type JournalCategory = (typeof JOURNAL_CATEGORIES)[number];

export default function JournalPage() {
  useSeo({
    title: 'The Journal',
    description:
      'Notes on brewing, roasting, origins and coffee culture from Sāra Coffee Roasters. Slow reads on pour-over recipes, resting coffee, Araku Valley and South Indian filter coffee.',
    image: '/images/pour-over-ritual-1280.webp',
  });

  const [category, setCategory] = useState<JournalCategory>('All');
  const reduce = useReducedMotion();

  const { featured, rest } = useMemo(() => {
    const filtered =
      category === 'All' ? journalArticles : journalArticles.filter((article) => article.category === category);
    if (category === 'All') {
      return { featured: filtered[0], rest: filtered.slice(1) };
    }
    return { featured: undefined, rest: filtered };
  }, [category]);

  return (
    <>
      <PageIntro
        eyebrow="The Sāra Journal"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Journal' }]}
        title={
          <>
            Notes on coffee, <em className="italic text-accent">written slowly.</em>
          </>
        }
        description={
          <>
            <p>
              Brewing guides, roasting notes, stories from the hills and small observations from the bar. Seven
              long reads for a quiet ten minutes.
            </p>
            <p className="mt-3 text-xs text-muted/85">
              All articles and contributor profiles are sample content for this fictional brand.
            </p>
          </>
        }
      />

      <section aria-label="Journal stories" className="pb-24 pt-12 sm:pt-14 lg:pb-32">
        <div className="wrap">
          <div
            className="no-scrollbar -mx-1 flex items-center gap-6 overflow-x-auto border-b border-line px-1 sm:gap-8"
            role="group"
            aria-label="Filter stories by category"
          >
            {JOURNAL_CATEGORIES.map((item) => {
              const count =
                item === 'All'
                  ? journalArticles.length
                  : journalArticles.filter((article) => article.category === item).length;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    'relative inline-flex shrink-0 items-baseline gap-2 pb-3 pt-2 text-[11px] font-bold uppercase tracking-[0.17em] whitespace-nowrap transition-colors',
                    category === item ? 'text-fg' : 'text-muted hover:text-fg',
                  )}
                >
                  {item}
                  <span className="text-[9px] tabular-nums opacity-55">{String(count).padStart(2, '0')}</span>
                  {category === item && (
                    <motion.span
                      layoutId="journal-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
            <span className="ml-auto hidden shrink-0 pl-4 text-[10px] font-bold uppercase tracking-[0.16em] text-muted md:block">
              {String(rest.length + (featured ? 1 : 0)).padStart(2, '0')}{' '}
              {rest.length + (featured ? 1 : 0) === 1 ? 'story' : 'stories'}
            </span>
          </div>

          <motion.div
            key={category}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {featured && (
              <div className="mt-10 lg:mt-12">
                <article className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                <Link
                  to={`/journal/${featured.slug}`}
                  aria-label={`Read ${featured.title}`}
                  className="group relative block aspect-[16/10] overflow-hidden bg-surface2 lg:col-span-7"
                >
                  <ResponsiveImage
                    name={featured.image}
                    alt={featured.imageAlt}
                    sizes="(min-width: 1024px) 60vw, 92vw"
                    priority
                    imgClassName="transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 bg-espresso px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.17em] text-ivory">
                    Featured story
                  </span>
                </Link>
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                    <span className="text-accent">{featured.category}</span>
                    <span className="info-dot" />
                    <time dateTime={featured.date}>{formatShortDate(featured.date)}</time>
                    <span className="info-dot" />
                    <span>{featured.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-[clamp(2.3rem,3.9vw,3.7rem)] leading-[0.99]">
                    <Link
                      to={`/journal/${featured.slug}`}
                      className="transition-colors duration-300 hover:text-accent"
                    >
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-lg text-[15px] leading-[1.8] text-muted">{featured.excerpt}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center bg-surface2 font-serif text-sm italic"
                    >
                      {initialsOf(featured.author)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-tight">{featured.author}</p>
                      <p className="mt-0.5 text-[11px] text-muted">{featured.authorRole}</p>
                    </div>
                  </div>
                  <Link to={`/journal/${featured.slug}`} className="btn btn-outline mt-7">
                    Read the story
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
                </article>
              </div>
            )}

            {rest.length > 0 && (
              <div className={featured ? 'mt-16 lg:mt-24' : 'mt-10 lg:mt-12'}>
                <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
                  <h2 className="font-serif text-[2rem] leading-none sm:text-[2.4rem]">
                    {category === 'All' ? (
                      <>
                        More from the <em className="italic text-accent">Journal</em>
                      </>
                    ) : (
                      <>
                        <em className="italic text-accent">{category}</em> stories
                      </>
                    )}
                  </h2>
                  <span className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-muted sm:block">
                    {String(rest.length).padStart(2, '0')} {rest.length === 1 ? 'story' : 'stories'}
                  </span>
                </div>
                <div className="mt-9 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
                  {rest.map((article, index) => (
                    <Reveal key={article.slug} delay={(index % 3) * 0.06} y={24}>
                      <JournalCard article={article} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow text-muted">Put the reading into practice</p>
              <p className="mt-2 font-serif text-[1.8rem] leading-tight sm:text-[2.1rem]">
                Find a coffee worth <em className="italic text-accent">paying attention to.</em>
              </p>
            </div>
            <Link to="/shop?category=coffee" className="btn btn-ink shrink-0">
              Shop the coffee
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, Link2, Mail } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/PageIntro';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { JournalCard } from '@/components/journal/ArticleCard';
import { journalArticles, journalBySlug } from '@/data/journal';
import { formatDate, initialsOf, slugify } from '@/lib/utils';
import { useSeo } from '@/hooks/useSeo';
import { pushToast } from '@/store/toastStore';

const headingId = (heading: string) => `section-${slugify(heading)}`;

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? journalBySlug(slug) : undefined;
  const { scrollYProgress } = useScroll();
  const [copied, setCopied] = useState(false);

  useSeo({
    title: article ? article.title : 'Story not found',
    description: article?.excerpt ?? 'The story you were looking for could not be found.',
    image: article ? `/images/${article.image}-1280.webp` : undefined,
    type: 'article',
  });

  const related = useMemo(() => {
    if (!article) return [];
    const others = journalArticles.filter((item) => item.slug !== article.slug);
    return [...others]
      .sort((a, b) => {
        const scoreA = (a.category === article.category ? 0 : 1);
        const scoreB = (b.category === article.category ? 0 : 1);
        return scoreA - scoreB || b.date.localeCompare(a.date);
      })
      .slice(0, 3);
  }, [article]);

  if (!article) {
    return <Navigate to="/404" replace />;
  }

  const toc = article.sections.filter((section) => section.heading);
  const shortTitle = article.title.length > 44 ? `${article.title.slice(0, 44).trimEnd()}…` : article.title;
  const mailHref = `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(
    `I thought you might enjoy this story from the Sāra Journal: ${typeof window !== 'undefined' ? window.location.href : ''}`,
  )}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      pushToast('Story link copied', { description: 'Share a slow read with someone.', variant: 'success' });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      pushToast('Could not copy automatically', {
        description: 'Copy the address from your browser bar instead.',
        variant: 'info',
      });
    }
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />

      <div className="border-b border-line bg-surface">
        <div className="wrap pb-14 pt-28 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Journal', to: '/journal' },
              { label: shortTitle },
            ]}
          />

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-bold uppercase tracking-[0.17em] text-muted">
            <span className="border border-line-strong px-2.5 py-1 text-fg">{article.category}</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span className="info-dot" />
            <span>{article.readTime}</span>
          </div>

          <h1 className="display mt-5 max-w-[1040px] text-[clamp(2.6rem,6vw,5.5rem)]">{article.title}</h1>
          <p className="mt-6 max-w-[720px] font-serif text-[1.4rem] italic leading-[1.35] text-fg/72 sm:text-[1.65rem]">
            {article.excerpt}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center bg-bg font-serif text-sm italic text-fg"
            >
              {initialsOf(article.author)}
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">{article.author}</p>
              <p className="mt-0.5 text-[11px] text-muted">{article.authorRole}</p>
            </div>
          </div>
        </div>
      </div>

      <article>
        <div className="wrap pt-8 sm:pt-10">
          <figure>
            <div className="relative aspect-[16/10] max-h-[720px] w-full overflow-hidden bg-surface2 sm:aspect-[16/8.5]">
              <ResponsiveImage
                name={article.image}
                alt={article.imageAlt}
                sizes="(min-width: 1440px) 1312px, 92vw"
                priority
              />
            </div>
            <figcaption className="mt-2.5 text-[10.5px] leading-relaxed text-muted">
              {article.imageAlt}. Styled sample photograph via our licensed stock library.
            </figcaption>
          </figure>
        </div>

        <div className="wrap grid gap-10 pb-16 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-16">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 space-y-8">
              {toc.length > 0 && (
                <nav aria-label="In this story">
                  <p className="eyebrow text-muted">In this story</p>
                  <ol className="mt-4 space-y-3 border-l border-line">
                    {toc.map((section, index) => (
                      <li key={section.heading} className="pl-4">
                        <a
                          href={`#${headingId(section.heading!)}`}
                          className="group flex items-baseline gap-2.5 text-[13px] leading-snug text-muted transition-colors hover:text-fg"
                        >
                          <span className="text-[9px] font-bold tabular-nums tracking-[0.12em] opacity-60">
                            0{index + 1}
                          </span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div>
                <p className="eyebrow text-muted">Share this story</p>
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={copyLink}
                    className="flex min-h-11 items-center gap-2.5 border border-line px-3.5 text-left text-xs font-semibold text-fg transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                  >
                    {copied ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}
                    {copied ? 'Link copied' : 'Copy link'}
                  </button>
                  <a
                    href={mailHref}
                    className="flex min-h-11 items-center gap-2.5 border border-line px-3.5 text-xs font-semibold text-fg transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                  >
                    <Mail size={15} aria-hidden="true" />
                    Share by email
                  </a>
                </div>
              </div>
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-8 lg:col-start-5">
            {article.sections.map((section, sectionIndex) => (
              <section
                key={section.heading ?? `intro-${sectionIndex}`}
                aria-labelledby={section.heading ? headingId(section.heading) : undefined}
                className={sectionIndex === 0 ? '' : 'mt-11 sm:mt-12'}
              >
                {section.heading && (
                  <h2
                    id={headingId(section.heading)}
                    className="mb-5 font-serif text-[2rem] leading-[1.08] sm:text-[2.5rem]"
                  >
                    {section.heading}
                  </h2>
                )}

                <div className="space-y-5">
                  {(section.paragraphs ?? []).map((paragraph, paragraphIndex) => (
                    <p
                      key={`${sectionIndex}-${paragraphIndex}`}
                      className={
                        sectionIndex === 0 && paragraphIndex === 0
                          ? 'text-[17px] leading-[1.85] text-fg/85 first-letter:float-left first-letter:mr-3 first-letter:mt-[0.08em] first-letter:font-serif first-letter:text-[4.6rem] first-letter:leading-[0.72] first-letter:text-accent sm:text-[18px]'
                          : 'text-[16.5px] leading-[1.9] text-fg/80 sm:text-[17.5px]'
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.list && section.list.length > 0 && (
                  <ul className="mt-6 space-y-2.5 border-l border-accent pl-5">
                    {section.list.map((item) => (
                      <li key={item} className="text-[16px] leading-[1.75] text-fg/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.quote && (
                  <blockquote className="my-10 border-l-2 border-accent pl-6 sm:my-12 sm:pl-8">
                    <p className="font-serif text-[1.75rem] italic leading-[1.3] text-fg sm:text-[2.25rem]">
                      “{section.quote}”
                    </p>
                  </blockquote>
                )}
              </section>
            ))}

            {article.takeaways && article.takeaways.length > 0 && (
              <aside aria-label="Key takeaways" className="mt-12 border border-line bg-surface p-6 sm:p-8">
                <p className="eyebrow text-muted">Take it with you</p>
                <h2 className="mt-3 font-serif text-[1.9rem] leading-none">
                  The short <em className="italic text-accent">version.</em>
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {article.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex items-start gap-3 text-[15px] leading-[1.65] text-fg/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-accent text-accent-ink">
                        <Check size={11} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            <div className="mt-12 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center bg-surface2 font-serif text-base italic"
                >
                  {initialsOf(article.author)}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Written by</p>
                  <p className="mt-0.5 text-sm font-semibold leading-tight">{article.author}</p>
                  <p className="mt-0.5 text-[11px] text-muted">{article.authorRole}</p>
                </div>
              </div>
              <Link to="/journal" className="link-line w-fit">
                <ArrowLeft size={13} aria-hidden="true" />
                Back to the Journal
              </Link>
            </div>
            <p className="mt-5 text-[11px] leading-relaxed text-muted">
              This story, its author and any figures or places described are sample content for Sāra Coffee Roasters,
              a fictional brand and portfolio concept.
            </p>
          </div>
        </div>
      </article>

      <section aria-labelledby="related-stories-heading" className="border-t border-line bg-surface py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div>
              <p className="eyebrow text-muted">Keep reading</p>
              <h2 id="related-stories-heading" className="display mt-4 text-[clamp(2.4rem,4.4vw,4rem)]">
                More from the <em className="italic text-accent">Journal.</em>
              </h2>
            </div>
            <Link to="/journal" className="link-line w-fit shrink-0">
              All stories
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="mt-9 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06} y={24}>
                <JournalCard article={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

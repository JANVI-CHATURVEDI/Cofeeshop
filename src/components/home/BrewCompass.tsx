import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { useDragScroll } from '@/hooks/useDragScroll';
import { brewMethods } from '@/data/content';
import { productBySlug } from '@/data/products';
import { formatINR } from '@/lib/utils';

/** Interactive brew guide: pick a method, get a tested starting recipe. */
export function BrewCompass() {
  const [activeId, setActiveId] = useState(brewMethods[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { ref: tabListRef, dragProps: tabDragProps } = useDragScroll<HTMLDivElement>();
  const reduce = useReducedMotion();
  const active = brewMethods.find((method) => method.id === activeId) ?? brewMethods[0];
  const recommended = productBySlug(active.recommendedSlug);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % brewMethods.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + brewMethods.length) % brewMethods.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = brewMethods.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const next = brewMethods[nextIndex];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <section
      id="brew-compass"
      aria-labelledby="brew-compass-heading"
      className="home-panel overflow-hidden border-y border-line bg-surface"
    >
      <div className="wrap relative flex flex-1 flex-col justify-center">
        <Reveal className="flex flex-col gap-2.5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="min-w-0">
            <p className="eyebrow text-muted">The brew compass</p>
            <h2
              id="brew-compass-heading"
              className="brew-heading display mt-3 text-[clamp(2.25rem,min(4.7vw,8.2svh),4.5rem)]"
            >
              Find your morning method.
            </h2>
          </div>
          <p className="hidden max-w-[330px] shrink-0 text-[12.5px] leading-[1.65] text-muted sm:line-clamp-2 sm:text-sm lg:pb-1 lg:text-right">
            Four ways we brew at home and at the bar. Choose a method for a dependable starting recipe.
          </p>
        </Reveal>

        <Reveal delay={0.05} y={22}>
          <div className="brew-panel mt-6 grid overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_20px_60px_rgba(24,16,11,0.06)] lg:grid-cols-12">
            <div
              ref={tabListRef}
              {...tabDragProps}
              role="tablist"
              aria-label="Brew methods"
              aria-orientation="vertical"
              className="drag-scroll no-scrollbar flex overflow-x-auto border-b border-line outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent lg:col-span-3 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r xl:col-span-4"
            >
              {brewMethods.map((method, index) => {
                const selected = method.id === activeId;
                return (
                  <button
                    key={method.id}
                    ref={(node) => {
                      tabRefs.current[method.id] = node;
                    }}
                    id={`brew-tab-${method.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="brew-tabpanel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(method.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={`group relative flex min-w-[124px] shrink-0 flex-col items-start gap-0.5 border-r border-line px-4 py-2 text-left transition-colors last:border-r-0 sm:min-w-[168px] sm:px-5 sm:py-3 lg:min-w-0 lg:flex-1 lg:justify-center lg:border-b lg:border-r-0 lg:px-5 lg:py-3 xl:px-8 xl:py-4 ${
                      selected ? 'bg-bg' : 'bg-surface/40 hover:bg-bg/60'
                    } ${index === brewMethods.length - 1 ? 'lg:border-b-0' : ''}`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="brew-active-rail"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 top-0 hidden w-[3px] bg-accent lg:block"
                      />
                    )}
                    {selected && (
                      <motion.span
                        layoutId="brew-active-bottom"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[2px] w-full bg-accent lg:hidden"
                      />
                    )}
                    <span className="flex w-full items-baseline justify-between gap-3">
                      <span className="text-[8.5px] font-bold tracking-[0.2em] text-muted sm:text-[9.5px]">
                        0{index + 1}
                      </span>
                      {selected && (
                        <span className="hidden text-[9px] font-bold uppercase tracking-[0.17em] text-accent xl:inline">
                          Now viewing
                        </span>
                      )}
                    </span>
                    <span
                      className={`mt-0.5 font-serif text-[1.25rem] leading-[1.05] transition-colors sm:text-[1.6rem] lg:text-[1.5rem] xl:text-[1.95rem] ${
                        selected ? 'italic text-fg' : 'text-fg/62 group-hover:text-fg'
                      }`}
                    >
                      {method.label}
                    </span>
                  </button>
                );
              })}
              <div className="hidden flex-1 items-end p-5 lg:flex xl:p-8">
                <p className="text-[11.5px] leading-relaxed text-muted">
                  Recipes are starting points, not rules. Taste, adjust one variable, and brew again.
                </p>
              </div>
            </div>

            <div
              id="brew-tabpanel"
              role="tabpanel"
              aria-labelledby={`brew-tab-${active.id}`}
              className="lg:col-span-9 xl:col-span-8"
            >
              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="brew-panel-inner grid gap-3 p-3.5 sm:gap-5 sm:p-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-6 lg:p-6 xl:gap-8 xl:p-8"
              >
                <div className="min-w-0">
                  <div className="flex items-end justify-between gap-x-4">
                    <div className="min-w-0">
                      <p className="eyebrow text-[9.5px] text-accent sm:text-[10.5px]">
                        Method · {active.label}
                      </p>
                      <p className="brew-tagline mt-1.5 font-serif text-[1.3rem] italic leading-[1.15] text-fg sm:text-[1.55rem] lg:text-[1.3rem] xl:text-[1.85rem]">
                        {active.tagline}
                      </p>
                    </div>
                    <div className="shrink-0 whitespace-nowrap text-right">
                      <p className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-muted sm:text-[9px] sm:tracking-[0.19em]">
                        Ratio
                      </p>
                      <p className="font-serif text-[1.6rem] leading-none tabular-nums sm:text-[1.85rem]">
                        {active.ratio}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-2.5 grid grid-cols-4 gap-x-2 border-y border-line py-2 sm:mt-4 sm:gap-x-4 sm:py-3.5">
                    {[
                      { label: 'Coffee', value: active.coffee },
                      { label: 'Water', value: active.water },
                      { label: 'Time', value: active.time },
                      { label: 'Water temp', value: active.temp },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <dt className="whitespace-nowrap text-[7.5px] font-bold uppercase tracking-[0.1em] text-muted sm:text-[9px] sm:tracking-[0.17em]">
                          {stat.label}
                        </dt>
                        <dd className="mt-1 font-serif text-[1.08rem] leading-none sm:mt-1.5 sm:text-[1.35rem] xl:text-[1.5rem]">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="brew-grind mt-2.5 text-[10.5px] text-muted sm:mt-3 sm:text-xs">
                    <span className="font-bold uppercase tracking-[0.15em] text-fg">Grind</span>
                    <span className="mx-2 text-line-strong">/</span>
                    {active.grind}
                  </p>

                  <ol className="brew-steps mt-2.5 space-y-1.5 sm:mt-4 sm:space-y-2.5">
                    {active.steps.map((step, index) => (
                      <li key={step} className="flex gap-2.5 sm:gap-3">
                        <span className="mt-[1px] flex h-5 w-5 shrink-0 items-center justify-center border border-line-strong text-[9px] font-bold tabular-nums sm:h-6 sm:w-6 sm:text-[10px]">
                          {index + 1}
                        </span>
                        <p className="text-[12px] leading-[1.5] text-fg/85 sm:text-[13px] xl:text-[13.5px]">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                {recommended && (
                  <aside className="brew-aside flex flex-col border-t border-line pt-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0 xl:pl-8">
                    <p className="eyebrow text-[9px] text-muted sm:text-[10px]">Brew it with</p>
                    <div className="mt-2.5 flex items-center gap-3 sm:gap-4 lg:flex-1 lg:flex-col lg:items-stretch lg:gap-0">
                      <Link
                        to={`/shop/${recommended.slug}`}
                        className="group block w-14 shrink-0 overflow-hidden bg-surface2 sm:w-16 lg:w-full"
                      >
                        <div className="brew-aside-media relative aspect-square overflow-hidden lg:aspect-[4/3]">
                          <ResponsiveImage
                            name={recommended.images[0].name}
                            alt={recommended.images[0].alt}
                            sizes="(min-width: 1280px) 230px, (min-width: 1024px) 160px, 64px"
                            className="media-zoom"
                          />
                        </div>
                      </Link>
                      <div className="min-w-0 flex-1 lg:flex lg:flex-col">
                        <h3 className="font-serif text-[1.25rem] leading-[1.05] sm:text-[1.45rem] xl:mt-4 xl:text-[1.65rem]">
                          <Link to={`/shop/${recommended.slug}`} className="transition-colors hover:text-accent">
                            {recommended.name}
                          </Link>
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-[10.5px] leading-[1.5] text-muted sm:text-[11.5px] lg:line-clamp-2 xl:mt-1.5 xl:text-xs">
                          {recommended.tagline}
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-3 lg:hidden">
                          <span className="text-[12.5px] font-semibold tabular-nums sm:text-[13.5px]">
                            {formatINR(recommended.price)}
                          </span>
                          <Link to={`/shop/${recommended.slug}`} className="link-line text-[9.5px]">
                            View coffee
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="mt-auto hidden pt-3 lg:block">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold tabular-nums">{formatINR(recommended.price)}</span>
                            <Link to={`/shop/${recommended.slug}`} className="link-line">
                              View coffee
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </Link>
                          </div>
                          <Link to={`/shop/${recommended.slug}`} className="btn btn-outline btn-sm mt-3 w-full">
                            Get the recipe &amp; beans
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </aside>
                )}
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

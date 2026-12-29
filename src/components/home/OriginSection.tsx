import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { sourcingRegions } from '@/data/content';

const REGION_IMAGES = [
  { name: 'origin-cherries', alt: 'A hand picking ripe red coffee cherries on a shade-grown estate' },
  { name: 'origin-sack', alt: 'A burlap sack of green coffee beans ready for the roastery' },
  { name: 'araku-natural', alt: 'Ripe red coffee cherries gathered in a woven sack in Araku Valley' },
  { name: 'wayanad-peaberry', alt: 'Dark-roasted Wayanad peaberry beans on a slate surface' },
];

/** Interactive sourcing map preview for the story page. */
export function OriginSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const reduce = useReducedMotion();
  const region = sourcingRegions[activeIndex];
  const image = REGION_IMAGES[activeIndex];

  return (
    <section aria-labelledby="origin-heading" className="home-panel">
      <div className="wrap flex flex-1 flex-col justify-center">
        <div className="origin-panel grid overflow-hidden rounded-[24px] bg-espresso text-ivory shadow-[0_24px_70px_rgba(18,11,7,0.14)] lg:min-h-[min(70svh,620px)] lg:grid-cols-2">
          <Reveal
            className="origin-media relative h-[clamp(164px,22svh,210px)] sm:h-[clamp(220px,28svh,320px)] lg:h-auto"
            y={18}
          >
            <div className="absolute inset-0 bg-cocoa">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={image.name}
                  initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <ResponsiveImage name={image.name} alt={image.alt} sizes="(min-width: 1024px) 50vw, 92vw" />
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(19,11,7,0.4)_0%,transparent_30%,rgba(19,11,7,0.86)_100%)]"
              />
            </div>

            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 sm:p-6 lg:p-7">
              <span className="inline-flex items-center gap-1.5 border border-ivory/25 bg-espresso/35 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[9.5px] sm:tracking-[0.18em]">
                <MapPin size={11} aria-hidden="true" />
                Four sourcing regions
              </span>
              <span className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-ivory/60 sm:text-[9.5px]">
                0{activeIndex + 1} / 04
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-7 lg:p-8 xl:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={region.name}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-clay sm:text-[10px] sm:tracking-[0.2em]">
                    {region.state} · {region.altitude}
                  </p>
                  <p className="mt-1 font-serif text-[1.9rem] leading-[0.95] sm:mt-2 sm:text-[2.8rem] lg:text-[2.5rem] xl:text-[3.2rem]">
                    {region.name}
                  </p>
                  <p className="origin-media-body mt-1.5 line-clamp-2 max-w-md text-[11px] leading-[1.55] text-ivory/72 sm:mt-3 sm:line-clamp-none sm:text-[13.5px] sm:leading-relaxed">
                    {region.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>

          <div className="flex flex-col p-4 sm:p-7 lg:p-6 xl:p-[clamp(1.25rem,3.4svh,2.25rem)]">
            <Reveal>
              <p className="eyebrow text-[10px] text-clay">From the hills</p>
              <h2
                id="origin-heading"
                className="display mt-2.5 text-[clamp(2.15rem,min(3.9vw,5.8svh),3.9rem)] text-ivory"
              >
                Coffee with a <em className="italic text-clay">postcode.</em>
              </h2>
              <p className="origin-intro mt-2.5 line-clamp-3 max-w-md text-[12px] leading-[1.6] text-ivory/68 sm:mt-3.5 sm:line-clamp-none sm:text-[14px] xl:text-[14.5px] xl:leading-[1.7]">
                We work with twelve smallholder families across four southern Indian states. Each lot is tasted in
                the hills with the people who grew it, then again on the cupping table in Bengaluru. Choose a region
                to meet the cup.
              </p>
            </Reveal>

            <Reveal delay={0.06} className="mt-3 sm:mt-4">
              <div
                role="tablist"
                aria-label="Sourcing regions"
                aria-orientation="vertical"
                className="origin-tabs border-y border-ivory/14"
              >
                {sourcingRegions.map((item, index) => {
                  const selected = index === activeIndex;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIndex(index)}
                      className="group flex w-full items-center justify-between gap-4 border-b border-ivory/14 py-2.5 text-left last:border-b-0 sm:py-3 lg:py-2.5"
                    >
                      <span className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                        <span className="text-[8.5px] font-bold tracking-[0.17em] text-ivory/35 sm:text-[9.5px]">
                          0{index + 1}
                        </span>
                        <span
                          className={`truncate font-serif text-[1.3rem] leading-none transition-colors sm:text-[1.7rem] lg:text-[1.35rem] xl:text-[1.75rem] ${
                            selected ? 'italic text-clay' : 'text-ivory/72 group-hover:text-ivory'
                          }`}
                        >
                          {item.name}
                        </span>
                      </span>
                      <span className="hidden shrink-0 text-[9px] uppercase tracking-[0.14em] text-ivory/42 sm:block xl:text-[10px]">
                        {item.process}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-3 sm:mt-4">
              <p className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-ivory/42 sm:text-[9.5px]">
                In the cup
              </p>
              <p className="mt-1 font-serif text-[1.15rem] italic leading-tight text-ivory/90 sm:mt-1.5 sm:text-[1.35rem]">
                {region.notes}
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-auto pt-3 sm:pt-4">
              <Link to="/story" className="btn btn-outline-light btn-sm w-fit">
                How we source
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

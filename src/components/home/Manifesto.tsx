import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { Counter } from '@/components/ui/Counter';
import { Marquee } from '@/components/ui/Marquee';
import { brandStats, marqueePrinciples } from '@/data/content';

export function Manifesto() {
  const imageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section aria-labelledby="manifesto-heading" className="home-panel overflow-hidden bg-bg pb-0">
      <div className="wrap flex flex-1 flex-col justify-center pb-3.5 sm:pb-4">
        <div className="grid gap-x-10 gap-y-2.5 sm:gap-y-4 lg:grid-cols-12 lg:items-center lg:gap-x-12 xl:gap-x-20">
          {/* Heading and lead */}
          <Reveal className="lg:col-span-7 lg:col-start-6 lg:row-start-1" y={22}>
            <p className="eyebrow text-muted">The Sāra idea</p>
            <h2
              id="manifesto-heading"
              className="manifesto-heading display mt-3 text-[clamp(2.25rem,min(5.2vw,8.4svh),5.2rem)]"
            >
              The essence of coffee,
              <br />
              <em className="italic text-accent">nothing else.</em>
            </h2>
            <p className="mt-3 max-w-[610px] text-[14.5px] font-light leading-[1.5] text-fg sm:mt-4 sm:text-[19px] lg:text-[clamp(1.05rem,1.8svh,1.35rem)]">
              Sāra means essence. We took it as a brief: find the few things that make a cup worth waking up for, and
              do them properly.
            </p>
          </Reveal>

          {/* Photograph */}
          <Reveal
            className="manifesto-image-col lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center"
            y={26}
          >
            <div ref={imageRef} className="relative">
              <div className="manifesto-image relative h-[clamp(110px,17svh,196px)] overflow-hidden bg-surface2 sm:h-[clamp(190px,26svh,300px)] lg:h-[clamp(360px,57svh,580px)]">
                <motion.div className="absolute -inset-y-[6%] inset-x-0" style={reduce ? undefined : { y }}>
                  <ResponsiveImage
                    name="pour-over-ritual"
                    alt="Coffee being poured in slow circles through a glass pour-over brewer"
                    sizes="(min-width: 1024px) 42vw, 92vw"
                    imgClassName="object-cover"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/5 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-ivory sm:p-5 lg:p-6">
                  <p className="max-w-[250px] text-[10.5px] leading-[1.55] text-ivory/85 sm:max-w-[230px] sm:text-[11.5px] lg:max-w-[220px] lg:text-xs">
                    The 7 a.m. pour-over at the Church Street bar. Fifteen grams, two hundred and fifty grams, no
                    phone in sight.
                  </p>
                  <ArrowDownRight
                    size={22}
                    strokeWidth={1.2}
                    aria-hidden="true"
                    className="hidden shrink-0 text-ivory/70 sm:block"
                  />
                </div>
              </div>

              <div className="absolute -right-2 -top-4 hidden border border-line bg-bg px-3.5 py-2.5 sm:block lg:-right-5 lg:-top-6 lg:px-4 lg:py-3">
                <p className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-muted lg:text-[9px]">
                  Roasted to order
                </p>
                <p className="mt-1 font-serif text-[1.25rem] italic leading-none lg:text-[1.45rem]">
                  Small batch, always.
                </p>
              </div>

              <p className="manifesto-caption mt-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted sm:text-[10.5px] lg:mt-3">
                Brew bar, Church Street
              </p>
            </div>
          </Reveal>

          {/* Story, quote and numbers */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2">
            <Reveal delay={0.05}>
              <p className="short-viewport-hide text-[12px] leading-[1.55] text-muted sm:hidden">
                We buy fewer lots, know each grower by name and roast in small batches on Tuesdays and Fridays. The
                rest is simple: a brew bar where nobody is rushed, a kitchen that bakes to sit beside a cup, and no
                theatre. Just very good coffee.
              </p>
              <div className="manifesto-body hidden gap-5 text-[13.5px] leading-[1.68] text-muted sm:grid sm:grid-cols-2 lg:text-[clamp(0.82rem,1.42svh,0.93rem)]">
                <p>
                  So we buy fewer lots. We know each grower, each hill and each harvest by name. We roast in small
                  batches on Tuesdays and Fridays, rest the coffee until it is ready, and stamp the date on every bag
                  so you never have to guess.
                </p>
                <p>
                  The rest is simple: a brew bar where nobody is rushed, a kitchen that bakes to sit beside a cup, and
                  tools quiet enough to disappear into your morning. No theatre. Just very good coffee.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.09}>
              <blockquote className="mt-2.5 flex gap-3 border-l border-accent pl-4 sm:mt-4 sm:gap-4 sm:pl-5 lg:mt-4 lg:pl-6">
                <div>
                  <p className="manifesto-quote font-serif text-[1.08rem] italic leading-[1.24] text-fg sm:text-[1.45rem] lg:text-[clamp(1.25rem,2.5svh,1.72rem)]">
                    “A recipe is not there to make every cup identical. It is there to give you a place to stand while
                    you pay attention.”
                  </p>
                  <footer className="mt-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-muted sm:mt-2 sm:text-[10px] sm:tracking-[0.17em]">
                    The Sāra Journal · Brewing notes
                  </footer>
                </div>
              </blockquote>
            </Reveal>

            <Reveal delay={0.13}>
              <dl className="manifesto-stats mt-2.5 grid grid-cols-4 gap-x-3 border-t border-line pt-2.5 sm:mt-4 sm:gap-x-5 sm:pt-4 lg:mt-4 lg:pt-4">
                {brandStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-serif text-[1.65rem] leading-none tracking-[-0.02em] sm:text-[2.2rem] lg:text-[clamp(2rem,4.6svh,2.75rem)]">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </dd>
                    <p className="mt-1.5 text-[8.5px] leading-[1.4] text-muted sm:mt-2 sm:text-[10.5px] lg:text-[11px] lg:leading-[1.5]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
              <div className="mt-2.5 flex items-center sm:mt-4">
                <Link to="/story" className="link-line w-fit">
                  Read our story
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <Marquee
        items={marqueePrinciples}
        className="border-t border-espresso/15 bg-caramel py-3.5 text-espresso"
        itemClassName="text-[10.5px] font-bold uppercase tracking-[0.22em] sm:text-[11.5px]"
      />
    </section>
  );
}

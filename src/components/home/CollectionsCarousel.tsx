import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/motion/TiltCard';
import { TextMaskReveal } from '@/components/motion/TextMaskReveal';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';
import { products } from '@/data/products';

/** Modern editorial 4-up showcase with tactile 3D tilt cards and warm sheen. */
export function CollectionsCarousel() {
  return (
    <section aria-labelledby="collections-heading" className="home-panel bg-bg">
      <div className="wrap">
        <div className="flex flex-col gap-4 pb-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[640px]">
            <Reveal>
              <p className="eyebrow text-accent">The shop</p>
            </Reveal>
            <TextMaskReveal delay={0.04} className="mt-3">
              <h2
                id="collections-heading"
                className="display text-[clamp(2.35rem,4.6vw,4rem)] leading-[0.98]"
              >
                Choose your morning ritual.
              </h2>
            </TextMaskReveal>
          </div>
          <Link
            to="/shop"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 border-b border-fg/35 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-fg transition-colors hover:border-fg hover:text-accent lg:mb-1"
          >
            View full catalogue
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-6">
          {CATEGORY_ORDER.map((category, index) => {
            const meta = CATEGORY_META[category];
            const count = products.filter((product) => product.category === category).length;
            return (
              <Reveal key={category} delay={index * 0.06} y={20}>
                <TiltCard maxTilt={4}>
                  <Link to={`/shop?category=${category}`} className="group flex h-full flex-col">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface">
                      <ResponsiveImage
                        name={meta.image}
                        alt={meta.imageAlt}
                        sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 24vw, (min-width: 640px) 48vw, 92vw"
                        imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(16,10,6,0.72)_100%)]"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-ivory">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ivory/78">
                            {count} {count === 1 ? 'item' : 'items'}
                          </p>
                          <h3 className="mt-1 font-serif text-[2rem] leading-none">{meta.label}</h3>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory/95 text-espresso transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105">
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';

export function CollectionsCarousel() {
  return (
    <section aria-labelledby="collections-heading" className="wrap py-12 lg:py-16">
      <div className="mb-7 flex items-end justify-between gap-3">
        <h2 id="collections-heading" className="text-[clamp(2rem,4vw,4rem)]">
          The shop
        </h2>
        <Link to="/shop" className="link-line mb-1 shrink-0">
          Shop all <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 lg:grid-cols-4">
        {CATEGORY_ORDER.map((category, index) => {
          const meta = CATEGORY_META[category];
          return (
            <Reveal key={category} delay={index * 0.05}>
              <Link to={`/shop?category=${category}`} className="group block">
                <div className="media-zoom relative aspect-[5/6] overflow-hidden bg-surface">
                  <ResponsiveImage name={meta.image} alt={meta.imageAlt} sizes="(min-width: 1024px) 24vw, 48vw" />
                </div>
                <h3 className="flex items-center justify-between border-b border-line-strong py-4 text-[clamp(1rem,1.6vw,1.45rem)] group-hover:text-accent">
                  {meta.label} <ArrowUpRight size={17} />
                </h3>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

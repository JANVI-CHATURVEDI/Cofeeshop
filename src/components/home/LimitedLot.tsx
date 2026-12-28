import { Link } from 'react-router-dom';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { StarRating } from '@/components/ui/StarRating';
import { limitedProduct } from '@/data/products';
import { formatINR } from '@/lib/utils';
import { useAddToBag } from '@/hooks/useCommerceActions';

const lotFacts = [
  { label: 'Process', value: '72-hour anaerobic natural' },
  { label: 'Origin', value: 'Baba Budangiri, 1,400 m' },
  { label: 'Roast', value: 'Light, rested 12 days' },
  { label: 'This season', value: '240 numbered bags' },
];

/** Editorial spotlight for the limited winter micro-lot. */
export function LimitedLot() {
  const addToBag = useAddToBag();

  return (
    <section
      aria-labelledby="limited-heading"
      className="home-panel isolate overflow-hidden bg-[#130b07] text-ivory"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-4 select-none font-serif text-[26vw] italic leading-none text-ivory/[0.035]"
      >
        Winter
      </div>

      <div className="wrap relative z-10 flex flex-1 flex-col justify-center">
        <div className="limited-grid grid items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <Reveal className="limited-image-col lg:col-span-6" y={26}>
            <div className="relative mx-auto w-full lg:mx-0 lg:max-w-[500px]">
              <div className="limited-image relative h-[clamp(136px,21svh,226px)] overflow-hidden bg-cocoa lg:h-[clamp(360px,55svh,560px)] lg:w-[86%]">
                <ResponsiveImage
                  name="winter-bloom"
                  alt="A layer of pale, light-roasted Winter Bloom coffee beans"
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  imgClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#130b07]/75 via-transparent to-transparent lg:from-[#130b07]/20"
                />
              </div>

              <div className="absolute bottom-3 right-0 w-[27%] border-[5px] border-[#130b07] bg-cocoa sm:bottom-4 sm:w-[25%] lg:-bottom-7 lg:w-[42%] lg:border-[7px]">
                <div className="relative aspect-square overflow-hidden">
                  <ResponsiveImage
                    name="origin-cherries"
                    alt="Hand picking ripe red coffee cherries in Baba Budangiri"
                    sizes="(min-width: 1024px) 18vw, 32vw"
                  />
                </div>
              </div>

              <div className="absolute left-3 top-3 flex h-16 w-16 -rotate-6 flex-col items-center justify-center rounded-full border border-ivory/35 bg-espresso/80 text-center backdrop-blur-sm sm:left-5 sm:top-5 sm:h-24 sm:w-24 lg:left-6 lg:top-6 lg:h-[104px] lg:w-[104px]">
                <span className="text-[7px] font-bold uppercase tracking-[0.2em] text-ivory/60 sm:text-[8px] lg:text-[8.5px]">
                  Lot 01
                </span>
                <span className="mt-0.5 font-serif text-[1.15rem] italic leading-none text-clay sm:mt-1 sm:text-[1.65rem] lg:text-[1.7rem]">
                  Winter
                </span>
                <span className="mt-0.5 text-[7px] font-bold uppercase tracking-[0.2em] text-ivory/60 sm:mt-1 sm:text-[8px] lg:text-[8.5px]">
                  2026
                </span>
              </div>

              <p className="mt-11 hidden max-w-[280px] text-[10.5px] leading-relaxed text-ivory/45 lg:block">
                Left: the 2026 micro-lot. Inset: harvest at first light in Baba Budangiri.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-[9.5px] text-clay sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-clay" aria-hidden="true" />
                Limited harvest · 240 numbered bags
              </p>
              <h2
                id="limited-heading"
                className="limited-heading display mt-2.5 text-[clamp(2.6rem,11vw,4rem)] leading-[0.9] text-ivory lg:mt-4 lg:text-[clamp(3.5rem,min(6.6vw,10svh),6.2rem)]"
              >
                Winter <em className="italic text-clay">Bloom.</em>
              </h2>
              <p className="mt-2 font-serif text-[1.2rem] italic leading-[1.25] text-ivory/85 sm:mt-3 sm:text-[1.55rem] lg:text-[clamp(1.45rem,3svh,1.9rem)]">
                White peach, candied rose, cacao nib.
              </p>
              <p className="limited-intro mt-2.5 line-clamp-4 max-w-[520px] text-[12.5px] leading-[1.62] text-ivory/68 sm:mt-3 sm:line-clamp-none sm:text-[14px] lg:mt-4 lg:text-[14.5px] lg:leading-[1.72]">
                A 72-hour anaerobic natural from a smallholder lot at 1,400 metres. Cherries rest in sealed tanks with
                wild rose petals, then dry slowly under shade. Floral and juicy up front, clean and dry at the finish.
                <span className="short-viewport-hide"> When the lot is gone, it is gone until next winter.</span>
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <dl className="limited-facts mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-ivory/15 py-3 sm:mt-4 sm:gap-x-6 sm:gap-y-4 sm:py-4 lg:mt-5 lg:py-5">
                {lotFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[8.5px] font-bold uppercase tracking-[0.17em] text-ivory/42 sm:text-[9px] sm:tracking-[0.19em]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-serif text-[1.08rem] leading-[1.15] text-ivory sm:mt-1.5 sm:text-[1.22rem] lg:text-[1.3rem]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:mt-5 sm:gap-x-5">
                <button
                  type="button"
                  onClick={() => addToBag(limitedProduct.id)}
                  className="btn btn-caramel px-4 sm:px-[1.45rem]"
                >
                  <ShoppingBag size={15} aria-hidden="true" />
                  Add 250 g · {formatINR(limitedProduct.price)}
                </button>
                <Link to={`/shop/${limitedProduct.slug}`} className="link-line text-ivory">
                  Meet the lot
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className="limited-rating mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10.5px] text-ivory/55 sm:mt-4 sm:gap-x-4 sm:text-xs">
                <StarRating rating={limitedProduct.rating} showValue className="text-ivory" />
                <span>{limitedProduct.reviews.length} sample reviews</span>
                <span className="info-dot hidden sm:inline-block" />
                <span>{limitedProduct.stockMessage}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

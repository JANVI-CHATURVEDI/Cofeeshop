import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { TextMaskReveal } from '@/components/motion/TextMaskReveal';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { limitedProduct } from '@/data/products';
import { formatINR } from '@/lib/utils';
import { useAddToBag } from '@/hooks/useCommerceActions';

const lotFacts = [
  { label: 'Process', value: '72-hour anaerobic natural' },
  { label: 'Origin', value: 'Baba Budangiri, 1,400 m' },
  { label: 'Roast', value: 'Light, rested 12 days' },
  { label: 'Release', value: '240 numbered bags' },
];

/** Sculptural rounded dark feature band with cursor-tracking warm amber spotlight. */
export function LimitedLot() {
  const addToBag = useAddToBag();
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 25, y: 20, active: false });

  return (
    <section aria-labelledby="limited-heading" className="bg-bg py-8 sm:py-12 lg:py-16">
      <div className="wrap">
        <div
          ref={cardRef}
          onPointerMove={(event) => {
            if (event.pointerType !== 'mouse' || !cardRef.current) return;
            const rect = cardRef.current.getBoundingClientRect();
            setSpot({
              x: ((event.clientX - rect.left) / rect.width) * 100,
              y: ((event.clientY - rect.top) / rect.height) * 100,
              active: true,
            });
          }}
          onPointerLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
          className="relative overflow-hidden rounded-[24px] bg-[#130b07] px-6 py-12 text-ivory sm:px-10 sm:py-16 lg:px-14 lg:py-20"
        >
          {/* Ambient warm copper glow + interactive cursor spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(640px circle at ${spot.x}% ${spot.y}%, rgba(192,122,67,${spot.active ? 0.24 : 0.14}), transparent 65%)`,
            }}
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6" y={20}>
              <ParallaxFrame offset={6} className="relative aspect-[4/3] rounded-2xl bg-cocoa lg:aspect-[5/4]">
                <ResponsiveImage
                  name="winter-bloom"
                  alt="Pale, light-roasted Winter Bloom specialty coffee beans"
                  sizes="(min-width: 1024px) 44vw, 92vw"
                  imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.035]"
                />
              </ParallaxFrame>
              <span className="mt-3 inline-block rounded-full border border-ivory/20 bg-ivory/5 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e4b88d]">
                Limited Harvest · 2026
              </span>
            </Reveal>

            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow text-[#e4b88d]">Lot 01 · Single Estate</p>
              </Reveal>
              <TextMaskReveal delay={0.05} className="mt-3">
                <h2
                  id="limited-heading"
                  className="display text-[clamp(2.8rem,5.8vw,5.2rem)] leading-[0.94] text-ivory"
                >
                  Winter Bloom.
                </h2>
              </TextMaskReveal>
              <Reveal delay={0.08}>
                <p className="mt-3 font-serif text-[1.45rem] italic leading-snug text-ivory/82 sm:text-[1.7rem]">
                  White peach, candied rose, cacao nib.
                </p>
                <p className="mt-4 max-w-[490px] text-[15px] leading-[1.78] text-ivory/72">
                  A 72-hour anaerobic natural from a smallholder lot at 1,400 metres. Cherries rest in sealed tanks
                  with wild rose petals, then dry slowly under shade. When the lot is gone, it is gone until next
                  winter.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-ivory/15 py-5">
                  {lotFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-ivory/48">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 font-serif text-[1.22rem] leading-tight text-ivory">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <MagneticButton strength={0.2}>
                    <button
                      type="button"
                      onClick={() => addToBag(limitedProduct.id)}
                      className="btn btn-caramel px-6 py-3.5"
                    >
                      <ShoppingBag size={15} aria-hidden="true" />
                      Add 250 g · {formatINR(limitedProduct.price)}
                    </button>
                  </MagneticButton>
                  <Link
                    to={`/shop/${limitedProduct.slug}`}
                    className="inline-flex items-center gap-1.5 border-b border-ivory/45 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory hover:text-[#e4b88d]"
                  >
                    Explore the lot
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

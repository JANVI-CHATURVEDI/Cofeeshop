import { Doodle } from '@/components/ui/Doodle';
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

export function LimitedLot() {
  const addToBag = useAddToBag();

  return (
    <section aria-labelledby="limited-heading" className="bg-forest text-ivory">
      <div className="wrap">
        <div className="py-14 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6" y={20}>
              <div className="relative">
              <ParallaxFrame offset={6} className="bloom-print relative aspect-[4/3] bg-cocoa lg:aspect-[5/4]">
                <ResponsiveImage
                  name="winter-bloom"
                  alt="Pale, light-roasted Winter Bloom specialty coffee beans"
                  sizes="(min-width: 1024px) 44vw, 92vw"
                  imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.035]"
                />
              </ParallaxFrame>
              <Doodle kind="cherries" className="bloom-cherries" />
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <Reveal>
                <p className="handwritten text-3xl text-[#ffd6ad]">Limited release</p>
              </Reveal>
              <TextMaskReveal delay={0.05} className="mt-3">
                <h2
                  id="limited-heading"
                  className="display text-[clamp(2.8rem,5.8vw,5.2rem)] leading-[0.94] text-ivory"
                >
                  Winter Bloom
                </h2>
              </TextMaskReveal>
              <Reveal delay={0.08}>
                <p className="mt-4 text-lg leading-snug text-clay">
                  White peach, candied rose and cacao nib
                </p>
                <p className="mt-4 max-w-[490px] text-[15px] leading-[1.78] text-ivory/72">
                  The growers seal the cherries in tanks with wild rose petals for three days, then dry them in the shade.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-ivory/15 py-5">
                  {lotFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-sm font-semibold text-ivory/75">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 font-serif text-[1.22rem] leading-tight text-ivory">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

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
                  className="inline-flex items-center gap-1.5 border-b border-ivory/45 pb-1 text-sm font-bold text-ivory transition-colors hover:border-ivory hover:text-[#ffd6ad]"
                >
                  View coffee
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { Counter } from '@/components/ui/Counter';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { TextMaskReveal } from '@/components/motion/TextMaskReveal';
import { KineticMarquee } from '@/components/motion/KineticMarquee';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { brandStats, marqueePrinciples } from '@/data/content';

/** High-contrast stats bar + kinetic marquee + parallax editorial story spread. */
export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-heading" className="bg-bg">
      {/* Crisp alabaster metrics band — open air, bold numbers, zero clutter */}
      <div className="border-b border-line bg-bg py-12 sm:py-16 lg:py-20">
        <div className="wrap">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
            {brandStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-sans text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.04em] text-fg tabular-nums">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
                <p className="mx-auto mt-3 max-w-[200px] text-[13px] leading-relaxed text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Seamless kinetic editorial ribbon */}
      <KineticMarquee
        items={marqueePrinciples}
        speedSeconds={34}
        className="border-b border-line bg-surface/65 text-fg/80"
      />

      {/* Warm editorial story spread with scroll-linked parallax photography */}
      <div className="py-16 sm:py-24 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6" y={20}>
            <ParallaxFrame offset={7} className="aspect-[4/3] rounded-2xl bg-surface lg:aspect-[5/4]">
              <ResponsiveImage
                name="pour-over-ritual"
                alt="Slow pour-over coffee extraction at the Church Street brew bar"
                sizes="(min-width: 1024px) 46vw, 92vw"
                imgClassName="object-cover"
              />
            </ParallaxFrame>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-accent">Our philosophy</p>
            </Reveal>
            <TextMaskReveal delay={0.05} className="mt-4">
              <h2
                id="manifesto-heading"
                className="display text-[clamp(2.5rem,4.8vw,4.3rem)] leading-[0.98] text-fg"
              >
                The essence of coffee, nothing else.
              </h2>
            </TextMaskReveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[520px] text-[16px] leading-[1.82] text-muted">
                Sāra means essence. We buy fewer lots, know each grower by name, and drum-roast in small 15 kg batches
                every Tuesday and Friday. Every bag carries its roast date so you never have to guess.
              </p>
              <blockquote className="mt-7 border-l-2 border-accent pl-5 font-serif text-[1.4rem] italic leading-[1.35] text-fg/88 sm:text-[1.6rem]">
                “A recipe is not there to make every cup identical. It is there to give you a place to stand while you
                pay attention.”
              </blockquote>
              <div className="mt-8">
                <MagneticButton strength={0.18}>
                  <Link to="/story" className="btn btn-ink px-7 py-3.5">
                    Read our story
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

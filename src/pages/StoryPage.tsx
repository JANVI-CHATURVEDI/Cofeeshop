import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowUpRight,
  Coins,
  Leaf,
  Package,
  Sprout,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/PageIntro';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { Counter } from '@/components/ui/Counter';
import { Seal } from '@/components/ui/Seal';
import {
  brandStats,
  sourcingRegions,
  storyTimeline,
  valuePillars,
  type ValuePillar,
} from '@/data/content';
import { useSeo } from '@/hooks/useSeo';

const VALUE_ICONS: Record<ValuePillar['icon'], typeof Coins> = {
  coins: Coins,
  package: Package,
  sprout: Sprout,
  leaf: Leaf,
};

export default function StoryPage() {
  useSeo({
    title: 'Our Story',
    description:
      'Sāra Coffee Roasters began at a Bengaluru farmers’ market in 2019. Read our fictional story: small batches, direct sourcing from four southern Indian hills, and a slower way of roasting.',
    image: '/images/team-baristas-1280.webp',
  });

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="story-heading" className="relative overflow-hidden bg-[#140c08] text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-[440px] w-[440px] rounded-full bg-caramel/10 blur-[120px]"
        />
        <div className="wrap relative grid gap-12 pb-16 pt-32 sm:pt-40 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-24 lg:pt-44">
          <div className="lg:col-span-7">
            <Breadcrumbs
              tone="light"
              items={[{ label: 'Home', to: '/' }, { label: 'Our Story' }]}
            />
            <p className="eyebrow mt-8 text-clay">
              <span className="h-1.5 w-1.5 rounded-full bg-clay" aria-hidden="true" />
              Our story · Bengaluru · Since 2019
            </p>
            <h1 id="story-heading" className="display mt-5 text-[clamp(3.2rem,7.6vw,7.2rem)] text-ivory">
              Slow by design,
              <br />
              <em className="italic text-clay">not by accident.</em>
            </h1>
            <p className="mt-7 max-w-[520px] text-[16px] leading-[1.8] text-ivory/70 sm:text-[17px]">
              We are a small team of roasters, baristas and bakers who believe a good cup is less a product than a
              practice. This is how Sāra came to be — a fictional story built around a very real affection for
              Indian coffee.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[10px] font-bold uppercase tracking-[0.18em] text-ivory/55">
              <span className="inline-flex items-center gap-7">
                <span>12 partner growers</span>
                <span className="info-dot" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-7">
                <span>4 southern states</span>
                <span className="info-dot" aria-hidden="true" />
              </span>
              <span>1 small drum roaster</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal y={30}>
              <figure className="relative mx-auto max-w-[460px] lg:ml-auto lg:mr-0">
                <div className="relative aspect-[4/5] overflow-hidden bg-cocoa">
                  <ResponsiveImage
                    name="team-baristas"
                    alt="Two baristas laughing together behind a bright coffee bar"
                    sizes="(min-width: 1024px) 38vw, 92vw"
                    priority
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 pr-12 text-[11px] leading-relaxed text-ivory/80 sm:pb-6 sm:pl-36 sm:pr-6">
                    Before service at the Church Street bar. Styled sample image — our team is fictional.
                  </figcaption>
                </div>
                <div className="absolute -bottom-9 -left-4 hidden h-[138px] w-[138px] items-center justify-center rounded-full border border-ivory/18 bg-[#140c08] sm:flex lg:-left-12">
                  <Seal tone="ivory" className="h-[116px] w-[116px]" />
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section aria-label="Sāra in numbers" className="border-b border-line bg-surface">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4">
          {brandStats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-7 sm:py-9 ${index > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${
                index % 2 === 1 ? 'border-l border-line pl-5 sm:pl-7 lg:pl-8' : ''
              } ${index >= 2 ? 'border-t border-line lg:border-t-0' : ''}`}
            >
              <p className="font-serif text-[2.8rem] leading-none tracking-[-0.02em] sm:text-[3.4rem]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 max-w-[190px] text-xs leading-relaxed text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="wrap pb-5">
          <p className="text-[10px] leading-relaxed text-muted">Illustrative sample figures for a fictional brand.</p>
        </div>
      </section>

      {/* Timeline */}
      <section aria-labelledby="timeline-heading" className="py-20 sm:py-24 lg:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow text-muted">How it began</p>
                <h2 id="timeline-heading" className="display mt-4 text-[clamp(2.7rem,5.2vw,4.7rem)]">
                  A folding table,
                  <br />
                  <em className="italic text-accent">a long idea.</em>
                </h2>
                <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-muted">
                  Sāra did not start with a business plan. It started with a borrowed grinder, a folding table at a
                  Sunday market and a stubborn feeling that Indian coffee deserved to be talked about the way people
                  talk about wine.
                </p>
                <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-muted">
                  Six years on, the table has become a roastery and a six-seat brew bar. The feeling has not changed.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-9 hidden lg:block">
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface2">
                    <ResponsiveImage
                      name="roaster-cooling"
                      alt="Freshly roasted coffee beans turning in the cooling tray of a drum roaster"
                      sizes="(min-width: 1024px) 38vw, 92vw"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
                    <span>The 15 kg drum, Tuesdays &amp; Fridays</span>
                    <span className="shrink-0">Sample scene</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-line">
              {storyTimeline.map((entry, index) => (
                <Reveal key={entry.year} delay={index * 0.04} y={22} amount={0.12}>
                  <li className="grid gap-3 border-b border-line py-8 first:pt-7 sm:grid-cols-[116px_1fr] sm:gap-8 sm:py-10">
                    <div>
                      <p className="font-serif text-[2.2rem] leading-none text-accent sm:text-[2.5rem]">{entry.year}</p>
                      <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
                        Chapter 0{index + 1}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-serif text-[1.8rem] leading-[1.1] sm:text-[2.1rem]">{entry.title}</h3>
                      <p className="mt-3 max-w-[560px] text-[15px] leading-[1.8] text-muted">{entry.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <div className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              <ArrowDownRight size={14} aria-hidden="true" />
              And the next chapter is still being poured.
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="border-y border-line bg-surface py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-[720px]">
              <p className="eyebrow text-muted">What we hold to</p>
              <h2 id="values-heading" className="display mt-4 text-[clamp(2.7rem,5.4vw,4.9rem)]">
                Four things we will <em className="italic text-accent">not rush.</em>
              </h2>
            </div>
            <p className="max-w-[310px] text-sm leading-relaxed text-muted lg:pb-1.5">
              These are the working principles behind every bag, cup and pastry. They are sample commitments for a
              fictional roastery — written down so we can be held to them.
            </p>
          </Reveal>

          <div className="mt-10 grid border-l border-t border-line sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {valuePillars.map((pillar, index) => {
              const Icon = VALUE_ICONS[pillar.icon];
              return (
                <Reveal key={pillar.title} delay={index * 0.06} y={22} className="h-full">
                  <article className="flex h-full flex-col border-b border-r border-line bg-surface p-6 transition-colors duration-500 hover:bg-bg sm:p-7 lg:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center border border-line-strong text-fg">
                        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="font-serif text-[1.4rem] italic text-muted">0{index + 1}</span>
                    </div>
                    <h3 className="mt-12 font-serif text-[1.85rem] leading-[1.05] lg:mt-16">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-[1.75] text-muted">{pillar.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sourcing */}
      <section aria-labelledby="sourcing-heading" className="py-20 sm:py-24 lg:py-32">
        <div className="wrap">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-[720px]">
              <p className="eyebrow text-muted">Where the coffee comes from</p>
              <h2 id="sourcing-heading" className="display mt-4 text-[clamp(2.7rem,5.4vw,4.9rem)]">
                Four hills, <em className="italic text-accent">twelve families.</em>
              </h2>
            </div>
            <p className="max-w-[320px] text-sm leading-relaxed text-muted lg:pb-1.5">
              We buy small lots directly wherever we can, taste every harvest before it ships, and pay above the
              local market for cherry that meets our standards.
            </p>
          </Reveal>

          <div className="mt-10 grid border-l border-t border-line md:grid-cols-2 lg:mt-12">
            {sourcingRegions.map((region, index) => (
              <Reveal key={region.name} delay={index * 0.05} y={22} className="h-full">
                <article className="group flex h-full flex-col border-b border-r border-line p-6 transition-colors duration-500 hover:bg-surface sm:p-8 lg:p-10">
                  <div className="flex items-center justify-between gap-4 text-[9.5px] font-bold uppercase tracking-[0.18em] text-muted">
                    <span>0{index + 1} · {region.state}</span>
                    <span>{region.altitude}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-[2.3rem] leading-[0.98] sm:text-[2.7rem]">
                    {region.name}
                  </h3>
                  <p className="mt-4 max-w-[470px] text-[15px] leading-[1.8] text-muted">{region.body}</p>
                  <div className="mt-auto pt-8">
                    <p className="font-serif text-[1.35rem] italic leading-tight text-fg">{region.notes}</p>
                    <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4 text-[10px] font-bold uppercase tracking-[0.15em] text-muted">
                      <span>{region.process}</span>
                      <span className="inline-flex items-center gap-1.5 text-fg">
                        Traceable lot
                        <ArrowUpRight size={13} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[10.5px] leading-relaxed text-muted">
            Sourcing regions, farmers and lot details are sample content created for this fictional brand.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="visit-heading" className="relative isolate overflow-hidden bg-espresso py-24 text-ivory sm:py-28 lg:py-36">
        <div className="absolute inset-0 -z-20">
          <ResponsiveImage
            name="cafe-exterior"
            alt=""
            sizes="100vw"
            imgClassName="object-cover object-center"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-espresso/82" />
        <div className="wrap relative text-center">
          <Reveal>
            <p className="eyebrow justify-center text-clay">Visit the roastery · sample location</p>
            <h2 id="visit-heading" className="display mx-auto mt-5 max-w-[900px] text-[clamp(2.9rem,6.4vw,5.8rem)] text-ivory">
              Come for a cup. <em className="italic text-clay">Stay for the morning.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[15px] leading-[1.8] text-ivory/70">
              Six seats at the bar, a brass filter, pastries out of the oven at seven, and someone who will happily
              talk you through every lot on the shelf.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link to="/help" className="btn btn-caramel">
                Plan your visit
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/shop" className="btn btn-outline-light">
                Shop the coffee
              </Link>
            </div>
            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-ivory/45">
              Church Street, Ashok Nagar, Bengaluru · Tue–Sun, 7:30 am–9 pm
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

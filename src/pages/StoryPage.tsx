import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { OriginSection } from '@/components/home/OriginSection';
import { PageIntro } from '@/components/layout/PageIntro';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { storyTimeline, valuePillars } from '@/data/content';
import { useSeo } from '@/hooks/useSeo';

export default function StoryPage() {
  useSeo({
    title: 'Our Story',
    description:
      'Sāra Coffee Roasters began at a Bengaluru farmers’ market in 2019. Read our fictional story: small batches, direct sourcing from four southern Indian hills, and a slower way of roasting.',
    image: '/images/roaster-machine-1280.webp',
  });

  return (
    <>
      <PageIntro
        photo="team-baristas"
        title="Our story"
        description="We sold our first bag of coffee at a Bengaluru farmers’ market in 2019."
      />

      {/* Timeline */}
      <section aria-labelledby="timeline-heading" className="py-20 sm:py-24 lg:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2 id="timeline-heading" className="display mt-4 text-[clamp(2.7rem,5.2vw,4.7rem)]">
                  How we started
                </h2>
                <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-muted">
                  We used to pack the whole shop into the boot of a car on Sunday mornings. The drum roaster put an end to that.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-9 hidden lg:block">
                <figure>
                  <div className="story-print relative aspect-[4/3] bg-surface2">
                    <ResponsiveImage
                      name="roaster-cooling"
                      alt="Freshly roasted coffee beans turning in the cooling tray of a drum roaster"
                      sizes="(min-width: 1024px) 38vw, 92vw"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
                    <span>The 15 kg drum, Tuesdays &amp; Fridays</span>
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
                      <p className="handwritten text-[2.2rem] leading-none text-accent sm:text-[2.5rem]">{entry.year}</p>

                    </div>
                    <div>
                      <h3 className="font-serif text-[1.8rem] leading-[1.1] sm:text-[2.1rem]">{entry.title}</h3>
                      <p className="mt-3 max-w-[560px] text-[15px] leading-[1.8] text-muted">{entry.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="border-y border-line bg-surface py-14">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr]">
          <h2 className="section-title" id="values-heading">How we work</h2>
          <dl className="divide-y divide-line-strong">
            {valuePillars.map(({ title, body }) => (
              <div className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[1fr_2fr]" key={title}>
                <dt className="font-semibold">{title}</dt>
                <dd className="text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <OriginSection />

      <section aria-labelledby="visit-heading" className="relative isolate overflow-hidden bg-espresso py-24 text-ivory sm:py-28 lg:py-36">
        <div className="absolute inset-0 -z-20">
          <ResponsiveImage
            name="cafe-exterior"
            alt=""
            sizes="100vw"
            imgClassName="object-cover object-center"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-espresso/65" />
        <div className="wrap relative text-center">
          <Reveal>
            <p className="eyebrow justify-center text-clay">Ashok Nagar, Bengaluru</p>
            <h2 id="visit-heading" className="display mx-auto mt-5 max-w-[900px] text-[clamp(2.9rem,6.4vw,5.8rem)] text-ivory">
              Come and see us
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[15px] leading-[1.8] text-ivory/70">
              Tuesday to Sunday, 7:30 am to 9 pm. Closed Mondays.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link to="/help" className="btn btn-caramel">
                Hours & contact
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/shop?category=coffee" className="btn btn-outline-light">
                Shop the coffee
              </Link>
            </div>

          </Reveal>
        </div>
      </section>
    </>
  );
}

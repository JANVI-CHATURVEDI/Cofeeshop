import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Info,
  Mail,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Tag,
  Truck,
} from 'lucide-react';
import { PageIntro } from '@/components/layout/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { faqItems } from '@/data/content';
import { cn } from '@/lib/utils';
import { useSeo } from '@/hooks/useSeo';

const QUICK_FACTS = [
  {
    icon: Truck,
    title: 'Delivery',
    lead: 'Standard ₹79 · Express ₹149',
    body: 'Complimentary standard delivery on payable goods over ₹999. Standard 3–5 working days, express 1–2 — sample timings across India.',
    link: { to: '/shop', label: 'Start a bag' },
  },
  {
    icon: RotateCcw,
    title: 'Returns & freshness',
    lead: 'Perishables, handled with care',
    body: 'Opened coffee and bakery cannot be returned. If something arrives damaged or wrong, write within 48 hours and we will put it right.',
    link: { to: '/journal/dialing-in-a-slow-morning', label: 'How to store beans' },
  },
  {
    icon: Tag,
    title: 'Promo codes',
    lead: 'WELCOME15 · BREW10',
    body: 'WELCOME15 gives 15% off over ₹500 (revealed on newsletter signup). BREW10 gives 10% off over ₹900. One code per bag.',
    link: { to: '/#newsletter', label: 'Reveal WELCOME15' },
  },
];

export default function HelpPage() {
  useSeo({
    title: 'Help & FAQ',
    description:
      'Answers about delivery, roasting, returns, coupons and how the Sāra demo works. Contact hello@saracoffee.example — Sāra Coffee Roasters is a fictional brand built as a portfolio project.',
  });

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageIntro
        eyebrow="Help & FAQ"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Help' }]}
        title={
          <>
            Good questions, <em className="italic text-accent">straight answers.</em>
          </>
        }
        description={
          <>
            <p>
              Delivery, freshness, coupons and how this whole demonstration works. If your question is not here,
              the bar team is one email away.
            </p>
            <p className="mt-3 text-xs text-muted/85">
              Sāra is a fictional coffee roaster. Policies below are sample content for this demo.
            </p>
          </>
        }
      />

      {/* Quick facts */}
      <section aria-label="Quick answers" className="pb-4 pt-12 sm:pt-14 lg:pt-16">
        <div className="wrap grid border-l border-t border-line md:grid-cols-3">
          {QUICK_FACTS.map((fact, index) => (
            <Reveal key={fact.title} delay={index * 0.06} y={20} className="h-full">
              <article className="flex h-full flex-col border-b border-r border-line bg-surface/50 p-6 sm:p-7 lg:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center border border-line-strong text-fg">
                    <fact.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-serif text-[1.4rem] italic text-muted">0{index + 1}</span>
                </div>
                <h2 className="mt-8 font-serif text-[2rem] leading-none">{fact.title}</h2>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.15em] text-accent">{fact.lead}</p>
                <p className="mt-3 text-sm leading-[1.75] text-muted">{fact.body}</p>
                <Link to={fact.link.to} className="link-line mt-auto w-fit pt-6">
                  {fact.link.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ + contact */}
      <section aria-labelledby="faq-heading" className="py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-muted">Frequently asked</p>
              <h2 id="faq-heading" className="display mt-4 text-[clamp(2.5rem,4.6vw,4.1rem)]">
                Everything <em className="italic text-accent">else.</em>
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-[1.8] text-muted">
                Still unsure about something? Write to the bar team. In this fictional shop that means a sample
                inbox, but the page will still show you what good service copy looks like.
              </p>

              <div className="mt-8 border border-line bg-surface p-5 sm:p-6">
                <p className="eyebrow text-muted">Talk to the bar team</p>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Mail size={17} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">Email (sample inbox)</p>
                      <a
                        href="mailto:hello@saracoffee.example"
                        className="mt-1 inline-block font-semibold text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
                      >
                        hello@saracoffee.example
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={17} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">Roastery &amp; brew bar</p>
                      <p className="mt-1 leading-relaxed text-fg">
                        Church Street, Ashok Nagar
                        <br />
                        Bengaluru, Karnataka
                      </p>
                      <p className="mt-1 text-[11px] text-muted">Sample location — no street number or postcode.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={17} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">Sample hours</p>
                      <p className="mt-1 leading-relaxed text-fg">Tuesday – Sunday, 7:30 am – 9 pm</p>
                      <p className="mt-1 text-[11px] text-muted">Closed Mondays for roasting and rest.</p>
                    </div>
                  </li>
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-[11px] leading-relaxed text-muted">
                  Replies within one working day, in the fictional world. No message is monitored or answered.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {faqItems.map((item, index) => {
                const open = openIndex === index;
                return (
                  <div key={item.question} className="border-b border-line">
                    <h3>
                      <button
                        type="button"
                        id={`faq-trigger-${index}`}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpenIndex(open ? null : index)}
                        className="flex min-h-16 w-full items-start justify-between gap-5 py-5 text-left sm:py-6"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="shrink-0 text-[10px] font-bold tabular-nums tracking-[0.14em] text-muted">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={cn(
                              'font-serif text-[1.4rem] leading-[1.12] transition-colors sm:text-[1.7rem]',
                              open ? 'text-fg' : 'text-fg/80 group-hover:text-fg',
                            )}
                          >
                            {item.question}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300',
                            open ? 'rotate-180 border-fg bg-fg text-bg' : 'border-line text-muted',
                          )}
                        >
                          <ChevronDown size={15} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      hidden={!open}
                      className="pb-7 pl-0 sm:pl-9"
                    >
                      <p className="max-w-[640px] text-[15px] leading-[1.85] text-fg/75">{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-start gap-3 border border-dashed border-accent/55 bg-accent/[0.05] p-4 text-[13px] leading-relaxed text-muted sm:p-5">
              <Info size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              <p>
                <span className="font-semibold text-fg">A note on this build.</span> Every product, review, article,
                order and business figure on this site is sample content for a fictional brand. The shop is a
                portfolio demonstration of frontend craft — there is no backend, payment processor or courier
                integration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section aria-labelledby="policies-heading" className="border-y border-line bg-surface py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal className="max-w-[720px]">
            <p className="eyebrow text-muted">The fine print, plainly</p>
            <h2 id="policies-heading" className="display mt-4 text-[clamp(2.4rem,4.6vw,4.2rem)]">
              Demo policies, <em className="italic text-accent">honestly stated.</em>
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Your data stays on this device',
                body: 'Bag contents, wishlist, theme, profile and demo orders are kept in local storage in this browser. There is no analytics, tracking pixel or server call. Clear site data and everything is gone.',
              },
              {
                icon: Truck,
                title: 'Nothing is charged or shipped',
                body: 'Checkout is a demonstration form. It never asks for card, UPI or bank details. Placing a demo order records a sample entry in this browser and shows a confirmation — no money changes hands.',
              },
              {
                icon: RotateCcw,
                title: 'No real returns or support',
                body: 'Sample policies describe how a real roastery might operate. Since no real order can be placed, no return, refund or replacement can be processed. hello@saracoffee.example is a sample address.',
              },
            ].map((policy, index) => (
              <Reveal key={policy.title} delay={index * 0.06} y={20} className="h-full">
                <article className="flex h-full flex-col border border-line bg-bg p-6 sm:p-7">
                  <policy.icon size={22} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
                  <h3 className="mt-5 font-serif text-[1.7rem] leading-[1.08]">{policy.title}</h3>
                  <p className="mt-3 text-sm leading-[1.8] text-muted">{policy.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section aria-label="Continue exploring" className="py-16 sm:py-20 lg:py-24">
        <div className="wrap flex flex-col items-start justify-between gap-7 border border-line bg-surface/50 p-7 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow text-muted">Still curious?</p>
            <h2 className="mt-3 max-w-[640px] font-serif text-[2.2rem] leading-[1.02] sm:text-[2.9rem]">
              Read how we think about coffee, <em className="italic text-accent">slowly.</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/journal" className="btn btn-ink">
              Open the Journal
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/story" className="btn btn-outline">
              Our story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

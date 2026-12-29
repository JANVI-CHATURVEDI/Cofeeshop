import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  RotateCcw,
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
    body: 'Allow 3–5 working days for standard delivery or 1–2 for express. Standard delivery is free from ₹999 after discounts.',
    link: { to: '/shop', label: 'Browse the shop' },
  },
  {
    icon: RotateCcw,
    title: 'Returns & freshness',
    lead: 'Coffee and bakes',
    body: 'Opened coffee and bakery cannot be returned. If something arrives damaged or wrong, write within 48 hours and we will put it right.',
    link: { to: '/journal/why-we-wait-the-case-for-resting-coffee', label: 'When to open your bag' },
  },
  {
    icon: Tag,
    title: 'Promo codes',
    lead: 'WELCOME15 · BREW10',
    body: 'Use WELCOME15 for 15% off from ₹500 or BREW10 for 10% off from ₹900. Choose one code per order.',
    link: { to: '/cart', label: 'Go to your bag' },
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
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Help' }]}
        title="How can we help?"
        description="Sāra is a fictional café. You can try the shop, but no money changes hands and nothing ships."
      />

      {/* Quick facts */}
      <section aria-label="Quick answers" className="pb-4 pt-12 sm:pt-14 lg:pt-16">
        <div className="wrap grid gap-6 md:grid-cols-3 lg:gap-12">
          {QUICK_FACTS.map((fact, index) => (
            <Reveal key={fact.title} delay={index * 0.06} y={20} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-line p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-accent">
                    <fact.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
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
              <h2 id="faq-heading" className="display mt-4 text-[clamp(2.5rem,4.6vw,4.1rem)]">
                Frequently asked questions
              </h2>


              <div className="receipt-note mt-8 border border-line bg-surface p-5 sm:p-6">
                <p className="eyebrow text-muted">Sāra Coffee</p>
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
                        Ashok Nagar
                        <br />
                        Bengaluru, Karnataka
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={17} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">Opening hours</p>
                      <p className="mt-1 leading-relaxed text-fg">Tuesday – Sunday, 7:30 am – 9 pm</p>
                      <p className="mt-1 text-[11px] text-muted">Closed on Mondays.</p>
                    </div>
                  </li>
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-[11px] leading-relaxed text-muted">
                  This demo inbox is unmonitored.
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

                          <span
                            className={cn(
                              'font-display text-[1.3rem] leading-[1.12] transition-colors sm:text-[1.7rem]',
                              open ? 'text-fg' : 'text-fg/80 group-hover:text-fg',
                            )}
                          >
                            {item.question}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 flex h-9 w-9 rounded-full shrink-0 items-center justify-center border transition-all duration-300',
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
                      className="pb-7 pl-0 "
                    >
                      <p className="max-w-[640px] text-[15px] leading-[1.85] text-fg/75">{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { StarRating } from '@/components/ui/StarRating';
import { testimonials } from '@/data/content';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;
  const active = testimonials[index];

  const goTo = (nextIndex: number, dir: number) => {
    setDirection(dir);
    setIndex((nextIndex + count) % count);
  };

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((current) => (current + 1) % count);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [paused, reduce, count]);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="home-panel overflow-hidden border-t border-line bg-surface/55"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="wrap flex flex-1 flex-col justify-center">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="max-w-[720px]">
            <p className="eyebrow text-muted">From our regulars</p>
            <h2
              id="testimonials-heading"
              className="testimonial-heading display mt-3 text-[clamp(2.45rem,min(5.2vw,8.4svh),4.9rem)]"
            >
              Poured, then remembered.
            </h2>
          </div>
          <Link to="/shop" className="link-line hidden w-fit shrink-0 sm:inline-flex">
            Find your favourite
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={0.06} y={22}>
          <div className="relative mt-5 border-y border-line sm:mt-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-0 select-none font-serif text-[8rem] leading-none text-accent/18 sm:-top-5 sm:text-[12rem] lg:text-[16rem]"
            >
              “
            </span>

            <div className="testimonial-frame relative grid gap-5 px-0 py-6 sm:py-9 lg:grid-cols-[1fr_260px] lg:items-end lg:gap-16 lg:py-11">
              <div className="testimonial-stage min-h-[205px] sm:min-h-[200px] md:min-h-[160px] lg:min-h-[216px]">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.blockquote
                    key={index}
                    custom={direction}
                    initial={reduce ? false : { opacity: 0, x: direction * 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -28 }}
                    transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10"
                    aria-live={paused ? 'polite' : 'off'}
                  >
                    <p className="testimonial-quote max-w-[900px] font-serif text-[clamp(1.35rem,min(2.9vw,4.8svh),2.75rem)] leading-[1.22] tracking-[-0.01em] text-fg">
                      {active.quote}
                    </p>
                    <footer className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:mt-6 sm:gap-y-3">
                      <span
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent font-serif text-[1.15rem] italic text-accent-ink"
                      >
                        {active.initials}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold leading-tight text-fg">{active.name}</span>
                        <span className="mt-0.5 block text-xs text-muted">{active.role}</span>
                      </span>
                      <span className="info-dot hidden text-muted sm:block" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">
                        On {active.product}
                      </span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="flex flex-col gap-3.5 sm:gap-5 lg:items-end lg:text-right">
                <div className="testimonial-stars">
                  <StarRating rating={5} size={15} />
                </div>
                <p className="testimonial-note max-w-[230px] text-[11px] leading-relaxed text-muted sm:text-xs">
                  Sample stories — not real endorsements.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(index - 1, -1)}
                    aria-label="Previous story"
                    className="arrow-btn h-11 w-11 sm:h-12 sm:w-12"
                  >
                    <ArrowLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(index + 1, 1)}
                    aria-label="Next story"
                    className="arrow-btn h-11 w-11 sm:h-12 sm:w-12"
                  >
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-5 border-t border-line py-3 sm:py-4">
              <div className="flex items-center gap-2" role="group" aria-label="Choose a customer story">
                {testimonials.map((testimonial, dotIndex) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    onClick={() => goTo(dotIndex, dotIndex > index ? 1 : -1)}
                    aria-label={`Show story ${dotIndex + 1} of ${count}: ${testimonial.name}`}
                    aria-current={dotIndex === index}
                    className="group flex h-8 items-center"
                  >
                    <span
                      className={`block h-[3px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        dotIndex === index ? 'w-10 bg-accent' : 'w-5 bg-line-strong group-hover:bg-fg'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="font-serif text-sm italic tabular-nums text-muted" aria-hidden="true">
                {String(index + 1).padStart(2, '0')} <span className="mx-1 opacity-50">/</span>{' '}
                {String(count).padStart(2, '0')}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

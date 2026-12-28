import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Seal } from '@/components/ui/Seal';

const heroMeta = [
  'Single-estate Indian coffee',
  'Roasted Tuesdays & Fridays',
  'Plastic-free by default',
];

const delay = (ms: number): CSSProperties => ({ '--hero-delay': `${ms}ms` }) as CSSProperties;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // When the static first-paint shell in index.html has already shown (and
  // animated) the hero, skip a second entrance so the hand-off is invisible.
  const staticHero = useRef(
    typeof document !== 'undefined' && document.documentElement.dataset.staticHero === '1',
  ).current;

  useEffect(() => {
    if (staticHero) delete document.documentElement.dataset.staticHero;
  }, [staticHero]);

  // Lightweight scroll parallax (a passive listener + one rAF per frame)
  // instead of a motion runtime on the critical path.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
      const image = imageRef.current;
      const content = contentRef.current;
      if (image) {
        image.style.transform = progress > 0 ? `translate3d(0, ${progress * rect.height * 0.16}px, 0)` : '';
      }
      if (content) {
        content.style.transform = progress > 0 ? `translate3d(0, ${-progress * rect.height * 0.12}px, 0)` : '';
        content.style.opacity = progress > 0 ? String(1 - Math.min(1, progress / 0.72)) : '';
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const goToBrewCompass = (event: MouseEvent<HTMLAnchorElement>) => {
    if (document.getElementById('brew-compass')) return;
    event.preventDefault();
    window.dispatchEvent(new Event('sara:home-mount-rest'));
    const started = performance.now();
    const scrollWhenReady = () => {
      const target = document.getElementById('brew-compass');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', '#brew-compass');
        return;
      }
      if (performance.now() - started < 1800) window.requestAnimationFrame(scrollWhenReady);
    };
    window.requestAnimationFrame(scrollWhenReady);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className={`relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-espresso text-ivory${
        staticHero ? ' hero-static' : ''
      }`}
    >
      <div ref={imageRef} aria-hidden="true" className="absolute inset-0 -z-20 will-change-transform">
        <div className="hero-image-in absolute inset-0">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/hero-espresso-mobile-720.webp" />
            <img
              src="/images/hero-espresso-1920.webp"
              srcSet="/images/hero-espresso-960.webp 960w, /images/hero-espresso-1440.webp 1440w, /images/hero-espresso-1920.webp 1920w"
              sizes="100vw"
              alt="Espresso being poured slowly into a dark cup"
              width={1920}
              height={3022}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[58%_42%] md:object-[62%_46%]"
            />
          </picture>
        </div>
      </div>

      {/* Layered gradients keep the type legible without flattening the photograph. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,10,6,0.92)_0%,rgba(18,10,6,0.7)_36%,rgba(18,10,6,0.22)_68%,rgba(18,10,6,0.32)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,10,6,0.58)_0%,rgba(18,10,6,0.06)_26%,rgba(18,10,6,0.12)_55%,rgba(18,10,6,0.92)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,rgba(18,10,6,0.35)_100%)]"
      />

      <div
        ref={contentRef}
        className="hero-copy wrap relative z-10 w-full pb-7 pt-32 sm:pb-9 sm:pt-36 lg:pb-[clamp(1.75rem,4.4svh,2.75rem)] lg:pt-[clamp(6.5rem,15.5svh,10rem)]"
      >
        <div>
          <div className="flex items-end justify-between gap-6">
            <p className="hero-fade-up eyebrow text-ivory/78" style={delay(40)}>
              <span className="h-1.5 w-1.5 rounded-full bg-caramel" aria-hidden="true" />
              Small-batch Indian coffee · Bengaluru
            </p>
            <p
              className="hero-fade-up hidden max-w-[190px] text-right text-[10px] font-semibold uppercase leading-[1.7] tracking-[0.19em] text-ivory/55 xl:block"
              style={delay(100)}
            >
              Roastery &amp; brew bar
              <br />
              Church Street, Bengaluru
            </p>
          </div>

          <h1
            id="hero-heading"
            className="display mt-5 text-[clamp(3.55rem,min(10.6vw,14.5svh),9.6rem)] text-ivory sm:mt-6 lg:mt-[clamp(1rem,2.4svh,1.75rem)]"
          >
            <span className="block overflow-hidden pb-[0.035em]">
              <span className="hero-line block" style={delay(110)}>
                Slow mornings,
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block italic text-clay" style={delay(170)}>
                poured properly.
              </span>
            </span>
          </h1>

          <div className="hero-body mt-7 flex flex-col gap-7 sm:mt-9 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:mt-[clamp(1.25rem,3.2svh,2.25rem)]">
            <div className="hero-rise max-w-[410px]" style={delay(230)}>
              <p className="hero-lead text-[15px] leading-[1.75] text-ivory/78 sm:text-base">
                Single-estate coffee from four southern Indian hills, roasted in small batches in Bengaluru and sent
                to your kitchen within forty-eight hours.
              </p>
              <div className="hero-actions mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link to="/shop?category=coffee" className="btn btn-caramel">
                  Shop the coffee
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <a href="#brew-compass" onClick={goToBrewCompass} className="btn btn-outline-light">
                  Find your brew
                </a>
              </div>
            </div>

            <div className="hero-fade-up hidden lg:block" style={delay(300)}>
              <Seal tone="ivory" className="h-[148px] w-[148px] opacity-90" />
            </div>
          </div>

          <div
            className="hero-meta hero-fade-up mt-9 flex flex-col gap-3 border-t border-ivory/22 pt-5 text-[9.5px] font-bold uppercase tracking-[0.19em] text-ivory/62 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:mt-[clamp(1.5rem,3.4svh,2.75rem)]"
            style={delay(340)}
          >
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7">
              {heroMeta.map((item, index) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="text-ivory/35">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            <span className="hidden items-center gap-2 text-ivory/55 md:inline-flex">
              <ArrowDown size={13} aria-hidden="true" className="animate-bounce" />
              Scroll to explore
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

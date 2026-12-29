import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';

const delay = (ms: number): CSSProperties => ({ '--hero-delay': `${ms}ms` }) as CSSProperties;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const staticHero = useRef(
    typeof document !== 'undefined' && document.documentElement.dataset.staticHero === '1',
  ).current;

  useEffect(() => {
    if (staticHero) delete document.documentElement.dataset.staticHero;
  }, [staticHero]);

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
        image.style.transform = progress > 0 ? `translate3d(0, ${progress * rect.height * 0.14}px, 0)` : '';
      }
      if (content) {
        content.style.transform = progress > 0 ? `translate3d(0, ${-progress * rect.height * 0.1}px, 0)` : '';
        content.style.opacity = progress > 0 ? String(1 - Math.min(1, progress / 0.78)) : '';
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
      className={`relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-espresso text-ivory${
        staticHero ? ' hero-static' : ''
      }`}
    >
      {/* Full-bleed edge-to-edge photography with rich natural crema & steam */}
      <div ref={imageRef} aria-hidden="true" className="absolute inset-0 -z-20 will-change-transform">
        <div className="hero-image-in absolute inset-0">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/hero-espresso-mobile-720.webp" />
            <img
              src="/images/hero-espresso-1920.webp"
              srcSet="/images/hero-espresso-960.webp 960w, /images/hero-espresso-1440.webp 1440w, /images/hero-espresso-1920.webp 1920w"
              sizes="100vw"
              alt="Fresh espresso pouring slowly into a warm ceramic cup"
              width={1920}
              height={3022}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[58%_46%]"
            />
          </picture>
        </div>
      </div>

      {/* Warm natural scrim: keeps type effortless to read while preserving golden light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,11,7,0.78)_0%,rgba(18,11,7,0.46)_48%,rgba(18,11,7,0.12)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,11,7,0.45)_0%,rgba(18,11,7,0.06)_28%,rgba(18,11,7,0.38)_100%)]"
      />

      <div
        ref={contentRef}
        className="hero-copy wrap relative z-10 w-full max-w-full pb-16 pt-36 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44"
      >
        <div className="max-w-[660px]">
          <p className="hero-fade-up eyebrow text-ivory/80" style={delay(40)}>
            Bengaluru · Small-batch Indian coffee
          </p>

          <h1
            id="hero-heading"
            className="display mt-5 text-[clamp(3.35rem,7.8vw,6.8rem)] leading-[0.94] tracking-[-0.025em] text-ivory"
          >
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-line block" style={delay(110)}>
                Slow mornings,
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block italic text-[#e4b88d]" style={delay(170)}>
                poured properly.
              </span>
            </span>
          </h1>

          <p
            className="hero-lead hero-rise mt-6 max-w-[460px] text-[15.5px] leading-[1.72] text-ivory/84 sm:text-[17px]"
            style={delay(230)}
          >
            Single-estate harvests from four southern Indian hills, roasted in small batches and sent to your door
            within forty-eight hours.
          </p>

          <div className="hero-actions hero-fade-up mt-8 flex flex-wrap items-center gap-6 sm:mt-9" style={delay(290)}>
            <MagneticButton strength={0.2}>
              <Link to="/shop?category=coffee" className="btn btn-caramel px-7 py-4 text-[11px] font-bold">
                Shop the coffee
              </Link>
            </MagneticButton>
            <a
              href="#brew-compass"
              onClick={goToBrewCompass}
              className="group inline-flex items-center gap-2 border-b border-ivory/65 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory hover:text-[#e4b88d]"
            >
              Find your brew
              <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

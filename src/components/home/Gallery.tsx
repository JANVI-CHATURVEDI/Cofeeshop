import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';
import { useDragScroll } from '@/hooks/useDragScroll';
import { galleryItems, type GalleryItem } from '@/data/content';
import { cn } from '@/lib/utils';

const SIZE_CLASS: Record<GalleryItem['size'], string> = {
  feature: 'lg:w-[min(46vw,660px)]',
  wide: 'lg:w-[min(33vw,480px)]',
  standard: 'lg:w-[min(26vw,380px)]',
};

/** Horizontal film strip of bar scenes: draggable, swipeable and arrow-navigable at every size. */
export function Gallery() {
  const { ref: trackRef, dragProps } = useDragScroll<HTMLDivElement>();
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const count = galleryItems.length;

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const ratio = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
    setProgress(ratio);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(max <= 0 || el.scrollLeft >= max - 4);
  }, [trackRef]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, [trackRef, update]);

  const scrollByFrame = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const frame = el.querySelector<HTMLElement>('[data-gallery-frame]');
    const gap = 16;
    const step = frame ? frame.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  const current = Math.min(count, Math.round(progress * (count - 1)) + 1);

  return (
    <section aria-labelledby="gallery-heading" className="home-panel border-y border-line bg-surface">
      <div className="wrap flex flex-1 flex-col justify-center">
        <Reveal className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-[680px]">
            <p className="eyebrow text-muted">At the bar</p>
            <h2
              id="gallery-heading"
              className="display mt-3 text-[clamp(2.45rem,min(4.9vw,8.2svh),4.6rem)]"
            >
              Between the cups.
            </h2>
          </div>
          <p className="hidden max-w-[300px] text-[12.5px] leading-[1.6] text-muted sm:block sm:text-sm lg:pb-1 lg:text-right">
            The rooms, the regulars, the steam before the first sip — a handful of frames from the bar on Church
            Street.
          </p>
        </Reveal>

        <Reveal delay={0.06} y={24}>
          <div
            ref={trackRef}
            {...dragProps}
            role="region"
            aria-label="Photo gallery — drag, swipe, scroll or use the arrow keys"
            tabIndex={0}
            className="drag-scroll no-scrollbar gallery-rail -mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 outline-none focus-visible:ring-2 focus-visible:ring-accent sm:-mx-8 sm:mt-5 sm:gap-4 sm:px-8 lg:mx-0 lg:mt-6 lg:px-0"
          >
            {galleryItems.map((item, index) => (
              <figure
                key={item.name}
                data-gallery-frame
                className={cn(
                  'gallery-card group relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden bg-surface2 sm:w-[46%] md:w-[38%] lg:aspect-auto lg:h-[clamp(280px,52svh,540px)]',
                  SIZE_CLASS[item.size],
                )}
              >
                <ResponsiveImage
                  name={item.name}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 46vw, (min-width: 768px) 38vw, (min-width: 640px) 46vw, 78vw"
                  imgClassName="transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(18,10,6,0.72)_100%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 text-ivory sm:p-4">
                  <span className="text-[11px] font-semibold leading-snug sm:text-xs">{item.caption}</span>
                  <span className="hidden text-[8.5px] font-bold uppercase tracking-[0.18em] text-ivory/55 sm:block">
                    0{index + 1}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <div className="mt-3.5 flex items-center justify-between gap-4 sm:mt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByFrame(-1)}
              disabled={atStart}
              aria-label="Previous photos"
              className="arrow-btn h-10 w-10"
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByFrame(1)}
              disabled={atEnd}
              aria-label="More photos"
              className="arrow-btn h-10 w-10"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="hidden h-[2px] flex-1 overflow-hidden bg-line-strong sm:block" aria-hidden="true">
            <div
              className="h-full bg-fg transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${Math.max(0.1, progress)})`, transformOrigin: 'left center' }}
            />
          </div>
          <p className="shrink-0 font-serif text-sm italic tabular-nums text-muted" aria-hidden="true">
            {String(current).padStart(2, '0')} <span className="mx-1 opacity-50">/</span> {String(count).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  );
}

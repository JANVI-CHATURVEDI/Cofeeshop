import { Doodle, PhotoInk } from '@/components/ui/Doodle';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';

const scenes = [
  {
    label: 'Coffee', sticker: 'daisy',
    image: 'community-cheers', alt: 'Friends raising their coffees around a table',
    title: 'Bengaluru,', note: 'kaapi aayta?',
    link: '/shop?category=coffee', action: 'Shop our coffee',
  },
  {
    label: 'Drinks', sticker: 'heart',
    image: 'latte-pour', alt: 'Milk being poured into a cup of espresso',
    title: 'How about a', note: 'jaggery cappuccino?',
    link: '/shop?category=brew-bar', action: 'Choose a drink',
  },
  {
    label: 'Bakery', sticker: 'cookie',
    image: 'butter-croissant', alt: 'Fresh butter croissants dusted with flour',
    title: 'A croissant', note: 'with that?',
    link: '/shop?category=bakery', action: 'See what’s baking',
  },
] as const;

const interval = 7500;
const motionQuery = '(prefers-reduced-motion: reduce)';

export function Hero() {
  const [slide, setSlide] = useState({ current: 0, previous: -1, direction: 1 });
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(() => window.matchMedia(motionQuery).matches);
  const cover = useRef<HTMLElement>(null);
  const start = useRef<number | null>(null);
  const scene = scenes[slide.current];
  const playing = !paused && visible && !reduce;

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    const syncMotion = () => setReduce(preference.matches);
    preference.addEventListener('change', syncMotion);
    return () => preference.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio > .55),
      { threshold: .55 });
    if (cover.current) observer.observe(cover.current);
    return () => observer.disconnect();
  }, []);

  function advance(direction: number) {
    setSlide(({ current }) => ({
      previous: current, direction,
      current: (current + direction + scenes.length) % scenes.length,
    }));
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => advance(1), interval);
    return () => window.clearTimeout(timer);
  }, [playing, slide.current]);

  function release() {
    start.current = null;
    cover.current?.style.removeProperty('--pull');
  }

  return (
    <section ref={cover} className="opening" data-slide={slide.current} aria-label="Café highlights"
      aria-roledescription="carousel" onFocus={event => {
        if (event.target.matches(':focus-visible') && !event.target.closest('.playback')) setPaused(true);
      }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest('a,button')) return;
        start.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        if (start.current === null || !event.isPrimary) return;
        const delta = event.clientX - start.current;
        if (Math.abs(delta) > 10) setPaused(true);
        if (!reduce) event.currentTarget.style.setProperty('--pull', String(Math.max(-1, Math.min(1, delta / 170))));
      }}
      onPointerCancel={release} onLostPointerCapture={release}
      onPointerUp={event => {
        if (start.current === null || !event.isPrimary) return;
        const delta = event.clientX - start.current;
        if (Math.abs(delta) > 45) advance(delta < 0 ? 1 : -1);
        release();
      }}>
      <div aria-hidden="true" className="roast-frame">
        <i /><i /><i /><i />
        <b /><b /><b /><b /><b /><b />
      </div>
      <div className="wrap scene-wrap">
        <div className="scene-film" data-direction={slide.direction}>
          {scenes.map(({ image, alt }, index) => {
            const active = index === slide.current;
            const layer = active ? 'front' : slide.previous === index ? 'leaving' : 'back';
            return (
              <div key={image} className={`instant-print ${layer}`} aria-hidden={!active}>
                <div className="print-crop">
                  <div className="ink-frame">
                    <img src={`/images/${image}-1280.webp`} draggable={false} alt={alt}
                      fetchPriority={index === 0 ? 'high' : 'low'} />
                    {active && <PhotoInk image={image} />}
                  </div>
                </div>
              </div>
            );
          })}
          <div className="stickers" key={scene.image}>
            <svg className="ink-splash" aria-hidden="true" viewBox="0 0 90 64" fill="currentColor"><path d="M81 59C-16 30 7-9 81 59M85 53C56-13 30-7 85 53M70 62C25 45 13 69 70 62"/></svg>
            <Doodle kind={scene.sticker} className="photo-sticker" />
          </div>
        </div>
        <div className="scene-copy" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <Doodle kind="cup" className="hello-cup" />
          <h1 className="display" id="hero-heading" key={scene.image}>
            {scene.title}{' '}
            <span>{scene.note}
              <svg className="pencil-line" viewBox="0 0 340 28" fill="none" aria-hidden="true" preserveAspectRatio="none">
                <path d="M6 21Q108 1 331 12Q234 10 105 25" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </h1>
          <Link to={scene.link} className="btn" onMouseEnter={() => setPaused(true)}>{scene.action}<ArrowRight size={18} /></Link>
          <Doodle kind="star" className="hello-star" />
        </div>
        <div className="scene-controls">
          <button type="button" aria-label="Previous slide" onClick={() => { setPaused(true); advance(-1); }}><ArrowLeft /></button>
          {scenes.map(({ label }, index) => (
            <button type="button" key={label} className="scene-choice handwritten"
              aria-pressed={slide.current === index}
              onClick={() => {
                setPaused(true);
                if (slide.current !== index) advance(index - slide.current);
              }}>
              {label}
              {slide.current === index && <svg aria-hidden="true" viewBox="0 0 116 48" fill="none" preserveAspectRatio="none">
                <path d="M92 7C68-1 4 5 4 27C5 54 113 48 112 21C111 3 65 1 36 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>}
            </button>
          ))}
          <button type="button" aria-label="Next slide" onClick={() => { setPaused(true); advance(1); }}><ArrowRight /></button>
          {!reduce && <button type="button" className="playback" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>}
        </div>
      </div>
    </section>
  );
}

import { Doodle, PhotoInk } from '@/components/ui/Doodle';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';

const counter = [
  {
    image: 'copper-kettle', alt: 'A barista pouring hot water over ground coffee',
    title: 'Hot kaapi or cold brew?', link: '/shop?category=brew-bar', action: 'See our drinks',
    text: 'We make our filter coffee with hot milk, a little jaggery and green cardamom. On a hot afternoon, try the cold brew with tonic and a twist of orange.',
  },
  {
    image: 'cardamom-bun', alt: 'Freshly baked swirls of cardamom dough',
    title: 'Cardamom buns', link: '/shop?category=bakery', action: 'See the bakery',
    text: 'We tuck a pinch of black pepper into our cardamom buns. If you’re sharing one, you’ll have to decide who gets the soft bit in the middle.',
  },
];

export function Cafe() {
  return (
    <section id="visit" className="home-panel text-center" aria-labelledby="visit-heading">
      <div className="wrap">
        <Reveal>
          <h2 id="visit-heading" className="section-title">Six stools and a brass filter</h2>
          <p className="mx-auto mt-5 max-w-[850px] text-base leading-relaxed sm:text-lg">
            At Sāra, the first job of the morning is to get the decoction going. By the time we open at 7:30, the buns are out of the oven and the milk is on the stove. We like our first coffee strong, with just a little jaggery. How do you take yours?
          </p>
        </Reveal>
        <div className="mx-auto mt-9 grid max-w-6xl items-center gap-6 md:grid-cols-2">
          <Reveal>
            <img src="/images/filter-breakfast.webp" width="1448" height="1086" loading="lazy" className="mx-auto w-full max-w-[540px] rounded-lg" alt="A brass filter, a steel tumbler of coffee and a cardamom bun, drawn in ink and watercolour" />
          </Reveal>
          <Reveal delay={0.1} className="hours-note">
            <Doodle kind="star" className="note-star" />
            <h3 className="handwritten text-5xl">Sāra Coffee</h3>
            <address className="mt-4 not-italic">Ashok Nagar, Bengaluru</address>
            <p className="mt-5 font-extrabold">Opening hours</p>
            <p>Tuesday to Sunday, 7:30 am to 9 pm<br />Closed on Mondays</p>
            <p className="mx-auto mt-5 max-w-sm">On Tuesdays and Fridays, grab one of the six stools for a good view of the roaster.</p>
            <Link to="/story" className="btn btn-ink mt-6">Our story</Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Counter() {
  return (
    <section className="wrap menu-prints pb-20 text-center" aria-labelledby="counter-title">
      <Reveal><h2 id="counter-title" className="section-title mb-8">Coffee and a bite</h2></Reveal>
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        {counter.map(item => (
          <Reveal key={item.title} className="menu-print">
            <Link to={item.link} className="group flex h-full flex-col items-center">
              <div className="ink-frame aspect-[1.5] w-full">
                <ResponsiveImage name={item.image} alt={item.alt} />
                <PhotoInk image={item.image} />
                <Doodle kind={item.image === 'copper-kettle' ? 'star' : 'heart'} className="menu-sticker" />
              </div>
              <h3 className="mt-8 handwritten text-4xl">{item.title}</h3>
              <p className="mx-auto mb-auto max-w-lg px-7 pt-3 leading-relaxed">{item.text}</p>
              <span className="btn btn-ink mt-6">{item.action}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

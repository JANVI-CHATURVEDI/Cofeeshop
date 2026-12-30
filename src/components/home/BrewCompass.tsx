import { Doodle, PhotoInk } from '@/components/ui/Doodle';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { brewMethods, type BrewMethod } from '@/data/content';
import { productBySlug } from '@/data/products';
import { navigateTabs } from '@/lib/tabNavigation';
import { BrewTimer } from './BrewTimer';

export function BrewCompass() {
  const { key, search } = useLocation();
  const params = new URLSearchParams(search);
  const method = brewMethods.find(method => method.id === params.get('method'));
  const bean = method ? params.get('bean') : null;

  return <BrewGuide key={key} initialMethod={method ?? brewMethods[0]} beanSlug={bean} />;
}

function BrewGuide({ initialMethod, beanSlug }: { initialMethod: BrewMethod; beanSlug: string | null }) {
  const [active, setActive] = useState(initialMethod);
  const requestedCoffee = active === initialMethod && beanSlug ? productBySlug(beanSlug) : undefined;
  const coffee = requestedCoffee?.type === 'beans' && requestedCoffee.inStock
    ? requestedCoffee
    : productBySlug(active.recommendedSlug);
  const reduce = useReducedMotion();

  return (
    <section id="brew-compass" aria-labelledby="brew-compass-heading" className="home-panel">
      <div className="wrap">
        <h2 id="brew-compass-heading" className="sr-only">Brew guide</h2>
        <div role="tablist" aria-label="Brew methods" onKeyDown={navigateTabs}
          className="mx-auto mb-6 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-1 sm:mb-10 sm:gap-x-10">
          {brewMethods.map(method => (
            <button key={method.id} id={`brew-tab-${method.id}`} role="tab" type="button"
              aria-selected={method === active} aria-controls="brew-tabpanel"
              tabIndex={method === active ? 0 : -1} onClick={() => setActive(method)}
              className="relative min-h-11 text-[15px] text-muted transition-colors hover:text-fg aria-selected:text-fg sm:text-lg">
              {method.label}
              {method === active && <motion.span layoutId="brew-underline" aria-hidden="true"
                transition={{ duration: reduce ? 0 : 0.28 }} className="absolute inset-x-0 bottom-1 h-[2px] bg-current" />}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="brew-tabpanel" aria-labelledby={`brew-tab-${active.id}`}>
          <motion.div key={active.id} initial={reduce ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }}
            className="grid items-center gap-7 md:grid-cols-[.92fr_1fr] md:gap-[5vw]">
            <div className="brew-print relative aspect-[1.5] bg-surface">
              <ResponsiveImage name={active.image} alt={active.alt} className="absolute inset-0" />
              {active.id === 'pour-over' && <PhotoInk image={active.image} />}
              <Doodle kind="kettle" className="brew-kettle" />
            </div>
            <div className="max-w-xl md:py-7">
              <h3 className="section-title">{active.title}</h3>
              <ol className="mt-6 space-y-4 text-base leading-relaxed lg:text-[1.1rem]">
                {active.steps.map(step => <li key={step}>{step}</li>)}
              </ol>
              {active.timer && <BrewTimer time={active.timer} pourOver={active.id === 'pour-over'} />}
              {coffee && (
                <p className="mt-6 text-muted">
                  We use <Link className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-current"
                    to={`/shop/${coffee.slug}?grind=${active.grindId}`}>{coffee.name}</Link>.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

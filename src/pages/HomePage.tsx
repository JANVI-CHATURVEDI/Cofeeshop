import { lazy, Suspense, useEffect, useState } from 'react';
import { Hero } from '@/components/home/Hero';
import { useSeo } from '@/hooks/useSeo';

// Below-the-fold sections are their own chunk so the first screen never waits
// for them. The import starts after the hero has had a chance to paint.
const HomeSections = lazy(() => import('@/components/home/HomeSections'));

export default function HomePage() {
  const [sectionsRequested, setSectionsRequested] = useState(false);
  const [mountAll, setMountAll] = useState(false);

  useSeo({
    title: 'Sāra Coffee Roasters — South Indian coffee roasted in Bengaluru',
    description:
      'Small-batch Indian coffee, roasted in Bengaluru. Explore single-estate lots, brew-bar classics, bakery and the Sāra Journal. A fictional coffee house and portfolio concept.',
    noSuffix: true,
  });

  useEffect(() => {
    const mountRest = () => {
      setSectionsRequested(true);
      setMountAll(true);
    };
    // A deep link needs its anchor target in the DOM, so render everything.
    if (window.location.hash) mountRest();
    window.addEventListener('sara:home-mount-rest', mountRest);
    return () => window.removeEventListener('sara:home-mount-rest', mountRest);
  }, []);

  useEffect(() => {
    if (sectionsRequested) return undefined;
    let idleId: number | undefined;
    let timerId: number | undefined;

    const request = () => setSectionsRequested(true);
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(request, { timeout: 600 });
    } else {
      timerId = globalThis.setTimeout(request, 200);
    }

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) globalThis.clearTimeout(timerId);
    };
  }, [sectionsRequested]);

  return (
    <>
      <Hero />
      {sectionsRequested && (
        <Suspense fallback={null}>
          <HomeSections eager={mountAll} />
        </Suspense>
      )}
    </>
  );
}

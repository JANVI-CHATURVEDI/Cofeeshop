import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { Manifesto } from '@/components/home/Manifesto';
import { CollectionsCarousel } from '@/components/home/CollectionsCarousel';
import { Shelf } from '@/components/home/Shelf';
import { LimitedLot } from '@/components/home/LimitedLot';
import { BrewCompass } from '@/components/home/BrewCompass';
import { JournalPreview } from '@/components/home/JournalPreview';
import { OriginSection } from '@/components/home/OriginSection';
import { Gallery } from '@/components/home/Gallery';
import { Testimonials } from '@/components/home/Testimonials';
import { Newsletter } from '@/components/home/Newsletter';

/**
 * Everything below the first screen mounts in small idle-time batches.
 * The hero paints immediately (great for LCP) while the rest of the long
 * page is built in slices that never block the main thread for long.
 */
const DEFERRED_BATCHES: Array<() => ReactNode> = [
  () => (
    <>
      <Manifesto />
      <CollectionsCarousel />
    </>
  ),
  () => (
    <>
      <Shelf />
      <LimitedLot />
    </>
  ),
  () => (
    <>
      <BrewCompass />
      <JournalPreview />
    </>
  ),
  () => (
    <>
      <OriginSection />
      <Gallery />
    </>
  ),
  () => (
    <>
      <Testimonials />
      <Newsletter />
    </>
  ),
];

const TOTAL_BATCHES = DEFERRED_BATCHES.length;

interface HomeSectionsProps {
    eager?: boolean;
}

export default function HomeSections({ eager = false }: HomeSectionsProps) {
  const [mountedBatches, setMountedBatches] = useState(eager ? TOTAL_BATCHES : 0);

  useEffect(() => {
    if (eager) setMountedBatches(TOTAL_BATCHES);
  }, [eager]);

  useEffect(() => {
    if (mountedBatches >= TOTAL_BATCHES) return undefined;
    let cancelled = false;
    let idleId: number | undefined;
    let timerId: number | undefined;

    const step = () => {
      if (!cancelled) setMountedBatches((count) => Math.min(TOTAL_BATCHES, count + 1));
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(step, { timeout: 320 });
    } else {
      timerId = globalThis.setTimeout(step, 150);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) globalThis.clearTimeout(timerId);
    };
  }, [mountedBatches]);

  return (
    <>
      {DEFERRED_BATCHES.slice(0, mountedBatches).map((renderBatch, index) => (
        <Fragment key={index}>{renderBatch()}</Fragment>
      ))}
    </>
  );
}

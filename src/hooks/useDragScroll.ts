import {
  useCallback,
  useEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';

const DRAG_THRESHOLD = 6;
const FLICK_DISTANCE = 40;

/**
 * Makes a horizontal overflow container draggable with a mouse or pen.
 * Touch input keeps native momentum scrolling. A drag swallows the click that
 * follows it so cards and buttons inside the rail still work normally.
 *
 * On release the rail glides to a frame boundary: a directional drag advances
 * at least one frame (so big feature cards never snap back to where they
 * started), while a small drag settles on the nearest frame.
 */
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const lastDragEnd = useRef(0);
  const cleanupRef = useRef<(() => void) | null>(null);
  const settleTimer = useRef<number | null>(null);

  const clearSettling = useCallback(() => {
    if (settleTimer.current !== null) {
      window.clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }
    ref.current?.classList.remove('is-settling');
  }, []);

  useEffect(
    () => () => {
      cleanupRef.current?.();
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
    },
    [],
  );

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<T>) => {
      if (event.pointerType === 'touch') return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const current = ref.current;
      if (!current || current.scrollWidth <= current.clientWidth + 2) return;
      const el: T = current;
      clearSettling();

      const pointerId = event.pointerId;
      const startX = event.clientX;
      const startScroll = el.scrollLeft;
      let dragging = false;

      const move = (moveEvent: PointerEvent) => {
        if (moveEvent.pointerId !== pointerId) return;
        const dx = moveEvent.clientX - startX;
        if (!dragging && Math.abs(dx) > DRAG_THRESHOLD) {
          dragging = true;
          el.classList.add('is-dragging');
        }
        if (dragging) el.scrollLeft = startScroll - dx;
      };

      function detach() {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        cleanupRef.current = null;
      }

      function end(endEvent: PointerEvent) {
        if (endEvent.pointerId !== pointerId) return;
        detach();
        if (!dragging) return;

        // Swap classes before reading layout: removing the drag class alone
        // would let native snap immediately yank the rail back.
        el.classList.add('is-settling');
        el.classList.remove('is-dragging');
        lastDragEnd.current = performance.now();

        const position = el.scrollLeft;
        const max = el.scrollWidth - el.clientWidth;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const railLeft = el.getBoundingClientRect().left;
        const padLeft = Number.parseFloat(getComputedStyle(el).paddingLeft) || 0;
        const points = Array.from(el.children)
          .map((child) =>
            Math.round(child.getBoundingClientRect().left - railLeft + position - padLeft),
          )
          .filter((point) => point >= -2 && point <= max + 2)
          .sort((a, b) => a - b);

        let target = position;
        const delta = position - startScroll;
        if (points.length > 0) {
          if (Math.abs(delta) >= FLICK_DISTANCE) {
            const forward = delta > 0;
            const beyond = points.filter((point) => (forward ? point >= position + 8 : point <= position - 8));
            target = forward
              ? beyond.length > 0
                ? beyond[0]
                : max
              : beyond.length > 0
                ? beyond[beyond.length - 1]
                : 0;
          } else {
            target = points.reduce(
              (best, point) => (Math.abs(point - position) < Math.abs(best - position) ? point : best),
              points[0],
            );
          }
        }
        target = Math.max(0, Math.min(max, target));

        // Keep native snap off while our glide runs so it cannot yank the
        // rail back to the frame the drag started from.
        el.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' });
        settleTimer.current = window.setTimeout(
          () => {
            el.classList.remove('is-settling');
            settleTimer.current = null;
          },
          reduce ? 80 : 520,
        );
      }

      cleanupRef.current?.();
      cleanupRef.current = () => {
        detach();
        el.classList.remove('is-dragging');
        el.classList.remove('is-settling');
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
    },
    [clearSettling],
  );

  const onClickCapture = useCallback((event: MouseEvent<T>) => {
    if (performance.now() - lastDragEnd.current < 320) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, []);

  const onKeyDown = useCallback((event: KeyboardEvent<T>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const el = ref.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = Math.round(el.clientWidth * 0.8);
    el.scrollBy({
      left: event.key === 'ArrowRight' ? step : -step,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, []);

  return { ref, dragProps: { onPointerDown, onClickCapture, onKeyDown } };
}

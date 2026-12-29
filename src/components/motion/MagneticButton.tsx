import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle cursor-following magnetic wrapper for high-intent CTAs.
 * Built with plain pointer events + CSS transitions so it can be used in the
 * hero without pulling Framer Motion onto the critical path.
 */
export function MagneticButton({ children, className, strength = 0.22 }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <div
      ref={ref}
      onPointerMove={(event) => {
        const el = ref.current;
        if (!el || event.pointerType !== 'mouse') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const rect = el.getBoundingClientRect();
        const offsetX = event.clientX - (rect.left + rect.width / 2);
        const offsetY = event.clientY - (rect.top + rect.height / 2);
        el.style.transform = `translate3d(${offsetX * strength}px, ${offsetY * strength}px, 0)`;
      }}
      onPointerLeave={reset}
      className={cn('inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none', className)}
    >
      {children}
    </div>
  );
}

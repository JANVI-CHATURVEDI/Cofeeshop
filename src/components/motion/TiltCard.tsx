import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum rotation angle in degrees. */
  maxTilt?: number;
}

/** Tactile 3D tilt frame with a subtle warm cursor-following sheen. */
export function TiltCard({ children, className, maxTilt = 4.5 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [glint, setGlint] = useState({ x: 50, y: 50, opacity: 0 });
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1000 }} className={cn('h-full', className)}>
      <motion.div
        ref={ref}
        style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        onPointerMove={(event) => {
          const el = ref.current;
          if (!el || event.pointerType !== 'mouse') return;
          const rect = el.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;
          rotateY.set((px - 0.5) * 2 * maxTilt);
          rotateX.set((0.5 - py) * 2 * maxTilt);
          setGlint({ x: px * 100, y: py * 100, opacity: 1 });
        }}
        onPointerLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
          setGlint((prev) => ({ ...prev, opacity: 0 }));
        }}
        className="relative h-full will-change-transform"
      >
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500"
          style={{
            opacity: glint.opacity * 0.22,
            background: `radial-gradient(circle at ${glint.x}% ${glint.y}%, rgba(244, 214, 178, 0.85), transparent 62%)`,
          }}
        />
      </motion.div>
    </div>
  );
}

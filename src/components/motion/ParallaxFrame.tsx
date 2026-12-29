import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  /** Vertical drift percentage inside the frame (e.g. 6 -> -6% to +6%). */
  offset?: number;
}

/** Scroll-linked vertical parallax window for editorial photography. */
export function ParallaxFrame({ children, className, offset = 6 }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${offset}%`, `${offset}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.1]);

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      {reduce ? (
        children
      ) : (
        <motion.div style={{ y, scale }} className="h-full w-full will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}

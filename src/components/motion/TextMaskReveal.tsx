import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TextMaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function TextMaskReveal({ children, className, delay = 0 }: TextMaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn('overflow-hidden pb-[0.1em]', className)}>
      <motion.div
        initial={{ y: '112%', opacity: 0.001 }}
        animate={inView ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0.001 }}
        transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

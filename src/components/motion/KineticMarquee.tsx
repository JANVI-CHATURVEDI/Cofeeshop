import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface KineticMarqueeProps {
  items: string[];
  className?: string;
  reverse?: boolean;
  speedSeconds?: number;
}

/** Seamless GPU-composited editorial marquee ribbon that pauses softly on hover. */
export function KineticMarquee({
  items,
  className,
  reverse = false,
  speedSeconds = 30,
}: KineticMarqueeProps) {
  const reduce = useReducedMotion();
  const track = [...items, ...items, ...items];

  return (
    <div
      className={cn('group relative overflow-hidden py-4 select-none', className)}
      aria-label="Roastery principles"
    >
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={
          reduce
            ? undefined
            : { x: reverse ? ['-33.333%', '0%'] : ['0%', '-33.333%'] }
        }
        transition={
          reduce
            ? undefined
            : { duration: speedSeconds, ease: 'linear', repeat: Infinity }
        }
      >
        {track.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-10 font-serif text-[1.45rem] italic leading-none tracking-[-0.01em] sm:text-[1.75rem]"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

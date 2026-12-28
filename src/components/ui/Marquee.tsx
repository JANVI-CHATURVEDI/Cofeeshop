import { cn } from '@/lib/utils';

interface MarqueeProps {
  items: string[];
  className?: string;
  itemClassName?: string;
  separator?: string;
  reverse?: boolean;
}

export function Marquee({
  items,
  className,
  itemClassName,
  separator = '✦',
  reverse = false,
}: MarqueeProps) {
  const loop = [...items, ...items];
  return (
    <div className={cn('overflow-hidden', className)} aria-hidden="true">
      <div
        className={cn('marquee-track flex w-max items-center', reverse && 'marquee-reverse')}
      >
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className={cn('flex shrink-0 items-center', itemClassName)}>
            <span className="whitespace-nowrap">{item}</span>
            <span className="mx-6 inline-block text-[0.7em] opacity-55 sm:mx-9">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

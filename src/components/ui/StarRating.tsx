import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}

export function StarRating({ rating, size = 13, className, showValue = false }: StarRatingProps) {
  const rounded = Math.round(rating);
  return (
    <span
      className={cn('inline-flex items-center gap-1.5', className)}
      role="img"
      aria-label={`Rated ${rating.toFixed(1)} out of 5 from sample reviews`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={size}
            strokeWidth={1.5}
            className={index < rounded ? 'fill-current' : 'opacity-35'}
          />
        ))}
      </span>
      {showValue && (
        <span className="text-xs font-semibold tabular-nums" aria-hidden="true">
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  );
}

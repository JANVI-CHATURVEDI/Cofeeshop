import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
  compact?: boolean;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  label = 'Quantity',
  className,
  compact = false,
}: QuantityStepperProps) {
  return (
    <div className={cn('inline-flex h-12 items-center border border-line', className)}>
      <button
        type="button"
        aria-label={`Decrease ${label.toLowerCase()}`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={cn(
          'flex h-11 items-center justify-center transition-colors hover:bg-fg hover:text-bg disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-fg',
          compact ? 'w-9' : 'w-11',
        )}
      >
        <Minus size={14} aria-hidden="true" />
      </button>
      <span
        className={cn(
          'select-none text-center text-sm font-semibold tabular-nums',
          compact ? 'w-7' : 'w-9',
        )}
        aria-live="polite"
        aria-label={`${label}: ${value}`}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase ${label.toLowerCase()}`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={cn(
          'flex h-11 items-center justify-center transition-colors hover:bg-fg hover:text-bg disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-fg',
          compact ? 'w-9' : 'w-11',
        )}
      >
        <Plus size={14} aria-hidden="true" />
      </button>
    </div>
  );
}

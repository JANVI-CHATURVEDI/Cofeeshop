import { useId } from 'react';
import { cn } from '@/lib/utils';

interface SealProps {
  className?: string;
  text?: string;
  tone?: 'ivory' | 'espresso' | 'current';
}

export function Seal({
  className,
  text = 'SĀRA COFFEE ROASTERS · BENGALURU · SMALL BATCH · SLOW ROASTED · ',
  tone = 'current',
}: SealProps) {
  const id = useId().replace(/:/g, '');
  const color = tone === 'ivory' ? '#f4eee2' : tone === 'espresso' ? '#1a100b' : 'currentColor';

  return (
    <svg
      viewBox="0 0 160 160"
      className={cn('h-32 w-32', className)}
      role="img"
      aria-label="Sāra Coffee Roasters seal: small batch, slow roasted, Bengaluru"
      style={{ color }}
    >
      <defs>
        <path id={`seal-path-${id}`} d="M 80,80 m -60,0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0" />
      </defs>
      <circle cx="80" cy="80" r="77" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <circle cx="80" cy="80" r="41" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <text
        fill="currentColor"
        fontSize="8.6"
        fontWeight="700"
        letterSpacing="1.9"
        fontFamily="Manrope Variable, Arial, sans-serif"
      >
        <textPath href={`#seal-path-${id}`} startOffset="0">
          {text}
        </textPath>
      </text>
      <text
        x="80"
        y="94"
        textAnchor="middle"
        fill="currentColor"
        fontSize="50"
        fontFamily="Instrument Serif, Georgia, serif"
        fontStyle="italic"
      >
        ā
      </text>
      <circle cx="80" cy="34" r="2.2" fill="currentColor" />
      <circle cx="80" cy="126" r="2.2" fill="currentColor" />
    </svg>
  );
}

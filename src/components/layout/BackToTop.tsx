import { ArrowUp } from 'lucide-react';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/utils';

export function BackToTop() {
  const visible = useScrolled(720);

  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }}
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        'absolute bottom-4 right-4 z-40 flex h-11 w-11 lg:fixed items-center justify-center border border-line-strong bg-bg text-fg shadow-[0_6px_18px_rgba(20,12,8,0.14)] transition-[opacity,transform,background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-fg hover:text-bg lg:bottom-6 lg:right-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
      )}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}

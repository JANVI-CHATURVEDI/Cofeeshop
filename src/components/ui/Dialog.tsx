import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';

type DialogSide = 'right' | 'left' | 'center';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  side?: DialogSide;
  className?: string;
  showHeader?: boolean;
  headerAction?: ReactNode;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Open dialogs, oldest first. Only the top-most dialog reacts to Escape and
 * traps Tab, so closing an editor stacked on top of the bag drawer leaves
 * the drawer underneath open.
 */
const dialogStack: symbol[] = [];

export function Dialog({
  open,
  onClose,
  title,
  children,
  side = 'right',
  className,
  showHeader = true,
  headerAction,
}: DialogProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const stackIdRef = useRef<symbol | null>(null);
  if (!stackIdRef.current) stackIdRef.current = Symbol('dialog');
  const reduceMotion = useReducedMotion();
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const stackId = stackIdRef.current as symbol;
    dialogStack.push(stackId);
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const panel = panelRef.current;
    const focusTimer = window.setTimeout(() => panel?.focus(), 30);

    const onKeyDown = (event: KeyboardEvent) => {
      // A nested dialog (for example the bag-line editor over the drawer)
      // owns Escape and focus while it is open.
      if (dialogStack[dialogStack.length - 1] !== stackId) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (!focusable.length) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      const index = dialogStack.lastIndexOf(stackId);
      if (index !== -1) dialogStack.splice(index, 1);
      restoreFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const overlayMotion = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' as const },
  };

  const panelMotion =
    side === 'center'
      ? {
          initial: { opacity: 0, y: reduceMotion ? 0 : 26, scale: reduceMotion ? 1 : 0.985 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: reduceMotion ? 0 : 14, scale: reduceMotion ? 1 : 0.99 },
          transition: { duration: reduceMotion ? 0 : 0.42, ease: EASE },
        }
      : {
          initial: { x: reduceMotion ? 0 : side === 'right' ? '100%' : '-100%' },
          animate: { x: 0 },
          exit: { x: reduceMotion ? 0 : side === 'right' ? '100%' : '-100%' },
          transition: { duration: reduceMotion ? 0 : 0.48, ease: EASE },
        };

  const positionClasses =
    side === 'right'
      ? 'justify-end'
      : side === 'left'
        ? 'justify-start'
        : 'items-center justify-center overflow-y-auto p-3 sm:p-6';

  const panelSizeClasses =
    side === 'center'
      ? 'max-h-[calc(100svh-1.5rem)] w-full sm:max-w-2xl lg:max-w-[1000px]'
      : 'h-full w-full max-w-[440px]';

  const portalTarget = typeof document !== 'undefined' ? document.body : null;
  if (!portalTarget) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className={cn('fixed inset-0 z-[110] flex', positionClasses)}>
          <motion.div
            {...overlayMotion}
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-espresso/78 backdrop-blur-[3px]"
          />
          <motion.div
            {...panelMotion}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={cn(
              'relative z-10 flex flex-col overflow-hidden bg-bg text-fg shadow-[0_30px_90px_rgba(0,0,0,0.4)] outline-none',
              panelSizeClasses,
              className,
            )}
          >
            {showHeader ? (
              <header className="flex flex-none items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
                <h2 id={titleId} className="font-serif text-[1.75rem] leading-none sm:text-[2rem]">
                  {title}
                </h2>
                <div className="flex items-center gap-1">
                  {headerAction}
                  <button type="button" onClick={onClose} aria-label={`Close ${title}`} className="icon-btn">
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>
              </header>
            ) : (
              <>
                <h2 id={titleId} className="sr-only">
                  {title}
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={`Close ${title}`}
                  className="icon-btn absolute right-3 top-3 z-30 bg-bg/90 backdrop-blur-md"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </>
            )}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    portalTarget,
  );
}

import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function BrewTimer({ time, pourOver }: { time: string; pourOver: boolean }) {
  const [minutes, seconds] = time.split(':').map(Number);
  const duration = (minutes * 60 + seconds) * 1000;
  const [remaining, setRemaining] = useState(duration);
  const [deadline, setDeadline] = useState<number | null>(null);

  useEffect(() => {
    if (deadline === null) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, deadline - Date.now());
      setRemaining(left);
      if (!left) setDeadline(null);
    }, 200);
    return () => window.clearInterval(timer);
  }, [deadline]);

  const left = Math.ceil(remaining / 1000);
  const stage = !left ? (pourOver ? 'Swirl and serve' : 'Press and pour')
    : !pourOver ? 'Steep' : duration - remaining < 40000 ? 'Bloom · 30 g' : 'Pour to 250 g';

  function toggle() {
    if (deadline !== null) {
      setRemaining(Math.max(0, deadline - Date.now()));
      setDeadline(null);
    } else {
      if (!remaining) setRemaining(duration);
      setDeadline(Date.now() + (remaining || duration));
    }
  }

  const started = remaining !== duration || deadline !== null;
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <button type="button" onClick={toggle} className="btn btn-ink tabular-nums">
        {deadline !== null ? 'Pause' : !left ? 'Restart' : started ? 'Resume' : 'Start timer'}
        <span role="timer">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
      </button>
      {started && (
        <button type="button" className="icon-btn" aria-label="Reset brew timer"
          onClick={() => { setDeadline(null); setRemaining(duration); }}>
          <RotateCcw size={17} />
        </button>
      )}
      <span className="text-sm text-muted" aria-live="polite">{started ? stage : ''}</span>
    </div>
  );
}

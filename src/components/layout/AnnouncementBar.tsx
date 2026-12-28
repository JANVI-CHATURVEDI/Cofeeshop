export function AnnouncementBar({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div
      className={`overflow-hidden bg-espresso text-ivory transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        collapsed ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
      }`}
      aria-hidden={collapsed}
    >
      <div className="wrap flex h-9 items-center justify-between gap-4 text-[9.5px] font-semibold uppercase tracking-[0.19em] text-ivory/78">
        <span className="truncate">Complimentary shipping over ₹999</span>
        <span className="hidden shrink-0 items-center gap-2.5 whitespace-nowrap lg:inline-flex">
          <span className="info-dot" />
          Roasted Tuesdays &amp; Fridays in Bengaluru
          <span className="info-dot" />
        </span>
        <span className="hidden shrink-0 whitespace-nowrap md:inline">Small-batch · Single-estate · Slow</span>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";

/**
 * A modern phone frame, drawn in CSS (no device artwork). The screen is 300×620 design px; the whole phone
 * scales with `className` (e.g. a transform) so it fits small screens.
 */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative h-[652px] w-[320px] shrink-0 rounded-[52px] bg-[#111] p-[10px] shadow-[0_50px_100px_-30px_rgba(15,61,46,.45),inset_0_0_0_2px_#2a2a2c] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[42px] bg-ios">
        <div className="absolute top-2.5 left-1/2 z-30 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
        <StatusBar />
        {children}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex h-11 items-center justify-between px-7 text-[12px] font-semibold text-ink">
      <span>9:41</span>
      <span className="flex items-center gap-1" aria-hidden>
        <svg viewBox="0 0 18 12" className="h-2.5 w-4" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5" width="3" height="7" rx="1" />
          <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-2.5 w-5" fill="none" stroke="currentColor">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3" opacity=".4" />
          <rect x="2" y="2" width="17" height="8" rx="1.8" fill="currentColor" stroke="none" />
          <path d="M24.5 4v4" strokeLinecap="round" opacity=".4" />
        </svg>
      </span>
    </div>
  );
}

import type { ReactNode } from "react";

/**
 * An Android phone (Pixel-style: punch-hole camera, Android status bar, gesture bar), drawn in CSS. Savvo is
 * Android-first, so the mockups never show an iPhone. The screen is 300×632 design px; scale the whole phone
 * with `className` (e.g. a transform) to fit small screens.
 */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative h-[652px] w-[320px] shrink-0 ${className}`}>
      {/* Power and volume keys on the right edge. */}
      <span className="absolute top-[150px] -right-[3px] h-14 w-[4px] rounded-r bg-[#2a2d2c]" aria-hidden />
      <span className="absolute top-[230px] -right-[3px] h-24 w-[4px] rounded-r bg-[#2a2d2c]" aria-hidden />
      <div className="relative h-full w-full rounded-[44px] bg-[#1b1d1c] p-[9px] shadow-[0_40px_80px_-30px_rgba(15,61,46,.45)] dark:shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)] dark:ring-1 dark:ring-white/10">
        <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-ios">
          <span
            className="absolute top-[11px] left-1/2 z-30 size-[13px] -translate-x-1/2 rounded-full bg-black ring-2 ring-black/40"
            aria-hidden
          />
          <StatusBar />
          {children}
          <span
            className="absolute bottom-[6px] left-1/2 z-30 h-[4px] w-[96px] -translate-x-1/2 rounded-full bg-ink/70"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}

/** Android status bar: time on the left, Wi-Fi, signal and battery on the right. */
function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex h-9 items-center justify-between px-6 text-[12px] font-medium text-ink">
      <span>9:41</span>
      <span className="flex items-center gap-1.5" aria-hidden>
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
          <path d="M12 20.5 1.5 8.4C4.4 6 8 4.6 12 4.6s7.6 1.4 10.5 3.8L12 20.5z" />
        </svg>
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
          <path d="M21 3v18H3L21 3z" />
        </svg>
        <svg viewBox="0 0 12 22" className="h-3.5 w-2" fill="currentColor">
          <path d="M4 0h4v2h2.2c.9 0 1.8.8 1.8 1.8v16.4c0 1-.9 1.8-1.8 1.8H1.8C.8 22 0 21.2 0 20.2V3.8C0 2.8.8 2 1.8 2H4V0z" />
        </svg>
      </span>
    </div>
  );
}

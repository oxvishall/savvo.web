import { site } from "@/lib/site";

/** "savvo | UPI expense tracker": the name with what the app does. Takes its colour from the text around it. */
export function Wordmark({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="font-display leading-none tracking-[-0.01em]" style={{ fontSize: size }}>
        savvo
      </span>
      <span className="sr-only">, {site.descriptor}</span>
      <span className="mx-[0.3em] w-px bg-current opacity-60" style={{ height: size * 0.8 }} aria-hidden />
      <span className="leading-[1.14] font-semibold" style={{ fontSize: size * 0.35 }} aria-hidden>
        UPI expense
        <br />
        tracker
      </span>
    </span>
  );
}

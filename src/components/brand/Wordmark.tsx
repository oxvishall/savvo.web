import { site } from "@/lib/site";

/** "savvo | UPI expense tracker": the name never appears without saying what the app does. */
export function Wordmark({ size = 26, tone = "ink" }: { size?: number; tone?: "ink" | "light" }) {
  const name = tone === "light" ? "text-white" : "text-heading";
  const accent = tone === "light" ? "text-mint" : "text-accent";
  const rule = tone === "light" ? "bg-mint/70" : "bg-deep";
  return (
    <span className="inline-flex items-center">
      <span className={`font-extrabold leading-none tracking-[-0.005em] ${name}`} style={{ fontSize: size }}>
        savvo
      </span>
      <span className="sr-only">, {site.descriptor}</span>
      <span className={`mx-[0.28em] w-[1.5px] ${rule}`} style={{ height: size * 0.8 }} aria-hidden />
      <span className={`font-semibold leading-[1.12] ${accent}`} style={{ fontSize: size * 0.36 }} aria-hidden>
        UPI expense
        <br />
        tracker
      </span>
    </span>
  );
}

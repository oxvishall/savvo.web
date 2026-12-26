import type { ComponentProps } from "react";
import { City } from "./City";

/** The skyline across the whole page: drawn once for phones and once for wide screens, so windows keep their shape. */
export function CityStrip({ className = "", ...city }: Omit<ComponentProps<typeof City>, "slot" | "height">) {
  return (
    <div className={`h-[150px] sm:h-[min(20vw,31svh)] ${className}`}>
      <City {...city} slot={12.6} height={150} className="sm:hidden" />
      <City {...city} slot={48} height={300} className="hidden sm:block" />
    </div>
  );
}

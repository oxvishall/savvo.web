/** Category glyphs in the spirit of the app's Cupertino icons. */
const paths = {
  food: "M7 4v6a2 2 0 0 0 2 2v8h2v-8a2 2 0 0 0 2-2V4h-1.5v5h-1V4h-1v5h-1V4H7zm9 0c-1.7 0-3 1.8-3 4.5V13h2v7h2V4h-1z",
  travel:
    "M6.5 6.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11v7a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H8v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7l1.5-4.5zM8 9.5l-.8 2.5h9.6L16 9.5H8zM7.5 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  fuel: "M12 3s-6 6.6-6 10.5a6 6 0 0 0 12 0C18 9.6 12 3 12 3zm-2.5 11a2.5 2.5 0 0 0 2.5 2.5v1.5a4 4 0 0 1-4-4h1.5z",
  groceries: "M7 8V7a5 5 0 0 1 10 0v1h2.5l-1 12h-13l-1-12H7zm2 0h6V7a3 3 0 0 0-6 0v1z",
  bills: "M13 2 5 13.5h5.5L9.5 22 19 9.5h-5.8L13 2z",
  chai: "M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8zm11 1h1.5a2.5 2.5 0 0 1 0 5H16v-1.6h1.5a.9.9 0 0 0 0-1.8H16V9zM4 20h13v1.5H4V20zM8 2.5c.8.8.8 1.7 0 2.5M11 2.5c.8.8.8 1.7 0 2.5",
  salary: "M3 7h18v10H3V7zm2 2v6h14V9H5zm7 1.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z",
  fun: "M3 5h18v14H3V5zm2 2v2h2V7H5zm0 4v2h2v-2H5zm0 4v2h2v-2H5zm12-8v2h2V7h-2zm0 4v2h2v-2h-2zm0 4v2h2v-2h-2zM9 7v4h6V7H9zm0 6v4h6v-4H9z",
  health: "M12 20.5 4.2 12.8a5 5 0 0 1 7-7.1l.8.8.8-.8a5 5 0 0 1 7 7.1L12 20.5z",
  shopping: "M6 7h12l-1 13H7L6 7zm3 0a3 3 0 0 1 6 0h-1.6a1.4 1.4 0 0 0-2.8 0H9z",
} as const;

export type Glyph = keyof typeof paths;

/** The outline of a category's icon, on a 24 × 24 grid. */
export const categoryPath = (name: Glyph) => paths[name];

export function CategoryIcon({ name, className = "size-4" }: { name: Glyph; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}

/** The app's strong colour for each category, used on icons and bars. */
export const categoryColor: Record<Glyph, string> = {
  food: "#e8762b",
  chai: "#e8762b",
  groceries: "#e8762b",
  travel: "#3a8ee6",
  fuel: "#3a8ee6",
  bills: "#e0b12a",
  fun: "#8a5cea",
  health: "#8a5cea",
  shopping: "#8a5cea",
  salary: "#17a673",
};

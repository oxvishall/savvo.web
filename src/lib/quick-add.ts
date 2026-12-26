import type { Glyph } from "@/components/phone/icons";

const words: [RegExp, string, Glyph][] = [
  [/\b(?:petrol|diesel|fuel|cng)/, "Fuel", "fuel"],
  [
    /\b(?:chai|tea|coffee|lunch|dinner|breakfast|swiggy|zomato|biryani|dosa|idli|samosa|snack|food|pizza|momo)/,
    "Food",
    "food",
  ],
  [/\b(?:autos?\b|uber|ola|cab|taxi|metro|bus|train|rapido|flight|parking|toll)/, "Travel", "travel"],
  [/\b(?:milk|doodh|vegetable|sabzi|sabji|grocer|kirana|blinkit|zepto|fruit|egg|rice|atta)/, "Groceries", "groceries"],
  [/\b(?:recharge|wifi|electric|bill|broadband|water|gas|dth)/, "Bills", "bills"],
  [/\b(?:movie|cinema|netflix|game|concert|spotify|party)/, "Fun", "fun"],
  [/\b(?:medicine|doctor|pharma|gym|hospital|tablet)/, "Health", "health"],
  [/\b(?:shirt|shoe|amazon|flipkart|cloth|dress|myntra|saree|bag)/, "Shopping", "shopping"],
];

export type QuickAdd = { amount: number; note: string; category: string; glyph: Glyph | null };

/** A small version of the app's quick add for the website: "200 petrol" → ₹200, Petrol, Fuel. */
export function quickAdd(text: string): QuickAdd | null {
  const m = text.match(/(\d[\d,]{0,8}(?:\.\d{1,2})?)/);
  const amount = m ? Number(m[1].replace(/,/g, "")) : 0;
  if (!m || !amount) return null;
  const note = text
    .replace(m[0], " ")
    .replace(/₹|\brs\.?\b|\brupees?\b/gi, " ")
    .replace(/\b(for|on|to|paid)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const hit = words.find(([re]) => re.test(note.toLowerCase()));
  return {
    amount,
    note: note ? note[0].toUpperCase() + note.slice(1) : "",
    category: hit?.[1] ?? "Other",
    glyph: hit?.[2] ?? null,
  };
}

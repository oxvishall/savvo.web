/** One day of the month: what was spent, and in how many payments. */
export type Day = { spent: number; payments: number };

/** December 2026, made up. The same month as the app's screens on this site: ₹28,997 by the 26th. */
export const december: Day[] = [
  [640, 5],
  [1180, 8],
  [420, 4],
  [160, 2],
  [860, 6],
  [540, 5],
  [1240, 8],
  [980, 7],
  [300, 3],
  [720, 5],
  [1460, 9],
  [1890, 10],
  [2310, 12],
  [880, 6],
  [240, 2],
  [0, 0],
  [610, 5],
  [1120, 7],
  [2247, 11],
  [1640, 9],
  [930, 6],
  [1270, 8],
  [2640, 14],
  [2120, 11],
  [1550, 9],
  [1050, 3],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
].map(([spent, payments]) => ({ spent, payments }));

/** Index of "today", the 26th; later days are lots still to be built on. */
export const TODAY = 25;

/** Each day's height, 0 to 1. Softened, so one rent payment doesn't flatten every other day (as in the app). */
export function heightsOf(days: Day[]): number[] {
  const most = Math.max(1, ...days.map((d) => d.spent));
  // Rounded, because a server and a browser can differ in the last decimal and React compares the drawings.
  return days.map((d) => Math.round((d.spent / most) ** 0.62 * 1000) / 1000);
}

/** ₹ with Indian grouping (₹1,25,000), like the app's formatRupees. */
export const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const weekdays = ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"]; // 1 December 2026 is a Tuesday.

/** What the app says about a day: "₹2,310 on Sun, 13 Dec, in 12 payments". */
export function sentence(day: Day, i: number, today = TODAY): string {
  const count = `${day.payments} payment${day.payments === 1 ? "" : "s"}`;
  if (i > today) return `${weekdays[i % 7]}, ${i + 1} Dec is still to come`;
  if (day.payments === 0) return `Nothing spent on ${weekdays[i % 7]}, ${i + 1} Dec`;
  if (i === today) return `${rupees(day.spent)} today, in ${count}`;
  return `${rupees(day.spent)} on ${weekdays[i % 7]}, ${i + 1} Dec, in ${count}`;
}

/** Accepts 07…, 01…, 02…, 03…, 08… or +44… and returns E.164, or null. */
export function toE164(input: string): string | null {
  let s = input.replace(/[\s().-]/g, "");
  if (s.startsWith("0044")) s = "+44" + s.slice(4);
  if (s.startsWith("+44")) s = "0" + s.slice(3).replace(/^0/, "");
  return /^0(7\d{9}|[123]\d{8,9}|8\d{8,9})$/.test(s) ? "+44" + s.slice(1) : null;
}
export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

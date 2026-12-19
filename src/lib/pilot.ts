// Pages with an English version at /en/<path>. Keep in step with src/app/en/extras.ts.
export const translated = [
  "persona", "love", "money", "cutoff", "impression", "helper", "kkondae",
  "procrastination", "ideal-love", "villain", "intuition", "scent-aura", "scent",
  "jealousy", "groupchat", "drinking", "recharge", "reconcile", "travel",
  "pokerface", "comfort", "dopamine", "hwagae", "breakup", "decision", "nunchi",
  "spending", "charisma", "foodie", "secret-keeper", "gift-sense",
  "night-owl", "empathy", "pet", "trope", "manifest", "soundtrack",
] as const;
export const paths = ["/", "/saju-2027", "/pastlife", "/flirting", "/gift", ...translated.map(slug => "/" + slug)];
// English-only pages: the Korean path redirects to /en/<path>.
export const englishOnly = ["korea-match"];
// Korean-only pages (the 60 day-pillar dictionary).
export const koreanOnly = ["ilju"];
export function isPilot(path: string) {
  return paths.some(item => item === path);
}
export function koreanPath(path: string) {
  return path === "/en" ? "/" : path.startsWith("/en/") ? path.slice(3) : path;
}
export function englishPath(path: string) {
  return path === "/" || !isPilot(path) ? "/en" : "/en" + path;
}
export function countryOf(headers: Headers) {
  const code = headers.get("x-vercel-ip-country")?.trim().toUpperCase();
  return code && /^[A-Z]{2}$/.test(code) && !["XX","ZZ"].includes(code) ? code : "";
}
export function preferredLocale(headers: Headers, choice?: string) {
  if (choice === "ko" || choice === "en") return choice;
  const country = countryOf(headers);
  if (country) return country === "KR" ? "ko" : "en";
  const browser = headers.get("accept-language")?.split(",")[0].trim().toLowerCase();
  return !browser || browser === "*" || /^ko(?:-|;|$)/.test(browser) ? "ko" : "en";
}

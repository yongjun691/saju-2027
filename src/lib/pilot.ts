// Pages with an English version at /en/<path>. Keep in step with src/app/en/extras.ts.
export const translated = [
  "persona", "love", "money", "cutoff", "impression", "helper", "kkondae",
  "procrastination", "ideal-love", "villain", "intuition", "scent-aura", "scent",
  "jealousy", "groupchat", "drinking", "recharge", "reconcile", "travel",
  "pokerface", "comfort", "dopamine", "hwagae", "breakup", "decision", "nunchi",
  "spending", "charisma", "foodie", "secret-keeper", "gift-sense",
  "study", "roommate", "zombie", "spouse", "clutter",
  "night-owl", "empathy", "pet", "trope", "manifest", "soundtrack", "mbti", "joseon-me", "heist",
] as const;
export const paths = ["/", "/guide", "/privacy", "/about", "/contact", "/terms", "/daily", "/duo", "/saju-2027", "/pastlife", "/flirting", "/gift", ...translated.map(slug => "/" + slug)];
// English exclusives have no matching Korean quiz. Offer the Korean home instead.
export const englishOnly = ["korea-match", "soulmate", "zodiac", "roman-empire", "battery", "bag", "flags", "roadtrip", "plant"];
// Informational pages should route like English exclusives without counting as quizzes.
export const englishRoutes = [...englishOnly, "affiliate-disclosure"];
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
  // Geography is only used for shopping. Honour q weights and break ties by order.
  let best = 0;
  let language = "";
  for (const raw of (headers.get("accept-language") ?? "").split(",")) {
    const [tag, ...params] = raw.trim().toLowerCase().split(/\s*;\s*/);
    if (!/^[a-z]{2,8}(-[a-z0-9]+)*$/.test(tag)) continue;
    const weight = params.find(p => /^q\s*=/.test(p));
    const q = weight ? Number(weight.split("=")[1]) : 1;
    if (q > best && q <= 1) {
      language = tag.split("-")[0];
      best = q;
    }
  }
  return language === "ko" ? "ko" : "en";
}

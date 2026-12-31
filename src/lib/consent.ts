// Cookie choices for the whole site. Essential storage is always on and is not listed here.
export type Choice = { analytics: boolean; ads: boolean };
export type Consent = Choice & { ready: boolean; decided: boolean };
export type Region = "eea" | "uk" | "ch" | "us" | "other";
export type Policy = { region: Region; before: Choice };

const key = "saju.consent.v1";
const oldAdsterraKey = "saju.adsterra.v1";
const version = 1;
const changed = "saju-consent";
const lifetime = 365 * 86400000;

const eea = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE".split(" "));
const ask: Choice = { analytics: false, ads: false };
// What may run before the visitor answers. Every region asks first today.
const before: Record<Region, Choice> = { eea: ask, uk: ask, ch: ask, us: ask, other: ask };

// Pass a country code such as countryOf(request.headers) from lib/pilot.
export function consentPolicy(country: string): Policy {
  const region: Region = eea.has(country) ? "eea" : country === "GB" ? "uk"
    : country === "CH" ? "ch" : country === "US" ? "us" : "other";
  return { region, before: before[region] };
}

// To vary the rules by region, send the country to the browser and call activatePolicy(country).
let policy = consentPolicy("");
export function activatePolicy(country: string) {
  policy = consentPolicy(country);
  snapshot = undefined;
  window.dispatchEvent(new Event(changed));
}

const onServer: Consent = { ready: false, decided: false, analytics: false, ads: false };
export const serverConsent = () => onServer;

function parse(raw: string | null): Choice | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (value?.v !== version || typeof value.analytics !== "boolean" || typeof value.ads !== "boolean") return null;
    const age = Date.now() - Date.parse(value.at);
    return age < lifetime ? { analytics: value.analytics, ads: value.ads } : null;
  } catch {
    return null;
  }
}

// React compares snapshots by identity, so reuse one until the stored text changes.
let snapshot: { raw: string | null; value: Consent } | undefined;
let memory: string | undefined; // Used when the browser blocks storage.
export function readConsent(): Consent {
  let raw = memory ?? null;
  if (memory === undefined) {
    try { raw = localStorage.getItem(key); } catch { /* Ask again on the next page. */ }
  }
  if (!snapshot || snapshot.raw !== raw) {
    const saved = parse(raw);
    snapshot = { raw, value: { ready: true, decided: !!saved, ...(saved ?? policy.before) } };
  }
  return snapshot.value;
}

export function saveConsent({ analytics, ads }: Choice) {
  const raw = JSON.stringify({ v: version, analytics, ads, at: new Date().toISOString() });
  try {
    localStorage.setItem(key, raw);
    localStorage.removeItem(oldAdsterraKey);
    memory = undefined;
  } catch {
    memory = raw;
  }
  window.dispatchEvent(new Event(changed));
}

export function subscribeConsent(update: () => void) {
  const names = [changed, "storage", "pageshow"];
  names.forEach(name => window.addEventListener(name, update));
  return () => names.forEach(name => window.removeEventListener(name, update));
}

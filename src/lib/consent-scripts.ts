import type { Choice } from "./consent";

type Vendor = {
  dataLayer?: unknown[];
  adsbygoogle?: unknown[] & { pauseAdRequests?: 0 | 1 };
  [disableGa: `ga-disable-${string}`]: boolean;
};
const vendor = () => window as unknown as Vendor;

// Google Consent Mode v2. gtag.js reads only Arguments objects from the queue.
let last = "";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (vendor().dataLayer ??= []).push(arguments);
}
export function applyConsentMode({ analytics, ads }: Choice, gaId?: string) {
  const word = (allowed: boolean) => allowed ? "granted" : "denied";
  const signals = (a: boolean, b: boolean) => ({
    ad_storage: word(a), ad_user_data: word(a), ad_personalization: word(a), analytics_storage: word(b),
  });
  if (gaId) vendor()[`ga-disable-${gaId}`] = !analytics;
  const denied = JSON.stringify(signals(false, false));
  if (!last) {
    gtag("consent", "default", signals(false, false));
    last = denied;
  }
  const next = JSON.stringify(signals(ads, analytics));
  if (next === last) return;
  gtag("consent", "update", signals(ads, analytics));
  last = next;
}

// Remove first-party Google cookies for anything the visitor refused.
export function clearCookies({ analytics, ads }: Choice) {
  const host = location.hostname.split(".");
  const domains = ["", ...host.slice(0, -1).map((_, i) => "; domain=." + host.slice(i).join("."))];
  for (const item of document.cookie.split("; ")) {
    const name = item.split("=")[0];
    if (!(!analytics && /^_ga(_|$)/.test(name)) && !(!ads && /^(__gads|__gpi|__eoi|_gcl_.*)$/.test(name))) continue;
    for (const domain of domains) document.cookie = name + "=; path=/; max-age=0" + domain;
  }
}

// Auto ads need only the base tag. Withdrawal pauses requests and removes ads already on the page.
const tagId = "adsense-tag";
export function setAdsense(allowed: boolean, client: string) {
  const loaded = document.getElementById(tagId);
  if (!allowed && !loaded) return;
  const queue = vendor().adsbygoogle ??= [];
  queue.pauseAdRequests = allowed ? 0 : 1;
  if (!allowed) {
    document.querySelectorAll(".google-auto-placed, ins.adsbygoogle").forEach(node => node.remove());
    return;
  }
  if (loaded) return;
  const script = document.createElement("script");
  script.id = tagId;
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + client;
  document.head.appendChild(script);
}

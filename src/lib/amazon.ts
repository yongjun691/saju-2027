const domains: Record<string, string> = {
  US:"com", CA:"ca", GB:"co.uk", DE:"de", FR:"fr", IT:"it", ES:"es", NL:"nl",
  SE:"se", PL:"pl", JP:"co.jp", AU:"com.au", SG:"sg", IN:"in", BR:"com.br",
  MX:"com.mx", AE:"ae", SA:"sa", BE:"com.be", IE:"ie", TR:"com.tr",
};
// Public Associates tracking IDs. A store's environment variable overrides
// its default. Set AMAZON_TAG_US to an empty string to turn off the US fallback.
const defaultTags: Record<string,string> = { US: "saju2027-20" };
// AMAZON_LINK_MODE chooses one routing system, so a click is never routed twice.
// "local" (default): a country's own store when its tag is set, otherwise the US store.
// "onelink": one US link for everyone, and OneLink forwards visitors where it is active.
// Anything else is treated as US links only.
export type Market = { country: string; host: string; tag: string };
export function marketFor(country: string, env: Record<string,string | undefined>): Market | null {
  if (country === "KR" || !country) return null;
  const read = (key: string) => (env["AMAZON_TAG_" + key] ?? defaultTags[key])?.trim();
  const local = (env.AMAZON_LINK_MODE?.trim().toLowerCase() || "local") === "local";
  for (const key of local ? [country, "US"] : ["US"]) {
    if (!Object.hasOwn(domains, key)) continue;
    const tag = read(key);
    // A US tracking ID pasted into another store's setting would not earn there.
    if (key !== "US" && tag && tag.toLowerCase() === read("US")?.toLowerCase()) continue;
    if (tag && /^[a-z0-9][a-z0-9-]{0,62}-[0-9]{2}$/i.test(tag)) {
      return { country: key, host: "www.amazon." + domains[key], tag };
    }
  }
  return null;
}
export function productSearch(market: Market, item: string) {
  const url = new URL("https://" + market.host + "/s");
  url.searchParams.set("k", item);
  url.searchParams.set("tag", market.tag);
  return url.href;
}

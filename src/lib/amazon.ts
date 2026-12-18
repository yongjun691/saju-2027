const domains: Record<string, string> = {
  US:"com", CA:"ca", GB:"co.uk", DE:"de", FR:"fr", IT:"it", ES:"es", NL:"nl",
  SE:"se", PL:"pl", JP:"co.jp", AU:"com.au", SG:"sg", IN:"in", BR:"com.br",
  MX:"com.mx", AE:"ae", SA:"sa", BE:"com.be", IE:"ie", TR:"com.tr",
};
// Public Associates tracking IDs. A store's environment variable overrides
// its default. Set AMAZON_TAG_US to an empty string to turn off the US fallback.
const defaultTags: Record<string,string> = { US: "saju2027-20" };
export type Market = { country: string; host: string; tag: string };
export function marketFor(country: string, env: Record<string,string | undefined>): Market | null {
  if (country === "KR" || !country) return null;
  for (const key of [country, "US"]) {
    if (!Object.hasOwn(domains, key)) continue;
    const tag = (env["AMAZON_TAG_" + key] ?? defaultTags[key])?.trim();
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

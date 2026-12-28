import type { Market } from "@/lib/amazon";

// Every paid link shares these attributes. Plain HTTPS anchors let the phone decide
// between the Amazon app and the web page, including inside social in-app browsers.
// No noreferrer: Associates policy 6(v) expects Amazon to be able to see which site sent the click.
export const paidLink = { target: "_blank", rel: "nofollow sponsored noopener" } as const;

export type LinkProblem = "not-a-url" | "short-link" | "wrong-store" | "not-a-product" | "wrong-tag";
export type LinkCheck = { ok: true; href: string } | { ok: false; reason: LinkProblem };

const reject = (reason: LinkProblem): LinkCheck => ({ ok: false, reason });

// Accept a full SiteStripe product URL only, so its store and tracking ID stay auditable.
export function checkProductLink(value: string, market: Pick<Market, "host" | "tag">): LinkCheck {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return reject("not-a-url");
  }
  if (/^(amzn\.[a-z]+|a\.co)$/.test(url.hostname)) return reject("short-link");
  if (url.origin !== "https://" + market.host || url.username || url.password) return reject("wrong-store");
  if (!/^\/(?:[^/]+\/)?(?:dp|gp\/product)\/[A-Z0-9]{10}(?:\/|$)/i.test(url.pathname)) return reject("not-a-product");
  const tags = url.searchParams.getAll("tag");
  if (!market.tag || tags.length !== 1 || tags[0] !== market.tag) return reject("wrong-tag");
  return { ok: true, href: value };
}

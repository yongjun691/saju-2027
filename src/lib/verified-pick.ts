import type { Market } from "./amazon";
import { IMAGE_SLOT, URL_SLOT, type Product } from "@/data/amazonProducts";

// A draft is an editorial idea. It cannot become a link or issue an image request.
export function verifiedPick(product: Product, market?: Market | null) {
  if (!market) return null;
  const { country, tag, host } = market;
  if (country !== "US" && country !== "CA" && country !== "GB") return null;
  const hosts = { US: "www.amazon.com", CA: "www.amazon.ca", GB: "www.amazon.co.uk" };
  const { siteStripeUrl, imageUrl, status } = product.listings[country];
  if (host !== hosts[country] || !tag || status !== "verified" || siteStripeUrl === URL_SLOT) return null;
  let url: URL;
  try {
    url = new URL(siteStripeUrl);
  } catch {
    return null;
  }
  // Require a full SiteStripe product URL so the destination and tag are auditable.
  if (url.origin !== "https://" + host || url.username || url.password ||
      !/^\/(?:[\w-]+\/)?(?:dp|gp\/product)\/[A-Z0-9]{10}(?:\/|$)/i.test(url.pathname) ||
      url.searchParams.getAll("tag").length !== 1 || url.searchParams.get("tag") !== tag) return null;

  const image = imageUrl !== IMAGE_SLOT && /^\/images\/(?:[\w-]+\/)*[\w-]+\.(?:webp|avif|png|jpe?g)$/i.test(imageUrl)
    ? imageUrl : null;
  return { href: siteStripeUrl, image };
}

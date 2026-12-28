import type { Market } from "./amazon";
import { IMAGE_SLOT, type Product } from "@/data/amazonProducts";
import { checkProductLink } from "@/utils/affiliateLink";

// A draft is an editorial idea. It cannot become a link or issue an image request.
export function verifiedPick(product: Product, market?: Market | null) {
  if (!market) return null;
  const { country, host } = market;
  if (country !== "US" && country !== "CA" && country !== "GB") return null;
  const hosts = { US: "www.amazon.com", CA: "www.amazon.ca", GB: "www.amazon.co.uk" };
  const { siteStripeUrl, imageUrl, status } = product.listings[country];
  if (host !== hosts[country] || status !== "verified") return null;
  const link = checkProductLink(siteStripeUrl, market);
  if (!link.ok) return null;

  const image = imageUrl !== IMAGE_SLOT && /^\/images\/(?:[\w-]+\/)*[\w-]+\.(?:webp|avif|png|jpe?g)$/i.test(imageUrl)
    ? imageUrl : null;
  return { href: link.href, image };
}

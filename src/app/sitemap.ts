import type { MetadataRoute } from "next";
import { ILJU_DB } from "@/data/iljuData";
import { translated, englishOnly } from "@/lib/pilot";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://saju2027.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const iljuPages: MetadataRoute.Sitemap = Object.keys(ILJU_DB).map((id) => ({
    url: `${SITE_URL}/ilju/${encodeURIComponent(id)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/ilju`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/gift`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...["/en", "/en/saju-2027", "/en/flirting", "/en/pastlife", "/en/gift", ...[...englishOnly, ...translated].map((slug) => "/en/" + slug)].map((path) => ({
      url: SITE_URL + path, lastModified: now,
    })),
    ...["/daily","/duo","/en/daily","/en/duo"].map(path=>({url:SITE_URL+path,lastModified:now})),
    ...iljuPages,
  ];
}

import type { Metadata } from "next";
import { pageMeta, shareImage } from "@/lib/siteInfo";

const title = "Gift Ideas by Five Elements & Korean Zodiac | K-Saju.zip";
const description = "Explore gift ideas by Wood, Fire, Earth, Metal or Water, find a Korean zodiac keepsake and copy a personal note to go with it.";
const meta = pageMeta("/gift", true, title, description);
export const metadata: Metadata = {
  ...meta,
  openGraph: { title, description, url: meta.alternates.canonical, siteName: "K-Saju.zip", type: "website", locale: "en_US", images: [shareImage] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

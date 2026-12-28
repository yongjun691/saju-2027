import type { Metadata } from "next";
import { shareImage } from "@/lib/siteInfo";
import { EnglishNav } from "./navigation";
import "./pilot.css";

export const metadata: Metadata = {
  title: "2027 Korean Fortune Reading & Free Quizzes | K-Saju.zip",
  description:"Meet your guardian, explore your 2027 love and money fortunes, or discover your Korean zodiac personality. Free, no sign-up.",
  openGraph: { siteName:"K-Saju.zip", locale:"en_US", type:"website", images:[shareImage] },
  twitter: { card:"summary_large_image", images:[shareImage.url] },
};
export default function EnglishLayout({children}:{children:React.ReactNode}) {
  return <div lang="en" className="ks"><EnglishNav />{children}

  </div>;
}

import type { Metadata } from "next";
import { quizMeta } from "@/lib/siteInfo";
import KoreaMatch from "./korea-match";

export const metadata: Metadata = quizMeta("korea-match",
  "Korean Saju × Your Korean Soul City & K-Food Match",
  "Your birth date and 6 travel questions reveal the Korean city, K-food and 2027 season that match your saju. Free, no sign-up.");

export default function Page() {
  return <KoreaMatch />;
}

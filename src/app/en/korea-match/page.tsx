import type { Metadata } from "next";
import KoreaMatch from "./korea-match";

export const metadata: Metadata = {
  title: "Korean Saju × Your Korean Soul City & K-Food Match | K-Saju.zip",
  description: "Your birth date and 6 travel questions reveal the Korean city, K-food and 2027 season that match your saju. Free, no sign-up.",
};

export default function Page() {
  return <KoreaMatch />;
}

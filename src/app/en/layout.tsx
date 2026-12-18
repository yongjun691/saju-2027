import type { Metadata } from "next";
import { EnglishNav } from "./navigation";
import "./pilot.css";

export const metadata: Metadata = {
  title: "K-Saju.zip | 34 free Korean astrology quizzes",
  description:"Meet your 2027 guardian, visit a past life in Korea, find your flirting style and 31 more saju quizzes. Free, no sign-up.",
  openGraph: { siteName:"K-Saju.zip", locale:"en_US", type:"website" },
};
export default function EnglishLayout({children}:{children:React.ReactNode}) {
  return <div lang="en" className="ks"><EnglishNav />{children}
    <footer>K-Saju.zip · Inspired by Korean saju<br/>For fun and reflection. Your birth date stays in your browser.</footer>
  </div>;
}

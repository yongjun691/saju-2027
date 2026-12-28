import type { Metadata } from "next";
import { quizMeta } from "@/lib/siteInfo";
import SoloQuiz from "../solo";

export const metadata: Metadata = quizMeta("heist",
  "Korean Saju × Heist Crew Role & Mastermind Level",
  "Your birth date and 6 questions assign your official heist crew role, your getting-caught risk and your must-tag accomplice. Free, no sign-up.");

export default function Page() {
  return <SoloQuiz quiz="heist" />;
}

import type { Metadata } from "next";
import SoloQuiz from "../solo";

export const metadata: Metadata = {
  title: "Korean Saju × Heist Crew Role & Mastermind Level | K-Saju.zip",
  description: "Your birth date and 6 questions assign your official heist crew role, your getting-caught risk and your must-tag accomplice. Free, no sign-up.",
};

export default function Page() {
  return <SoloQuiz quiz="heist" />;
}

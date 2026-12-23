import type { Metadata } from "next";
import SoloQuiz from "../solo";

export const metadata: Metadata = {
  title: "Korean Saju × Road Trip Role & Aux Cord Authority | K-Saju.zip",
  description: "Your birth date and 6 questions assign your official road trip role, your aux cord trust level and your 2027 lucky destination vibe. Free, no sign-up.",
};

export default function Page() {
  return <SoloQuiz quiz="roadtrip" />;
}

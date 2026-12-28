import type { Metadata } from "next";
import { quizMeta } from "@/lib/siteInfo";
import SoloQuiz from "../solo";

export const metadata: Metadata = quizMeta("plant",
  "Korean Saju × PlantTok Archetype & 2027 Lucky Plant",
  "Your birth date and 6 questions reveal your plant parent type, your plant survival rate and a 2027 lucky plant linked to your saju element. Free, no sign-up.");

export default function Page() {
  return <SoloQuiz quiz="plant" />;
}

import type { Metadata } from "next";
import { quizMeta } from "@/lib/siteInfo";
import SoloQuiz from "../solo";

export const metadata: Metadata = quizMeta("bag",
  "Korean Saju × What’s In Your Bag & 2027 Lucky Carry",
  "Your birth date and 6 questions reveal your bag personality and the everyday carry linked to your saju element for 2027. Free, no sign-up.");

export default function Page() {
  return <SoloQuiz quiz="bag" />;
}

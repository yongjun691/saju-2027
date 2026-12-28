import type { Metadata } from "next";
import { quizMeta } from "@/lib/siteInfo";
import SoloQuiz from "../solo";

export const metadata: Metadata = quizMeta("flags",
  "Korean Saju × Your Ultimate ‘Beige Flag’ & Hidden Green Flag",
  "Your birth date and 6 questions expose your weirdly specific beige flag, the green flag hiding behind it and your five-element quirk match. Free, no sign-up.");

export default function Page() {
  return <SoloQuiz quiz="flags" />;
}

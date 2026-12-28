import type { Metadata } from "next";
import { quizMeta } from "@/lib/siteInfo";
import MbtiQuiz from "./mbti";

export const metadata: Metadata = quizMeta("mbti",
  "What’s Your MBTI? Quick 16-Type Personality Quiz",
  "Don’t know your MBTI? Answer 8 quick questions to find your four-letter type, your strengths and what to watch out for. Free, unofficial, no sign-up.");

export default function Page() {
  return <MbtiQuiz />;
}

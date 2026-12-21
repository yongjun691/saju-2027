import type { Metadata } from "next";
import MbtiQuiz from "./mbti";

export const metadata: Metadata = {
  title: "What’s Your MBTI? Quick 16-Type Personality Quiz | K-Saju.zip",
  description: "Don’t know your MBTI? Answer 8 quick questions to find your four-letter type, your strengths and what to watch out for. Free, unofficial, no sign-up.",
};

export default function Page() {
  return <MbtiQuiz />;
}

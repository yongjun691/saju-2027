import type { Metadata } from "next";
import JoseonQuiz from "./joseon";

export const metadata: Metadata = {
  title: "Born in Old Korea, Who Would You Be? 50 Korean Historical Figures Quiz | K-Saju.zip",
  description: "Your birth date and 10 quick questions match you with one of 50 famous figures from Korean history, from King Sejong to Yi Sun-sin. Free, no sign-up.",
};

export default function Page() {
  return <JoseonQuiz />;
}

import type { Metadata } from "next";
import SoloQuiz from "../solo";

export const metadata: Metadata = {
  title: "Korean Saju × What’s In Your Bag & 2027 Lucky Carry | K-Saju.zip",
  description: "Your birth date and 6 questions reveal your bag personality and the everyday carry linked to your saju element for 2027. Free, no sign-up.",
};

export default function Page() {
  return <SoloQuiz quiz="bag" />;
}

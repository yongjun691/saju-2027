import type { Metadata } from "next";
import SoloQuiz from "../solo";

export const metadata: Metadata = {
  title: "Korean Saju × Social Battery & Irish Exit Score | K-Saju.zip",
  description: "Your birth date and 6 questions measure your social battery, your Irish exit probability and your 2027 recharge cheat code. Free, no sign-up.",
};

export default function Page() {
  return <SoloQuiz quiz="battery" />;
}

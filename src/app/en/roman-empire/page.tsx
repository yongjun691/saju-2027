import type { Metadata } from "next";
import SoloQuiz from "../solo";

export const metadata: Metadata = {
  title: "Korean Saju × Your 2027 ‘Roman Empire’ & Hyperfixation | K-Saju.zip",
  description: "What lives rent-free in your head at 2 AM? Your birth date and 6 questions reveal your 2027 Roman Empire, hyperfixation level and lucky rabbit-hole element. Free, no sign-up.",
};

export default function Page() {
  return <SoloQuiz quiz="roman-empire" />;
}

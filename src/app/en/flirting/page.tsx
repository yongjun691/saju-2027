import { quizMeta } from "@/lib/siteInfo";
import QuizScreen from "../screen";
export const metadata = quizMeta("flirting", "Your Flirting Style",
  "Six little moments reveal your dohwa, the Korean idea of magnetic charm. Free, no sign-up.");
export default function Page(){ return <QuizScreen quiz="flirting"/>; }

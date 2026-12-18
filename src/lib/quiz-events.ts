import { sendGAEvent } from "@next/third-parties/google";

export function quizEvent(
  event: "test_start" | "test_complete" | "result_view" | "share_click" | "card_save" | "affiliate_click",
  quiz: string, locale: "ko" | "en", store?: string
) {
  if (!process.env.NEXT_PUBLIC_GA_ID) return;
  sendGAEvent("event", event, {
    quiz_id: quiz, quiz_language: locale, ...(store ? {store} : {}),
  });
}

import type { SajuResult } from "./saju";

// Some in-app browsers open a store in the same tab and reload the quiz on Back.
// Keep the last result in this tab only, so the visitor returns to it.
const key = "saju.last-result.v1";
const lifetime = 30 * 60 * 1000;
type Box = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type Saved = { day: SajuResult; answers: number[] };

export function keepResult(quiz: string, day: SajuResult, answers: number[], box?: Box, now = Date.now()) {
  try {
    (box ?? sessionStorage).setItem(key, JSON.stringify({ quiz, day, answers, at: now }));
  } catch { /* Private browsing can block storage. The result still shows. */ }
}

export function forgetResult(box?: Box) {
  try { (box ?? sessionStorage).removeItem(key); } catch { /* Nothing was stored. */ }
}

export function readResult(quiz: string, box?: Box, now = Date.now()): Saved | null {
  try {
    const v = JSON.parse((box ?? sessionStorage).getItem(key) ?? "null");
    if (!v || v.quiz !== quiz || typeof v.at !== "number" || now - v.at > lifetime) return null;
    const pillars = [v.day?.ilju, v.day?.cheongan, v.day?.jiji, v.day?.element, v.day?.yearGapja, v.day?.monthGapja, v.day?.dayGapja];
    if (!pillars.every(x => typeof x === "string" && x)) return null;
    if (!Array.isArray(v.answers) || !v.answers.every(Number.isInteger)) return null;
    return { day: v.day, answers: v.answers };
  } catch { return null; }
}

let checked = false;
// Only the first screen after a Back navigation may restore. Links always open a fresh quiz.
export function returningResult(quiz: string) {
  if (checked) return null;
  checked = true;
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return entry?.type === "back_forward" ? readResult(quiz) : null;
}

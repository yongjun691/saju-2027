import { elements, signs } from "@/data/amazonProducts";

const stems = ["갑을병정무기경신임계", "甲乙丙丁戊己庚辛壬癸"];
const branches = ["자축인묘진사오미신유술해", "子丑寅卯辰巳午未申酉戌亥"];
const branchElements = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];

// Keep the existing scent quiz's tie order for multiple absent elements.
export const elementOrder = [0, 3, 4, 1, 2] as const;

function index(alphabets: string[], letter: string) {
  return Math.max(...alphabets.map(chars => chars.indexOf(letter)));
}

// Count only the visible stems and branches. Never assume a birth hour.
export function visibleCounts(pillars: readonly string[]) {
  if (pillars.length !== 3 && pillars.length !== 4) return null;
  const counts = elements.map(() => 0);
  for (const pillar of pillars) {
    if (!pillar || pillar.length < 2) return null;
    const stem = index(stems, pillar[0]);
    const branch = index(branches, pillar[1]);
    if (stem < 0 || branch < 0 || stem % 2 !== branch % 2) return null;
    counts[Math.floor(stem / 2)]++;
    counts[branchElements[branch]]++;
  }
  return counts;
}

export function giftSignals(pillars: readonly string[]) {
  const counts = visibleCounts(pillars);
  // Day-only legacy profiles do not establish a birth-year animal or a gap.
  if (!counts) return {};
  const missing = elementOrder.filter(i => counts[i] === 0).map(i => elements[i]);
  return {
    zodiac: signs[index(branches, pillars[0][1])],
    missingElement: missing[0],
    otherMissing: missing.slice(1),
    pillarCount: pillars.length,
  };
}

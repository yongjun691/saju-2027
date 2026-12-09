import KoreanLunarCalendar from "korean-lunar-calendar";

export type ElementType = "목" | "화" | "토" | "금" | "수";

export interface SajuResult {
  ilju: string;         // 예: "갑자"
  cheongan: string;     // 예: "갑"
  jiji: string;         // 예: "자"
  element: ElementType; // 일간 오행
  yearGapja: string;    // 예: "병자년"
  monthGapja: string;   // 예: "정유월"
  dayGapja: string;     // 예: "갑자일"
}

export interface CompatibilityResult {
  score: number;
  title: string;
  tags: string[];
  summary: string;
}

const CHEONGAN_ELEMENT: Record<string, ElementType> = {
  갑: "목", 을: "목",
  병: "화", 정: "화",
  무: "토", 기: "토",
  경: "금", 신: "금",
  임: "수", 계: "수",
};

const SANGSAENG: Record<ElementType, ElementType> = {
  목: "화", 화: "토", 토: "금", 금: "수", 수: "목",
};

const CHEONGAN_HAP = ["갑기", "을경", "병신", "정임", "무계"];
const CHEONGAN_CHUNG = ["갑경", "을신", "병임", "정계"];
const JIJI_YUKHAP = ["자축", "인해", "묘술", "진유", "사신", "오미"];
const JIJI_SAMHAP = [
  ["신", "자", "진"],
  ["해", "묘", "미"],
  ["인", "오", "술"],
  ["사", "유", "축"],
];
const JIJI_CHUNG = ["자오", "축미", "인신", "묘유", "진술", "사해"];

function hasPair(list: string[], a: string, b: string): boolean {
  return list.includes(a + b) || list.includes(b + a);
}

export function calculateIlju(
  year: number,
  month: number,
  day: number,
  calendarType: "solar" | "lunar" = "solar",
  isLeapMonth = false
): SajuResult | null {
  const calendar = new KoreanLunarCalendar();
  const isValid =
    calendarType === "solar"
      ? calendar.setSolarDate(year, month, day)
      : calendar.setLunarDate(year, month, day, isLeapMonth);

  if (!isValid) return null;

  const gapja = calendar.getKoreanGapja();
  const ilju = gapja.day.replace("일", "");
  const cheongan = ilju[0];
  const jiji = ilju[1];

  return {
    ilju,
    cheongan,
    jiji,
    element: CHEONGAN_ELEMENT[cheongan] ?? "목",
    yearGapja: gapja.year,
    monthGapja: gapja.month,
    dayGapja: gapja.day,
  };
}

export function calculateCompatibility(iljuA: string, iljuB: string): CompatibilityResult {
  const [stemA, branchA] = [iljuA[0], iljuA[1]];
  const [stemB, branchB] = [iljuB[0], iljuB[1]];
  const elemA = CHEONGAN_ELEMENT[stemA];
  const elemB = CHEONGAN_ELEMENT[stemB];

  let score = 68;
  const tags: string[] = [];

  if (iljuA === iljuB) {
    score += 12;
    tags.push("영혼의 복제인간");
  }
  if (hasPair(CHEONGAN_HAP, stemA, stemB)) {
    score += 18;
    tags.push("천간합(정신적 찰떡)");
  }
  if (hasPair(JIJI_YUKHAP, branchA, branchB)) {
    score += 16;
    tags.push("육합(현실 케미 최상)");
  }
  if (
    branchA !== branchB &&
    JIJI_SAMHAP.some((group) => group.includes(branchA) && group.includes(branchB))
  ) {
    score += 12;
    tags.push("삼합(시너지 폭발)");
  }
  if (SANGSAENG[elemA] === elemB || SANGSAENG[elemB] === elemA) {
    score += 10;
    tags.push("오행 상생(서로 밀어주는 관계)");
  }
  if (hasPair(CHEONGAN_CHUNG, stemA, stemB)) {
    score -= 7;
    tags.push("천간충(의견 충돌 주의)");
  }
  if (hasPair(JIJI_CHUNG, branchA, branchB)) {
    score -= 9;
    tags.push("지지충(불꽃 튀는 자석 케미)");
  }

  const finalScore = Math.max(52, Math.min(99, score));

  if (finalScore >= 90) {
    return {
      score: finalScore,
      title: "2027년 대박 치는 천생연분 귀인",
      tags: tags.length ? tags : ["황금 밸런스"],
      summary: "서로의 부족한 기운을 완벽하게 채워주는 조합입니다. 2027년 정미년의 화(火) 기운 속에서 함께 움직이면 재물운과 시너지가 배로 커집니다.",
    };
  }
  if (finalScore >= 75) {
    return {
      score: finalScore,
      title: "은근히 중독되는 찰떡 파트너",
      tags: tags.length ? tags : ["안정적 케미"],
      summary: "큰 무리 없이 오래 호흡을 맞출 수 있는 편안한 궁합입니다. 한 사람이 아이디어를 내면 다른 한 사람이 현실로 만들어내는 좋은 흐름입니다.",
    };
  }
  return {
    score: finalScore,
    title: "티격태격 끌리는 톰과 제리 케미",
    tags: tags.length ? tags : ["강렬한 자극제"],
    summary: "성향이 정반대라 부딪힐 때도 있지만, 그래서 오히려 서로에게 없는 매력을 강하게 느낍니다. 2027년에는 '다름'을 인정할수록 반전 행운이 따릅니다.",
  };
}
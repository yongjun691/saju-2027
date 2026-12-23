"use client";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { toPng } from "html-to-image";
import {
  Download,
  Share2,
  RotateCcw,
  Check,
  Sparkles,
  Target,
  SprayCan,
  Flower2,
  ShieldAlert,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "clean" | "romantic" | "niche" | "space";
type Step = "input" | "quiz" | "loading" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  accentNote: string;
  likeBase: number;
  likePhrase: string;
  story: string;
  pointTitle: string;
  point: string;
  warningTitle: string;
  warning: string;
  advice: string;
  giftItem: string;
  giftReason: string;
}

const PROFILES: Record<ResultKey, ResultProfile> = {
  "clean": {
    "key": "clean",
    "emoji": "🫧",
    "title": "갓 샤워한 살냄새 클린 시그니처",
    "oneLiner": "향수 안 뿌린 줄 알았는데, 가까이 가면 계속 좋은 냄새 나는 사람",
    "colorFrom": "#3b0764",
    "accentNote": "화이트 머스크",
    "likeBase": 86,
    "likePhrase": "가까이 갈수록 좋아지는 향",
    "story": "튀는 향보다 깨끗하고 정돈된 잔향으로 기억되는 시그니처입니다. 처음엔 존재감이 약해 보여도 같이 있는 시간이 길수록 '이 사람 냄새 좋다'는 말을 듣는 타입. 매일 써도 질리지 않는 데일리 향이 가장 잘 어울립니다.",
    "pointTitle": "🫧 향이 빛나는 순간",
    "point": "출근길 엘리베이터, 옆자리에 앉았을 때, 포옹하고 헤어질 때",
    "warningTitle": "⚠️ 향이 묻히는 순간",
    "warning": "무난한 향만 고집하면 '깔끔한 사람'에서 끝나고 나만의 시그니처로 기억되기 어렵습니다.",
    "advice": "깨끗한 베이스는 이미 완벽합니다. 손처럼 자주 보이는 곳에 2027 개운 노트가 들어간 향을 한 겹만 더해 보세요. 스칠 때마다 은은하게 남는 잔향이 시그니처가 됩니다.",
    "giftItem": "퍼퓸 핸드크림",
    "giftReason": "손끝에서 은은하게 퍼지는 데일리 잔향으로 개운 향을 매일 챙기게 해 주는 아이템"
  },
  "romantic": {
    "key": "romantic",
    "emoji": "🌷",
    "title": "스치면 뒤돌아보는 플로럴 시그니처",
    "oneLiner": "지나가고 나서야 '방금 그 사람 무슨 향이지?' 하게 만드는 사람",
    "colorFrom": "#701a75",
    "accentNote": "피오니",
    "likeBase": 89,
    "likePhrase": "뒤돌아보게 만드는 향",
    "story": "화사하고 부드러운 잔향으로 설렘을 남기는 시그니처입니다. 가까이 다가왔을 때 느껴지는 향이 첫인상보다 더 오래 기억되는 타입. 머리카락과 옷깃에서 은은하게 퍼지는 플로럴 계열이 매력을 가장 크게 끌어올립니다.",
    "pointTitle": "🌷 향이 빛나는 순간",
    "point": "소개팅이나 첫 만남, 바람 부는 날 머리카락이 흩날릴 때",
    "warningTitle": "⚠️ 향이 과해지는 순간",
    "warning": "좁은 공간에서 여러 번 덧뿌리면 설렘보다 부담이 먼저 느껴질 수 있습니다.",
    "advice": "설렘 포인트는 이미 충분합니다. 몸에는 가볍게, 머리카락에는 2027 개운 노트가 섞인 미스트를 한 번만 뿌려 보세요. 움직일 때마다 향이 따라와 '뒤돌아보게 만드는 향'이 완성됩니다.",
    "giftItem": "바디 & 헤어 미스트",
    "giftReason": "움직일 때마다 머리카락과 옷깃에서 은은한 플로럴 잔향을 남겨 주는 아이템"
  },
  "niche": {
    "key": "niche",
    "emoji": "🪵",
    "title": "다시 맡고 싶어지는 니치 우디 시그니처",
    "oneLiner": "'그 향수 어디 거야?' 소리를 1년에 열 번은 듣는 사람",
    "colorFrom": "#4a044e",
    "accentNote": "샌달우드",
    "likeBase": 84,
    "likePhrase": "무슨 향이냐고 묻게 되는 향",
    "story": "남들과 겹치지 않는 깊고 독특한 잔향으로 분위기를 완성하는 시그니처입니다. 대중적인 향보다 결이 분명한 향에서 본래 매력이 살아나는 타입. 한 번 맡은 사람이 그 향을 맡을 때마다 나를 떠올리게 만드는 힘이 있습니다.",
    "pointTitle": "🪵 향이 빛나는 순간",
    "point": "조용한 바나 전시회, 겨울 코트 깃을 여밀 때, 처음 내 공간에 누군가를 초대했을 때",
    "warningTitle": "⚠️ 향이 겉도는 순간",
    "warning": "너무 실험적인 향을 고르면 '분위기 있다'보다 '호불호 갈린다'는 말을 먼저 듣기 쉽습니다.",
    "advice": "분위기는 이미 남다릅니다. 무거운 우디 향 위에 2027 개운 노트를 탑으로 얹은 향을 골라 보세요. 깊이는 그대로 두고 첫 향이 가벼워져 호감도가 함께 올라갑니다.",
    "giftItem": "니치 향수 (오 드 퍼퓸)",
    "giftReason": "남들과 겹치지 않는 나만의 시그니처를 완성해 주는 아이템"
  },
  "space": {
    "key": "space",
    "emoji": "🕯️",
    "title": "머무는 곳마다 향이 남는 공간 시그니처",
    "oneLiner": "그 사람 집이나 차에 다녀오면 옷에서 좋은 향이 따라오는 사람",
    "colorFrom": "#581c87",
    "accentNote": "얼그레이 티",
    "likeBase": 87,
    "likePhrase": "그 공간이 생각나는 향",
    "story": "몸에 뿌리는 향보다 머무는 공간의 향으로 기억되는 시그니처입니다. 내 방, 내 책상, 내 차가 곧 나의 분위기가 되는 타입. 공간이 편안해야 기분과 컨디션이 같이 살아나서, 공간 향을 바꾸는 것만으로도 일상의 흐름이 달라집니다.",
    "pointTitle": "🕯️ 향이 빛나는 순간",
    "point": "친구를 집에 초대했을 때, 드라이브할 때, 퇴근하고 방문을 열었을 때",
    "warningTitle": "⚠️ 향이 흐려지는 순간",
    "warning": "공간 향만 챙기고 밖에서는 향이 없으면, 집 밖의 나는 존재감이 옅어 보일 수 있습니다.",
    "advice": "공간의 분위기는 이미 최고입니다. 방과 차에 2027 개운 노트가 들어간 디퓨저를 두어 보세요. 하루에 가장 오래 머무는 곳에서 개운 향을 맡는 게 가장 꾸준한 개운 루틴입니다.",
    "giftItem": "실내·차량용 디퓨저 선물세트",
    "giftReason": "가장 오래 머무는 방과 차를 2027 개운 향으로 채워 주는 아이템"
  }
};

interface ElementProfile {
  label: string;
  short: string;
  topic: string;
  object: string;
  family: string;
  mainNote: string;
  heavyNote: string;
  meaning: string;
}

// 개운 향조 매핑: 목=우디·시트러스, 화=플로럴·스파이시, 토=머스크·앰버, 금=클린·솝, 수=아쿠아·마린
const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木)",
    "short": "목",
    "topic": "목은",
    "object": "목을",
    "family": "우디 · 시트러스",
    "mainNote": "시더우드",
    "heavyNote": "과한 그린 · 풀내음",
    "meaning": "뻗어 나가고 시작하는 기운"
  },
  "fire": {
    "label": "화(火)",
    "short": "화",
    "topic": "화는",
    "object": "화를",
    "family": "플로럴 · 스파이시",
    "mainNote": "로즈 페퍼",
    "heavyNote": "과한 스파이시 · 시나몬",
    "meaning": "드러내고 표현하는 기운"
  },
  "earth": {
    "label": "토(土)",
    "short": "토",
    "topic": "토는",
    "object": "토를",
    "family": "머스크 · 앰버",
    "mainNote": "앰버",
    "heavyNote": "과한 바닐라 · 스모키",
    "meaning": "중심을 잡고 품어 주는 기운"
  },
  "metal": {
    "label": "금(金)",
    "short": "금",
    "topic": "금은",
    "object": "금을",
    "family": "클린 · 솝",
    "mainNote": "화이트 솝",
    "heavyNote": "과한 알데하이드 · 메탈릭",
    "meaning": "정리하고 결단하는 기운"
  },
  "water": {
    "label": "수(水)",
    "short": "수",
    "topic": "수는",
    "object": "수를",
    "family": "아쿠아 · 마린",
    "mainNote": "마린 아쿠아",
    "heavyNote": "과한 오존 · 차가운 마린",
    "meaning": "흐르고 생각하는 기운"
  }
};

// 상극(相剋): 나를 극하는 오행 (금극목, 수극화, 목극토, 화극금, 토극수)
const CONTROLLED_BY: Record<ElementKey, ElementKey> = {
  wood: "metal",
  fire: "water",
  earth: "wood",
  metal: "fire",
  water: "earth",
};

const STEM_ELEMENT: Record<string, ElementKey> = {
  갑: "wood", 을: "wood", 병: "fire", 정: "fire", 무: "earth",
  기: "earth", 경: "metal", 신: "metal", 임: "water", 계: "water",
};

const BRANCH_ELEMENT: Record<string, ElementKey> = {
  자: "water", 축: "earth", 인: "wood", 묘: "wood", 진: "earth", 사: "fire",
  오: "fire", 미: "earth", 신: "metal", 유: "metal", 술: "earth", 해: "water",
};

const ELEMENT_ORDER: ElementKey[] = ["wood", "fire", "earth", "metal", "water"];
// 개수가 같으면 2027 정미년(화·토)이 채워 주지 않는 기운을 먼저 고름
const TIE_ORDER: ElementKey[] = ["wood", "metal", "water", "fire", "earth"];

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "2027년에 가장 바라는 변화는?",
    "options": [
      {
        "text": "군더더기 없이 정돈된 일상",
        "target": "clean"
      },
      {
        "text": "가슴 뛰는 새로운 인연",
        "target": "romantic"
      },
      {
        "text": "누구와도 겹치지 않는 나만의 분위기",
        "target": "niche"
      },
      {
        "text": "퇴근하면 바로 쉬고 싶은 편안한 내 공간",
        "target": "space"
      }
    ]
  },
  {
    "q": "가장 좋아하는 계절의 공기는?",
    "options": [
      {
        "text": "비 갠 뒤 초여름 아침의 상쾌한 공기",
        "target": "clean"
      },
      {
        "text": "꽃이 막 피기 시작한 봄 저녁 공기",
        "target": "romantic"
      },
      {
        "text": "낙엽 밟히는 늦가을 밤 공기",
        "target": "niche"
      },
      {
        "text": "눈 오는 날 따뜻한 실내 공기",
        "target": "space"
      }
    ]
  },
  {
    "q": "내가 향을 쓰는 진짜 이유는?",
    "options": [
      {
        "text": "깨끗한 사람으로 기억되고 싶어서",
        "target": "clean"
      },
      {
        "text": "가까이 온 사람을 설레게 하려고",
        "target": "romantic"
      },
      {
        "text": "남들과 다른 나만의 분위기를 위해",
        "target": "niche"
      },
      {
        "text": "남보다 내 기분이 좋아지려고",
        "target": "space"
      }
    ]
  },
  {
    "q": "옷장에서 가장 손이 자주 가는 옷은?",
    "options": [
      {
        "text": "흰 셔츠, 깔끔한 기본 티셔츠",
        "target": "clean"
      },
      {
        "text": "부드러운 니트나 하늘거리는 원피스·셔츠",
        "target": "romantic"
      },
      {
        "text": "블랙·차콜 톤의 시크한 아우터",
        "target": "niche"
      },
      {
        "text": "편한 라운지웨어와 루즈핏 후드",
        "target": "space"
      }
    ]
  },
  {
    "q": "들었을 때 가장 기분 좋은 칭찬은?",
    "options": [
      {
        "text": "'너한테서 좋은 비누 냄새 나'",
        "target": "clean"
      },
      {
        "text": "'오늘 왜 이렇게 설레게 하고 와?'",
        "target": "romantic"
      },
      {
        "text": "'너는 분위기가 진짜 남달라'",
        "target": "niche"
      },
      {
        "text": "'너네 집 오면 마음이 편해져'",
        "target": "space"
      }
    ]
  },
  {
    "q": "향 쇼핑할 때 내 스타일은?",
    "options": [
      {
        "text": "실패 없는 데일리 향 하나면 충분",
        "target": "clean"
      },
      {
        "text": "새 계절마다 설레는 향을 하나씩 추가",
        "target": "romantic"
      },
      {
        "text": "아무도 모르는 브랜드를 찾아 시향 투어",
        "target": "niche"
      },
      {
        "text": "향수보다 디퓨저·룸 향에 더 손이 감",
        "target": "space"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "생년월일 연·월·일 간지 6글자에서 부족한 오행 찾는 중...",
  "2027 정미년 기운과 6가지 취향 답변으로 개운 향조 매칭 중...",
  "당신만의 2027 개운 향기 & 시그니처 퍼퓸 리포트 완성!"
];

function countElements(saju: SajuResult): Record<ElementKey, number> {
  const counts: Record<ElementKey, number> = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  [saju.yearGapja, saju.monthGapja, saju.dayGapja].forEach((gapja) => {
    const stem = STEM_ELEMENT[gapja[0]];
    const branch = BRANCH_ELEMENT[gapja[1]];
    if (stem) counts[stem] += 1;
    if (branch) counts[branch] += 1;
  });
  return counts;
}

function findWeakest(counts: Record<ElementKey, number>): ElementKey {
  return [...TIE_ORDER].sort((a, b) => counts[a] - counts[b])[0];
}

const EMPTY_SCORES: Record<ResultKey, number> = { clean: 0, romantic: 0, niche: 0, space: 0 };

export default function ScentTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("clean");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "scent", "ko"); }
  }, []);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const [y, m, d] = birthDate.split("-").map(Number);
    if (!y || !m || !d) return alert("생년월일을 정확히 입력해 주세요.");

    const result = calculateIlju(y, m, d, calendarType);
    if (!result) return alert("유효하지 않은 날짜입니다.");

    setSaju(result);
    setCurrentQ(0);
    setScores(EMPTY_SCORES);
    { setStep("quiz"); quizEvent("test_start", "scent", "ko"); }
  };

  const handleSelectOption = (target: ResultKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as ResultKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      { setStep("loading"); quizEvent("test_complete", "scent", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `개운향기-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "scent", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "scent", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/scent`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const counts = saju ? countElements(saju) : { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  const weakKey = saju ? findWeakest(counts) : "wood";
  const weak = ELEMENT_PROFILES[weakKey];
  const avoid = ELEMENT_PROFILES[CONTROLLED_BY[weakKey]];
  const filledBy2027 = weakKey === "fire" || weakKey === "earth";
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const likeScore = Math.min(99, profile.likeBase + seed + (filledBy2027 ? 2 : 0));
  const metrics = [
    { label: "2027 개운 메인 노트", value: `${weak.mainNote} × ${profile.accentNote}`, sub: "", color: "text-purple-200" },
    { label: "잔향 호감도", value: `${likeScore}%`, sub: profile.likePhrase, color: "text-fuchsia-300" },
    { label: "피해야 할 상극 향", value: avoid.heavyNote, sub: "", color: "text-rose-300" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <SprayCan className="w-3.5 h-3.5" />
            사주 × 2027 개운 · 시그니처 퍼퓸
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            2027 개운 향기 & 시그니처 퍼퓸
          </h1>
          <p className="text-xs text-slate-400">
            내 사주에 부족한 오행을 채워 줄 &lsquo;2027 개운 향&rsquo;은 어떤 향일까?
          </p>
        </header>

        {step === "input" && (
          <form
            onSubmit={handleStartQuiz}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">이름 또는 닉네임</label>
              <input
                type="text"
                placeholder="예: 홍길동 (미입력 시 '당신')"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">양력 / 음력</label>
              <div className="grid grid-cols-2 gap-2">
                {(["solar", "lunar"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setCalendarType(type)}
                    className={`py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                      calendarType === type
                        ? "bg-purple-600 border-purple-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (부족한 오행 찾기)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:opacity-95 text-white font-extrabold text-base shadow-lg shadow-purple-900/30 transition cursor-pointer"
            >
              향기 질문 6개 시작하기 →
            </button>

            <p className="text-[11px] text-slate-500 text-center leading-relaxed">
              타고난 분위기에 어울리는 향이 궁금하다면{" "}
              <Link href="/scent-aura" className="text-purple-300 underline underline-offset-2">
                오행 아우라 & 인생 향기 테스트
              </Link>
              도 해 보세요.
            </p>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-purple-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-400 to-fuchsia-400 h-full transition-all duration-300"
                  style={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-lg font-bold text-white leading-snug">
              Q{currentQ + 1}. {QUESTIONS[currentQ].q}
            </h2>

            <div className="space-y-2.5">
              {QUESTIONS[currentQ].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.target)}
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-purple-500 hover:bg-purple-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🧴"
            messages={LOADING_MESSAGES}
            onComplete={handleLoadingComplete}
          />
        )}

        {step === "result" && saju && (
          <div className="space-y-6">
            <div
              ref={cardRef}
              style={{
                background: `linear-gradient(160deg, ${profile.colorFrom} 0%, #0f172a 75%)`,
              }}
              className="rounded-3xl p-6 border border-white/15 shadow-2xl space-y-5 text-center"
            >
              <div className="flex justify-between items-center text-xs text-white/70">
                <span>사주×심리.zip</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold text-white">
                  {saju.ilju} 일주 · 부족 오행 {weak.short}
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-purple-200 font-semibold">
                  {name.trim() || "당신"}님의 2027 시그니처 퍼퓸 유형
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                {metrics.map((metric) => (
                  <div key={metric.label} className="p-2.5 rounded-2xl bg-black/25 flex flex-col justify-center">
                    <p className="text-[11px] text-white/60 leading-snug break-keep">{metric.label}</p>
                    <p className={`font-black ${metric.color} text-xs leading-snug pt-0.5 break-keep`}>
                      {metric.sub ? <span className="text-lg block">{metric.value}</span> : metric.value}
                    </p>
                    {metric.sub && (
                      <p className="text-[10px] text-white/70 leading-snug break-keep">{metric.sub}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleDownloadCard}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                카드 저장하기
              </button>
              <button
                onClick={handleShareLink}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-purple-500 hover:bg-purple-400 text-white text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                  <Flower2 className="w-4 h-4" /> 시그니처 퍼퓸 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 내 사주 오행 분포 ({saju.yearGapja} · {saju.monthGapja} · {saju.dayGapja})
                </p>
                <div className="grid grid-cols-5 gap-1.5 text-center">
                  {ELEMENT_ORDER.map((key) => (
                    <div
                      key={key}
                      className={`py-1.5 rounded-xl text-xs ${
                        key === weakKey
                          ? "bg-purple-500/25 border border-purple-400/60 text-white font-bold"
                          : "bg-slate-900 border border-slate-800 text-slate-400"
                      }`}
                    >
                      {ELEMENT_PROFILES[key].short} {counts[key]}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400">
                  연·월·일 간지 6글자(태어난 시간 제외) 중 가장 적은 기운은 &lsquo;{weak.label}&rsquo;, 즉 {weak.meaning}입니다.
                  그래서 2027년 개운 향조는 {weak.family} 계열, 메인 노트는 {weak.mainNote}로 잡았습니다.
                </p>
                <p className="text-xs text-amber-200/90">
                  {filledBy2027
                    ? `2027 정미년(丁未)은 천간 정화·지지 미토로 화·토 기운이 강한 해라, 부족한 ${weak.short} 기운을 한 해의 흐름이 함께 채워 줍니다. 향은 그 흐름에 올라타는 보조 장치예요.`
                    : `2027 정미년(丁未)은 천간 정화·지지 미토로 화·토 기운이 강한 해라, 부족한 ${weak.short} 기운은 한 해의 흐름만으로는 채워지지 않습니다. 그래서 매일 맡는 향으로 보충해 주는 게 포인트예요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-purple-950/35 border border-purple-800/40 space-y-1">
                  <p className="text-xs font-bold text-purple-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" /> 피해야 할 상극 향: {avoid.heavyNote}
                  </p>
                  <p className="text-sm text-white">
                    오행에서 {avoid.topic} {weak.object} 누르는 상극 관계라, {avoid.family} 계열이 너무 진하면 채워야 할 {weak.short} 기운을 덮어 버린다고 봅니다. 쓰더라도 은은하게만!
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <p className="text-xs font-bold text-slate-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 2027 개운 향 200% 활용법
                </p>
                <p>{profile.advice}</p>
              </div>
            </section>

            <button
              onClick={() => setStep("input")}
              className="w-full py-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              다시 테스트하기
            </button>

            <TestFooter
              currentPath="/scent"
              giftTitle={`2027 개운 향기 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

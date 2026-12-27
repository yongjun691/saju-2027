"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  Download,
  Share2,
  RotateCcw,
  Check,
  Sparkles,
  Target,
  Gift,
  Flame,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "sniper" | "practical" | "surprise" | "wishlist";
type Step = "input" | "quiz" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  metric1Base: number;
  metric1Sub: string;
  textMetric: string;
  story: string;
  pointTitle: string;
  point: string;
  warningTitle: string;
  warning: string;
  advice: string;
}

const PROFILES: Record<ResultKey, ResultProfile> = {
  "sniper": {
    "key": "sniper",
    "emoji": "🎯",
    "title": "취향 저격 스나이퍼",
    "oneLiner": "석 달 전 흘린 말까지 기억했다가 선물하는 사람",
    "colorFrom": "#115e59",
    "metric1Base": 90,
    "metric1Sub": "지나가는 말도 저장",
    "textMetric": "내 돈 주고 사긴 아까운 작은 사치템",
    "story": "상대가 무심코 한 '이거 예쁘다'를 기억해 두는 타입입니다. 비싸지 않아도 '나를 이렇게 잘 알아?'라는 말이 나오는 선물을 고르죠. 받은 사람이 포장을 뜯자마자 웃는 얼굴을 보는 게 가장 큰 보람입니다.",
    "pointTitle": "✨ 선물 센스가 빛나는 순간",
    "point": "선물을 열어 본 친구가 '나 이거 갖고 싶었던 거 어떻게 알았어?'라고 묻는 순간",
    "warningTitle": "⚠️ 선물이 꼬이는 순간",
    "warning": "너무 공들여 고르다 보니 정작 내가 받을 때는 은근히 기대치가 높아집니다.",
    "advice": "관찰력은 이미 최고 수준입니다. 이번에는 내가 갖고 싶은 것도 슬쩍 흘려 보세요. 센스 있는 사람에게도 힌트를 받을 권리가 있습니다."
  },
  "practical": {
    "key": "practical",
    "emoji": "🧺",
    "title": "실용 만점 가성비 요정",
    "oneLiner": "'이거 매일 써!'라는 후기를 가장 좋아하는 사람",
    "colorFrom": "#0f766e",
    "metric1Base": 80,
    "metric1Sub": "오래 쓰는 걸로 승부",
    "textMetric": "매일 손이 가는 실용템",
    "story": "예쁘기만 한 물건에는 쉽게 마음이 가지 않는 타입입니다. 후기와 가격을 꼼꼼히 비교하고, 상대가 매일 쓸 수 있는지부터 따지죠. 화려하진 않아도 1년 뒤까지 쓰이고 있는 선물은 대부분 이 사람이 준 것입니다.",
    "pointTitle": "✨ 선물 센스가 빛나는 순간",
    "point": "몇 달 뒤 친구 집에 갔는데 내가 준 선물이 제일 잘 쓰이고 있는 순간",
    "warningTitle": "⚠️ 선물이 꼬이는 순간",
    "warning": "실용만 따지다가 기념일에 생활용품을 건네고 잠시 어색해집니다.",
    "advice": "쓸모를 보는 눈은 확실합니다. 실용적인 선물에 짧은 손편지 한 장만 더해 보세요. 같은 물건도 훨씬 특별해집니다."
  },
  "surprise": {
    "key": "surprise",
    "emoji": "🎉",
    "title": "깜짝 이벤트 연출가",
    "oneLiner": "선물보다 건네는 장면을 먼저 짜는 사람",
    "colorFrom": "#9d174d",
    "metric1Base": 84,
    "metric1Sub": "감동은 연출에서",
    "textMetric": "포장부터 설레는 감성템",
    "story": "무엇을 주느냐만큼 어떻게 주느냐가 중요한 타입입니다. 숨겨 둘 장소, 건넬 타이밍, 카드 문구까지 머릿속에 콘티가 있죠. 선물은 잊어도 그날의 장면은 오래 기억하게 만드는 사람입니다.",
    "pointTitle": "✨ 선물 센스가 빛나는 순간",
    "point": "아무것도 모르던 친구가 놀라서 입을 막고 웃는 순간",
    "warningTitle": "⚠️ 선물이 꼬이는 순간",
    "warning": "준비한 티를 숨기지 못해 주인공이 하루 전에 다 눈치챕니다.",
    "advice": "설레게 하는 재능이 있습니다. 조용한 걸 좋아하는 사람에게는 연출을 절반으로 줄여 보세요. 작은 카드 한 장만으로도 충분히 감동적입니다."
  },
  "wishlist": {
    "key": "wishlist",
    "emoji": "🔗",
    "title": "위시리스트 링크 요청러",
    "oneLiner": "'필요한 거 링크 보내'가 사랑 표현인 사람",
    "colorFrom": "#be185d",
    "metric1Base": 72,
    "metric1Sub": "실패 확률 제로 전략",
    "textMetric": "직접 고른 위시리스트템",
    "story": "짐작하다 틀리느니 확실하게 물어보는 타입입니다. 위시리스트를 확인하고, 색상과 옵션까지 정확히 맞춰 보내죠. 낭만이 없다는 말도 듣지만, 교환하러 갈 일이 없는 선물을 줍니다.",
    "pointTitle": "✨ 선물 센스가 빛나는 순간",
    "point": "정확히 원하던 색, 원하던 옵션으로 도착해 친구가 환호하는 순간",
    "warningTitle": "⚠️ 선물이 꼬이는 순간",
    "warning": "링크를 달라고 했는데 '아무거나 좋아'라는 답이 오면 머리가 하얘집니다.",
    "advice": "정확함도 훌륭한 배려입니다. 링크를 받은 선물에 작은 간식 하나만 몰래 얹어 보세요. 확실함에 설렘까지 더해집니다."
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "새싹처럼 자라는 나무의 기운이라, 상대의 시작을 응원하는 의미 있는 선물에 끌리는 쪽으로 풀이합니다.",
    "metric1Bonus": 2
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "화려하게 빛나는 불의 기운이라, 첫눈에 예쁜 트렌디한 선물에 끌리는 쪽으로 풀이합니다.",
    "metric1Bonus": 4
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "든든하게 받쳐 주는 흙의 기운이라, 오래 쓰는 실용적인 선물에 끌리는 쪽으로 풀이합니다.",
    "metric1Bonus": 1
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "세련되게 다듬는 쇠의 기운이라, 디자인이 깔끔하고 요즘 감각이 있는 선물에 끌리는 쪽으로 풀이합니다.",
    "metric1Bonus": 4
  },
  "water": {
    "label": "수(水) 일간",
    "note": "유연하게 흐르는 물의 기운이라, 상황에 맞고 가성비까지 좋은 선물에 끌리는 쪽으로 풀이합니다.",
    "metric1Bonus": 2
  }
};

interface LuckyItem {
  group: string;
  note: string;
  category: string;
  giftItem: string;
  giftReason: string;
}

// 2027 정미년(丁未年) 천간 '정(丁, 화)'이 일간 오행에게 어떤 십성 묶음인지 (명리 표준 배속)
// 목→식상, 화→비겁, 토→인성, 금→관성, 수→재성
const LUCKY_2027: Record<ElementKey, LuckyItem> = {
  "wood": {
    "group": "식상",
    "note": "표현하고 만들어 내는 기운으로 풀이해, 생각을 적고 남기는 물건을 럭키템으로 골랐어요.",
    "category": "기록 소품 · 다이어리",
    "giftItem": "커스텀 양장 다이어리",
    "giftReason": "2027년 떠오르는 생각을 바로 적어 두기 좋은 목(木) 일간 럭키템"
  },
  "fire": {
    "group": "비겁",
    "note": "나다움이 또렷해지는 기운으로 풀이해, 나를 직접 챙기는 물건을 럭키템으로 골랐어요.",
    "category": "향기 소품 · 핸드케어",
    "giftItem": "퍼퓸 핸드크림",
    "giftReason": "2027년 나를 먼저 챙기는 습관을 만들어 줄 화(火) 일간 럭키템"
  },
  "earth": {
    "group": "인성",
    "note": "배우고 쉬며 채우는 기운으로 풀이해, 편안한 시간을 만드는 물건을 럭키템으로 골랐어요.",
    "category": "무드 조명 · 휴식템",
    "giftItem": "미니 무드등",
    "giftReason": "2027년 조용히 쉬고 채우는 시간을 밝혀 줄 토(土) 일간 럭키템"
  },
  "metal": {
    "group": "관성",
    "note": "질서와 책임의 기운으로 풀이해, 단정하게 정돈해 주는 물건을 럭키템으로 골랐어요.",
    "category": "가죽 소품 · 카드지갑",
    "giftItem": "각인 가죽 카드지갑",
    "giftReason": "2027년 단정한 인상을 더해 줄 금(金) 일간 럭키템"
  },
  "water": {
    "group": "재성",
    "note": "현실 감각과 재물의 기운으로 풀이해, 매일 실속 있게 쓰는 물건을 럭키템으로 골랐어요.",
    "category": "무선 데스크 가전 · 충전기",
    "giftItem": "맥세이프 무선 충전 거치대",
    "giftReason": "2027년 매일 쓰는 책상에 실속을 더해 줄 수(水) 일간 럭키템"
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구 생일 일주일 전, 나는?",
    "options": [
      {
        "text": "전에 흘린 말을 떠올리며 선물 확정",
        "target": "sniper"
      },
      {
        "text": "후기 많은 실용템부터 가격 비교",
        "target": "practical"
      },
      {
        "text": "선물보다 깜짝 파티부터 구상",
        "target": "surprise"
      },
      {
        "text": "'갖고 싶은 거 링크 보내' 전송",
        "target": "wishlist"
      }
    ]
  },
  {
    "q": "내 위시리스트(찜 목록) 상태는?",
    "options": [
      {
        "text": "누가 봐도 알기 쉽게 정리돼 있음",
        "target": "wishlist"
      },
      {
        "text": "친구한테 줄 것들로 가득",
        "target": "sniper"
      },
      {
        "text": "할인 알림을 걸어 둔 생필품 위주",
        "target": "practical"
      },
      {
        "text": "예쁜 포장과 파티 소품이 섞여 있음",
        "target": "surprise"
      }
    ]
  },
  {
    "q": "선물 예산이 정해져 있다면 나는?",
    "options": [
      {
        "text": "같은 값이면 가장 오래 쓸 물건",
        "target": "practical"
      },
      {
        "text": "선물은 작게, 카드와 포장에 정성",
        "target": "surprise"
      },
      {
        "text": "예산 안에서 고르라고 목록을 보냄",
        "target": "wishlist"
      },
      {
        "text": "작아도 그 사람 취향에 딱 맞는 것",
        "target": "sniper"
      }
    ]
  },
  {
    "q": "내가 깜짝 이벤트를 받는다면?",
    "options": [
      {
        "text": "좋지만 미리 말해 주면 더 좋음",
        "target": "wishlist"
      },
      {
        "text": "너무 좋아서 바로 다음 답례를 구상",
        "target": "surprise"
      },
      {
        "text": "이벤트보다 쓸모 있는 선물에 감동",
        "target": "practical"
      },
      {
        "text": "내 취향을 기억해 준 점에 감동",
        "target": "sniper"
      }
    ]
  },
  {
    "q": "가장 뿌듯한 선물 후기는?",
    "options": [
      {
        "text": "'나 그날 진짜 놀랐잖아'",
        "target": "surprise"
      },
      {
        "text": "'이거 아직도 매일 써'",
        "target": "practical"
      },
      {
        "text": "'어떻게 내 취향을 이렇게 잘 알아?'",
        "target": "sniper"
      },
      {
        "text": "'딱 원하던 그 색이야!'",
        "target": "wishlist"
      }
    ]
  },
  {
    "q": "선물을 고르다 막혔을 때 나는?",
    "options": [
      {
        "text": "그 사람의 SNS와 대화를 다시 훑어봄",
        "target": "sniper"
      },
      {
        "text": "당사자에게 솔직하게 물어봄",
        "target": "wishlist"
      },
      {
        "text": "분위기 좋은 장소 예약으로 방향 전환",
        "target": "surprise"
      },
      {
        "text": "누구나 쓰는 검증된 스테디셀러 선택",
        "target": "practical"
      }
    ]
  }
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { sniper: 0, practical: 0, surprise: 0, wishlist: 0 };

export default function GiftSenseTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("sniper");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const [y, m, d] = birthDate.split("-").map(Number);
    if (!y || !m || !d) return alert("생년월일을 정확히 입력해 주세요.");

    const result = calculateIlju(y, m, d, calendarType);
    if (!result) return alert("유효하지 않은 날짜입니다.");

    birth.commit();
    setSaju(result);
    setCurrentQ(0);
    setScores(EMPTY_SCORES);
    { setStep("quiz"); quizEvent("test_start", "gift-sense", "ko"); }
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
      quizEvent("test_complete", "gift-sense", "ko");
      setStep("result");
      quizEvent("result_view", "gift-sense", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `선물센스-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "gift-sense", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "gift-sense", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/gift-sense`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const lucky = LUCKY_2027[elementKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metrics = [
    { label: "선물 센스 점수", value: `${metric1}점`, sub: profile.metric1Sub, color: "text-teal-300", isText: false },
    { label: "선호 선물 타입", value: profile.textMetric, sub: "", color: "text-rose-300", isText: true },
    { label: "2027 개운 럭키템", value: lucky.category, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-300 text-xs font-semibold">
            <Gift className="w-3.5 h-3.5" />
            사주 × 선물 센스 · 럭키템
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 선물 센스 & 2027 개운 럭키템
          </h1>
          <p className="text-xs text-slate-400">
            선물 고르는 센스는 몇 점? 2027년 나에게 맞는 개운 럭키템까지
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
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
                        ? "bg-teal-500 border-teal-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 취향 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-400 to-pink-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-teal-900/30 transition cursor-pointer"
            >
              선물 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-teal-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-teal-400 to-pink-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-teal-500 hover:bg-teal-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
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
                  {saju.ilju} 일주 · 선물 센스
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-teal-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 선물 센스
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                {metrics.map((metric) => (
                  <div key={metric.label} className="p-2.5 rounded-2xl bg-black/25 flex flex-col justify-center">
                    <p className="text-[11px] text-white/60 break-keep">{metric.label}</p>
                    <p
                      className={`font-black ${metric.color} ${
                        metric.isText ? "text-xs leading-snug pt-0.5 break-keep" : "text-lg"
                      }`}
                    >
                      {metric.value}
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-teal-400 hover:bg-teal-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="gift-sense" category="선물 센스 & 2027 개운 럭키템" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 선물 센스 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 선물 취향 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🍀 2027 정미년의 천간 '정(丁)'은 ${element.label}에게 ${lucky.group}에 해당해요. ${lucky.note}`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-teal-950/35 border border-teal-800/40 space-y-1">
                  <p className="text-xs font-bold text-teal-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-pink-950/30 border border-pink-800/40 space-y-1.5">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 선물 센스를 한 단계 올리는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 럭키템은 일간 오행과 2027년 천간의 관계를 응용한 추천이며, 실제 운을 보장하지 않아요.
              </p>
            </section>

            <button
              onClick={() => setStep("input")}
              className="w-full py-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              다시 테스트하기
            </button>

            <TestFooter
              signal={{ element: saju.element, profile: resultKey }}
              currentPath="/gift-sense"
              giftTitle={`2027 개운 럭키템: ${lucky.giftItem}`}
              giftReason={lucky.giftReason}
              coupangKeyword={lucky.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

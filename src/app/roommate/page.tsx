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
  Home,
  Users,
} from "lucide-react";
import { calculateIlju, SajuResult, calculateCompatibility, CompatibilityResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "neat" | "free" | "mom" | "ghost";
type Step = "input" | "quiz" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  metric1Base: number;
  metric1Sub: string;
  typeText: string;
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
  "neat": {
    "key": "neat",
    "emoji": "🧽",
    "title": "깔끔 감시자형",
    "oneLiner": "설거지 한 번 밀리면 레이더가 켜지는 사람",
    "colorFrom": "#701a75",
    "metric1Base": 70,
    "metric1Sub": "규칙만 지키면 천국",
    "typeText": "0초 · 바로 씻어야 함",
    "story": "집이 정돈되어 있어야 마음도 편한 타입입니다. 청소 당번과 생활 규칙을 누구보다 잘 지키고, 그만큼 상대에게도 기대하죠. 덕분에 같이 사는 집은 늘 깨끗합니다.",
    "pointTitle": "✨ 같이 살면 빛나는 순간",
    "point": "깨끗한 거실에서 룸메가 '덕분에 집이 늘 쾌적해'라고 말할 때",
    "warningTitle": "⚠️ 같이 살면 꼬이는 순간",
    "warning": "싱크대에 쌓인 그릇을 보며 혼자 속으로 분노 게이지가 찰 때",
    "advice": "정리하는 힘은 큰 장점입니다. 불편한 점은 쌓아 두지 말고 '한 주에 한 번 집 회의'로 가볍게 나눠 보세요. 감시자가 아니라 반장이 됩니다.",
    "giftItem": "룸스프레이",
    "giftReason": "깨끗하게 치운 집에 상쾌함을 더해 줄 깔끔 감시자형 아이템"
  },
  "free": {
    "key": "free",
    "emoji": "🛋️",
    "title": "자유 방목형",
    "oneLiner": "내 방은 내 우주, 남의 우주도 존중함",
    "colorFrom": "#86198f",
    "metric1Base": 82,
    "metric1Sub": "웬만한 일엔 화 안 남",
    "typeText": "3일 · 쌓여도 평화",
    "story": "느긋하고 관대한 타입입니다. 룸메가 조금 어질러도 크게 신경 쓰지 않고, 나도 편하게 지내는 걸 좋아하죠. 같이 살면 숨 막히지 않는다는 말을 자주 듣습니다.",
    "pointTitle": "✨ 같이 살면 빛나는 순간",
    "point": "룸메가 실수해도 '괜찮아, 그럴 수 있지'라고 웃어 넘길 때",
    "warningTitle": "⚠️ 같이 살면 꼬이는 순간",
    "warning": "내 물건이 거실 곳곳에 퍼져 있다는 걸 룸메가 먼저 알려 줄 때",
    "advice": "편안함을 주는 건 큰 재능입니다. 공용 공간만큼은 자기 전에 5분 정리하는 습관을 들여 보세요. 룸메가 느끼는 평화가 두 배가 됩니다.",
    "giftItem": "무드등",
    "giftReason": "느긋한 저녁 분위기를 완성해 줄 자유 방목형 아이템"
  },
  "mom": {
    "key": "mom",
    "emoji": "🍲",
    "title": "살림 엄마형",
    "oneLiner": "'밥은 먹었어?'가 입에 붙은 사람",
    "colorFrom": "#831843",
    "metric1Base": 88,
    "metric1Sub": "챙겨 주는 게 행복",
    "typeText": "1시간 · 결국 내가 함",
    "story": "같이 사는 사람을 가족처럼 챙기는 타입입니다. 생필품이 떨어지기 전에 사 두고, 늦게 들어온 룸메를 위해 뭐라도 차려 두죠. 집이 따뜻해지는 건 대부분 당신 덕분입니다.",
    "pointTitle": "✨ 같이 살면 빛나는 순간",
    "point": "룸메가 '너랑 살아서 집밥 먹는 기분'이라고 말할 때",
    "warningTitle": "⚠️ 같이 살면 꼬이는 순간",
    "warning": "다 챙겨 줬는데 아무도 알아주지 않는 것 같아 서운해질 때",
    "advice": "챙기는 마음은 이미 최고입니다. 집안일을 혼자 다 하지 말고 '부탁 목록'을 만들어 나눠 보세요. 챙김을 받는 즐거움도 누려야 오래 갑니다.",
    "giftItem": "머그컵 세트",
    "giftReason": "룸메와 따뜻한 차 한 잔을 나눌 살림 엄마형 아이템"
  },
  "ghost": {
    "key": "ghost",
    "emoji": "👻",
    "title": "투명인간 독립형",
    "oneLiner": "같이 사는데 마주친 건 일주일에 두 번",
    "colorFrom": "#4a044e",
    "metric1Base": 76,
    "metric1Sub": "각자 생활이 곧 평화",
    "typeText": "각자 그릇은 각자",
    "story": "각자의 공간과 시간이 가장 중요한 타입입니다. 방문을 닫으면 나만의 세상이 시작되고, 룸메의 생활에도 간섭하지 않죠. 갈등이 생길 일이 거의 없는 조용한 동거인입니다.",
    "pointTitle": "✨ 같이 살면 빛나는 순간",
    "point": "서로 간섭 없이 지내도 필요한 건 딱딱 맞춰 주는 사이가 될 때",
    "warningTitle": "⚠️ 같이 살면 꼬이는 순간",
    "warning": "너무 조용해서 룸메가 '나한테 화났어?'라고 오해할 때",
    "advice": "독립적인 생활은 큰 장점입니다. 일주일에 한 번은 거실에서 가볍게 근황을 나눠 보세요. 짧은 대화 하나로 오해가 사라집니다.",
    "giftItem": "수면안대",
    "giftReason": "방문을 닫고 온전히 쉬는 시간을 지켜 줄 독립형 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  elementText: string;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "자라나는 나무의 기운이라, 함께 계획하고 성장하는 동거가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "elementText": "수(水) 일간"
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "타오르는 불의 기운이라, 활기차고 대화가 많은 동거가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 0,
    "elementText": "목(木) 일간"
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 안정적이고 규칙적인 동거가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 2,
    "elementText": "화(火) 일간"
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 선이 분명하고 깔끔한 동거가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "elementText": "토(土) 일간"
  },
  "water": {
    "label": "수(水) 일간",
    "note": "흐르는 물의 기운이라, 서로 자유롭게 흘러가는 동거가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 3,
    "elementText": "금(金) 일간"
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "룸메가 설거지를 3일째 안 했다. 나는?",
    "options": [
      {
        "text": "싱크대 앞에서 한숨, 오늘은 꼭 말한다",
        "target": "neat"
      },
      {
        "text": "괜찮아, 나도 쌓아 둘 때 있어",
        "target": "free"
      },
      {
        "text": "에휴… 그냥 내가 해 버림",
        "target": "mom"
      },
      {
        "text": "내 그릇만 씻어서 내 방에 둠",
        "target": "ghost"
      }
    ]
  },
  {
    "q": "같이 사는 집, 가장 중요한 규칙은?",
    "options": [
      {
        "text": "서로 방문은 노크 없이 열지 않기",
        "target": "ghost"
      },
      {
        "text": "일주일에 한 번은 같이 밥 먹기",
        "target": "mom"
      },
      {
        "text": "청소 당번표는 무조건 지키기",
        "target": "neat"
      },
      {
        "text": "규칙 없이 그때그때 편하게",
        "target": "free"
      }
    ]
  },
  {
    "q": "퇴근하고 집에 오면 나는?",
    "options": [
      {
        "text": "'밥 먹었어?' 하고 뭐라도 차림",
        "target": "mom"
      },
      {
        "text": "바로 방에 들어가 문 닫음",
        "target": "ghost"
      },
      {
        "text": "현관 신발부터 정리",
        "target": "neat"
      },
      {
        "text": "거실 소파에 누워 아무거나 틀어 둠",
        "target": "free"
      }
    ]
  },
  {
    "q": "공과금과 생필품 관리는?",
    "options": [
      {
        "text": "누가 내든 대충 비슷하면 됨",
        "target": "free"
      },
      {
        "text": "엑셀로 1원 단위까지 정산",
        "target": "neat"
      },
      {
        "text": "내 몫만 딱 계좌이체",
        "target": "ghost"
      },
      {
        "text": "휴지 떨어지기 전에 미리 사 둠",
        "target": "mom"
      }
    ]
  },
  {
    "q": "룸메 친구가 갑자기 놀러 온다면?",
    "options": [
      {
        "text": "인사만 하고 조용히 방으로",
        "target": "ghost"
      },
      {
        "text": "같이 놀자! 과자부터 꺼냄",
        "target": "free"
      },
      {
        "text": "미리 말 안 해 준 게 조금 서운함",
        "target": "neat"
      },
      {
        "text": "이불 펴 주고 야식 시킴",
        "target": "mom"
      }
    ]
  },
  {
    "q": "이사 나갈 때 룸메가 기억할 나는?",
    "options": [
      {
        "text": "'우리 집 엄마였지'",
        "target": "mom"
      },
      {
        "text": "'같이 산 거 맞나 싶게 조용했어'",
        "target": "ghost"
      },
      {
        "text": "'너랑 살아서 편했어'",
        "target": "free"
      },
      {
        "text": "'덕분에 집이 늘 깨끗했어'",
        "target": "neat"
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

const EMPTY_SCORES: Record<ResultKey, number> = { neat: 0, free: 0, mom: 0, ghost: 0 };

export default function RoommateTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("neat");
  const [copied, setCopied] = useState(false);
  const [mateDate, setMateDate] = useState("");
  const [mateCalendar, setMateCalendar] = useState<"solar" | "lunar">("solar");
  const [mate, setMate] = useState<{ ilju: string; result: CompatibilityResult } | null>(null);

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
    { setStep("quiz"); quizEvent("test_start", "roommate", "ko"); }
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
      quizEvent("test_complete", "roommate", "ko");
      setStep("result");
      quizEvent("result_view", "roommate", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `룸메이트궁합-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "roommate", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "roommate", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/roommate`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCheckMate = () => {
    if (!saju) return;
    const [y, m, d] = mateDate.split("-").map(Number);
    if (!y || !m || !d) return alert("룸메이트의 생년월일을 정확히 입력해 주세요.");
    const other = calculateIlju(y, m, d, mateCalendar);
    if (!other) return alert("유효하지 않은 날짜입니다.");
    setMate({ ilju: other.ilju, result: calculateCompatibility(saju.ilju, other.ilju) });
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metrics = [
    { label: "설거지 인내심", value: profile.typeText, sub: "", color: "text-fuchsia-300", isText: true },
    { label: "동거 평화 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-amber-300", isText: false },
    { label: "찰떡 룸메 일간", value: element.elementText, sub: "나를 생해 주는 오행", color: "text-pink-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-300 text-xs font-semibold">
            <Home className="w-3.5 h-3.5" />
            사주 × 오행 · 동거 궁합
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 룸메이트 궁합 & 같이 살면 드러나는 본색
          </h1>
          <p className="text-xs text-slate-400">
            같이 살아보면 튀어나오는 내 생활 본색과 찰떡 룸메이트 일간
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-fuchsia-500"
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
                        ? "bg-fuchsia-500 border-fuchsia-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (생활 오행 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-fuchsia-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-400 to-pink-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-fuchsia-900/30 transition cursor-pointer"
            >
              생활 습관 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-fuchsia-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-fuchsia-400 to-pink-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-fuchsia-500 hover:bg-fuchsia-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 룸메이트 궁합
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-fuchsia-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 동거 본색
                </p>
                <h2 className="text-2xl font-black text-white break-keep">{profile.title}</h2>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-fuchsia-400 hover:bg-fuchsia-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="roommate" category="룸메이트 궁합 & 같이 살면 드러나는 본색" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-fuchsia-300 flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> 생활 본색 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 오행 생활 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🏠 ${element.label}의 찰떡 룸메이트는 나를 생(生)해 주는 '${element.elementText}'이에요.`}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <p className="text-xs font-bold text-fuchsia-300">🤝 실제 룸메이트와 동거 궁합 보기</p>
                <p className="text-xs text-slate-400">같이 사는(살 예정인) 사람의 생년월일을 넣으면 두 사람의 일주 궁합을 보여 드려요. 입력한 날짜는 저장되지 않아요.</p>
                <div className="grid grid-cols-2 gap-2">
                  {(["solar", "lunar"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setMateCalendar(type)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        mateCalendar === type
                          ? "bg-fuchsia-500 border-fuchsia-400 text-slate-950"
                          : "bg-slate-900 border-slate-800 text-slate-400"
                      }`}
                    >
                      {type === "solar" ? "양력" : "음력"}
                    </button>
                  ))}
                </div>
                <BirthDateInput
                  value={mateDate}
                  onChange={setMateDate}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-fuchsia-500"
                />
                <button
                  type="button"
                  onClick={handleCheckMate}
                  className="w-full py-2.5 rounded-xl bg-fuchsia-400 hover:bg-fuchsia-300 text-slate-950 text-xs font-extrabold transition cursor-pointer"
                >
                  동거 궁합 확인하기
                </button>
                {mate && (
                  <div className="pt-1 space-y-1">
                    <p className="text-sm font-bold text-white">
                      {saju.ilju} 일주 × {mate.ilju} 일주 · {mate.result.score}점
                    </p>
                    <p className="text-xs font-semibold text-fuchsia-200">{mate.result.title}</p>
                    <p className="text-xs text-slate-300">{mate.result.summary}</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-fuchsia-950/35 border border-fuchsia-800/40 space-y-1">
                  <p className="text-xs font-bold text-fuchsia-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-pink-950/30 border border-pink-800/40 space-y-1.5">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 평화롭게 같이 사는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 찰떡 룸메이트 일간은 오행 상생(수생목·목생화·화생토·토생금·금생수)으로, 동거 궁합 점수는 두 사람의 일주 궁합으로 본 풀이예요.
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
              currentPath="/roommate"
              giftTitle={`동거 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

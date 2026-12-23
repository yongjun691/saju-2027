"use client";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef, useCallback } from "react";
import { toPng } from "html-to-image";
import {
  Download,
  Share2,
  RotateCcw,
  Check,
  Sparkles,
  Target,
  Scale,
  Shuffle,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "anything" | "analyst" | "speedy" | "vote";
type Step = "input" | "quiz" | "loading" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  metric1Base: number;
  metric1Sub: string;
  metric2Base: number;
  metric2Sub: string;
  textMetric: string;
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
  "anything": {
    "key": "anything",
    "emoji": "🤷",
    "title": "'아무거나' 해 놓고 거절러",
    "oneLiner": "아무거나 좋다면서 추천은 전부 탈락시키는 사람",
    "colorFrom": "#065f46",
    "metric1Base": 76,
    "metric1Sub": "본인만 모르는 까다로움",
    "metric2Base": 52,
    "metric2Sub": "따라가 놓고 살짝 아쉬움",
    "textMetric": "\"아무거나\" (조건 5개)",
    "story": "고르는 부담을 피하고 싶지만 취향은 분명한 타입입니다. '난 다 좋아'로 시작하지만 추천이 나올 때마다 '그건 좀…'이 이어지죠. 사실 원하는 답은 마음속에 있고, 누군가 그걸 맞혀 주길 기다리는 중입니다.",
    "pointTitle": "🎯 선택에서 빛나는 순간",
    "point": "모두가 자기주장할 때 한발 물러나 분위기를 부드럽게 만드는 순간",
    "warningTitle": "⚠️ 선택이 꼬이는 순간",
    "warning": "친구가 다섯 번째 추천을 거절당하고 '그럼 네가 골라'라고 말하는 순간, 머릿속이 하얘집니다.",
    "advice": "취향이 있다는 건 좋은 일입니다. '아무거나' 대신 '매운 것만 빼고'처럼 싫은 것 하나를 먼저 말해 보세요. 그 한마디로 상대도 편해지고 내가 원하는 답도 빨리 나옵니다.",
    "giftItem": "드립백 커피 선물세트",
    "giftReason": "뭘 골라도 맛있어서 '아무거나'가 통하는 아이템"
  },
  "analyst": {
    "key": "analyst",
    "emoji": "🔍",
    "title": "후기 300개 정독 분석가",
    "oneLiner": "비교만 하다가 결국 품절을 보는 사람",
    "colorFrom": "#064e3b",
    "metric1Base": 88,
    "metric1Sub": "비교 항목이 계속 늘어남",
    "metric2Base": 36,
    "metric2Sub": "고르고 나면 만족도 높음",
    "textMetric": "비교표 만들기",
    "story": "실패하지 않는 선택을 원하는 타입입니다. 후기와 가격, 단점까지 다 읽어야 마음이 놓이고, 탭이 스무 개쯤 열려 있는 게 기본이죠. 고르는 데 오래 걸리지만, 한번 고르면 이유를 설명할 수 있는 사람입니다.",
    "pointTitle": "🎯 선택에서 빛나는 순간",
    "point": "모두가 '어디서 샀어?' 하고 물어보는 물건을 찾아내는 순간",
    "warningTitle": "⚠️ 선택이 꼬이는 순간",
    "warning": "마지막 후보 두 개를 놓고 일주일을 고민하다가 둘 다 품절이나 마감이 되어 버립니다.",
    "advice": "꼼꼼함은 이미 충분합니다. 작은 선택에는 '10분 안에 결정'처럼 제한 시간을 걸어 보세요. 중요한 선택에 쓸 힘이 남고, 작은 실패는 생각보다 별일이 아닙니다.",
    "giftItem": "뽀모도로 타이머",
    "giftReason": "비교는 딱 10분만! 고민 시간을 정해 주는 아이템"
  },
  "speedy": {
    "key": "speedy",
    "emoji": "⚡",
    "title": "3초 컷 직진 결정러",
    "oneLiner": "고르는 건 3초, 후회는 일주일인 사람",
    "colorFrom": "#3f6212",
    "metric1Base": 14,
    "metric1Sub": "고민이 뭔지 모름",
    "metric2Base": 78,
    "metric2Sub": "결제 뒤에 후기를 읽음",
    "textMetric": "첫눈에 온 걸로 직행",
    "story": "첫 느낌을 믿고 바로 움직이는 타입입니다. 메뉴판을 펴기도 전에 주문이 끝나 있고, 주변에서는 그 속도를 부러워하죠. 고민에 쓰는 힘을 아껴 실행에 쓰지만, 가끔 '조금만 더 볼걸'이 뒤늦게 찾아옵니다.",
    "pointTitle": "🎯 선택에서 빛나는 순간",
    "point": "모두가 망설일 때 '이걸로 가자' 한마디로 상황을 끝내는 순간",
    "warningTitle": "⚠️ 선택이 꼬이는 순간",
    "warning": "환불이 안 되는 물건을 3초 만에 결제하고, 그날 밤 더 좋은 걸 발견합니다.",
    "advice": "결단력은 큰 무기입니다. 되돌리기 어려운 선택에만 '하룻밤 자고 다시 보기' 규칙을 더해 보세요. 속도는 그대로, 후회만 줄어듭니다.",
    "giftItem": "행운의 각인 볼펜",
    "giftReason": "결정하기 전 딱 한 줄 적어 보게 해 주는 아이템"
  },
  "vote": {
    "key": "vote",
    "emoji": "🗳️",
    "title": "친구 5명 투표 의존형",
    "oneLiner": "다 물어보고 결국 처음 고른 걸로 가는 사람",
    "colorFrom": "#166534",
    "metric1Base": 68,
    "metric1Sub": "답은 이미 정해져 있음",
    "metric2Base": 44,
    "metric2Sub": "같이 골랐으니 덜 아쉬움",
    "textMetric": "단톡방 긴급 투표",
    "story": "선택 앞에서 여러 사람의 생각을 듣고 싶은 타입입니다. 사진 두 장을 보내고 '1번? 2번?'을 묻지만, 내가 원하던 답이 안 나오면 다른 친구에게 또 묻죠. 사실 필요한 건 정답이 아니라 '잘 골랐어'라는 한마디입니다.",
    "pointTitle": "🎯 선택에서 빛나는 순간",
    "point": "여러 의견을 모아 모두가 납득하는 답을 찾아내는 순간",
    "warningTitle": "⚠️ 선택이 꼬이는 순간",
    "warning": "친구들 의견이 정확히 반반으로 갈리면, 처음보다 더 깊은 고민에 빠집니다.",
    "advice": "의견을 듣는 태도는 장점입니다. 물어보기 전에 내 마음이 기운 쪽을 먼저 적어 두세요. 친구의 답을 들었을 때 반가운지 서운한지가 곧 내 정답입니다.",
    "giftItem": "감성 머그잔 세트",
    "giftReason": "고민 상담해 준 친구와 한 잔씩 나누기 좋은 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  metric2Bonus: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "위로 뻗는 나무의 기운이라, 고민보다 시작해 보며 답을 찾는 쪽에 힘이 실립니다.",
    "metric1Bonus": -1,
    "metric2Bonus": 1
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "빠르게 번지는 불의 기운이라, 첫 느낌을 따라 바로 고르는 쪽에 힘이 실립니다.",
    "metric1Bonus": -3,
    "metric2Bonus": 4
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 익숙하고 안전한 선택으로 돌아오는 쪽에 힘이 실립니다.",
    "metric1Bonus": 2,
    "metric2Bonus": -3
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 명리에서 결단력으로 풀이하는 오행입니다. 기준이 서면 단번에 정하는 쪽에 힘이 실립니다.",
    "metric1Bonus": -6,
    "metric2Bonus": -2
  },
  "water": {
    "label": "수(水) 일간",
    "note": "여러 갈래로 흐르는 물의 기운이라, 가능성을 모두 떠올려 보는 쪽에 힘이 실립니다.",
    "metric1Bonus": 5,
    "metric2Bonus": 1
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구가 '점심 뭐 먹을래?'라고 물으면?",
    "options": [
      {
        "text": "'아무거나!' (그런데 그건 좀…)",
        "target": "anything"
      },
      {
        "text": "근처 식당 평점부터 비교",
        "target": "analyst"
      },
      {
        "text": "0.5초 만에 '국밥!'",
        "target": "speedy"
      },
      {
        "text": "'너는 뭐 먹고 싶은데?' 하고 되물음",
        "target": "vote"
      }
    ]
  },
  {
    "q": "온라인으로 옷 한 벌을 살 때 나는?",
    "options": [
      {
        "text": "후기 사진과 사이즈표 정독",
        "target": "analyst"
      },
      {
        "text": "마음에 드는 순간 바로 결제",
        "target": "speedy"
      },
      {
        "text": "캡처해서 단톡방에 투표",
        "target": "vote"
      },
      {
        "text": "추천받고는 다 별로라고 함",
        "target": "anything"
      }
    ]
  },
  {
    "q": "OTT를 켰다. 나는?",
    "options": [
      {
        "text": "첫 화면에 뜬 걸 바로 재생",
        "target": "speedy"
      },
      {
        "text": "친구에게 '요즘 뭐 봐?' 하고 물음",
        "target": "vote"
      },
      {
        "text": "'볼 게 없네' 하며 30분째 넘기는 중",
        "target": "anything"
      },
      {
        "text": "평점과 리뷰를 확인하고 재생",
        "target": "analyst"
      }
    ]
  },
  {
    "q": "여행 숙소를 정할 때 나는?",
    "options": [
      {
        "text": "일행 의견이 모일 때까지 기다림",
        "target": "vote"
      },
      {
        "text": "'난 다 괜찮아'라면서 조건이 계속 추가됨",
        "target": "anything"
      },
      {
        "text": "후보 열 곳을 표로 정리",
        "target": "analyst"
      },
      {
        "text": "사진 한 장에 반해 바로 예약",
        "target": "speedy"
      }
    ]
  },
  {
    "q": "막상 고른 게 별로였을 때 나는?",
    "options": [
      {
        "text": "'사실 아까 그게 나았는데…'",
        "target": "anything"
      },
      {
        "text": "어디서 잘못 판단했는지 복기",
        "target": "analyst"
      },
      {
        "text": "'아, 조금만 더 볼걸!'",
        "target": "speedy"
      },
      {
        "text": "'너희가 이거 좋다며!'",
        "target": "vote"
      }
    ]
  },
  {
    "q": "갈림길 앞에서 내가 가장 자주 하는 말은?",
    "options": [
      {
        "text": "'잠깐만, 하나만 더 보고'",
        "target": "analyst"
      },
      {
        "text": "'고민할 시간에 하자'",
        "target": "speedy"
      },
      {
        "text": "'너라면 뭐 할 거야?'",
        "target": "vote"
      },
      {
        "text": "'난 진짜 상관없어'",
        "target": "anything"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간의 음양과 오행 확인 중...",
  "6가지 선택 상황 답변으로 결정장애 지수와 후회 확률 측정 중...",
  "당신만의 선택 스타일 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { anything: 0, analyst: 0, speedy: 0, vote: 0 };

export default function DecisionTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("anything");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "decision", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "decision", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "decision", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `선택스타일-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "decision", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "decision", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/decision`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  // 일간의 음양: 갑·병·무·경·임은 양간, 을·정·기·신·계는 음간입니다.
  const isYang = saju ? ["갑", "병", "무", "경", "임"].includes(saju.cheongan) : false;
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + (isYang ? -3 : 3) + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  const metrics = [
    { label: "결정장애 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-emerald-300", isText: false },
    { label: "선택 후회 확률", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "선택 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            <Scale className="w-3.5 h-3.5" />
            사주 × 결정장애 · 선택 스타일
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 결정장애 & 선택 스타일 테스트
          </h1>
          <p className="text-xs text-slate-400">
            점심 메뉴 고르는 데 30분, 결론은 ‘아무거나’?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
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
                        ? "bg-emerald-500 border-emerald-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 결단 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-lime-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-emerald-900/30 transition cursor-pointer"
            >
              선택 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-emerald-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-400 to-lime-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500 hover:bg-emerald-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="⚖️"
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
                  {saju.ilju} 일주 · 선택 스타일
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-emerald-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 선택 스타일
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Shuffle className="w-4 h-4" /> 선택 스타일 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-lime-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 선택 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {isYang
                    ? `☀️ 일간 '${saju.cheongan}' · 양간이에요. 밖으로 먼저 움직이며 정하는 쪽으로 풀이해요.`
                    : `🌙 일간 '${saju.cheongan}' · 음간이에요. 안에서 한 번 더 살피고 정하는 쪽으로 풀이해요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-800/40 space-y-1">
                  <p className="text-xs font-bold text-emerald-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-lime-950/30 border border-lime-800/40 space-y-1.5">
                <p className="text-xs font-bold text-lime-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 덜 고민하고 덜 후회하는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 태어난 날의 천간(일간)만 본 간이 풀이입니다.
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
              currentPath="/decision"
              giftTitle={`선택 스타일 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

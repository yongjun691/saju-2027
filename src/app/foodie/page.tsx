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
  Utensils,
  Flame,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "onebite" | "menulab" | "loyal" | "feeder";
type Step = "input" | "quiz" | "result";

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
  "onebite": {
    "key": "onebite",
    "emoji": "🥄",
    "title": "'한 입만' 상습범",
    "oneLiner": "안 먹는다더니 숟가락은 이미 들고 있는 사람",
    "colorFrom": "#a16207",
    "metric1Base": 76,
    "metric1Sub": "남의 그릇이 더 맛있음",
    "metric2Base": 92,
    "metric2Sub": "친구들 이미 경계 중",
    "textMetric": "숟가락 선제 장전",
    "story": "배부르다고 해 놓고 남의 음식이 나오면 눈빛이 달라지는 타입입니다. 내 메뉴는 이미 정했으면서 옆 사람 메뉴도 궁금하고, '딱 한 입만'이 세 입이 되는 건 순식간이죠. 덕분에 한 끼에 여러 메뉴를 맛보는 재주가 있습니다.",
    "pointTitle": "✨ 먹복이 빛나는 순간",
    "point": "넷이서 네 가지 메뉴를 시켜 전부 맛보자고 제안하는 순간",
    "warningTitle": "⚠️ 식탐이 꼬이는 순간",
    "warning": "친구가 아껴 둔 마지막 한 점을 무심코 집어 들고 정적이 흐릅니다.",
    "advice": "맛에 대한 호기심은 큰 즐거움입니다. 주문할 때 '나눠 먹을래?'를 먼저 말해 보세요. 눈치 볼 일 없이 떳떳한 한 입이 됩니다.",
    "giftItem": "감성 머그컵 세트",
    "giftReason": "나눠 마시자는 핑계로 하나씩 꺼내기 좋은 아이템"
  },
  "menulab": {
    "key": "menulab",
    "emoji": "📋",
    "title": "메뉴판 연구소장",
    "oneLiner": "점심 먹으면서 저녁 메뉴를 정하는 사람",
    "colorFrom": "#854d0e",
    "metric1Base": 84,
    "metric1Sub": "맛집 지도가 머릿속에",
    "metric2Base": 48,
    "metric2Sub": "내 계획에 이미 포함",
    "textMetric": "다음 끼니 예약 완료",
    "story": "먹는 일에 누구보다 진심이고 준비가 철저한 타입입니다. 식당 가기 전에 후기와 대표 메뉴를 확인하고, 먹는 중에도 다음 코스를 고민하죠. 이 사람만 따라다니면 실패할 일이 없다는 평을 듣습니다.",
    "pointTitle": "✨ 먹복이 빛나는 순간",
    "point": "내가 고른 집에서 모두가 '여기 어떻게 알았어?'라고 묻는 순간",
    "warningTitle": "⚠️ 식탐이 꼬이는 순간",
    "warning": "기대했던 집이 하필 휴무인 걸 문 앞에서 알면 하루 기분이 무너집니다.",
    "advice": "준비하는 즐거움도 절반의 맛입니다. 가끔은 검색 없이 아무 집이나 들어가 보세요. 예상 못 한 단골집이 생길 수 있습니다.",
    "giftItem": "드립백 커피 선물세트",
    "giftReason": "식사 뒤 마무리 한 잔까지 계획하는 연구소장용 아이템"
  },
  "loyal": {
    "key": "loyal",
    "emoji": "🍚",
    "title": "최애 메뉴 외길인생",
    "oneLiner": "사장님이 주문 전에 '늘 먹던 거?' 하는 사람",
    "colorFrom": "#9a3412",
    "metric1Base": 66,
    "metric1Sub": "아는 맛이 제일 무섭다",
    "metric2Base": 26,
    "metric2Sub": "내 것만 있으면 평화",
    "textMetric": "늘 먹던 걸로요",
    "story": "한번 마음에 든 메뉴는 끝까지 가는 타입입니다. 새 메뉴 앞에서 잠깐 고민하다가도 결국 익숙한 이름을 부르죠. 남들은 지겹지 않냐고 묻지만, 매번 똑같이 맛있다는 게 얼마나 큰 행복인지 잘 알고 있습니다.",
    "pointTitle": "✨ 먹복이 빛나는 순간",
    "point": "단골집에서 말하지 않아도 내 취향대로 음식이 나오는 순간",
    "warningTitle": "⚠️ 식탐이 꼬이는 순간",
    "warning": "최애 메뉴가 메뉴판에서 사라진 날, 세상이 잠시 멈춥니다.",
    "advice": "확실한 취향은 흔들리지 않는 행복입니다. 열 번에 한 번쯤은 바로 옆 메뉴를 골라 보세요. 두 번째 최애가 생길지도 모릅니다.",
    "giftItem": "클래식 텀블러",
    "giftReason": "매일 같은 음료를 담아 다니는 한결같은 사람용 아이템"
  },
  "feeder": {
    "key": "feeder",
    "emoji": "🍲",
    "title": "퍼주는 큰손",
    "oneLiner": "내가 먹는 것보다 먹이는 게 더 행복한 사람",
    "colorFrom": "#c2410c",
    "metric1Base": 80,
    "metric1Sub": "내 곁엔 늘 먹을 게 있음",
    "metric2Base": 38,
    "metric2Sub": "한 입 달라면 반을 줌",
    "textMetric": "더 먹어, 많이 있어",
    "story": "맛있는 걸 보면 누군가의 얼굴이 먼저 떠오르는 타입입니다. 둘이 먹는데 4인분을 준비하고, 집에 갈 때는 손에 뭐라도 들려 보내야 마음이 놓이죠. 주변 사람들은 이 사람 곁에서 배고팠던 기억이 없습니다.",
    "pointTitle": "✨ 먹복이 빛나는 순간",
    "point": "내가 해 준 음식을 먹고 다들 말없이 엄지를 드는 순간",
    "warningTitle": "⚠️ 식탐이 꼬이는 순간",
    "warning": "배부르다는 말을 예의로 알아듣고 한 그릇 더 퍼 줍니다.",
    "advice": "나누는 마음은 최고의 양념입니다. 이번엔 가장 맛있는 한 점을 나부터 먹어 보세요. 먹는 내가 즐거워야 함께 먹는 자리도 더 즐거워집니다.",
    "giftItem": "허브티 선물세트",
    "giftReason": "둘러앉아 한 잔씩 나누기 좋은 큰손용 아이템"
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
    "note": "자라나는 나무의 기운이라, 새로운 맛을 찾아 가지를 뻗는 쪽으로 풀이합니다.",
    "metric1Bonus": 2,
    "metric2Bonus": 3
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "활활 타는 불의 기운이라, 먹고 싶은 게 떠오르면 바로 움직이는 쪽으로 풀이합니다.",
    "metric1Bonus": 3,
    "metric2Bonus": 4
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "곡식을 길러 내는 흙의 기운이라, 넉넉하게 차리고 함께 나누는 쪽으로 풀이합니다.",
    "metric1Bonus": 5,
    "metric2Bonus": 0
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "기준이 분명한 쇠의 기운이라, 맛의 호불호가 뚜렷한 쪽으로 풀이합니다.",
    "metric1Bonus": 1,
    "metric2Bonus": -3
  },
  "water": {
    "label": "수(水) 일간",
    "note": "부드럽게 스며드는 물의 기운이라, 국물과 마실 거리까지 천천히 즐기는 쪽으로 풀이합니다.",
    "metric1Bonus": 2,
    "metric2Bonus": 1
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "배부르다고 했는데 친구 음식이 나왔다. 나는?",
    "options": [
      {
        "text": "'나 딱 한 입만' 하고 숟가락부터 듦",
        "target": "onebite"
      },
      {
        "text": "저 메뉴 다음에 시켜야지 하고 저장",
        "target": "menulab"
      },
      {
        "text": "내 걸로 충분해서 별 관심 없음",
        "target": "loyal"
      },
      {
        "text": "내 남은 것까지 친구 앞에 밀어 줌",
        "target": "feeder"
      }
    ]
  },
  {
    "q": "새로운 식당에 들어가면 가장 먼저 하는 일은?",
    "options": [
      {
        "text": "미리 찾아 둔 대표 메뉴를 바로 주문",
        "target": "menulab"
      },
      {
        "text": "늘 먹던 것과 비슷한 메뉴 찾기",
        "target": "loyal"
      },
      {
        "text": "다 같이 먹을 수 있게 넉넉히 주문",
        "target": "feeder"
      },
      {
        "text": "옆 테이블에 뭐가 나왔는지 구경",
        "target": "onebite"
      }
    ]
  },
  {
    "q": "냉장고에 하나 남은 맛있는 디저트, 나는?",
    "options": [
      {
        "text": "먹을 사람 있는지 먼저 물어봄",
        "target": "feeder"
      },
      {
        "text": "내 최애라면 이름 써 붙여 둠",
        "target": "loyal"
      },
      {
        "text": "모서리만 조금 먹었는데 다 사라짐",
        "target": "onebite"
      },
      {
        "text": "언제 뭐랑 먹으면 좋을지 계획",
        "target": "menulab"
      }
    ]
  },
  {
    "q": "여행지에서 딱 한 끼만 먹을 수 있다면?",
    "options": [
      {
        "text": "실패 없는 익숙한 메뉴",
        "target": "loyal"
      },
      {
        "text": "여러 메뉴 시켜서 조금씩 다 맛보기",
        "target": "onebite"
      },
      {
        "text": "한 달 전부터 정해 둔 그 집",
        "target": "menulab"
      },
      {
        "text": "같이 간 사람이 먹고 싶어 하는 것",
        "target": "feeder"
      }
    ]
  },
  {
    "q": "친구들이 나와 밥 먹을 때 가장 자주 하는 말은?",
    "options": [
      {
        "text": "'너 또 그거 시켜?'",
        "target": "loyal"
      },
      {
        "text": "'이제 그만 줘, 진짜 배불러'",
        "target": "feeder"
      },
      {
        "text": "'어디 갈지 네가 정해 줘'",
        "target": "menulab"
      },
      {
        "text": "'아까 안 먹는다며!'",
        "target": "onebite"
      }
    ]
  },
  {
    "q": "휴대폰 사진첩에 있는 음식 사진은 주로?",
    "options": [
      {
        "text": "친구가 시킨 메뉴까지 전부 찍은 사진",
        "target": "onebite"
      },
      {
        "text": "가게 이름과 위치까지 정리한 사진",
        "target": "menulab"
      },
      {
        "text": "내가 차려 준 푸짐한 한 상",
        "target": "feeder"
      },
      {
        "text": "날짜만 다르고 메뉴는 같은 사진",
        "target": "loyal"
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

const EMPTY_SCORES: Record<ResultKey, number> = { onebite: 0, menulab: 0, loyal: 0, feeder: 0 };

export default function FoodieTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("onebite");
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
    { setStep("quiz"); quizEvent("test_start", "foodie", "ko"); }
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
      quizEvent("test_complete", "foodie", "ko");
      setStep("result");
      quizEvent("result_view", "foodie", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `먹복테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "foodie", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "foodie", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/foodie`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  // 간이 판정: 일지의 본기(정기)가 일간에게 식신이 되는 8개 일주입니다(명리 표준 십성 배속).
  const hasSiksin = saju
    ? ["병진", "병술", "정축", "정미", "무신", "기유", "임인", "계묘"].includes(saju.ilju)
    : false;
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + (hasSiksin ? 9 : 0) + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  const metrics = [
    { label: "먹복 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-yellow-300", isText: false },
    { label: "한 입만 위험도", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "식탐 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/15 border border-yellow-500/30 text-yellow-300 text-xs font-semibold">
            <Utensils className="w-3.5 h-3.5" />
            사주 × 식신 · 먹복
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 먹복 & 식탐 본능 테스트
          </h1>
          <p className="text-xs text-slate-400">
            배부른데 디저트 배는 따로? 내 사주의 먹복 지수와 한 입만 위험도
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-yellow-500"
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
                        ? "bg-yellow-500 border-yellow-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 먹복 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-yellow-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-yellow-900/30 transition cursor-pointer"
            >
              먹복 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-yellow-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-yellow-400 to-orange-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-yellow-500 hover:bg-yellow-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 먹복 판독
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-yellow-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 먹복 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="foodie" category="먹복 & 식탐 본능" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-yellow-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 먹복 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-orange-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 먹복 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {hasSiksin
                    ? `🍚 ${saju.ilju} 일주는 일지에 식신이 앉아 있어요! 예부터 먹을 복과 여유의 별로 풀이해서 먹복 지수에 반영했어요.`
                    : `🌿 ${saju.ilju} 일주는 일지에 식신이 앉은 날은 아니에요. 먹을 복은 좋은 사람들과 함께하는 밥상에서 들어오는 쪽으로 풀이해요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-yellow-950/35 border border-yellow-800/40 space-y-1">
                  <p className="text-xs font-bold text-yellow-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-orange-950/30 border border-orange-800/40 space-y-1.5">
                <p className="text-xs font-bold text-orange-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 더 맛있게 즐기는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 식신은 태어난 날의 일간과 일지만 본 간이 풀이입니다.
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
              currentPath="/foodie"
              giftTitle={`먹복 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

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
  Wind,
  Flower2,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "woody" | "citrus" | "musk" | "floral";
type Step = "input" | "quiz" | "loading" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  scoreBase: number;
  subBase: number;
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
  "woody": {
    "key": "woody",
    "emoji": "🌲",
    "title": "비 온 뒤 숲속 우디 아우라",
    "oneLiner": "말수는 적은데 옆에 있으면 이상하게 마음이 편해지는 사람",
    "colorFrom": "#14532d",
    "scoreBase": 22,
    "subBase": 0,
    "textMetric": "포근한 화이트 머스크",
    "story": "조용하고 깊이 있는 분위기가 자연스럽게 배어 나오는 아우라입니다. 화려하게 시선을 끌기보다는 시간이 지날수록 '저 사람 은근 매력 있다'는 평가를 듣는 타입. 비 온 뒤 숲처럼 차분하고 단단한 인상이 가장 큰 무기입니다.",
    "pointTitle": "🌿 아우라가 빛나는 순간",
    "point": "조용한 카페에서 깊은 대화를 나눌 때, 혼자 집중하는 모습을 누군가 우연히 봤을 때",
    "warningTitle": "⚠️ 아우라 흐려지는 순간",
    "warning": "너무 무난한 차림과 향에 머물면 '좋은 사람'에서 끝나고 존재감이 묻히기 쉽습니다.",
    "advice": "이미 신뢰를 주는 분위기는 충분합니다. 시더우드나 베티버처럼 결이 분명한 우디 향을 손목에 한 번만 더해 보세요. 차분함에 은근한 존재감이 생깁니다.",
    "giftItem": "우드 디퓨저 선물세트",
    "giftReason": "숲속 같은 차분한 분위기를 내 공간에 그대로 옮겨 주는 아이템"
  },
  "citrus": {
    "key": "citrus",
    "emoji": "🍋",
    "title": "차갑고 산뜻한 시트러스 아우라",
    "oneLiner": "첫인상은 시크한데 웃으면 분위기가 한순간에 환해지는 사람",
    "colorFrom": "#0c4a6e",
    "scoreBase": 27,
    "subBase": 0,
    "textMetric": "비 온 뒤 그린 우디",
    "story": "깔끔하고 세련된 첫인상이 강하게 남는 아우라입니다. 정돈된 말투와 분명한 취향 덕분에 쿨하다는 평가를 듣지만, 가까워지면 의외로 장난기 많은 모습이 드러나는 반전형. 레몬과 베르가못처럼 상쾌한 에너지가 매력 포인트입니다.",
    "pointTitle": "🌿 아우라가 빛나는 순간",
    "point": "회의나 발표처럼 집중이 필요한 자리, 첫 만남에서 짧고 강한 인상을 남겨야 할 때",
    "warningTitle": "⚠️ 아우라 흐려지는 순간",
    "warning": "너무 완벽하게 정돈된 모습만 보이면 다가가기 어려운 사람이라는 오해를 사기 쉽습니다.",
    "advice": "이미 첫인상은 최상급입니다. 산뜻한 시트러스에 은은한 머스크가 남는 향을 골라 보세요. 차가운 첫인상 뒤에 부드러운 잔향이 남으며 반전 매력이 완성됩니다.",
    "giftItem": "미니 향수 디스커버리 세트",
    "giftReason": "여러 향을 조금씩 시향하며 내 시트러스 시그니처를 찾게 해 주는 아이템"
  },
  "musk": {
    "key": "musk",
    "emoji": "☁️",
    "title": "포근한 화이트 머스크 아우라",
    "oneLiner": "갓 빨래한 이불처럼, 옆에 있으면 괜히 안기고 싶어지는 사람",
    "colorFrom": "#1e3a8a",
    "scoreBase": 33,
    "subBase": 0,
    "textMetric": "차갑고 산뜻한 시트러스",
    "story": "따뜻하고 다정한 분위기가 먼저 느껴지는 아우라입니다. 처음 만난 사람도 금방 마음을 열게 만드는 편안함이 있어, 어느 모임에서든 자연스럽게 분위기를 부드럽게 만드는 역할을 맡습니다. 깨끗하고 포근한 머스크처럼 오래 기억에 남는 잔향이 무기입니다.",
    "pointTitle": "🌿 아우라가 빛나는 순간",
    "point": "지친 친구를 위로할 때, 가까운 사람과 집에서 편하게 시간을 보낼 때",
    "warningTitle": "⚠️ 아우라 흐려지는 순간",
    "warning": "너무 편한 사람으로만 자리 잡으면 설렘이 필요한 순간에 '좋은 친구'로 분류되기 쉽습니다.",
    "advice": "편안함은 이미 충분합니다. 바디에는 포근한 머스크를, 머리카락에는 살짝 다른 결의 향을 더해 보세요. 가까이 왔을 때 느껴지는 레이어드 향이 설렘 포인트가 됩니다.",
    "giftItem": "바디 & 헤어 미스트",
    "giftReason": "가까이 다가왔을 때 은은하게 퍼지는 포근한 잔향을 만들어 주는 아이템"
  },
  "floral": {
    "key": "floral",
    "emoji": "🌹",
    "title": "시선을 끄는 플로럴 앰버 아우라",
    "oneLiner": "들어서는 순간 공간의 공기가 바뀌는, 존재감 자체가 향기인 사람",
    "colorFrom": "#6d28d9",
    "scoreBase": 37,
    "subBase": 0,
    "textMetric": "차분한 샌달우드",
    "story": "화사하고 따뜻한 에너지가 자연스럽게 시선을 끄는 아우라입니다. 표현이 풍부하고 감정이 솔직해서 함께 있으면 분위기가 살아나고, 한번 만난 사람도 오래 기억하는 타입. 꽃과 앰버가 섞인 듯한 따뜻하고 화사한 존재감이 가장 큰 매력입니다.",
    "pointTitle": "🌿 아우라가 빛나는 순간",
    "point": "파티나 모임처럼 사람이 많은 자리, 좋아하는 일을 신나게 이야기할 때",
    "warningTitle": "⚠️ 아우라 흐려지는 순간",
    "warning": "에너지가 너무 강하게 퍼지면 차분한 자리에서 과하다는 인상을 줄 수 있습니다.",
    "advice": "존재감은 이미 최고입니다. 공간에는 은은한 룸스프레이를, 몸에는 가벼운 플로럴을 써서 강약을 조절해 보세요. 화사함에 여유가 더해지면 아우라가 고급스러워집니다.",
    "giftItem": "플로럴 패브릭 룸스프레이",
    "giftReason": "내 방과 옷에 화사한 아우라를 은은하게 입혀 주는 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  sajuMetric: string;
  sajuMetricNote: string;
  scoreBonus: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 아우라",
    "note": "사주상 '목(木)' 기운이 중심이라 싱그럽고 곧은 분위기가 바탕에 깔려 있습니다. 자연스럽고 생기 있는 향에서 본래 매력이 살아납니다.",
    "sajuMetric": "그린 & 허브",
    "sajuMetricNote": "풀잎과 허브의 싱그러운 결",
    "scoreBonus": 0
  },
  "fire": {
    "label": "화(火) 아우라",
    "note": "사주상 '화(火)' 기운이 중심이라 따뜻하고 밝은 에너지가 먼저 전해집니다. 열기를 부드럽게 식혀 주는 맑은 향과 만나면 균형이 잡힙니다.",
    "sajuMetric": "아쿠아 & 마린",
    "sajuMetricNote": "열기를 식혀 주는 맑은 물빛 결",
    "scoreBonus": 3
  },
  "earth": {
    "label": "토(土) 아우라",
    "note": "사주상 '토(土)' 기운이 중심이라 안정감 있고 묵직한 분위기가 있습니다. 깊고 따뜻한 나무 향과 만나면 신뢰감이 한층 더 살아납니다.",
    "sajuMetric": "샌달우드 & 바닐라",
    "sajuMetricNote": "깊고 따뜻한 나무의 결",
    "scoreBonus": 1
  },
  "metal": {
    "label": "금(金) 아우라",
    "note": "사주상 '금(金)' 기운이 중심이라 깔끔하고 단정한 인상이 강합니다. 정제된 꽃향기와 만나면 차가운 세련미에 부드러움이 더해집니다.",
    "sajuMetric": "화이트 플로럴",
    "sajuMetricNote": "단정함을 부드럽게 풀어 주는 결",
    "scoreBonus": -2
  },
  "water": {
    "label": "수(水) 아우라",
    "note": "사주상 '수(水)' 기운이 중심이라 깊고 신비로운 분위기가 배어 있습니다. 따뜻하게 감싸는 머스크와 만나면 차분함에 온기가 더해집니다.",
    "sajuMetric": "머스크 & 앰버",
    "sajuMetricNote": "차분함을 감싸는 따뜻한 결",
    "scoreBonus": -1
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구들이 나를 처음 봤을 때 가장 많이 들은 말은?",
    "options": [
      {
        "text": "'조용한데 뭔가 깊이가 있어 보였어'",
        "target": "woody"
      },
      {
        "text": "'처음엔 차가워 보였는데 완전 반전이야'",
        "target": "citrus"
      },
      {
        "text": "'처음부터 편하고 착해 보였어'",
        "target": "musk"
      },
      {
        "text": "'들어오자마자 눈에 확 띄더라'",
        "target": "floral"
      }
    ]
  },
  {
    "q": "주말에 가장 끌리는 장소는?",
    "options": [
      {
        "text": "비 온 뒤 숲길이나 조용한 수목원",
        "target": "woody"
      },
      {
        "text": "통창으로 햇살 들어오는 깔끔한 카페",
        "target": "citrus"
      },
      {
        "text": "포근한 이불 속, 우리 집 침대",
        "target": "musk"
      },
      {
        "text": "꽃 시장이나 분위기 좋은 루프탑",
        "target": "floral"
      }
    ]
  },
  {
    "q": "옷장 속 가장 많은 색 조합은?",
    "options": [
      {
        "text": "카키, 브라운, 베이지 같은 어스톤",
        "target": "woody"
      },
      {
        "text": "화이트, 블랙, 그레이 같은 모노톤",
        "target": "citrus"
      },
      {
        "text": "아이보리, 크림, 연한 파스텔",
        "target": "musk"
      },
      {
        "text": "버건디, 핑크, 포인트 컬러",
        "target": "floral"
      }
    ]
  },
  {
    "q": "좋아하는 사람에게서 나면 설렐 것 같은 향은?",
    "options": [
      {
        "text": "나무 냄새가 은은하게 나는 차분한 향",
        "target": "woody"
      },
      {
        "text": "방금 샤워한 듯 산뜻하고 시원한 향",
        "target": "citrus"
      },
      {
        "text": "섬유유연제 같은 포근하고 깨끗한 향",
        "target": "musk"
      },
      {
        "text": "가까이 갔을 때 확 느껴지는 달콤한 꽃향",
        "target": "floral"
      }
    ]
  },
  {
    "q": "내가 가장 매력적으로 보이는 순간은?",
    "options": [
      {
        "text": "무언가에 조용히 몰입하고 있을 때",
        "target": "woody"
      },
      {
        "text": "일을 깔끔하게 끝내고 웃을 때",
        "target": "citrus"
      },
      {
        "text": "누군가를 다정하게 챙겨 줄 때",
        "target": "musk"
      },
      {
        "text": "좋아하는 이야기를 신나게 할 때",
        "target": "floral"
      }
    ]
  },
  {
    "q": "향수를 고를 때 가장 중요한 기준은?",
    "options": [
      {
        "text": "오래 맡아도 질리지 않는 차분함",
        "target": "woody"
      },
      {
        "text": "과하지 않은 세련된 첫 향",
        "target": "citrus"
      },
      {
        "text": "하루 종일 은은하게 남는 잔향",
        "target": "musk"
      },
      {
        "text": "한 번 맡으면 잊히지 않는 존재감",
        "target": "floral"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 타고난 오행 아우라와 어울리는 향기 노트 추출 중...",
  "6가지 취향 답변으로 아우라 온도와 인생 향기 매칭 중...",
  "당신만의 아우라 & 인생 향기 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { woody: 0, citrus: 0, musk: 0, floral: 0 };

export default function ScentAuraTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("woody");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "scent-aura", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "scent-aura", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "scent-aura", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `아우라향기-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "scent-aura", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "scent-aura", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/scent-aura`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const auraTemp = profile.scoreBase + element.scoreBonus + (seed % 3);
  const metrics = [
    { label: "아우라 온도", value: `${auraTemp}℃`, color: "text-sky-300", isText: false },
    { label: "오행 향기 노트", value: element.sajuMetric, color: "text-amber-300", isText: true },
    { label: "최강 케미 향기", value: profile.textMetric, color: "text-violet-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-xs font-semibold">
            <Wind className="w-3.5 h-3.5" />
            사주 × 아우라 · 인생 향기 매칭
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            오행 아우라 & 인생 향기 테스트
          </h1>
          <p className="text-xs text-slate-400">
            내 사주 분위기와 딱 맞는 &lsquo;인생 향기&rsquo;는 어떤 향일까?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-sky-500"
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
                        ? "bg-sky-600 border-sky-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 오행 아우라 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-violet-500 hover:opacity-95 text-white font-extrabold text-base shadow-lg shadow-sky-900/30 transition cursor-pointer"
            >
              아우라 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-sky-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-sky-400 to-violet-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-sky-500 hover:bg-sky-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🌸"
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
                  {saju.ilju} 일주 · 아우라 향기
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-sky-200 font-semibold">
                  {name.trim() || "당신"}님의 아우라 & 인생 향기 유형
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                {metrics.map((metric) => (
                  <div key={metric.label} className="p-2.5 rounded-2xl bg-black/25 flex flex-col justify-center">
                    <p className="text-[11px] text-white/60">{metric.label}</p>
                    <p
                      className={`font-black ${metric.color} ${
                        metric.isText ? "text-xs leading-snug pt-0.5 break-keep" : "text-lg"
                      }`}
                    >
                      {metric.value}
                    </p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                  <Flower2 className="w-4 h-4" /> 아우라 & 향기 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 오행 아우라 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-amber-200/90 pt-0.5">
                  내 오행과 어울리는 향기 노트: {element.sajuMetric} — {element.sajuMetricNote}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-sky-950/35 border border-sky-800/40 space-y-1">
                  <p className="text-xs font-bold text-sky-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 아우라 200% 끌어올리는 법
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
              currentPath="/scent-aura"
              giftTitle={`인생 향기 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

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
  HeartHandshake,
  Handshake,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "apology" | "coldwar" | "debate" | "reset";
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
  "apology": {
    "key": "apology",
    "emoji": "🕊️",
    "title": "선사과 평화주의자",
    "oneLiner": "누가 잘못했든 어색한 공기가 싫어서 먼저 '미안해'를 보내는 사람",
    "colorFrom": "#57534e",
    "metric1Base": 90,
    "metric1Sub": "싸운 지 1시간 컷",
    "metric2Base": 14,
    "metric2Sub": "사과하면 바로 풀림",
    "textMetric": "'내가 미안해' 선톡",
    "story": "싸움에서 이기는 것보다 관계가 그대로인 게 더 중요한 타입입니다. 차가운 공기가 흐르는 걸 견디지 못해 먼저 손을 내밀고, 덕분에 이 사람 주변의 다툼은 대부분 하루를 넘기지 않죠. 다만 내 서운함은 말하지 못한 채 넘어가는 경우가 많습니다.",
    "pointTitle": "🤝 화해가 빛나는 순간",
    "point": "서로 날 선 말이 오간 밤, 먼저 '아까는 미안했어'라고 보내 분위기를 녹일 때",
    "warningTitle": "⚠️ 관계가 꼬이는 순간",
    "warning": "매번 내가 먼저 사과하다 보면, 상대는 내 서운함을 모른 채 같은 실수를 반복할 수 있습니다.",
    "advice": "관계를 지키는 마음은 이미 최고입니다. 사과할 때 '나도 이 부분은 서운했어'를 한 줄 덧붙여 보세요. 평화는 그대로, 내 마음도 함께 지킬 수 있습니다.",
    "giftItem": "편지 드립백 커피 세트",
    "giftReason": "사과 한마디와 함께 건네기 좋은, 따뜻한 화해의 커피"
  },
  "coldwar": {
    "key": "coldwar",
    "emoji": "🧊",
    "title": "냉전 장기전형",
    "oneLiner": "먼저 연락하면 지는 거라 믿고, 휴대폰을 엎어 둔 채 버티는 사람",
    "colorFrom": "#44403c",
    "metric1Base": 14,
    "metric1Sub": "먼저 연락하면 지는 것",
    "metric2Base": 84,
    "metric2Sub": "서운함은 오래 기억함",
    "textMetric": "상대 선톡 기다리기",
    "story": "상처받은 마음을 쉽게 드러내지 않고, 상대가 먼저 다가오기를 기다리는 자존심 강한 타입입니다. 겉으로는 아무렇지 않은 척하지만 속으로는 계속 휴대폰을 확인하고 있죠. 그래서 냉전이 길어질수록 사실은 본인이 가장 괴롭습니다.",
    "pointTitle": "🤝 화해가 빛나는 순간",
    "point": "충분히 생각을 정리한 뒤, 감정이 아닌 진심으로 다시 대화를 시작할 때",
    "warningTitle": "⚠️ 관계가 꼬이는 순간",
    "warning": "누가 먼저 연락하나 버티는 시간이 길어지면, 싸운 이유보다 냉전 자체가 더 큰 상처가 됩니다.",
    "advice": "마음을 가라앉히는 시간은 필요합니다. 다만 '하루만 생각할 시간 줘'처럼 기한을 먼저 알려 주세요. 기다림이 냉전이 아니라 정리 시간이 됩니다.",
    "giftItem": "따뜻한 허브티 세트",
    "giftReason": "꽁꽁 얼어붙은 냉전 분위기를 천천히 녹여 주는 아이템"
  },
  "debate": {
    "key": "debate",
    "emoji": "⚖️",
    "title": "논리 정리 토론가",
    "oneLiner": "누가 뭘 잘못했는지 정리가 끝나야 비로소 화해할 수 있는 사람",
    "colorFrom": "#78716c",
    "metric1Base": 62,
    "metric1Sub": "정리 끝나면 연락",
    "metric2Base": 60,
    "metric2Sub": "논점은 다 기억함",
    "textMetric": "카톡 장문 정리글",
    "story": "감정보다 사실 관계를 먼저 정리해야 마음이 풀리는 타입입니다. 오해가 남은 채 대충 넘어가는 걸 싫어해서, 무엇이 문제였고 앞으로 어떻게 할지까지 이야기해야 진짜 화해라고 느끼죠. 덕분에 같은 문제로 두 번 싸우는 일은 드뭅니다.",
    "pointTitle": "🤝 화해가 빛나는 순간",
    "point": "감정이 가라앉은 뒤 '우리 이렇게 하자'로 둘만의 규칙을 정할 때",
    "warningTitle": "⚠️ 관계가 꼬이는 순간",
    "warning": "상대가 아직 속상한데 논리부터 꺼내면, 맞는 말이어도 '이기려고만 한다'는 느낌을 줄 수 있습니다.",
    "advice": "문제를 해결하는 능력은 이미 탁월합니다. 정리를 시작하기 전에 '네 기분이 상했던 건 이해해' 한마디를 먼저 꺼내 보세요. 논리가 훨씬 부드럽게 전해집니다.",
    "giftItem": "감정 정리 다이어리",
    "giftReason": "머릿속 논점을 차분히 정리하고 마음까지 돌아보게 해 주는 아이템"
  },
  "reset": {
    "key": "reset",
    "emoji": "🔄",
    "title": "아무 일 없던 척 리셋형",
    "oneLiner": "싸운 다음 날 '밥 먹었어?' 한마디로 모든 걸 덮고 넘어가는 사람",
    "colorFrom": "#292524",
    "metric1Base": 72,
    "metric1Sub": "다음 날 평소처럼 연락",
    "metric2Base": 22,
    "metric2Sub": "그냥 덮고 감",
    "textMetric": "맛집 링크 공유",
    "story": "무거운 대화를 오래 끄는 것보다 빨리 평소로 돌아가는 게 편한 타입입니다. 하룻밤 자고 나면 감정이 꽤 정리되고, 맛있는 걸 함께 먹으며 자연스럽게 분위기를 바꾸죠. 덕분에 싸움이 길어지진 않지만, 정작 문제의 원인은 그대로 남아 있을 때가 있습니다.",
    "pointTitle": "🤝 화해가 빛나는 순간",
    "point": "어색한 공기 속에서 '떡볶이 먹으러 갈래?' 한마디로 웃음을 되찾을 때",
    "warningTitle": "⚠️ 관계가 꼬이는 순간",
    "warning": "아무 일 없던 척이 반복되면, 상대는 자기 마음이 무시당했다고 느끼고 같은 싸움이 다시 돌아옵니다.",
    "advice": "분위기를 되돌리는 능력은 이미 최고입니다. 리셋하기 전에 '어제 그 얘기는 이렇게 하자' 한 줄만 정리하고 넘어가 보세요. 가벼움은 그대로, 같은 싸움은 줄어듭니다.",
    "giftItem": "향기 좋은 핸드크림",
    "giftReason": "아무 말 없이 건네도 마음이 전해지는 자연스러운 화해 선물"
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
    "note": "곧게 뻗는 나무의 기운이라, 옳고 그름을 분명히 짚고 넘어가려는 쪽에 힘이 실립니다.",
    "metric1Bonus": -2,
    "metric2Bonus": 3
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "확 타오르는 불의 기운이라, 화도 빨리 나지만 그만큼 빨리 식고 먼저 다가가는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": -3
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 관계가 흔들리지 않게 먼저 손을 내밀고 감싸는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": -1
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 선을 긋고 상대가 먼저 다가오기를 기다리는 쪽에 힘이 실립니다.",
    "metric1Bonus": -4,
    "metric2Bonus": 4
  },
  "water": {
    "label": "수(水) 일간",
    "note": "부드럽게 흐르는 물의 기운이라, 감정을 오래 붙잡기보다 자연스럽게 흘려보내는 쪽에 힘이 실립니다.",
    "metric1Bonus": 1,
    "metric2Bonus": -2
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구와 말다툼하고 집에 돌아왔을 때 나는?",
    "options": [
      {
        "text": "'아까 내가 좀 심했나…' 바로 반성 모드",
        "target": "apology"
      },
      {
        "text": "휴대폰 엎어 두고 절대 먼저 안 봄",
        "target": "coldwar"
      },
      {
        "text": "메모장에 누가 뭘 잘못했는지 정리",
        "target": "debate"
      },
      {
        "text": "일단 자고 내일 생각하기로 함",
        "target": "reset"
      }
    ]
  },
  {
    "q": "싸운 다음 날까지 상대에게서 연락이 없다면?",
    "options": [
      {
        "text": "'어제 미안해' 먼저 메시지 보냄",
        "target": "apology"
      },
      {
        "text": "나도 안 함, 누가 이기나 보자",
        "target": "coldwar"
      },
      {
        "text": "'우리 얘기 좀 하자' 대화 요청",
        "target": "debate"
      },
      {
        "text": "'점심 뭐 먹어?' 평소처럼 연락",
        "target": "reset"
      }
    ]
  },
  {
    "q": "상대가 먼저 사과해 왔을 때 내 반응은?",
    "options": [
      {
        "text": "'아니야, 나도 미안해' 바로 같이 사과",
        "target": "apology"
      },
      {
        "text": "'응.' 단답으로 며칠 더 냉랭하게",
        "target": "coldwar"
      },
      {
        "text": "'근데 그때 그 말은 왜 했어?' 마저 짚음",
        "target": "debate"
      },
      {
        "text": "'됐어 됐어, 맛있는 거나 먹자'",
        "target": "reset"
      }
    ]
  },
  {
    "q": "다툼에서 내가 가장 견디기 힘든 건?",
    "options": [
      {
        "text": "어색하고 차가운 분위기",
        "target": "apology"
      },
      {
        "text": "자존심이 꺾이는 것",
        "target": "coldwar"
      },
      {
        "text": "오해가 안 풀린 채 넘어가는 것",
        "target": "debate"
      },
      {
        "text": "무거운 대화가 길어지는 것",
        "target": "reset"
      }
    ]
  },
  {
    "q": "화해할 때 내가 주로 쓰는 방법은?",
    "options": [
      {
        "text": "진심 담은 사과 메시지",
        "target": "apology"
      },
      {
        "text": "상대가 먼저 다가올 때까지 기다림",
        "target": "coldwar"
      },
      {
        "text": "서로 입장을 정리하는 긴 대화",
        "target": "debate"
      },
      {
        "text": "맛집이나 작은 선물로 분위기 전환",
        "target": "reset"
      }
    ]
  },
  {
    "q": "친구들이 말하는 나의 싸움 스타일 별명은?",
    "options": [
      {
        "text": "'평화 유지군'",
        "target": "apology"
      },
      {
        "text": "'인간 냉동실'",
        "target": "coldwar"
      },
      {
        "text": "'자동 변호사'",
        "target": "debate"
      },
      {
        "text": "'리셋 버튼'",
        "target": "reset"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 타고난 감정 온도 분석 중...",
  "6가지 다툼 상황 답변으로 먼저 연락 확률과 뒤끝 지수 측정 중...",
  "당신만의 화해 스타일 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { apology: 0, coldwar: 0, debate: 0, reset: 0 };

export default function ReconcileTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("apology");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "reconcile", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "reconcile", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "reconcile", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `화해스타일-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "reconcile", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "reconcile", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/reconcile`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  const metrics = [
    { label: "먼저 연락 확률", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-sky-300", isText: false },
    { label: "뒤끝 지수", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "화해 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-500/15 border border-stone-500/30 text-stone-300 text-xs font-semibold">
            <HeartHandshake className="w-3.5 h-3.5" />
            사주 × 관계 · 화해 패턴
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            사주 × 싸운 뒤 화해 스타일 테스트
          </h1>
          <p className="text-xs text-slate-400">
            싸우고 나서 먼저 연락하는 쪽은 누구? 연인·친구와 다툰 뒤 내 화해 패턴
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-stone-500"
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
                        ? "bg-stone-500 border-stone-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 감정 온도 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-stone-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-stone-400 to-zinc-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-stone-900/30 transition cursor-pointer"
            >
              화해 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-stone-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-stone-400 to-zinc-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-stone-500 hover:bg-stone-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🕊️"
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
                  {saju.ilju} 일주 · 화해 스타일
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-stone-200 font-semibold">
                  {name.trim() || "당신"}님의 화해 스타일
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-stone-400 hover:bg-stone-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-stone-300 flex items-center gap-1.5">
                  <Handshake className="w-4 h-4" /> 화해 스타일 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 감정 온도 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-stone-950/35 border border-stone-800/40 space-y-1">
                  <p className="text-xs font-bold text-stone-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 화해 성공률 200% 올리는 법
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
              currentPath="/reconcile"
              giftTitle={`화해 스타일 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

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
  MessageCircle,
  Heart,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "tsolver" | "fcrier" | "tsundere" | "actor";
type Step = "input" | "quiz" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  metric1Base: number;
  metric1Sub: string;
  metric2Base?: number;
  metric2Sub?: string;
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
  "tsolver": {
    "key": "tsolver",
    "emoji": "🤖",
    "title": "해결책부터 띄우는 AI 팩폭러",
    "oneLiner": "위로 대신 PPT 3장으로 해결책을 띄우는 사람",
    "colorFrom": "#0e7490",
    "metric1Base": 86,
    "metric1Sub": "해결사 본능",
    "metric2Base": 78,
    "metric2Sub": "문제는 확실히 해결",
    "story": "감정보다 문제를 먼저 보는 타입입니다. 친구가 고민을 꺼내면 원인, 선택지, 다음 행동까지 머릿속에 정리되고, 진심으로 돕고 싶어서 해결책부터 꺼내죠. 덕분에 실제로 문제가 풀리는 경우가 많지만, 가끔 '나 지금 위로받고 싶었는데'라는 말을 듣습니다.",
    "pointTitle": "✨ 상담이 빛나는 순간",
    "point": "막막해하던 친구가 내 정리 한 번에 '이제 뭘 해야 할지 알겠다'고 할 때",
    "warningTitle": "⚠️ 상담이 꼬이는 순간",
    "warning": "그냥 들어 달라는 친구에게 '그러니까 네가 먼저…'로 시작할 때. 맞는 말이라 더 서운해합니다.",
    "advice": "해결 능력은 이미 최고입니다. 해결책을 꺼내기 전에 '많이 힘들었겠다' 한 문장만 먼저 말해 보세요. 같은 조언도 훨씬 따뜻하게 닿습니다.",
    "giftItem": "양장 다이어리",
    "giftReason": "머릿속 해결책을 깔끔하게 정리해 둘 T형 아이템"
  },
  "fcrier": {
    "key": "fcrier",
    "emoji": "😭",
    "title": "같이 울어 주는 감정 동조기",
    "oneLiner": "친구보다 먼저 눈물이 차오르는 사람",
    "colorFrom": "#0369a1",
    "metric1Base": 18,
    "metric1Sub": "감정 동조 MAX",
    "metric2Base": 90,
    "metric2Sub": "마음은 확실히 풀림",
    "story": "상대의 감정이 그대로 전해지는 타입입니다. 친구가 울면 같이 울고, 화내면 같이 화내 주니 '너랑 얘기하면 속이 풀린다'는 말을 자주 듣죠. 대신 상담이 끝난 뒤에도 남의 감정이 한참 내 마음에 남아 있습니다.",
    "pointTitle": "✨ 상담이 빛나는 순간",
    "point": "말없이 옆에 앉아 같이 울어 준 것만으로 친구가 다시 웃을 때",
    "warningTitle": "⚠️ 상담이 꼬이는 순간",
    "warning": "친구보다 내가 더 크게 울어 버려서, 결국 친구가 나를 달래고 있을 때",
    "advice": "공감력은 귀한 재능입니다. 긴 상담 뒤에는 산책이나 따뜻한 차로 내 마음도 꼭 비워 주세요. 내가 지치지 않아야 다음에도 곁에 있어 줄 수 있습니다.",
    "giftItem": "허브티 선물세트",
    "giftReason": "남의 감정까지 떠안은 마음을 차분하게 풀어 줄 F형 아이템"
  },
  "tsundere": {
    "key": "tsundere",
    "emoji": "🧊",
    "title": "겉T속F 츤데레",
    "oneLiner": "말은 '그러게 내가 뭐랬어', 손은 이미 휴지를 건네는 사람",
    "colorFrom": "#155e75",
    "metric1Base": 62,
    "metric1Sub": "말투만 T",
    "metric2Base": 84,
    "metric2Sub": "알고 보면 제일 다정",
    "story": "겉으로는 담백하고 현실적인 말을 하지만 속은 누구보다 여린 타입입니다. '별거 아니야'라고 툭 던지면서 집에 가는 길에 친구가 좋아하는 간식을 사다 주죠. 친해질수록 '너 사실 F지?'라는 말을 듣습니다.",
    "pointTitle": "✨ 상담이 빛나는 순간",
    "point": "퉁명스럽게 말해 놓고 새벽까지 전화를 안 끊어서 친구가 감동할 때",
    "warningTitle": "⚠️ 상담이 꼬이는 순간",
    "warning": "첫마디가 너무 차가워서, 진심이 도착하기 전에 친구가 마음을 닫을 때",
    "advice": "다정함은 이미 충분합니다. 행동보다 말이 한 박자 늦다는 것만 기억하세요. '걱정돼서 그래' 한마디를 먼저 꺼내면 오해가 사라집니다.",
    "giftItem": "드립백 커피 선물세트",
    "giftReason": "말 대신 건네기 좋은 츤데레형 위로 아이템"
  },
  "actor": {
    "key": "actor",
    "emoji": "🎭",
    "title": "겉F속T 공감 연기자",
    "oneLiner": "리액션은 F, 머릿속 결론은 이미 T인 사람",
    "colorFrom": "#0c4a6e",
    "metric1Base": 70,
    "metric1Sub": "속은 계산 완료",
    "metric2Base": 72,
    "metric2Sub": "분위기는 완벽",
    "story": "상대가 원하는 반응을 누구보다 잘 아는 타입입니다. '헐 진짜?', '너무했다'로 공감 리액션을 완벽하게 해 주면서, 속으로는 이미 원인과 답을 찾아 두었죠. 분위기를 해치지 않는 센스가 뛰어나지만, 가끔 공감이 진심인지 의심받기도 합니다.",
    "pointTitle": "✨ 상담이 빛나는 순간",
    "point": "친구의 기분을 먼저 풀어 준 뒤, 현실적인 조언까지 자연스럽게 받아들이게 만들 때",
    "warningTitle": "⚠️ 상담이 꼬이는 순간",
    "warning": "리액션이 너무 매끄러워서 '너 지금 영혼 없이 대답하지?'라는 말을 들을 때",
    "advice": "공감과 판단을 둘 다 가진 건 큰 장점입니다. 리액션 뒤에 '내 생각엔 이게 걱정돼'라고 진짜 의견을 한 번은 말해 보세요. 연기가 아니라 진심으로 전해집니다.",
    "giftItem": "퍼퓸 핸드크림",
    "giftReason": "부드러운 공감에 센스까지 더해 줄 공감 연기자형 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  metric2Bonus?: number;
  mate: string;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "쭉 뻗는 나무의 기운이라, 상대의 마음에 먼저 공감하며 함께 자라려는 쪽으로 풀이해 공감 쪽에 반영했어요.",
    "metric1Bonus": -5,
    "mate": "수(水) 일간 · 조용히 스며드는 공감형"
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "환하게 타오르는 불의 기운이라, 답답한 상황을 빨리 해결하고 싶어 하는 쪽으로 풀이해 팩폭 쪽에 반영했어요.",
    "metric1Bonus": 5,
    "mate": "목(木) 일간 · 새 관점을 주는 응원형"
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 한쪽으로 치우치지 않고 끝까지 들어 주는 쪽으로 풀이해 따로 가산하지 않았어요.",
    "metric1Bonus": 0,
    "mate": "화(火) 일간 · 같이 흥분해 주는 열정형"
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 맺고 끊으며 핵심을 짚는 쪽으로 풀이해 팩폭 쪽에 가장 크게 반영했어요.",
    "metric1Bonus": 8,
    "mate": "토(土) 일간 · 끝까지 들어 주는 경청형"
  },
  "water": {
    "label": "수(水) 일간",
    "note": "흐르는 물의 기운이라, 상대의 감정에 스며들듯 공감하는 쪽으로 풀이해 공감 쪽에 가장 크게 반영했어요.",
    "metric1Bonus": -8,
    "mate": "금(金) 일간 · 핵심만 짚어 주는 정리형"
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구가 '나 우울해서 빵 샀어'라고 했다. 내 첫 반응은?",
    "options": [
      {
        "text": "'무슨 빵 샀어?'",
        "target": "tsolver"
      },
      {
        "text": "'헐 무슨 일 있어? 괜찮아?'",
        "target": "fcrier"
      },
      {
        "text": "'빵은 무슨' 하면서 그 빵집 같이 가자고 함",
        "target": "tsundere"
      },
      {
        "text": "'우울했구나ㅠㅠ' 해 놓고 속으로 '근데 빵이 왜?'",
        "target": "actor"
      }
    ]
  },
  {
    "q": "친구가 같은 연애 고민을 세 번째 털어놓는다면?",
    "options": [
      {
        "text": "'응응 그치' 맞장구치면서 속으로는 이미 결론",
        "target": "actor"
      },
      {
        "text": "'이번엔 진짜 정리하자' 장단점부터 정리해 줌",
        "target": "tsolver"
      },
      {
        "text": "'그러게 내가 뭐랬어' 해 놓고 새벽까지 통화",
        "target": "tsundere"
      },
      {
        "text": "또 힘들었구나… 같이 한숨 쉬어 줌",
        "target": "fcrier"
      }
    ]
  },
  {
    "q": "슬픈 영화를 볼 때 나는?",
    "options": [
      {
        "text": "시작 10분부터 휴지 준비",
        "target": "fcrier"
      },
      {
        "text": "옆 사람 따라 훌쩍이는 척, 사실 설정 허점 찾는 중",
        "target": "actor"
      },
      {
        "text": "'저 상황이면 이렇게 했어야지' 분석",
        "target": "tsolver"
      },
      {
        "text": "'안 울어' 해 놓고 불 꺼지면 몰래 눈물",
        "target": "tsundere"
      }
    ]
  },
  {
    "q": "동료가 실수로 크게 혼나고 왔다면?",
    "options": [
      {
        "text": "'별거 아니야' 퉁명스럽게 말하고 커피를 사다 줌",
        "target": "tsundere"
      },
      {
        "text": "'와 진짜 너무했다' 맞장구치며 속으로 원인 분석",
        "target": "actor"
      },
      {
        "text": "같이 속상해서 한참 이야기를 들어 줌",
        "target": "fcrier"
      },
      {
        "text": "다음에 안 그러도록 체크리스트를 정리해 줌",
        "target": "tsolver"
      }
    ]
  },
  {
    "q": "내가 들어 본 말 중 가장 찔리는 건?",
    "options": [
      {
        "text": "'너는 어떻게 남 일에 더 울어?'",
        "target": "fcrier"
      },
      {
        "text": "'너 T야?'",
        "target": "tsolver"
      },
      {
        "text": "'다 들어 줄 줄 알았는데 결국 정답을 말하더라'",
        "target": "actor"
      },
      {
        "text": "'말은 차가운데 챙겨 주는 건 네가 제일이야'",
        "target": "tsundere"
      }
    ]
  },
  {
    "q": "고민 상담이 끝나고 집에 가는 길, 내 머릿속은?",
    "options": [
      {
        "text": "아까 너무 세게 말했나 이불킥",
        "target": "tsundere"
      },
      {
        "text": "해결됐는지 속으로 체크리스트 점검",
        "target": "tsolver"
      },
      {
        "text": "공감은 잘해 줬으니 됐다, 근데 답은 정해져 있는데",
        "target": "actor"
      },
      {
        "text": "친구 기분이 걱정돼서 다시 메시지를 보냄",
        "target": "fcrier"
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

const EMPTY_SCORES: Record<ResultKey, number> = { tsolver: 0, fcrier: 0, tsundere: 0, actor: 0 };

export default function EmpathyTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("tsolver");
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
    { setStep("quiz"); quizEvent("test_start", "empathy", "ko"); }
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
      quizEvent("test_complete", "empathy", "ko");
      setStep("result");
      quizEvent("result_view", "empathy", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `TF공감력-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "empathy", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "empathy", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/empathy`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const tRate = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metric2 = Math.min(99, Math.max(1, (profile.metric2Base ?? 0) + (seed % 4)));
  const metrics = [
    { label: "팩폭 vs 공감", value: tRate >= 50 ? `팩폭 ${tRate}%` : `공감 ${100 - tRate}%`, sub: profile.metric1Sub, color: "text-cyan-300", isText: false },
    { label: "고민상담 만족도", value: `${metric2}%`, sub: profile.metric2Sub ?? "", color: "text-sky-300", isText: false },
    { label: "찰떡 상담 메이트", value: element.mate, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <MessageCircle className="w-3.5 h-3.5" />
            사주 × 오행 · T/F 공감력
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × T/F 공감력 & 고민상담 스타일
          </h1>
          <p className="text-xs text-slate-400">
            &ldquo;나 우울해서 빵 샀어&rdquo;에 뭐라고 답해? 내 팩폭 vs 공감 비율과 찰떡 상담 메이트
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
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
                        ? "bg-cyan-500 border-cyan-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (오행 감정 처리 방식 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-sky-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-cyan-900/30 transition cursor-pointer"
            >
              공감력 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-cyan-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-sky-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500 hover:bg-cyan-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · T/F 공감력
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-cyan-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 고민상담 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="empathy" category="T/F 공감력 & 고민상담 스타일" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Heart className="w-4 h-4" /> 공감력 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 감정 처리 방식 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🤝 ${element.label}을 생(生)해 주는 오행이 찰떡 상담 메이트예요: ${element.mate}. 내가 지칠 때 기운을 채워 주는 상생 관계로 풀이했어요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-cyan-950/35 border border-cyan-800/40 space-y-1">
                  <p className="text-xs font-bold text-cyan-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-sky-950/30 border border-sky-800/40 space-y-1.5">
                <p className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 내 공감력을 잘 쓰는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. T/F는 MBTI 표현을 빌린 것이고, 오행별 감정 처리 방식과 찰떡 메이트(나를 생(生)해 주는 오행)는 재미로 본 풀이예요.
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
              signal={{ element: saju.element }}
              currentPath="/empathy"
              giftTitle={`위로 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

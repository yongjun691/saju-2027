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
  PawPrint,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "devoted" | "active" | "clean" | "cool";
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
  "devoted": {
    "key": "devoted",
    "emoji": "🍖",
    "title": "내 밥보다 간식 먼저 헌신형 집사",
    "oneLiner": "내 밥은 굶어도 간식은 풀세팅하는 사람",
    "colorFrom": "#166534",
    "metric1Base": 96,
    "metric1Sub": "간식은 무조건 프리미엄",
    "story": "반려동물이 행복하면 나도 행복한 타입입니다. 좋다는 간식과 장난감은 일단 들이고, 사진첩은 이미 반려동물로 가득하죠. 사랑을 표현하는 데 아낌이 없어서 함께 사는 동물도 금방 마음을 엽니다.",
    "pointTitle": "✨ 집사 모먼트가 빛나는 순간",
    "point": "퇴근하고 문을 열자마자 반려동물이 달려 나와 반겨 줄 때",
    "warningTitle": "⚠️ 집사력이 꼬이는 순간",
    "warning": "갖고 싶은 건 다 사 주다 보니, 정작 내 통장과 내 끼니가 뒷전이 될 때",
    "advice": "사랑은 이미 넘칩니다. 간식과 장난감은 정해진 양과 예산을 두고, 남는 마음은 함께 보내는 시간으로 채워 보세요. 반려동물에게는 그게 가장 큰 선물입니다.",
    "giftItem": "동물 모티브 행운 키링",
    "giftReason": "늘 반려동물을 곁에 두고 싶은 헌신형 집사 아이템"
  },
  "active": {
    "key": "active",
    "emoji": "🐕",
    "title": "매일 산책 에너자이저 집사",
    "oneLiner": "비가 와도 우비 입고 산책 나가는 사람",
    "colorFrom": "#15803d",
    "metric1Base": 84,
    "metric1Sub": "산책은 하루도 안 빠짐",
    "story": "함께 움직이고 노는 게 사랑인 타입입니다. 산책 코스를 여러 개 꿰고 있고, 주말이면 반려동물과 갈 수 있는 곳부터 검색하죠. 덕분에 반려동물도 나도 체력이 좋아집니다.",
    "pointTitle": "✨ 집사 모먼트가 빛나는 순간",
    "point": "새로운 공원에서 반려동물이 신나게 뛰어놀며 나를 돌아볼 때",
    "warningTitle": "⚠️ 집사력이 꼬이는 순간",
    "warning": "내 에너지에 맞춰 너무 오래 걷다가, 반려동물이 먼저 지쳐 앉아 버릴 때",
    "advice": "활동력은 이미 최고입니다. 산책 시간과 거리는 반려동물의 나이와 컨디션에 맞춰 조절해 보세요. 쉬는 날도 함께 정해 두면 더 오래 즐겁게 걸을 수 있습니다.",
    "giftItem": "데일리 텀블러",
    "giftReason": "긴 산책길에 물 챙기기 좋은 에너자이저 집사 아이템"
  },
  "clean": {
    "key": "clean",
    "emoji": "🧼",
    "title": "털 한 올도 못 참는 깔끔 관리 집사",
    "oneLiner": "청소기와 빗을 양손에 든 사람",
    "colorFrom": "#3f6212",
    "metric1Base": 78,
    "metric1Sub": "관리는 칼같이",
    "story": "사랑은 관리에서 나온다고 믿는 타입입니다. 빗질, 목욕, 화장실 청소 일정이 머릿속에 정리돼 있고, 집 안 냄새와 털 관리도 철저하죠. 함께 사는 동물이 늘 깔끔하고 건강해 보이는 비결입니다.",
    "pointTitle": "✨ 집사 모먼트가 빛나는 순간",
    "point": "갓 빗질한 반려동물이 보송보송한 모습으로 내 옆에 누울 때",
    "warningTitle": "⚠️ 집사력이 꼬이는 순간",
    "warning": "청소에 신경 쓰느라, 반려동물이 놀자고 할 때 '잠깐만'을 반복할 때",
    "advice": "관리 능력은 이미 완벽합니다. 하루 10분은 청소 대신 그냥 같이 노는 시간으로 정해 보세요. 깔끔함에 다정함까지 더해지면 최고의 집사가 됩니다.",
    "giftItem": "탈취 룸스프레이",
    "giftReason": "반려동물과 사는 집을 늘 상쾌하게 지켜 줄 깔끔 집사 아이템"
  },
  "cool": {
    "key": "cool",
    "emoji": "🐈",
    "title": "서로의 거리를 존중하는 쿨한 동거인",
    "oneLiner": "부르지 않아도 다가오면 그때 충분히 예뻐해 주는 사람",
    "colorFrom": "#4d7c0f",
    "metric1Base": 58,
    "metric1Sub": "적당한 거리 유지",
    "story": "함께 살아도 각자의 시간이 필요하다고 생각하는 타입입니다. 억지로 안거나 따라다니지 않고, 반려동물이 다가올 때 충분히 받아 주죠. 그래서 오히려 반려동물이 먼저 곁을 찾아옵니다.",
    "pointTitle": "✨ 집사 모먼트가 빛나는 순간",
    "point": "내가 책을 읽는데 반려동물이 조용히 와서 옆에 자리를 잡을 때",
    "warningTitle": "⚠️ 집사력이 꼬이는 순간",
    "warning": "너무 쿨하게 두다 보니, 반려동물이 심심하다는 신호를 늦게 알아챌 때",
    "advice": "존중하는 마음은 이미 충분합니다. 하루 한 번은 먼저 이름을 불러 함께 노는 시간을 만들어 보세요. 거리를 지키면서도 서로 더 가까워질 수 있습니다.",
    "giftItem": "폴라로이드 카메라",
    "giftReason": "무심한 듯 담아 두는 반려동물 사진을 위한 쿨한 집사 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  metric2Bonus?: number;
  pet: string;
  luck: string;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "쭉쭉 뻗어 나가는 나무의 기운이라, 함께 밖으로 나가 활발하게 움직이는 반려동물과 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "pet": "활발한 대형견 · 앵무새",
    "luck": "산책길에서 이어지는 새로운 인연"
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "환하게 타오르는 불의 기운이라, 애정 표현이 풍부하고 반응이 큰 반려동물과 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 2,
    "pet": "애교 많은 소형견",
    "luck": "반려동물 사진 한 장이 부르는 뜻밖의 인기"
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 순하고 느긋하게 곁을 지켜 주는 반려동물과 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 3,
    "pet": "순둥한 리트리버 · 햄스터",
    "luck": "함께 쉬는 시간이 쌓아 주는 안정감"
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 자기만의 영역과 규칙이 분명한 반려동물과 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 0,
    "pet": "도도한 고양이",
    "luck": "깔끔한 공간에서 떠오르는 좋은 아이디어"
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요한 물의 기운이라, 바라보기만 해도 마음이 차분해지는 반려동물과 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": -1,
    "pet": "관상어 · 파충류",
    "luck": "물멍하며 정리되는 생각과 차분한 결정"
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "길에서 귀여운 강아지를 만나면?",
    "options": [
      {
        "text": "보호자에게 간식 줘도 되는지 물어봄",
        "target": "devoted"
      },
      {
        "text": "'산책 어디까지 가요?' 같이 걷고 싶어짐",
        "target": "active"
      },
      {
        "text": "손 씻을 곳부터 확인하고 쓰다듬음",
        "target": "clean"
      },
      {
        "text": "멀리서 눈으로만 인사",
        "target": "cool"
      }
    ]
  },
  {
    "q": "반려동물이 생기면 가장 먼저 살 것은?",
    "options": [
      {
        "text": "튼튼한 리드줄과 산책 가방",
        "target": "active"
      },
      {
        "text": "혼자서도 놀 수 있는 장난감",
        "target": "cool"
      },
      {
        "text": "수제 간식과 영양제",
        "target": "devoted"
      },
      {
        "text": "털 청소기와 탈취제",
        "target": "clean"
      }
    ]
  },
  {
    "q": "주말 아침, 반려동물과 함께라면?",
    "options": [
      {
        "text": "집 대청소부터 깔끔하게",
        "target": "clean"
      },
      {
        "text": "공원 한 바퀴 크게 돌기",
        "target": "active"
      },
      {
        "text": "각자 늦잠 자고 느긋하게",
        "target": "cool"
      },
      {
        "text": "좋아하는 간식 직접 만들기",
        "target": "devoted"
      }
    ]
  },
  {
    "q": "나의 애정 표현 방식은?",
    "options": [
      {
        "text": "다가오면 그때 충분히",
        "target": "cool"
      },
      {
        "text": "하루 종일 쓰다듬고 사진 100장",
        "target": "devoted"
      },
      {
        "text": "빗질하고 씻기며 챙기기",
        "target": "clean"
      },
      {
        "text": "같이 뛰고 노는 게 사랑",
        "target": "active"
      }
    ]
  },
  {
    "q": "집에 왔는데 쿠션이 엉망이 되어 있다면?",
    "options": [
      {
        "text": "에너지가 남았나 보다, 바로 산책",
        "target": "active"
      },
      {
        "text": "'심심했구나' 간식부터 줌",
        "target": "devoted"
      },
      {
        "text": "사진 찍어서 단톡방에 공유하고 웃음",
        "target": "cool"
      },
      {
        "text": "한숨 쉬고 정리부터",
        "target": "clean"
      }
    ]
  },
  {
    "q": "여행 갈 때 반려동물은?",
    "options": [
      {
        "text": "펫시터 체크리스트를 꼼꼼히 작성",
        "target": "clean"
      },
      {
        "text": "믿을 만한 곳에 맡기고 마음 편히",
        "target": "cool"
      },
      {
        "text": "같이 뛸 수 있는 캠핑장으로",
        "target": "active"
      },
      {
        "text": "함께 갈 수 있는 숙소만 찾음",
        "target": "devoted"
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

const EMPTY_SCORES: Record<ResultKey, number> = { devoted: 0, active: 0, clean: 0, cool: 0 };

export default function PetTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("devoted");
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
    { setStep("quiz"); quizEvent("test_start", "pet", "ko"); }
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
      quizEvent("test_complete", "pet", "ko");
      setStep("result");
      quizEvent("result_view", "pet", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `개운펫궁합-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "pet", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "pet", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/pet`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metrics = [
    { label: "2027 찰떡 펫", value: element.pet, sub: "", color: "text-green-300", isText: true },
    { label: "집사 헌신도", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-lime-300", isText: false },
    { label: "2027 펫 행운 포인트", value: element.luck, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 border border-green-500/30 text-green-300 text-xs font-semibold">
            <PawPrint className="w-3.5 h-3.5" />
            사주 × 오행 · 2027 개운 펫
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 2027 개운 펫 궁합 & 집사 DNA
          </h1>
          <p className="text-xs text-slate-400">
            고양이일까 강아지일까? 내 사주 오행과 찰떡인 반려동물과 집사 헌신도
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-green-500"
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
                        ? "bg-green-500 border-green-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (오행 찰떡 펫 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-green-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-green-400 to-lime-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-green-900/30 transition cursor-pointer"
            >
              집사 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-green-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-400 to-lime-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-green-500 hover:bg-green-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 개운 펫 궁합
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-green-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 집사 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-green-400 hover:bg-green-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="pet" category="2027 개운 펫 궁합 & 집사 DNA" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-green-300 flex items-center gap-1.5">
                  <PawPrint className="w-4 h-4" /> 집사 DNA 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-lime-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 오행 찰떡 펫 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🐾 ${element.label}의 찰떡 펫은 '${element.pet}'이에요. 2027년 행운 포인트: ${element.luck}`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-green-950/35 border border-green-800/40 space-y-1">
                  <p className="text-xs font-bold text-green-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-lime-950/30 border border-lime-800/40 space-y-1.5">
                <p className="text-xs font-bold text-lime-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 좋은 집사가 되는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 오행별 찰떡 펫과 행운 포인트는 오행의 성질(목=뻗어 나가는 활력, 화=표현, 토=포용, 금=단정함, 수=고요함)에 빗댄 재미 풀이이며, 반려동물 입양은 생활 환경을 먼저 고려해 신중하게 결정하세요.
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
              currentPath="/pet"
              giftTitle={`집사 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

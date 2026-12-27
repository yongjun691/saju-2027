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
  BookOpen,
  GraduationCap,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "cram" | "grind" | "deep" | "smart";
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
  "cram": {
    "key": "cram",
    "emoji": "🔥",
    "title": "벼락치기 폭주형",
    "oneLiner": "시험 전날 밤, 갑자기 천재가 되는 사람",
    "colorFrom": "#134e4a",
    "metric1Base": 72,
    "metric1Sub": "전날 밤 집중력 폭발",
    "typeText": "시험 전날 밤 11시",
    "story": "마감이 코앞에 와야 뇌가 켜지는 타입입니다. 평소엔 여유롭다가도 시험 전날이 되면 놀라운 집중력으로 범위를 끝까지 훑어 버리죠. 압박감이 오히려 연료가 됩니다.",
    "pointTitle": "✨ 공부 머리가 빛나는 순간",
    "point": "남들이 포기한 범위를 하룻밤에 다 훑고 시험장에 들어갈 때",
    "warningTitle": "⚠️ 공부가 꼬이는 순간",
    "warning": "범위가 하룻밤에 끝낼 수 없을 만큼 넓다는 걸 시험 전날 깨달을 때",
    "advice": "몰아치는 힘은 큰 무기입니다. 시험 일주일 전에 '가짜 마감'을 하나 만들어 두세요. 전날 폭주는 복습에만 쓰면 점수가 훨씬 안정됩니다.",
    "giftItem": "드립백 커피 선물세트",
    "giftReason": "시험 전날 밤을 함께 버텨 줄 벼락치기형 아이템"
  },
  "grind": {
    "key": "grind",
    "emoji": "🪑",
    "title": "엉덩이 노력형",
    "oneLiner": "결국 끝까지 앉아 있는 사람이 이긴다",
    "colorFrom": "#115e59",
    "metric1Base": 86,
    "metric1Sub": "매일 같은 자리, 같은 시간",
    "typeText": "매일 정해 둔 시간",
    "story": "꾸준함이 무기인 타입입니다. 계획표를 세우고 매일 조금씩 쌓아 가죠. 화려하진 않아도 시험이 가까워질수록 불안 대신 여유가 생깁니다.",
    "pointTitle": "✨ 공부 머리가 빛나는 순간",
    "point": "계획표대로 끝낸 범위를 시험 전에 여유 있게 한 번 더 볼 때",
    "warningTitle": "⚠️ 공부가 꼬이는 순간",
    "warning": "계획이 하루 밀리자 전체 일정이 무너진 것처럼 불안해질 때",
    "advice": "엉덩이 힘은 이미 최고 수준입니다. 계획표에 '여유 칸'을 하루씩 넣어 두세요. 밀려도 다시 맞출 수 있으면 끝까지 지치지 않습니다.",
    "giftItem": "데스크 매트",
    "giftReason": "매일 같은 자리를 더 편하게 만들어 줄 노력형 아이템"
  },
  "deep": {
    "key": "deep",
    "emoji": "🔍",
    "title": "이해 몰입형",
    "oneLiner": "'왜?'가 풀려야 머리에 들어오는 사람",
    "colorFrom": "#155e75",
    "metric1Base": 80,
    "metric1Sub": "궁금증 풀리면 무적",
    "typeText": "궁금증이 풀리는 순간",
    "story": "외우기보다 이해가 먼저인 타입입니다. 원리가 납득되지 않으면 다음 장으로 넘어가지 못하지만, 한번 이해한 내용은 응용 문제까지 거뜬하죠. 친구들이 모르는 걸 물어보러 옵니다.",
    "pointTitle": "✨ 공부 머리가 빛나는 순간",
    "point": "남들이 외운 공식을 직접 유도해서 응용 문제까지 풀어낼 때",
    "warningTitle": "⚠️ 공부가 꼬이는 순간",
    "warning": "한 개념에 꽂혀서 정작 시험 범위의 절반을 못 볼 때",
    "advice": "깊이 파는 힘은 큰 재능입니다. 공부 전에 오늘 끝낼 범위를 먼저 정하고, 깊이 팔 개념은 따로 적어 두었다가 시험 뒤에 파고드세요.",
    "giftItem": "양장 다이어리",
    "giftReason": "꼬리에 꼬리를 무는 궁금증과 깨달음을 적어 둘 몰입형 아이템"
  },
  "smart": {
    "key": "smart",
    "emoji": "🧭",
    "title": "요약 전략형",
    "oneLiner": "나올 것만 골라 공부하는 효율의 신",
    "colorFrom": "#0f766e",
    "metric1Base": 84,
    "metric1Sub": "기출 3회독의 힘",
    "typeText": "기출 패턴이 보일 때",
    "story": "효율을 중시하는 전략가 타입입니다. 기출 문제부터 분석하고, 나올 만한 것만 한 장으로 요약하죠. 같은 시간을 들여도 점수로 바꾸는 능력이 뛰어납니다.",
    "pointTitle": "✨ 공부 머리가 빛나는 순간",
    "point": "내가 찍어 준 예상 문제가 시험에 그대로 나왔을 때",
    "warningTitle": "⚠️ 공부가 꼬이는 순간",
    "warning": "출제 범위 밖 문제가 나와서 요약본에 없는 내용이 등장할 때",
    "advice": "전략은 이미 탁월합니다. 요약본을 만든 뒤 교재의 '덜 중요한 부분'도 한 번은 훑어보세요. 예상 밖 문제까지 잡을 수 있습니다.",
    "giftItem": "볼펜 선물세트",
    "giftReason": "한 장 요약본을 색깔별로 정리해 줄 전략형 아이템"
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
    "note": "자라나는 나무의 기운이라, 기초부터 차근차근 뻗어 나가는 공부가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "elementText": "기초부터 단계별로 쌓는 계획표 공부"
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "타오르는 불의 기운이라, 짧고 굵게 몰입하는 공부가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 0,
    "elementText": "25분 몰입 + 5분 휴식 반복"
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 같은 자리에서 반복하는 공부가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 2,
    "elementText": "같은 시간·같은 자리 반복 학습"
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 군더더기 없이 정리하는 공부가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "elementText": "한 장 요약과 오답 정리"
  },
  "water": {
    "label": "수(水) 일간",
    "note": "흐르는 물의 기운이에요. 오상(五常)에서 수는 지혜(智)와 연결되어, 원리를 이해하는 공부가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 3,
    "elementText": "원리를 남에게 설명해 보는 공부"
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "시험 2주 전, 나의 현실은?",
    "options": [
      {
        "text": "아직 여유롭다… 진짜 시작은 전날부터",
        "target": "cram"
      },
      {
        "text": "이미 계획표대로 2회독 중",
        "target": "grind"
      },
      {
        "text": "이 단원이 왜 이런지 이해될 때까지 붙잡는 중",
        "target": "deep"
      },
      {
        "text": "기출부터 뽑아서 나올 것만 정리 중",
        "target": "smart"
      }
    ]
  },
  {
    "q": "공부가 가장 잘 되는 장소는?",
    "options": [
      {
        "text": "매일 가는 독서실 같은 자리",
        "target": "grind"
      },
      {
        "text": "기출 문제집 펼쳐 둔 카페",
        "target": "smart"
      },
      {
        "text": "마감 직전이면 어디든",
        "target": "cram"
      },
      {
        "text": "조용한 도서관 구석",
        "target": "deep"
      }
    ]
  },
  {
    "q": "모르는 문제를 만나면?",
    "options": [
      {
        "text": "해설을 보고 원리부터 다시 정리",
        "target": "deep"
      },
      {
        "text": "비슷한 기출 유형을 찾아 패턴 파악",
        "target": "smart"
      },
      {
        "text": "풀릴 때까지 같은 유형 반복",
        "target": "grind"
      },
      {
        "text": "별표 치고 일단 넘어감, 시간 없음",
        "target": "cram"
      }
    ]
  },
  {
    "q": "내 필기 노트 스타일은?",
    "options": [
      {
        "text": "한 장 요약본에 핵심만",
        "target": "smart"
      },
      {
        "text": "필기? 전날 친구 노트 빌림",
        "target": "cram"
      },
      {
        "text": "화살표와 질문이 가득한 마인드맵",
        "target": "deep"
      },
      {
        "text": "날짜별로 빼곡한 정리 노트",
        "target": "grind"
      }
    ]
  },
  {
    "q": "시험 전날 밤 나는?",
    "options": [
      {
        "text": "평소처럼 정리본 훑고 일찍 잠",
        "target": "grind"
      },
      {
        "text": "헷갈리는 개념 하나 붙잡고 새벽까지",
        "target": "deep"
      },
      {
        "text": "에너지 드링크와 함께 밤샘 각성",
        "target": "cram"
      },
      {
        "text": "출제 예상 포인트만 마지막 점검",
        "target": "smart"
      }
    ]
  },
  {
    "q": "친구들이 말하는 나는?",
    "options": [
      {
        "text": "'너한테 물어보면 이해가 돼'",
        "target": "deep"
      },
      {
        "text": "'족보는 너한테 받아야 돼'",
        "target": "smart"
      },
      {
        "text": "'너 진짜 엉덩이 무겁다'",
        "target": "grind"
      },
      {
        "text": "'어제 시작했는데 그 점수 실화?'",
        "target": "cram"
      }
    ]
  }
];

// 문창귀인(文昌貴人): 일간 기준 甲巳 乙午 丙申 丁酉 戊申 己酉 庚亥 辛子 壬寅 癸卯.
// 일간과 일지가 한 기둥에 함께 올 수 있는 조합은 아래 6개 일주뿐이라, 일주만으로 판단합니다.
const MUNCHANG_ILJU = ["병신", "정유", "무신", "기유", "임인", "계묘"];
const MUNCHANG_BONUS = 4;

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { cram: 0, grind: 0, deep: 0, smart: 0 };

export default function StudyTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("cram");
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
    { setStep("quiz"); quizEvent("test_start", "study", "ko"); }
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
      quizEvent("test_complete", "study", "ko");
      setStep("result");
      quizEvent("result_view", "study", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `공부머리-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "study", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "study", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/study`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const hasMunchang = saju ? MUNCHANG_ILJU.includes(saju.ilju) : false;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed + (hasMunchang ? MUNCHANG_BONUS : 0)));
  const metrics = [
    { label: "집중력 피크", value: profile.typeText, sub: "", color: "text-teal-300", isText: true },
    { label: "시험장 멘탈", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-amber-300", isText: false },
    { label: "문창귀인", value: hasMunchang ? "있음 ✨" : "일주엔 없음", sub: hasMunchang ? "학문의 별" : "노력형 별자리", color: "text-cyan-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-300 text-xs font-semibold">
            <GraduationCap className="w-3.5 h-3.5" />
            사주 × 문창귀인 · 공부 머리
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 공부 머리 & 문창귀인 테스트
          </h1>
          <p className="text-xs text-slate-400">
            내 일주로 보는 타고난 공부 머리 유형과 시험장 멘탈, 문창귀인 체크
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
              <label className="text-sm font-medium text-slate-300">생년월일 (공부 오행 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-400 to-cyan-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-teal-900/30 transition cursor-pointer"
            >
              공부 스타일 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-teal-400 to-cyan-400 h-full transition-all duration-300"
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
                  {saju.ilju} 일주 · 공부 머리
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-teal-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 공부 머리 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-teal-400 hover:bg-teal-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="study" category="공부 머리 & 문창귀인" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> 공부 머리 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 오행 공부 체질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`📖 ${element.label}에게 잘 맞는 공부법은 '${element.elementText}'예요.`}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-teal-300">🌟 문창귀인 체크 ({saju.ilju} 일주)</p>
                <p className="text-xs text-slate-400">
                  문창귀인(文昌貴人)은 학문·글재주와 연결해 풀이하는 신살이에요. 일간 기준으로 정해진 지지가 있을 때 성립하는데, 일주 안에서 성립하는 경우는 병신·정유·무신·기유·임인·계묘 6개 일주뿐이에요.
                </p>
                <p className="text-xs text-slate-300 pt-1">
                  {hasMunchang
                    ? `✨ ${saju.ilju} 일주는 일주 안에 문창귀인이 있어요. 그래서 시험장 멘탈에 +${MUNCHANG_BONUS}점 보너스를 넣었어요.`
                    : `📌 ${saju.ilju} 일주는 일주 안에 문창귀인이 없어요. 연주·월주는 따로 보지 않았으니, 지금 점수는 오롯이 내 공부 습관이 만든 결과예요.`}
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

              <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-800/40 space-y-1.5">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 점수를 올리는 공부 루틴
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 문창귀인은 일주(일간·일지)만 보고 판단하며, 연주·월주와 태어난 시간은 반영하지 않았어요.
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
              currentPath="/study"
              giftTitle={`공부 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

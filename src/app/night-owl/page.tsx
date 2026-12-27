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
  Moon,
  Clock,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "dawn" | "noon" | "dusk" | "owl";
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
  "dawn": {
    "key": "dawn",
    "emoji": "🐓",
    "title": "새벽 기상 갓생형",
    "oneLiner": "남들 알람 끌 때 이미 하루의 절반을 끝낸 사람",
    "colorFrom": "#6b21a8",
    "metric1Base": 88,
    "metric1Sub": "알람보다 먼저 기상",
    "metric2Base": 22,
    "metric2Sub": "밤 10시 이후 방전",
    "story": "해가 뜨기 전 조용한 시간에 머리가 가장 맑은 타입입니다. 운동, 공부, 하루 계획까지 오전에 끝내 놓아야 마음이 편하죠. 대신 밤 10시만 넘으면 대화 중에도 눈꺼풀이 내려옵니다.",
    "pointTitle": "✨ 컨디션이 빛나는 순간",
    "point": "남들이 출근길에 졸 때, 이미 오늘 할 일의 절반을 끝낸 순간",
    "warningTitle": "⚠️ 리듬이 꼬이는 순간",
    "warning": "저녁 약속이 길어지는 날. 2차 자리에서 혼자 배터리가 꺼집니다.",
    "advice": "아침 기운은 이미 최고입니다. 중요한 일은 오전 첫 두 시간에 몰아 두고, 저녁 약속은 끝나는 시간을 미리 정해 두세요. 리듬을 지키는 게 곧 컨디션 관리입니다.",
    "giftItem": "드립백 커피 선물세트",
    "giftReason": "고요한 새벽 첫 잔을 더 맛있게 만들어 줄 아침형 아이템"
  },
  "noon": {
    "key": "noon",
    "emoji": "☀️",
    "title": "한낮 풀가동형",
    "oneLiner": "점심 먹고 나면 오히려 텐션이 오르는 사람",
    "colorFrom": "#7c3aed",
    "metric1Base": 64,
    "metric1Sub": "오전은 워밍업",
    "metric2Base": 40,
    "metric2Sub": "밤엔 적당히 졸림",
    "story": "아침에는 시동이 천천히 걸리지만, 해가 높이 뜰수록 능률이 올라가는 타입입니다. 오전 회의보다 오후 미팅에서 아이디어가 잘 나오고, 낮에 몸을 움직일수록 밤에 잠도 잘 오죠. 사람들과 같은 시간표로 살기에 가장 편한 리듬입니다.",
    "pointTitle": "✨ 컨디션이 빛나는 순간",
    "point": "다들 점심 먹고 늘어질 때 혼자 쌩쌩하게 일을 정리하는 순간",
    "warningTitle": "⚠️ 리듬이 꼬이는 순간",
    "warning": "햇빛을 못 본 날. 하루 종일 실내에만 있으면 몸도 기분도 같이 처집니다.",
    "advice": "낮 리듬은 이미 안정적입니다. 오전에는 가벼운 일부터 시작하고, 집중이 필요한 일은 점심 뒤로 배치해 보세요. 점심 산책 10분이 오후 능률을 지켜 줍니다.",
    "giftItem": "데일리 텀블러",
    "giftReason": "점심 산책길에 들고 나가기 좋은 한낮형 아이템"
  },
  "dusk": {
    "key": "dusk",
    "emoji": "🌆",
    "title": "해 질 녘 각성형",
    "oneLiner": "출근길엔 좀비, 퇴근길엔 주인공인 사람",
    "colorFrom": "#4338ca",
    "metric1Base": 30,
    "metric1Sub": "아침은 절전 모드",
    "metric2Base": 72,
    "metric2Sub": "저녁부터 풀충전",
    "story": "아침에는 말수가 적다가 해가 기울수록 살아나는 타입입니다. 퇴근 시간이 가까워지면 머리가 맑아지고, 저녁 약속이나 운동에서 에너지가 가장 크게 나오죠. 하루의 진짜 시작이 오후 5시인 셈입니다.",
    "pointTitle": "✨ 컨디션이 빛나는 순간",
    "point": "퇴근 후 저녁 시간, 미뤄 둔 취미와 운동을 한 번에 해치우는 순간",
    "warningTitle": "⚠️ 리듬이 꼬이는 순간",
    "warning": "아침 9시 회의. 몸은 앉아 있는데 머리는 아직 이불 속에 있습니다.",
    "advice": "저녁 에너지는 큰 장점입니다. 중요한 아침 일정 전날에는 30분만 일찍 불을 꺼 보세요. 아침 시동이 걸리는 시간이 눈에 띄게 줄어듭니다.",
    "giftItem": "무드등",
    "giftReason": "저녁 시간을 더 아늑하게 밝혀 줄 해 질 녘형 아이템"
  },
  "owl": {
    "key": "owl",
    "emoji": "🦉",
    "title": "새벽 3시 올빼미형",
    "oneLiner": "모두 잠든 새벽 3시에 머리가 가장 맑은 사람",
    "colorFrom": "#312e81",
    "metric1Base": 12,
    "metric1Sub": "아침은 전쟁",
    "metric2Base": 92,
    "metric2Sub": "자정부터 각성",
    "story": "세상이 조용해져야 집중력이 켜지는 타입입니다. 낮에는 흐릿하다가도 자정이 넘으면 아이디어가 쏟아지고, 혼자만의 시간이 가장 길게 느껴지죠. 대신 다음 날 아침은 늘 전쟁입니다.",
    "pointTitle": "✨ 컨디션이 빛나는 순간",
    "point": "다들 잠든 새벽, 미뤄 둔 일을 몰입해서 끝내 버리는 순간",
    "warningTitle": "⚠️ 리듬이 꼬이는 순간",
    "warning": "아침 일정이 있는 날의 새벽 2시. '조금만 더'가 아침 알람 다섯 번으로 돌아옵니다.",
    "advice": "밤의 집중력은 진짜 재능입니다. 대신 일어나는 시간만큼은 매일 비슷하게 맞춰 보세요. 잠드는 시간이 늦어도 기상 시간이 일정하면 몸이 덜 지칩니다.",
    "giftItem": "온열 수면안대",
    "giftReason": "늦게 잠들어도 깊게 자게 도와줄 올빼미형 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  metric2Bonus?: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "쭉쭉 뻗어 나가는 나무의 기운이라, 아침 햇빛을 받으며 가볍게 몸을 펴는 것으로 하루를 여는 게 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 3,
    "metric2Bonus": 0
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "환하게 타오르는 불의 기운이라, 낮에 에너지를 충분히 쓰고 밤에는 화면 밝기를 낮춰 열을 식히는 게 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "metric2Bonus": 2
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 매일 같은 시간에 자고 일어나는 규칙적인 리듬이 컨디션을 지켜 주는 쪽으로 풀이해요.",
    "metric1Bonus": 2,
    "metric2Bonus": 0
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 잠자리 주변을 깔끔하게 정리할수록 깊이 잠드는 쪽으로 풀이해요.",
    "metric1Bonus": 0,
    "metric2Bonus": 1
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요한 물의 기운이라, 조용한 밤에 생각이 깊어지는 쪽으로 풀이해요. 잠들기 1시간 전부터는 화면을 멀리 두세요.",
    "metric1Bonus": -2,
    "metric2Bonus": 4
  }
};

// 전통 12지 시간대. zone: 인·묘·진·사 = 아침(3~11시), 오·미·신·유 = 낮~해 질 녘(11~19시), 술·해·자·축 = 밤~새벽(19~3시)
const BRANCH_TIME: Record<string, { animal: string; hours: string; zone: "morning" | "day" | "night" }> = {
  자: { animal: "🐭 쥐", hours: "23~1", zone: "night" },
  축: { animal: "🐮 소", hours: "1~3", zone: "night" },
  인: { animal: "🐯 호랑이", hours: "3~5", zone: "morning" },
  묘: { animal: "🐰 토끼", hours: "5~7", zone: "morning" },
  진: { animal: "🐲 용", hours: "7~9", zone: "morning" },
  사: { animal: "🐍 뱀", hours: "9~11", zone: "morning" },
  오: { animal: "🐴 말", hours: "11~13", zone: "day" },
  미: { animal: "🐑 양", hours: "13~15", zone: "day" },
  신: { animal: "🐵 원숭이", hours: "15~17", zone: "day" },
  유: { animal: "🐔 닭", hours: "17~19", zone: "day" },
  술: { animal: "🐶 개", hours: "19~21", zone: "night" },
  해: { animal: "🐷 돼지", hours: "21~23", zone: "night" },
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "알람 없이 눈이 저절로 떠지는 시간은?",
    "options": [
      {
        "text": "해 뜨기 전, 6시도 안 돼서",
        "target": "dawn"
      },
      {
        "text": "8~9시쯤, 아침 먹을 시간에",
        "target": "noon"
      },
      {
        "text": "10시 넘어서, 점심 가까이",
        "target": "dusk"
      },
      {
        "text": "알람이 없으면 오후까지도 가능",
        "target": "owl"
      }
    ]
  },
  {
    "q": "머리가 제일 잘 돌아가는 시간은?",
    "options": [
      {
        "text": "점심 먹기 전후",
        "target": "noon"
      },
      {
        "text": "다들 잠든 새벽",
        "target": "owl"
      },
      {
        "text": "출근 전 이른 아침",
        "target": "dawn"
      },
      {
        "text": "해 지고 퇴근길",
        "target": "dusk"
      }
    ]
  },
  {
    "q": "시험이나 마감 전날, 나는?",
    "options": [
      {
        "text": "저녁 먹고 나서야 발동이 걸림",
        "target": "dusk"
      },
      {
        "text": "일찍 자고 새벽 4시에 일어나 정리",
        "target": "dawn"
      },
      {
        "text": "밤을 새우고 그대로 출발",
        "target": "owl"
      },
      {
        "text": "낮에 카페에서 몰아서 끝냄",
        "target": "noon"
      }
    ]
  },
  {
    "q": "주말 약속 시간으로 가장 좋은 건?",
    "options": [
      {
        "text": "밤 10시 이후 심야 약속",
        "target": "owl"
      },
      {
        "text": "낮 12시 점심",
        "target": "noon"
      },
      {
        "text": "오전 9시 브런치",
        "target": "dawn"
      },
      {
        "text": "저녁 6시 저녁",
        "target": "dusk"
      }
    ]
  },
  {
    "q": "카톡 답장이 제일 빠른 시간대는?",
    "options": [
      {
        "text": "아침 7시",
        "target": "dawn"
      },
      {
        "text": "저녁 8시",
        "target": "dusk"
      },
      {
        "text": "오후 2시",
        "target": "noon"
      },
      {
        "text": "새벽 2시",
        "target": "owl"
      }
    ]
  },
  {
    "q": "하루 중 가장 행복한 순간은?",
    "options": [
      {
        "text": "햇살 좋은 점심 산책",
        "target": "noon"
      },
      {
        "text": "모두 잠든 밤, 나만의 시간이 시작될 때",
        "target": "owl"
      },
      {
        "text": "퇴근길 노을을 보며 집에 갈 때",
        "target": "dusk"
      },
      {
        "text": "아무도 없는 고요한 아침의 커피 한 잔",
        "target": "dawn"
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

const EMPTY_SCORES: Record<ResultKey, number> = { dawn: 0, noon: 0, dusk: 0, owl: 0 };

export default function NightOwlTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("dawn");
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
    { setStep("quiz"); quizEvent("test_start", "night-owl", "ko"); }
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
      quizEvent("test_complete", "night-owl", "ko");
      setStep("result");
      quizEvent("result_view", "night-owl", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `아침형올빼미-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "night-owl", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "night-owl", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/night-owl`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const slot = saju ? BRANCH_TIME[saju.jiji] : undefined;
  const morningBonus = slot?.zone === "morning" ? 6 : 0;
  const nightBonus = slot?.zone === "night" ? 6 : 0;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + morningBonus + seed));
  const metric2 = Math.min(99, Math.max(1, (profile.metric2Base ?? 0) + (element.metric2Bonus ?? 0) + nightBonus + (seed % 4)));
  const metrics = [
    { label: "아침형 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-purple-300", isText: false },
    { label: "밤 집중력", value: `${metric2}%`, sub: profile.metric2Sub ?? "", color: "text-indigo-300", isText: false },
    { label: "일지 동물 시간대", value: slot ? `${slot.animal} ${slot.hours}시` : "-", sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Moon className="w-3.5 h-3.5" />
            사주 × 일지 시간대 · 생활 리듬
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 아침형 vs 올빼미 DNA 테스트
          </h1>
          <p className="text-xs text-slate-400">
            내 몸은 새벽 5시형일까, 새벽 3시형일까? 일지 동물 시간대로 보는 최적 활동 시간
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
                        ? "bg-purple-500 border-purple-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (일지 동물 시간대 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-400 to-indigo-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-purple-900/30 transition cursor-pointer"
            >
              생활 리듬 질문 6개 시작하기 →
            </button>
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
                  className="bg-gradient-to-r from-purple-400 to-indigo-400 h-full transition-all duration-300"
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
                  {saju.ilju} 일주 · 생활 리듬
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-purple-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 생활 리듬 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-purple-400 hover:bg-purple-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="night-owl" category="아침형 vs 올빼미 DNA" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> 생활 리듬 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 리듬 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {slot
                    ? `🕰️ 일지 '${saju.jiji}' · ${slot.animal} 시간대(${slot.hours}시)예요. ${
                        slot.zone === "morning"
                          ? "해가 떠오르는 아침 시간대 동물이라 아침형 지수에 반영했어요."
                          : slot.zone === "night"
                          ? "밤과 새벽 시간대 동물이라 밤 집중력에 반영했어요."
                          : "해가 높은 낮~해 질 녘 시간대 동물이라 따로 가산하지 않았어요."
                      }`
                    : ""}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-purple-950/35 border border-purple-800/40 space-y-1">
                  <p className="text-xs font-bold text-purple-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 space-y-1.5">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 내 리듬을 잘 쓰는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 태어난 시각이 아니라 태어난 날의 지지(일지)를 전통 12지 시간대(자시 23~1시, 축시 1~3시 …)에 대응시킨 풀이예요.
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
              currentPath="/night-owl"
              giftTitle={`리듬 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

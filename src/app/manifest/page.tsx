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
  Star,
  Wand2,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "script" | "detach" | "alchemist" | "action";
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
  method: string;
  blocker: string;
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
  "script": {
    "key": "script",
    "emoji": "📝",
    "title": "스크립팅 & 비전보드형",
    "oneLiner": "원하는 미래를 이미 이룬 것처럼 적어 두는 사람",
    "colorFrom": "#a16207",
    "metric1Base": 90,
    "metric1Sub": "적으면 이루어짐",
    "method": "아침 3줄 스크립팅 + 비전보드",
    "blocker": "계획만 예쁘게 세우고 실행을 미루는 습관",
    "story": "머릿속 그림이 선명할수록 힘이 나는 타입입니다. 원하는 걸 노트에 구체적으로 적고, 사진을 모아 비전보드를 만들면 마음이 정리되죠. 적어 둔 목표가 하나씩 이뤄지는 경험을 해 본 사람이 많습니다.",
    "pointTitle": "✨ 행운이 붙는 순간",
    "point": "1년 전 적어 둔 목표를 다시 펼쳤는데 이미 이뤄져 있을 때",
    "warningTitle": "⚠️ 운이 막히는 순간",
    "warning": "노트 꾸미기에 시간을 다 쓰고, 정작 첫 행동은 다음 주로 미룰 때",
    "advice": "그리는 힘은 이미 충분합니다. 적은 목표마다 '이번 주에 할 한 가지'를 바로 옆에 써 두세요. 그림이 현실이 되는 속도가 빨라집니다.",
    "giftItem": "양장 다이어리",
    "giftReason": "매일 아침 스크립팅을 적어 내려갈 행운 노트"
  },
  "detach": {
    "key": "detach",
    "emoji": "🧲",
    "title": "내려놓기 자석형",
    "oneLiner": "신경 끄는 순간 원하던 게 찾아오는 사람",
    "colorFrom": "#b45309",
    "metric1Base": 86,
    "metric1Sub": "놓으면 들어옴",
    "method": "목표는 한 번만 정하고 오늘에 집중",
    "blocker": "결과를 매일 확인하며 조급해하는 마음",
    "story": "애쓸수록 꼬이고, 마음을 비울 때 일이 풀리는 경험을 자주 하는 타입입니다. 원하는 걸 정해 두고 잠시 잊고 지내면, 생각지 못한 곳에서 기회가 찾아오죠. 조급해지면 그 흐름이 끊긴다는 걸 본인도 알고 있습니다.",
    "pointTitle": "✨ 행운이 붙는 순간",
    "point": "포기하려던 순간, 기다리던 연락이 먼저 올 때",
    "warningTitle": "⚠️ 운이 막히는 순간",
    "warning": "결과가 궁금해서 하루에도 몇 번씩 확인하다 지쳐 버릴 때",
    "advice": "놓아주는 힘은 큰 재능입니다. 목표를 정했다면 확인하는 날을 한 달에 한 번으로 정해 보세요. 나머지 시간은 오늘의 즐거움에 쓰면 됩니다.",
    "giftItem": "향초 캔들",
    "giftReason": "마음을 비우는 저녁 시간을 만들어 줄 내려놓기형 아이템"
  },
  "alchemist": {
    "key": "alchemist",
    "emoji": "⚗️",
    "title": "혼돈을 행운으로 바꾸는 연금술사",
    "oneLiner": "일이 꼬일수록 오히려 더 좋은 결과를 만드는 사람",
    "colorFrom": "#854d0e",
    "metric1Base": 92,
    "metric1Sub": "위기가 곧 기회",
    "method": "계획이 틀어질 때 '덕분에' 한 줄 찾기",
    "blocker": "작은 실수 하나로 하루를 망쳤다고 단정하는 습관",
    "story": "계획대로 되지 않는 상황에서 더 빛나는 타입입니다. 놓친 기차 덕분에 좋은 사람을 만나고, 떨어진 시험 덕분에 더 맞는 길을 찾죠. 돌아보면 인생의 행운이 대부분 예상 밖에서 왔다는 걸 압니다.",
    "pointTitle": "✨ 행운이 붙는 순간",
    "point": "엉망이 된 계획이 결국 '그때 그 일 덕분에'라는 이야기로 바뀔 때",
    "warningTitle": "⚠️ 운이 막히는 순간",
    "warning": "혼돈에 익숙해져서, 굳이 안 겪어도 될 위기까지 끌어들일 때",
    "advice": "전환하는 힘은 이미 최고입니다. 일이 꼬인 날에는 '덕분에 생긴 것' 한 가지를 적어 보세요. 행운을 알아보는 눈이 더 밝아집니다.",
    "giftItem": "네잎클로버 행운 키링",
    "giftReason": "예상 밖의 행운을 늘 곁에 두는 연금술사 아이템"
  },
  "action": {
    "key": "action",
    "emoji": "🏃",
    "title": "일단 움직이는 실행 자석형",
    "oneLiner": "생각보다 몸이 먼저 가서 운을 직접 데려오는 사람",
    "colorFrom": "#92400e",
    "metric1Base": 84,
    "metric1Sub": "움직이면 열림",
    "method": "하루 한 번, 원하는 쪽으로 작은 행동",
    "blocker": "남의 속도와 비교하며 스스로를 깎아내리는 습관",
    "story": "기다리기보다 직접 찾아 나서는 타입입니다. 궁금하면 연락하고, 하고 싶으면 일단 신청하죠. 시도가 많은 만큼 실패도 많지만, 그만큼 행운을 만나는 횟수도 많습니다.",
    "pointTitle": "✨ 행운이 붙는 순간",
    "point": "망설이던 사람에게 먼저 연락했는데 그게 큰 기회로 이어질 때",
    "warningTitle": "⚠️ 운이 막히는 순간",
    "warning": "여러 일을 한꺼번에 벌이다가 끝까지 가는 게 하나도 없을 때",
    "advice": "실행력은 이미 행운의 엔진입니다. 한 달에 하나만 끝까지 마무리하는 목표를 정해 보세요. 움직인 만큼 결과가 쌓이기 시작합니다.",
    "giftItem": "각인 볼펜 선물세트",
    "giftReason": "오늘의 작은 행동을 바로 적어 두는 실행형 아이템"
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
    "note": "2027년 천간 정(丁)이 목(木) 일간에게는 식상(표현·생산)의 기운이라, 원하는 걸 글로 적고 말로 꺼낼수록 운이 도는 쪽으로 풀이해요.",
    "metric1Bonus": 2
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "2027년 천간 정(丁)이 화(火) 일간에게는 비겁(나다움)의 기운이라, 남과 비교하기보다 내 기준을 세울수록 운이 붙는 쪽으로 풀이해요.",
    "metric1Bonus": 1
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "2027년 천간 정(丁)이 토(土) 일간에게는 인성(배움·채움)의 기운이라, 배우고 쉬며 채울수록 운이 따라오는 쪽으로 풀이해요.",
    "metric1Bonus": 3
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "2027년 천간 정(丁)이 금(金) 일간에게는 관성(질서·책임)의 기운이라, 규칙과 마감을 정해 둘수록 운이 현실이 되는 쪽으로 풀이해요.",
    "metric1Bonus": 0
  },
  "water": {
    "label": "수(水) 일간",
    "note": "2027년 천간 정(丁)이 수(水) 일간에게는 재성(재물·현실)의 기운이라, 목표를 구체적인 숫자로 세울수록 운이 현실이 되는 쪽으로 풀이해요.",
    "metric1Bonus": 4
  }
};

// 2027 정미년 천간 丁(정화)이 일간에게 어떤 십성인지 (명리 표준 배속)
const STEM_GOD_2027: Record<string, string> = {
  갑: "상관", 을: "식신", 병: "겁재", 정: "비견", 무: "정인", 기: "편인", 경: "정관", 신: "편관", 임: "정재", 계: "편재",
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "새해 목표를 세우는 방식은?",
    "options": [
      {
        "text": "노트에 이미 이룬 것처럼 적어 둠",
        "target": "script"
      },
      {
        "text": "큰 방향만 정하고 잊고 지냄",
        "target": "detach"
      },
      {
        "text": "목표는 상황 따라 계속 바뀜",
        "target": "alchemist"
      },
      {
        "text": "일단 첫 달에 할 일부터 시작",
        "target": "action"
      }
    ]
  },
  {
    "q": "원하던 일이 잘 안 풀릴 때 나는?",
    "options": [
      {
        "text": "방법을 바꿔 다시 부딪힘",
        "target": "action"
      },
      {
        "text": "비전보드를 다시 보며 마음을 다잡음",
        "target": "script"
      },
      {
        "text": "잠시 손을 놓고 다른 일에 집중",
        "target": "detach"
      },
      {
        "text": "'다 이유가 있겠지' 하고 다른 길을 찾음",
        "target": "alchemist"
      }
    ]
  },
  {
    "q": "행운이 찾아왔던 순간을 떠올리면?",
    "options": [
      {
        "text": "최악의 날 끝에 뜻밖의 기회가 왔을 때",
        "target": "alchemist"
      },
      {
        "text": "내가 먼저 움직였을 때",
        "target": "action"
      },
      {
        "text": "완전히 잊고 있을 때 갑자기",
        "target": "detach"
      },
      {
        "text": "오래 바라던 일이 그대로 이뤄졌을 때",
        "target": "script"
      }
    ]
  },
  {
    "q": "집착 vs 내려놓기, 나는?",
    "options": [
      {
        "text": "바라는 건 정하되 매달리지 않음",
        "target": "detach"
      },
      {
        "text": "될 때까지 매일 상상함",
        "target": "script"
      },
      {
        "text": "생각보다 행동, 될 때까지 시도",
        "target": "action"
      },
      {
        "text": "안 되면 더 재밌는 걸 찾음",
        "target": "alchemist"
      }
    ]
  },
  {
    "q": "내 폰 배경화면은?",
    "options": [
      {
        "text": "오늘 할 일 위젯",
        "target": "action"
      },
      {
        "text": "그때그때 바뀌는 랜덤 사진",
        "target": "alchemist"
      },
      {
        "text": "이루고 싶은 목표 사진",
        "target": "script"
      },
      {
        "text": "아무것도 없는 깔끔한 화면",
        "target": "detach"
      }
    ]
  },
  {
    "q": "친구가 나에게 행운을 빌어 줄 때 하는 말은?",
    "options": [
      {
        "text": "'넌 신경 끄면 되더라'",
        "target": "detach"
      },
      {
        "text": "'넌 일단 하니까 되더라'",
        "target": "action"
      },
      {
        "text": "'넌 망해도 꼭 뭘 건지더라'",
        "target": "alchemist"
      },
      {
        "text": "'넌 적어 두면 다 이루더라'",
        "target": "script"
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

const EMPTY_SCORES: Record<ResultKey, number> = { script: 0, detach: 0, alchemist: 0, action: 0 };

export default function ManifestTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("script");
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
    { setStep("quiz"); quizEvent("test_start", "manifest", "ko"); }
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
      quizEvent("test_complete", "manifest", "ko");
      setStep("result");
      quizEvent("result_view", "manifest", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `끌어당김행운-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "manifest", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "manifest", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/manifest`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const god = saju ? STEM_GOD_2027[saju.cheongan] : undefined;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metrics = [
    { label: "2027 행운 자석 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-yellow-300", isText: false },
    { label: "찰떡 끌어당김 방법", value: profile.method, sub: "", color: "text-amber-300", isText: true },
    { label: "내려놓을 운 블로커", value: profile.blocker, sub: "", color: "text-rose-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/15 border border-yellow-500/30 text-yellow-300 text-xs font-semibold">
            <Star className="w-3.5 h-3.5" />
            사주 × 2027 정미년 · 끌어당김
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 2027 끌어당김 스타일 & 행운 코드
          </h1>
          <p className="text-xs text-slate-400">
            내 끌어당김은 왜 아직 안 통했을까? 2027년 운을 가장 빨리 현실로 만드는 방법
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
              <label className="text-sm font-medium text-slate-300">생년월일 (2027 행운 코드 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-yellow-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-yellow-900/30 transition cursor-pointer"
            >
              끌어당김 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-yellow-400 to-amber-400 h-full transition-all duration-300"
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
                  {saju.ilju} 일주 · 행운 코드
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-yellow-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 끌어당김 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="manifest" category="2027 끌어당김 스타일 & 행운 코드" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-yellow-300 flex items-center gap-1.5">
                  <Wand2 className="w-4 h-4" /> 끌어당김 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 2027 행운 흐름 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {god
                    ? `🍀 2027 정미년의 천간 '정(丁)'은 ${saju.cheongan} 일간에게 ${god}${god.endsWith("재") ? "예요" : "이에요"}.`
                    : ""}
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

              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-800/40 space-y-1.5">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 2027년 운을 끌어당기는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 2027년 천간 정(丁)과 일간의 십성은 명리 표준 배속을 따랐고, 끌어당김 방식과 행운 지수는 재미로 본 풀이예요.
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
              currentPath="/manifest"
              giftTitle={`행운 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

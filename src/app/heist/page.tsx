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
  Shield,
  Users,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "mastermind" | "driver" | "distraction" | "tripper";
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
  "mastermind": {
    "key": "mastermind",
    "emoji": "🧠",
    "title": "10수 앞을 보는 설계자",
    "oneLiner": "작전 두뇌 레벨 10/10 · 플랜 B, C, D까지 다 있는 사람",
    "colorFrom": "#164e63",
    "metric1Base": 2,
    "metric1Sub": "지문 하나 안 남김",
    "typeText": "백업 플랜 3개 보유",
    "story": "남들이 들어갈 방법을 고민할 때, 나올 방법부터 정해 두는 타입입니다. 건물 도면, 경비 교대 시간, 비 올 확률까지 이미 머릿속에 있죠. 팀원들은 당신의 '일단 앉아 봐' 한마디에 자세를 고쳐 앉습니다.",
    "pointTitle": "✨ 작전에서 빛나는 순간",
    "point": "모두가 얼어붙은 돌발 상황에서 '이것도 계산에 있었어'라고 말할 때",
    "warningTitle": "⚠️ 작전이 꼬이는 순간",
    "warning": "계획표에 없던 팀원의 즉흥 행동 하나에 혼자 속이 타들어 갈 때",
    "advice": "완벽한 계획은 이미 충분합니다. 이제는 팀원에게 계획의 이유까지 설명해 보세요. 모두가 큰 그림을 알면, 돌발 상황에서도 당신이 혼자 뛰어다닐 일이 줄어듭니다.",
    "giftItem": "양장 다이어리",
    "giftReason": "백업 플랜 3개를 빼곡히 적어 둘 설계자 아이템"
  },
  "driver": {
    "key": "driver",
    "emoji": "🏎️",
    "title": "브레이크 없는 탈출 드라이버",
    "oneLiner": "작전 두뇌 레벨 4/10 · 계획은 몰라도 탈출은 자신 있는 사람",
    "colorFrom": "#155e75",
    "metric1Base": 42,
    "metric1Sub": "빠르지만 너무 시끄러움",
    "typeText": "시동부터 걸어 둠",
    "story": "설명은 절반만 듣고 시동부터 거는 타입입니다. 길이 막히면 새 길을 만들고, 위기일수록 신나는 음악을 켜죠. 동승자는 비명을 지르지만, 신기하게도 도착은 늘 1등입니다.",
    "pointTitle": "✨ 작전에서 빛나는 순간",
    "point": "계획이 다 무너졌는데 3초 만에 새 탈출로를 찾아냈을 때",
    "warningTitle": "⚠️ 작전이 꼬이는 순간",
    "warning": "신호를 기다리지 않고 출발해서 팀원 한 명을 두고 왔을 때",
    "advice": "망설이지 않는 추진력이 가장 큰 무기입니다. 출발하기 전 딱 10초만 '다 탔어?'를 확인해 보세요. 그 10초가 전설과 사고를 가릅니다.",
    "giftItem": "무선 충전 거치대",
    "giftReason": "탈출 중에 배터리가 꺼지면 안 되는 드라이버 아이템"
  },
  "distraction": {
    "key": "distraction",
    "emoji": "🎩",
    "title": "말발로 홀리는 시선 강탈러",
    "oneLiner": "작전 두뇌 레벨 7/10 · 경비원과 이미 형 동생 하는 사람",
    "colorFrom": "#083344",
    "metric1Base": 20,
    "metric1Sub": "경비원이 배웅까지 해 줌",
    "typeText": "입구에서 수다 담당",
    "story": "처음 보는 사람도 5분이면 내 편으로 만드는 타입입니다. 당신이 로비에서 이야기를 시작하면 모두의 시선이 그쪽으로 쏠리죠. 그사이 팀원들은 유유히 지나갑니다. 가장 눈에 띄는데 아무도 의심하지 않는 사람입니다.",
    "pointTitle": "✨ 작전에서 빛나는 순간",
    "point": "들킬 뻔한 상황을 농담 하나로 웃고 넘기게 만들었을 때",
    "warningTitle": "⚠️ 작전이 꼬이는 순간",
    "warning": "이야기에 너무 몰입해서 철수 신호를 못 들었을 때",
    "advice": "사람의 마음을 여는 재능은 어디서든 통합니다. 다만 분위기를 띄우느라 정작 하고 싶은 말을 미룰 때가 있어요. 오늘은 농담 뒤에 진심 한 줄을 덧붙여 보세요.",
    "giftItem": "미니 향수",
    "giftReason": "지나간 자리까지 기억에 남길 시선 강탈러 아이템"
  },
  "tripper": {
    "key": "tripper",
    "emoji": "🚨",
    "title": "꼭 레이저 밟는 그 사람",
    "oneLiner": "작전 두뇌 레벨 1/10 · 그래도 없으면 허전한 팀의 마스코트",
    "colorFrom": "#0e7490",
    "metric1Base": 88,
    "metric1Sub": "경보음과 함께 등장",
    "typeText": "경보 울리기 담당",
    "story": "'절대 만지지 마'라는 말을 들은 순간 이미 만지고 있는 타입입니다. 레이저를 다 피해 놓고 마지막에 재채기를 하죠. 그런데 팀원들이 두고두고 하는 이야기의 주인공은 늘 당신입니다. 웃긴 건 그 실수 덕분에 살아남을 때도 있다는 것!",
    "pointTitle": "✨ 작전에서 빛나는 순간",
    "point": "실수로 누른 버튼이 하필 비밀 통로 버튼이었을 때",
    "warningTitle": "⚠️ 작전이 꼬이는 순간",
    "warning": "무음 모드를 깜빡해서 금고 앞에서 벨소리가 울릴 때",
    "advice": "당신이 있어서 팀이 웃습니다. 중요한 날에는 출발 전 체크리스트 세 줄만 적어 보세요. 휴대폰 무음, 신발 끈, 화장실. 이 셋만 챙겨도 검거 확률이 뚝 떨어집니다.",
    "giftItem": "LED 무드등",
    "giftReason": "어둠 속에서 아무것도 밟지 않게 해 줄 생존 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  bonusType: ResultKey; // 동점일 때만 0.5점을 더하는 유형
  accomplice: string;
  accompliceJob: string;
}

// 필수 공범 = 나를 생(生)하는 오행. 수생목·목생화·화생토·토생금·금생수 순서를 재미로 빌렸다.
const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  wood: {
    label: "목(木) 일간",
    note: "뻗어 나가는 나무의 기운이라, 막히면 새 길을 뚫고 나가는 쪽으로 풀이해요.",
    bonusType: "driver",
    accomplice: "수(水) 일간 친구",
    accompliceJob: "CCTV 사이로 스르륵 잠입",
  },
  fire: {
    label: "화(火) 일간",
    note: "환하게 타오르는 불의 기운이라, 시선을 한 몸에 받으며 대담하게 움직이는 쪽으로 풀이해요.",
    bonusType: "distraction",
    accomplice: "목(木) 일간 친구",
    accompliceJob: "막힌 길에서 새 길 뚫기",
  },
  earth: {
    label: "토(土) 일간",
    note: "묵직하게 자리를 지키는 흙의 기운이라, 서두르지 않다가 한 박자 늦는 쪽으로 재미있게 풀이해요.",
    bonusType: "tripper",
    accomplice: "화(火) 일간 친구",
    accompliceJob: "경비원 시선 끌기",
  },
  metal: {
    label: "금(金) 일간",
    note: "날카롭게 벼린 쇠의 기운이라, 빈틈없이 정밀한 쪽으로 풀이해요.",
    bonusType: "mastermind",
    accomplice: "토(土) 일간 친구",
    accompliceJob: "무슨 일이 있어도 입 꾹",
  },
  water: {
    label: "수(水) 일간",
    note: "깊이 흐르는 물의 기운이라, 조용히 여러 수를 내다보는 쪽으로 풀이해요.",
    bonusType: "mastermind",
    accomplice: "금(金) 일간 친구",
    accompliceJob: "금고 다이얼 정밀 해제",
  },
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "작전 하루 전날 밤, 나는 뭘 하고 있을까?",
    "options": [
      {
        "text": "도면을 펴 놓고 탈출로를 세 번째 점검 중",
        "target": "mastermind"
      },
      {
        "text": "도주 차량에서 들을 플레이리스트 고르는 중",
        "target": "driver"
      },
      {
        "text": "거울 앞에서 가짜 신분 자기소개 연습 중",
        "target": "distraction"
      },
      {
        "text": "긴장돼서 야식 먹다가 도면에 국물 흘리는 중",
        "target": "tripper"
      }
    ]
  },
  {
    "q": "작전 시작 5분 만에 계획에 없던 경비원 등장! 나는?",
    "options": [
      {
        "text": "먼저 다가가 길을 물으며 말을 건다",
        "target": "distraction"
      },
      {
        "text": "준비해 둔 플랜 C로 조용히 바꾼다",
        "target": "mastermind"
      },
      {
        "text": "놀라서 옆에 있던 화분을 넘어뜨린다",
        "target": "tripper"
      },
      {
        "text": "지금이다! 일단 뛰어!",
        "target": "driver"
      }
    ]
  },
  {
    "q": "눈앞에 빨간 보안 레이저가 가득하다. 어떻게 지나갈까?",
    "options": [
      {
        "text": "전속력 슬라이딩으로 한 번에 통과",
        "target": "driver"
      },
      {
        "text": "다 피했는데 마지막에 재채기를 한다",
        "target": "tripper"
      },
      {
        "text": "레이저가 꺼지는 시간을 이미 알고 있다",
        "target": "mastermind"
      },
      {
        "text": "관리인에게 웃으며 꺼 달라고 부탁한다",
        "target": "distraction"
      }
    ]
  },
  {
    "q": "팀 무전기에서 가장 자주 들리는 내 목소리는?",
    "options": [
      {
        "text": "“미안한데… 나 지금 뭐 누른 것 같아”",
        "target": "tripper"
      },
      {
        "text": "“계획대로 가고 있어. 다음 단계”",
        "target": "mastermind"
      },
      {
        "text": "“이분이 커피도 주셨어. 5분만 더 끌게”",
        "target": "distraction"
      },
      {
        "text": "“다들 꽉 잡아!”",
        "target": "driver"
      }
    ]
  },
  {
    "q": "작전 성공! 수익은 어떻게 나눌까?",
    "options": [
      {
        "text": "기여도에 따라 표로 정리해 뒀다",
        "target": "mastermind"
      },
      {
        "text": "일단 다 같이 놀러 가서 쓰자",
        "target": "driver"
      },
      {
        "text": "내 몫이 큰 이유를 다들 납득하게 만든다",
        "target": "distraction"
      },
      {
        "text": "내 가방만 비어 있다. 어디 흘렸지?",
        "target": "tripper"
      }
    ]
  },
  {
    "q": "이 이야기가 영화라면, 나의 마지막 장면은?",
    "options": [
      {
        "text": "파티장에서 새 이름으로 건배하고 있다",
        "target": "distraction"
      },
      {
        "text": "엔딩 크레딧 뒤에 혼자 길을 헤매고 있다",
        "target": "tripper"
      },
      {
        "text": "노을 지는 해안 도로를 끝없이 달린다",
        "target": "driver"
      },
      {
        "text": "모든 게 내 계획이었다는 반전이 공개된다",
        "target": "mastermind"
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

const EMPTY_SCORES: Record<ResultKey, number> = { mastermind: 0, driver: 0, distraction: 0, tripper: 0 };

export default function HeistTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("mastermind");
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
    { setStep("quiz"); quizEvent("test_start", "heist", "ko"); }
  };

  const handleSelectOption = (target: ResultKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      // 답변 1점씩 + 일간 오행 0.5점(동점일 때만 순위가 갈림)
      const bonus = saju ? ELEMENT_PROFILES[parseElement(saju.element)].bonusType : null;
      const total = (key: ResultKey) => nextScores[key] + (key === bonus ? 0.5 : 0);
      const sorted = (Object.keys(nextScores) as ResultKey[]).sort((a, b) => total(b) - total(a));
      setResultKey(sorted[0]);
      quizEvent("test_complete", "heist", "ko");
      setStep("result");
      quizEvent("result_view", "heist", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `하이스트크루-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "heist", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "heist", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/heist`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + seed));
  const metrics = [
    { label: "공식 크루 역할", value: profile.typeText, sub: "", color: "text-teal-300", isText: true },
    { label: "검거 확률", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-cyan-300", isText: false },
    { label: "필수 공범", value: element.accomplice, sub: element.accompliceJob, color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <Users className="w-3.5 h-3.5" />
            사주 × 하이스트 크루
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 하이스트 크루 역할 & 검거 확률 테스트
          </h1>
          <p className="text-xs text-slate-400">
            금고 털이 영화에 캐스팅된다면 나는 설계자일까, 레이저 밟는 사람일까? 내 크루 역할과 꼭 데려가야 할 공범까지!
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
              <label className="text-sm font-medium text-slate-300">생년월일 (일간 오행 판독)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-teal-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-cyan-900/30 transition cursor-pointer"
            >
              작전 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-cyan-400 to-teal-400 h-full transition-all duration-300"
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
                  {saju.ilju} 일주 · 하이스트 크루
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-cyan-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 크루 역할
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
            <StoryCard quiz="heist" category="하이스트 크루 역할 & 검거 확률" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> 크루 역할 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 사주 작전 파일 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🤝 필수 공범은 ${element.accomplice}예요. 오행에서 나를 도와주는(생하는) 기운이라 '${element.accompliceJob}' 담당으로 딱이에요.`}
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

              <div className="p-4 rounded-2xl bg-teal-950/30 border border-teal-800/40 space-y-1.5">
                <p className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 작전 성공 처방전
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 영화 속 상황을 상상하며 재미로 보는 테스트예요. 검거 확률은 재미로 매긴 점수이고, 필수 공범은 오행의 상생 순서를 빌린 재미 풀이예요. 실제 궁합 풀이가 아니에요.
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
              currentPath="/heist"
              giftTitle={`작전 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

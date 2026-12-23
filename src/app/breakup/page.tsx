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
  HeartCrack,
  Waves,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "detective" | "cutter" | "aftershock" | "busy";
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
  "detective": {
    "key": "detective",
    "emoji": "🌙",
    "title": "새벽 2시 프사 탐정",
    "oneLiner": "연락은 못 하면서 프로필 변화는 다 아는 사람",
    "colorFrom": "#9f1239",
    "metric1Base": 88,
    "metric1Sub": "마음은 아직 그 자리",
    "metric2Base": 66,
    "metric2Sub": "새벽마다 잔잔하게 옴",
    "textMetric": "프로필 변화 감지",
    "story": "끝났다는 걸 알면서도 마음이 천천히 따라오는 타입입니다. 프로필 사진과 상태 메시지가 바뀌면 의미부터 해석하고, 보낼 수 없는 메시지를 썼다 지우기를 반복하죠. 그만큼 사랑할 때 세심하게 상대를 바라본 사람입니다.",
    "pointTitle": "🌱 이별 뒤에 빛나는 힘",
    "point": "상대를 깊이 관찰하고 아꼈던 그 섬세함이 다음 사람을 더 잘 알아보게 하는 힘",
    "warningTitle": "⚠️ 미련이 터지는 순간",
    "warning": "잠들기 전 휴대폰을 켜는 순간. 확인할수록 마음이 놓이기는커녕 궁금한 것만 늘어납니다.",
    "advice": "궁금한 마음은 자연스러운 일입니다. 대신 밤에는 휴대폰을 침대에서 먼 곳에 두어 보세요. 하루를 안 보면 이틀이 쉬워지고, 어느 날 확인하는 걸 잊은 나를 발견하게 됩니다.",
    "giftItem": "편안한 필로우 미스트",
    "giftReason": "휴대폰 대신 좋은 향과 함께 잠들고 싶은 밤을 위한 아이템"
  },
  "cutter": {
    "key": "cutter",
    "emoji": "✂️",
    "title": "당일 삭제 칼정리형",
    "oneLiner": "사진도 번호도 대화방도 그날 저녁에 끝내는 사람",
    "colorFrom": "#312e81",
    "metric1Base": 22,
    "metric1Sub": "미련보다 정리가 먼저",
    "metric2Base": 34,
    "metric2Sub": "가끔 문득 스침",
    "textMetric": "대화방 나가기 3초 컷",
    "story": "마음을 정했으면 행동이 바로 따라가는 타입입니다. 남겨 두면 흔들린다는 걸 알기에 흔적부터 치우고, 다음 날에도 평소처럼 하루를 시작하죠. 차가워서가 아니라, 나를 지키는 가장 빠른 방법을 아는 겁니다.",
    "pointTitle": "🌱 이별 뒤에 빛나는 힘",
    "point": "힘든 순간에도 일상의 리듬을 지키는 단단한 회복력",
    "warningTitle": "⚠️ 미련이 터지는 순간",
    "warning": "너무 빨리 치우다 보면 슬퍼할 시간까지 함께 버려서, 엉뚱한 날 엉뚱한 노래에 마음이 흔들립니다.",
    "advice": "정리하는 힘은 충분합니다. 흔적을 지우기 전에 좋았던 점과 배운 점을 한 줄씩만 적어 보세요. 잘 보내 준 기억은 다시 돌아와 발목을 잡지 않습니다.",
    "giftItem": "디퓨저 선물세트",
    "giftReason": "방 안 공기부터 새로 바꾸고 싶은 사람에게 맞는 아이템"
  },
  "aftershock": {
    "key": "aftershock",
    "emoji": "⏰",
    "title": "3개월 뒤 오열 후폭풍형",
    "oneLiner": "처음엔 괜찮다더니 계절이 바뀌고 무너지는 사람",
    "colorFrom": "#881337",
    "metric1Base": 60,
    "metric1Sub": "본인만 모르는 미련",
    "metric2Base": 94,
    "metric2Sub": "늦게 오는 만큼 크게 옴",
    "textMetric": "괜찮은 척 90일 버티기",
    "story": "이별 직후에는 놀랄 만큼 담담한 타입입니다. 주변에서 걱정하면 '나 진짜 괜찮아'라고 말하고 스스로도 그렇게 믿죠. 그러다 같이 걷던 길이나 익숙한 냄새 하나에 미뤄 둔 감정이 한꺼번에 도착합니다.",
    "pointTitle": "🌱 이별 뒤에 빛나는 힘",
    "point": "급한 순간에도 무너지지 않고 할 일을 해내는 침착함",
    "warningTitle": "⚠️ 미련이 터지는 순간",
    "warning": "계절이 바뀌는 날, 옷장에서 함께 샀던 옷을 발견한 순간 참았던 마음이 한 번에 쏟아집니다.",
    "advice": "늦게 오는 감정도 정상입니다. 괜찮아 보이는 지금, 믿는 사람에게 '사실 조금 허전해'라고 먼저 말해 보세요. 조금씩 나눠 흘려보내면 큰 파도가 되지 않습니다.",
    "giftItem": "따뜻한 허브티 세트",
    "giftReason": "괜찮은 척하느라 지친 저녁, 나를 다독여 주는 아이템"
  },
  "busy": {
    "key": "busy",
    "emoji": "🏃",
    "title": "바쁘게 덮는 갓생 도피형",
    "oneLiner": "이별하자마자 운동 끊고 자격증 책 사는 사람",
    "colorFrom": "#3730a3",
    "metric1Base": 46,
    "metric1Sub": "생각할 틈을 안 줌",
    "metric2Base": 58,
    "metric2Sub": "쉬는 날에 찾아옴",
    "textMetric": "약속으로 달력 꽉 채우기",
    "story": "슬플 틈을 주지 않는 타입입니다. 운동, 약속, 일로 하루를 빈틈없이 채우고, 주변에서는 '헤어지고 더 잘 산다'고 말하죠. 에너지를 성장으로 바꾸는 힘이 있지만, 혼자 남는 일요일 밤에는 조용히 마음이 흔들립니다.",
    "pointTitle": "🌱 이별 뒤에 빛나는 힘",
    "point": "힘든 시간을 새로운 실력과 습관으로 바꿔 내는 추진력",
    "warningTitle": "⚠️ 미련이 터지는 순간",
    "warning": "약속이 모두 취소된 휴일 저녁. 할 일이 사라지면 미뤄 둔 생각이 한꺼번에 밀려옵니다.",
    "advice": "움직이는 힘은 큰 장점입니다. 일주일에 한 번은 아무 약속 없이 쉬는 저녁을 일부러 남겨 두세요. 감정도 일정에 넣어 주면 갑자기 들이닥치지 않습니다.",
    "giftItem": "무선 미니 마사지건",
    "giftReason": "쉬지 않고 달린 몸부터 풀어 주고 싶은 사람에게 맞는 아이템"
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
    "note": "위로 자라는 나무의 기운이라, 아픈 시간도 새로 자라는 계기로 바꾸는 쪽에 힘이 실립니다.",
    "metric1Bonus": -1,
    "metric2Bonus": -1
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "뜨겁게 타는 불의 기운이라, 슬플 때 크게 슬퍼하고 털어 내는 쪽에 힘이 실립니다.",
    "metric1Bonus": 2,
    "metric2Bonus": 2
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "오래 품는 흙의 기운이라, 함께한 시간을 쉽게 흘려보내지 못하는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": 2
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 마음을 정하면 깔끔하게 선을 긋는 쪽에 힘이 실립니다.",
    "metric1Bonus": -5,
    "metric2Bonus": -2
  },
  "water": {
    "label": "수(水) 일간",
    "note": "깊이 흐르는 물의 기운이라, 겉은 잔잔해도 속에서 오래 감정이 도는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": 3
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "헤어진 바로 다음 날, 나는?",
    "options": [
      {
        "text": "상대 프로필 사진이 그대로인지 확인",
        "target": "detective"
      },
      {
        "text": "사진과 대화방을 싹 정리",
        "target": "cutter"
      },
      {
        "text": "의외로 멀쩡해서 나도 놀람",
        "target": "aftershock"
      },
      {
        "text": "새벽 운동부터 등록",
        "target": "busy"
      }
    ]
  },
  {
    "q": "길에서 전 연인과 같은 향수 냄새가 나면?",
    "options": [
      {
        "text": "'아, 그 향이네' 하고 지나침",
        "target": "cutter"
      },
      {
        "text": "그날 밤 갑자기 눈물이 남",
        "target": "aftershock"
      },
      {
        "text": "이어폰 끼고 걸음이 빨라짐",
        "target": "busy"
      },
      {
        "text": "혹시 근처에 있나 두리번거림",
        "target": "detective"
      }
    ]
  },
  {
    "q": "함께 찍은 사진은 지금 어디에?",
    "options": [
      {
        "text": "지웠다고 생각했는데 클라우드에 있음",
        "target": "aftershock"
      },
      {
        "text": "정리할 시간이 없어서 방치 중",
        "target": "busy"
      },
      {
        "text": "숨김 폴더에 고이 보관 중",
        "target": "detective"
      },
      {
        "text": "휴지통까지 비운 지 오래",
        "target": "cutter"
      }
    ]
  },
  {
    "q": "친구가 '너 괜찮아?'라고 물으면?",
    "options": [
      {
        "text": "'나 요즘 너무 바빠서 생각할 틈도 없어'",
        "target": "busy"
      },
      {
        "text": "안 괜찮다며 새벽까지 통화",
        "target": "detective"
      },
      {
        "text": "'응, 끝난 일이야'",
        "target": "cutter"
      },
      {
        "text": "'진짜 괜찮은데?' (지금은)",
        "target": "aftershock"
      }
    ]
  },
  {
    "q": "헤어진 연인에게서 '잘 지내?'라고 연락이 온다면?",
    "options": [
      {
        "text": "답장을 열 번 썼다 지움",
        "target": "detective"
      },
      {
        "text": "읽지 않고 그대로 삭제",
        "target": "cutter"
      },
      {
        "text": "덤덤히 답하고 며칠 뒤에 흔들림",
        "target": "aftershock"
      },
      {
        "text": "바쁜 일정 사진부터 올림",
        "target": "busy"
      }
    ]
  },
  {
    "q": "내가 이별을 실감하는 순간은?",
    "options": [
      {
        "text": "헤어지자고 말한 그 자리에서",
        "target": "cutter"
      },
      {
        "text": "한참 지나 계절이 바뀌었을 때",
        "target": "aftershock"
      },
      {
        "text": "모처럼 약속 없는 휴일에",
        "target": "busy"
      },
      {
        "text": "바뀐 프로필 사진을 봤을 때",
        "target": "detective"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 감정 정리 기질 확인 중...",
  "6가지 이별 상황 답변으로 미련 지수와 후폭풍 위험도 측정 중...",
  "당신만의 이별 후유증 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { detective: 0, cutter: 0, aftershock: 0, busy: 0 };

export default function BreakupTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("detective");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "breakup", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "breakup", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "breakup", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `이별후유증-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "breakup", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "breakup", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/breakup`);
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
    { label: "미련 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-rose-300", isText: false },
    { label: "후폭풍 위험도", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "정리 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">
            <HeartCrack className="w-3.5 h-3.5" />
            사주 × 이별 후유증 · 미련 지수
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 이별 후 미련 & 후유증 테스트
          </h1>
          <p className="text-xs text-slate-400">
            헤어진 다음 날 나는 멀쩡할까, 새벽 2시에 프사를 볼까?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-rose-500"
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
                        ? "bg-rose-500 border-rose-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 감정 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-400 to-indigo-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-rose-900/30 transition cursor-pointer"
            >
              이별 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-rose-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-rose-400 to-indigo-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-rose-500 hover:bg-rose-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🌧️"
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
                  {saju.ilju} 일주 · 이별 후유증
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-rose-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 이별 후유증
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-rose-400 hover:bg-rose-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <Waves className="w-4 h-4" /> 이별 후유증 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 감정 정리 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 space-y-1.5">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 나답게 마음 정리하는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 마음을 정리하는 속도에는 정답이 없어요.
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
              currentPath="/breakup"
              giftTitle={`이별 후유증 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

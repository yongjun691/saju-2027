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
  Lock,
  Flame,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "vault" | "onlyyou" | "face" | "forget";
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
  "vault": {
    "key": "vault",
    "emoji": "🔐",
    "title": "무덤까지 금고형",
    "oneLiner": "비밀을 들었다는 사실조차 비밀인 사람",
    "colorFrom": "#1e3a8a",
    "metric1Base": 88,
    "metric1Sub": "자물쇠가 세 겹",
    "metric2Base": 4,
    "metric2Sub": "새어 나갈 틈이 없음",
    "textMetric": "처음 듣는 척 연기",
    "story": "한번 들은 비밀은 그대로 금고에 들어가는 타입입니다. 다른 사람이 그 얘기를 먼저 꺼내도 '아, 그래?' 하고 처음 듣는 척하죠. 그래서 주변 사람들의 고민이 자꾸 이 사람에게 모입니다.",
    "pointTitle": "✨ 입 무게가 빛나는 순간",
    "point": "모두가 아는 줄 알았던 이야기를 끝까지 나만 지켜 낸 순간",
    "warningTitle": "⚠️ 비밀이 새는 순간",
    "warning": "비밀은 안 새는데, 혼자 안고 있는 무게가 점점 늘어납니다.",
    "advice": "믿음을 지키는 힘은 이미 최고 수준입니다. 다만 내 고민까지 금고에 넣지는 마세요. 나도 한 사람쯤에게는 열쇠를 맡겨도 괜찮습니다.",
    "giftItem": "가죽 양장 다이어리",
    "giftReason": "아무에게도 못 한 말을 조용히 적어 두기 좋은 금고형 아이템"
  },
  "onlyyou": {
    "key": "onlyyou",
    "emoji": "📢",
    "title": "'너한테만' 전파형",
    "oneLiner": "딱 한 명에게만 말했는데, 매번 다른 한 명인 사람",
    "colorFrom": "#1d4ed8",
    "metric1Base": 34,
    "metric1Sub": "입보다 마음이 가벼움",
    "metric2Base": 86,
    "metric2Sub": "한 명씩 성실하게 전달",
    "textMetric": "이거 진짜 비밀인데",
    "story": "재미있는 이야기를 들으면 나누고 싶어 견디기 어려운 타입입니다. 나쁜 뜻은 전혀 없고, 친한 사람과 같이 놀라고 싶은 마음이 앞서는 거죠. 문제는 친한 사람이 생각보다 많다는 점입니다.",
    "pointTitle": "✨ 입 무게가 빛나는 순간",
    "point": "좋은 소식을 누구보다 빠르고 실감 나게 전해 모두를 웃게 하는 순간",
    "warningTitle": "⚠️ 비밀이 새는 순간",
    "warning": "내가 전한 이야기가 한 바퀴 돌아 당사자 입에서 다시 들려옵니다.",
    "advice": "이야기를 나누는 즐거움은 장점입니다. 비밀을 들으면 먼저 '이거 말해도 되는 거야?'라고 확인해 보세요. 이 한마디가 우정을 지켜 줍니다.",
    "giftItem": "맥세이프 거울 그립톡",
    "giftReason": "손에서 휴대폰을 놓지 않는 소식통에게 맞는 아이템"
  },
  "face": {
    "key": "face",
    "emoji": "😳",
    "title": "표정 자동 유출형",
    "oneLiner": "입은 닫았는데 얼굴이 다 말해 버린 사람",
    "colorFrom": "#334155",
    "metric1Base": 70,
    "metric1Sub": "말은 정말 안 했음",
    "metric2Base": 74,
    "metric2Sub": "눈동자가 먼저 자백",
    "textMetric": "급하게 물 마시기",
    "story": "입은 꾹 다물었는데 표정이 먼저 소문을 내는 타입입니다. 관련된 이름만 나와도 눈이 커지고, '왜 그래?' 한마디에 목소리가 한 톤 올라가죠. 말한 적은 없는데 들킨 적은 많습니다.",
    "pointTitle": "✨ 입 무게가 빛나는 순간",
    "point": "숨기지 못하는 솔직함 덕분에 오히려 더 믿음을 얻는 순간",
    "warningTitle": "⚠️ 비밀이 새는 순간",
    "warning": "아무 말도 안 했는데 상대가 '역시 맞구나' 하고 돌아섭니다.",
    "advice": "거짓 없는 얼굴은 큰 매력입니다. 난감한 질문이 오면 '그건 당사자한테 물어봐'라고 미리 정해 둔 문장을 쓰세요. 표정보다 말이 먼저 나가면 덜 들킵니다.",
    "giftItem": "컬러 미니 파우치",
    "giftReason": "당황한 순간 괜히 뒤적일 수 있어 은근히 쓸모 있는 아이템"
  },
  "forget": {
    "key": "forget",
    "emoji": "🫧",
    "title": "듣고 까먹는 자동 삭제형",
    "oneLiner": "기억을 못 해서 세상에서 제일 안전한 사람",
    "colorFrom": "#0369a1",
    "metric1Base": 80,
    "metric1Sub": "지킨 게 아니라 잊음",
    "metric2Base": 10,
    "metric2Sub": "유출할 내용이 없음",
    "textMetric": "그런 얘기 했었나?",
    "story": "비밀을 들을 때는 진심으로 공감하지만, 다음 날이면 깨끗하게 사라지는 타입입니다. 일부러 지키려는 게 아니라 정말 기억이 안 나죠. 덕분에 유출 사고는 거의 없고, 같은 이야기를 두 번 들어도 매번 새롭게 놀라 줍니다.",
    "pointTitle": "✨ 입 무게가 빛나는 순간",
    "point": "누가 캐물어도 정말 몰라서 완벽하게 비밀이 지켜지는 순간",
    "warningTitle": "⚠️ 비밀이 새는 순간",
    "warning": "친구가 용기 내 털어놓은 고민을 '무슨 얘기였지?'라고 되물어 서운하게 합니다.",
    "advice": "담아 두지 않는 가벼움은 부러운 능력입니다. 중요한 고민을 들었다면 '나중에 다시 안부 묻기'만 메모해 두세요. 내용 대신 마음을 기억하면 충분합니다.",
    "giftItem": "네잎클로버 행운의 볼펜",
    "giftReason": "잊기 전에 한 줄 적어 두면 든든한 자동 삭제형 아이템"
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
    "note": "밖으로 뻗는 나무의 기운이라, 들은 이야기를 나누며 관계를 넓히는 쪽으로 풀이합니다.",
    "metric1Bonus": -2,
    "metric2Bonus": 3
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "환하게 퍼지는 불의 기운이라, 마음속 이야기가 겉으로 드러나기 쉬운 쪽으로 풀이합니다.",
    "metric1Bonus": -4,
    "metric2Bonus": 5
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "가운데서 품는 흙의 기운이라, 양쪽 이야기를 듣고 중재하는 쪽으로 풀이합니다.",
    "metric1Bonus": 2,
    "metric2Bonus": 0
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "안으로 단단히 모으는 쇠의 기운이라, 한번 정한 약속을 지키는 쪽으로 풀이합니다.",
    "metric1Bonus": 4,
    "metric2Bonus": -2
  },
  "water": {
    "label": "수(水) 일간",
    "note": "깊은 곳에 모이는 물의 기운이라, 속에 담아 두고 쉽게 꺼내지 않는 쪽으로 풀이합니다.",
    "metric1Bonus": 3,
    "metric2Bonus": -2
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구가 '너한테만 말하는 건데' 하면 나는?",
    "options": [
      {
        "text": "듣는 순간 마음속 금고에 넣고 잠금",
        "target": "vault"
      },
      {
        "text": "벌써 떠오르는 얼굴이 한 명 있음",
        "target": "onlyyou"
      },
      {
        "text": "놀란 표정부터 숨기기 바쁨",
        "target": "face"
      },
      {
        "text": "열심히 듣지만 내일이면 가물가물",
        "target": "forget"
      }
    ]
  },
  {
    "q": "비밀의 주인공이 모임에 나타났다. 나는?",
    "options": [
      {
        "text": "괜히 눈을 못 마주치고 헛기침",
        "target": "face"
      },
      {
        "text": "비밀이 있었다는 것 자체를 잊음",
        "target": "forget"
      },
      {
        "text": "평소와 똑같이 자연스럽게 인사",
        "target": "vault"
      },
      {
        "text": "아는 사람끼리 눈빛을 주고받음",
        "target": "onlyyou"
      }
    ]
  },
  {
    "q": "누군가 '너 그거 알지?' 하고 떠본다면?",
    "options": [
      {
        "text": "'너도 알아?' 하며 반가워함",
        "target": "onlyyou"
      },
      {
        "text": "'뭐를?' 하고 표정 하나 안 바뀜",
        "target": "vault"
      },
      {
        "text": "진짜 몰라서 '그게 뭔데?'",
        "target": "forget"
      },
      {
        "text": "'아니?' 하는데 목소리가 뒤집힘",
        "target": "face"
      }
    ]
  },
  {
    "q": "깜짝 놀랄 소식을 들은 날 밤, 나는?",
    "options": [
      {
        "text": "평소처럼 씻고 바로 꿀잠",
        "target": "forget"
      },
      {
        "text": "내일 표정 관리를 어떻게 할지 걱정",
        "target": "face"
      },
      {
        "text": "절친 대화창을 열었다 닫았다 함",
        "target": "onlyyou"
      },
      {
        "text": "아무에게도 말하지 않고 하루 마무리",
        "target": "vault"
      }
    ]
  },
  {
    "q": "친구들이 나에게 비밀을 말할 때 덧붙이는 말은?",
    "options": [
      {
        "text": "'너니까 말하는 거야'",
        "target": "vault"
      },
      {
        "text": "'이번엔 진짜 아무한테도 말하지 마'",
        "target": "onlyyou"
      },
      {
        "text": "'너 표정 관리 좀 해'",
        "target": "face"
      },
      {
        "text": "'어차피 너 까먹을 거잖아'",
        "target": "forget"
      }
    ]
  },
  {
    "q": "내가 비밀을 들키는 가장 흔한 이유는?",
    "options": [
      {
        "text": "그 이름만 나오면 얼굴이 빨개져서",
        "target": "face"
      },
      {
        "text": "믿었던 한 명이 또 한 명에게 말해서",
        "target": "onlyyou"
      },
      {
        "text": "들킨 적이 없어서 잘 모르겠음",
        "target": "vault"
      },
      {
        "text": "비밀인 걸 깜빡하고 말해 버려서",
        "target": "forget"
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

const EMPTY_SCORES: Record<ResultKey, number> = { vault: 0, onlyyou: 0, face: 0, forget: 0 };

export default function SecretKeeperTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("vault");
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
    { setStep("quiz"); quizEvent("test_start", "secret-keeper", "ko"); }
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
      quizEvent("test_complete", "secret-keeper", "ko");
      setStep("result");
      quizEvent("result_view", "secret-keeper", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `입무게테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "secret-keeper", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "secret-keeper", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/secret-keeper`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  // 일간의 음양: 갑·병·무·경·임은 양간, 을·정·기·신·계는 음간입니다.
  const isYang = saju ? ["갑", "병", "무", "경", "임"].includes(saju.cheongan) : false;
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + (isYang ? 0 : 4) + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4) + (isYang ? 4 : 0)));
  const metrics = [
    { label: "입 무게", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-blue-300", isText: false },
    { label: "비밀 유출 확률", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "비밀 보관 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold">
            <Lock className="w-3.5 h-3.5" />
            사주 × 음양 · 입 무게
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 입 무게 & 비밀 유출 확률 테스트
          </h1>
          <p className="text-xs text-slate-400">
            &lsquo;너한테만 말하는 건데&rsquo;를 나는 몇 명에게 했을까? 내 입 무게는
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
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
                        ? "bg-blue-500 border-blue-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 입 무게 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-400 to-slate-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-blue-900/30 transition cursor-pointer"
            >
              비밀 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-blue-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-400 to-slate-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500 hover:bg-blue-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 입 무게 판독
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-blue-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 비밀 보관 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-blue-400 hover:bg-blue-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="secret-keeper" category="입 무게 & 비밀 유출 확률" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 비밀 보관 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 입 무게 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {isYang
                    ? `☀️ 일간 '${saju.cheongan}' · 양간이에요. 밖으로 드러내는 기운으로 풀이해 유출 확률에 살짝 반영했어요.`
                    : `🌙 일간 '${saju.cheongan}' · 음간이에요. 안으로 간직하는 기운으로 풀이해 입 무게에 살짝 반영했어요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-blue-950/35 border border-blue-800/40 space-y-1">
                  <p className="text-xs font-bold text-blue-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/30 border border-slate-800/40 space-y-1.5">
                <p className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 믿고 털어놓는 사람이 되는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 태어난 날의 천간(일간)이 가진 음양과 오행의 성질을 응용한 간이 풀이입니다.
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
              currentPath="/secret-keeper"
              giftTitle={`입 무게 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

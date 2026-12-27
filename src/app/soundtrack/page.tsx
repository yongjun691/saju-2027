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
  Music,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "mystery" | "romance" | "epic" | "essay";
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
  genre: string;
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
  "mystery": {
    "key": "mystery",
    "emoji": "🕯️",
    "title": "다크 아카데미아 미스터리파",
    "oneLiner": "비 오는 날 도서관 구석에서 밤새 페이지를 넘기는 사람",
    "colorFrom": "#1e3a8a",
    "metric1Base": 94,
    "metric1Sub": "챕터 끝날 때까지 카톡 무시",
    "genre": "다크 아카데미아 × 심리 스릴러",
    "story": "어둡고 지적인 분위기에 끌리는 타입입니다. 촛불이 켜진 오래된 도서관, 비밀을 품은 등장인물, 마지막 장의 반전을 좋아하죠. 한번 빠지면 챕터가 끝날 때까지 알림도 보지 않습니다.",
    "pointTitle": "✨ 몰입이 빛나는 순간",
    "point": "아무도 눈치 못 챈 복선을 혼자 먼저 맞혔을 때",
    "warningTitle": "⚠️ 몰입이 꼬이는 순간",
    "warning": "새벽 3시, '한 챕터만 더'가 결국 해 뜨는 시간까지 이어질 때",
    "advice": "몰입력은 이미 최고 수준입니다. 자기 전 독서는 챕터 수를 미리 정해 두세요. 다음 날 이어 읽는 설렘까지 즐길 수 있습니다.",
    "giftItem": "원목 독서대",
    "giftReason": "밤샘 독서에도 목이 덜 아프게 도와줄 미스터리파 아이템"
  },
  "romance": {
    "key": "romance",
    "emoji": "🌷",
    "title": "설렘 가득 로맨스파",
    "oneLiner": "주인공보다 먼저 설레고 먼저 우는 사람",
    "colorFrom": "#4c1d95",
    "metric1Base": 88,
    "metric1Sub": "새벽 2시에 마지막 장",
    "genre": "힐링 로맨스 × 성장 소설",
    "story": "이야기 속 감정에 그대로 빠져드는 타입입니다. 엇갈리던 두 사람이 이어지는 장면에서 같이 설레고, 이별 장면에서는 같이 울죠. 좋아하는 책은 몇 번이고 다시 읽으며 같은 장면에서 또 웁니다.",
    "pointTitle": "✨ 몰입이 빛나는 순간",
    "point": "책을 덮고 나서도 하루 종일 그 장면의 여운에 웃음이 날 때",
    "warningTitle": "⚠️ 몰입이 꼬이는 순간",
    "warning": "현실 연애에도 책 속 기준을 들이대며 혼자 실망할 때",
    "advice": "감정을 느끼는 힘은 큰 재능입니다. 마음을 울린 문장을 짧게 기록해 두세요. 힘든 날 다시 꺼내 읽으면 좋은 위로가 됩니다.",
    "giftItem": "향초 캔들",
    "giftReason": "설레는 장면을 더 포근하게 만들어 줄 로맨스파 아이템"
  },
  "epic": {
    "key": "epic",
    "emoji": "🐉",
    "title": "세계관 덕후 판타지파",
    "oneLiner": "지도와 가계도까지 외우며 몰입하는 사람",
    "colorFrom": "#312e81",
    "metric1Base": 98,
    "metric1Sub": "세계관 정리 노트 보유",
    "genre": "에픽 판타지 × SF",
    "story": "거대한 세계관에 빠져드는 타입입니다. 긴 시리즈일수록 좋아하고, 지도와 연표, 인물 관계도까지 꿰고 있죠. 완결이 나면 팬 위키와 설정집을 찾아보며 여운을 이어 갑니다.",
    "pointTitle": "✨ 몰입이 빛나는 순간",
    "point": "아무도 기억 못 하는 설정을 정확히 짚어서 친구들이 감탄할 때",
    "warningTitle": "⚠️ 몰입이 꼬이는 순간",
    "warning": "세계관 설명을 시작했다가 듣는 사람의 눈빛이 흐려질 때",
    "advice": "깊이 파고드는 힘은 이미 최고입니다. 이야기할 때는 가장 재미있는 설정 하나만 먼저 꺼내 보세요. 상대가 궁금해하면 그때 나머지를 풀어도 늦지 않습니다.",
    "giftItem": "블루투스 스피커",
    "giftReason": "판타지 OST를 웅장하게 들려줄 세계관 덕후 아이템"
  },
  "essay": {
    "key": "essay",
    "emoji": "☕",
    "title": "잔잔한 에세이 리얼 라이프파",
    "oneLiner": "밑줄 그은 문장을 일기장에 옮겨 적는 사람",
    "colorFrom": "#1d4ed8",
    "metric1Base": 74,
    "metric1Sub": "한 문장에 하루 종일 머묾",
    "genre": "에세이 × 리얼리즘 소설",
    "story": "큰 사건보다 일상의 결을 사랑하는 타입입니다. 누군가의 하루를 담담하게 적은 글에서 위로를 받고, 마음에 남는 문장에 밑줄을 긋죠. 천천히 읽는 만큼 한 권이 오래 남습니다.",
    "pointTitle": "✨ 몰입이 빛나는 순간",
    "point": "우연히 펼친 문장이 딱 지금 내 마음 같아서 한참 머물 때",
    "warningTitle": "⚠️ 몰입이 꼬이는 순간",
    "warning": "좋은 문장을 모으기만 하고, 정작 내 이야기를 쓰는 건 미룰 때",
    "advice": "문장을 알아보는 눈은 이미 탁월합니다. 한 달에 한 번은 모은 문장 옆에 내 생각을 한 줄씩 적어 보세요. 그게 나만의 에세이가 됩니다.",
    "giftItem": "양장 다이어리",
    "giftReason": "밑줄 그은 문장을 옮겨 적기 좋은 에세이파 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  metric2Bonus?: number;
  playlist: string;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "자라나는 나무의 기운이라, 따뜻한 생음악 같은 어쿠스틱 사운드가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "playlist": "어쿠스틱 인디 · 포크"
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "타오르는 불의 기운이라, 신나게 따라 부를 수 있는 에너지 넘치는 사운드가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 0,
    "playlist": "2000년대 팝 펑크 · 댄스"
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 여유롭고 포근한 그루브가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 2,
    "playlist": "재즈 · 시티팝"
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 선명하고 세련된 전자음이 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "playlist": "신스팝 · 일렉트로닉"
  },
  "water": {
    "label": "수(水) 일간",
    "note": "흐르는 물의 기운이라, 잔잔하게 깔리는 몽환적인 사운드가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 3,
    "playlist": "로파이 R&B · 앰비언트"
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "비 오는 날 가장 끌리는 분위기는?",
    "options": [
      {
        "text": "오래된 도서관의 촛불 아래",
        "target": "mystery"
      },
      {
        "text": "창가 카페에서 설레는 대화",
        "target": "romance"
      },
      {
        "text": "이불 속에서 판타지 대작 정주행",
        "target": "epic"
      },
      {
        "text": "빗소리를 들으며 혼자 걷기",
        "target": "essay"
      }
    ]
  },
  {
    "q": "가장 몰입되는 스토리 전개는?",
    "options": [
      {
        "text": "엇갈리다 결국 이어지는 두 사람",
        "target": "romance"
      },
      {
        "text": "큰 사건 없이 마음이 조금씩 변하는 이야기",
        "target": "essay"
      },
      {
        "text": "마지막 장에서 모든 게 뒤집히는 반전",
        "target": "mystery"
      },
      {
        "text": "평범한 주인공이 세상을 구하는 모험",
        "target": "epic"
      }
    ]
  },
  {
    "q": "혼자 드라이브할 때 나는?",
    "options": [
      {
        "text": "영화 OST를 크게 틀고 달림",
        "target": "epic"
      },
      {
        "text": "어두운 밤길에 몽환적인 음악",
        "target": "mystery"
      },
      {
        "text": "라디오 사연을 들으며 천천히",
        "target": "essay"
      },
      {
        "text": "따라 부를 수 있는 사랑 노래",
        "target": "romance"
      }
    ]
  },
  {
    "q": "책을 고르는 기준은?",
    "options": [
      {
        "text": "밑줄 긋고 싶은 문장이 많을수록",
        "target": "essay"
      },
      {
        "text": "시리즈가 길고 세계관이 클수록",
        "target": "epic"
      },
      {
        "text": "리뷰에 '설렌다'가 많을수록",
        "target": "romance"
      },
      {
        "text": "표지가 어둡고 미스터리할수록",
        "target": "mystery"
      }
    ]
  },
  {
    "q": "책을 다 읽은 뒤 나는?",
    "options": [
      {
        "text": "숨은 복선을 찾으려 처음부터 다시",
        "target": "mystery"
      },
      {
        "text": "팬 위키와 설정집을 찾아봄",
        "target": "epic"
      },
      {
        "text": "마음에 남은 문장을 기록",
        "target": "essay"
      },
      {
        "text": "주인공들의 후일담을 상상하며 잠 못 듦",
        "target": "romance"
      }
    ]
  },
  {
    "q": "친구들이 말하는 내 취향은?",
    "options": [
      {
        "text": "'너 또 사랑 노래야?'",
        "target": "romance"
      },
      {
        "text": "'너는 조용한 게 좋구나'",
        "target": "essay"
      },
      {
        "text": "'그 세계관 설명은 다음에 해 줘'",
        "target": "epic"
      },
      {
        "text": "'너 취향 좀 어두운 거 알지?'",
        "target": "mystery"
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

const EMPTY_SCORES: Record<ResultKey, number> = { mystery: 0, romance: 0, epic: 0, essay: 0 };

export default function SoundtrackTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("mystery");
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
    { setStep("quiz"); quizEvent("test_start", "soundtrack", "ko"); }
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
      quizEvent("test_complete", "soundtrack", "ko");
      setStep("result");
      quizEvent("result_view", "soundtrack", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `인생책플리-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "soundtrack", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "soundtrack", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/soundtrack`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metrics = [
    { label: "2027 인생 책 장르", value: profile.genre, sub: "", color: "text-blue-300", isText: true },
    { label: "밤 드라이브 플리", value: element.playlist, sub: "", color: "text-violet-300", isText: true },
    { label: "몰입도", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-amber-300", isText: false },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            사주 × 오행 · 책 & 플레이리스트
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 2027 인생 책 장르 & 소울 플레이리스트
          </h1>
          <p className="text-xs text-slate-400">
            생년월일로 찾는 2027년 내 인생 책 장르와 밤 드라이브 플레이리스트 무드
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
              <label className="text-sm font-medium text-slate-300">생년월일 (오행 취향 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-400 to-violet-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-blue-900/30 transition cursor-pointer"
            >
              취향 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-blue-400 to-violet-400 h-full transition-all duration-300"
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
                  {saju.ilju} 일주 · 책 & 플리
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-blue-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 독서·음악 취향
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-blue-400 hover:bg-blue-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="soundtrack" category="2027 인생 책 장르 & 소울 플레이리스트" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                  <Music className="w-4 h-4" /> 취향 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 오행 플레이리스트 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🎧 ${element.label}의 밤 드라이브 플레이리스트 무드는 '${element.playlist}'예요.`}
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

              <div className="p-4 rounded-2xl bg-violet-950/30 border border-violet-800/40 space-y-1.5">
                <p className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 취향을 더 즐기는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 책 장르와 오행별 플레이리스트 무드는 재미로 본 풀이예요.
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
              currentPath="/soundtrack"
              giftTitle={`취향 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

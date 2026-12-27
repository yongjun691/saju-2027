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
  Film,
  Clapperboard,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "indie" | "romcom" | "thriller" | "fantasy";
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
  twist: string;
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
  "indie": {
    "key": "indie",
    "emoji": "🎞️",
    "title": "A24 인디 영화 과몰입러",
    "oneLiner": "평범한 출근길도 롱테이크로 찍히는 사람",
    "colorFrom": "#991b1b",
    "metric1Base": 88,
    "metric1Sub": "독백은 이미 내레이션",
    "twist": "2027 가을 · 미뤄 둔 이직·이사 결심",
    "story": "하루를 영화처럼 곱씹는 타입입니다. 창밖을 보며 생각에 잠기고, 사소한 대화에도 의미를 찾아 기록하죠. 감정의 결을 섬세하게 읽는 만큼 생각이 길어져서, 결정 앞에서는 한참 머뭇거립니다.",
    "pointTitle": "✨ 주인공 모먼트",
    "point": "아무 일 없는 하루를 나만의 감성으로 기록해 친구들이 '너 글 진짜 잘 쓴다'고 할 때",
    "warningTitle": "⚠️ 전개가 꼬이는 순간",
    "warning": "생각하는 장면만 길어지고, 정작 주인공이 움직이는 장면이 안 나올 때",
    "advice": "감수성은 이미 주연급입니다. 올해는 고민하던 것 하나를 '일단 해 보는' 장면으로 찍어 보세요. 생각보다 이야기가 빨리 굴러갑니다.",
    "giftItem": "폴라로이드 카메라",
    "giftReason": "일상을 영화 장면처럼 남겨 줄 인디 감성 아이템"
  },
  "romcom": {
    "key": "romcom",
    "emoji": "💥",
    "title": "혼돈의 로코 주인공",
    "oneLiner": "넘어지고 부딪히는데 이상하게 다 잘 풀리는 사람",
    "colorFrom": "#b91c1c",
    "metric1Base": 94,
    "metric1Sub": "사건 사고 제조기",
    "twist": "2027 봄 · 뜻밖의 장소에서 시작되는 인연",
    "story": "계획대로 되는 일은 없지만, 늘 재미있는 일이 생기는 타입입니다. 길을 잘못 들어 맛집을 찾고, 실수한 덕분에 새 친구를 만나죠. 주변 사람들은 '너랑 있으면 시트콤 같다'고 말합니다.",
    "pointTitle": "✨ 주인공 모먼트",
    "point": "엉망이 된 하루가 결국 친구들이 몇 년째 웃으며 꺼내는 레전드 에피소드가 될 때",
    "warningTitle": "⚠️ 전개가 꼬이는 순간",
    "warning": "충동적인 결정이 겹쳐서, 다음 장면 수습에 시즌 하나를 다 쓸 때",
    "advice": "사건을 끌어당기는 매력은 이미 충분합니다. 큰 결정만큼은 하룻밤 자고 다시 보는 규칙을 더해 보세요. 혼돈은 즐겁게, 후회는 짧게 끝납니다.",
    "giftItem": "블루투스 스피커",
    "giftReason": "어디서든 로코 OST를 틀어 줄 주인공용 아이템"
  },
  "thriller": {
    "key": "thriller",
    "emoji": "🕵️",
    "title": "조용한 스릴러 브레인",
    "oneLiner": "말없이 다 보고 있다가 마지막에 반전을 터뜨리는 사람",
    "colorFrom": "#7f1d1d",
    "metric1Base": 82,
    "metric1Sub": "복선 회수 전문",
    "twist": "2027 여름 · 조용히 준비한 계획이 드러나는 순간",
    "story": "겉으로는 조용하지만 머릿속에서는 모든 경우의 수를 계산하는 타입입니다. 사람들의 말투와 표정 변화를 놓치지 않고, 필요할 때 결정적인 한마디로 판을 정리하죠. 친구들은 '너는 다 알고 있었지?'라는 말을 자주 합니다.",
    "pointTitle": "✨ 주인공 모먼트",
    "point": "모두 당황할 때 미리 준비해 둔 플랜 B를 조용히 꺼낼 때",
    "warningTitle": "⚠️ 전개가 꼬이는 순간",
    "warning": "속마음을 너무 숨겨서, 가까운 사람들까지 내 생각을 오해할 때",
    "advice": "통찰력은 이미 최고 수준입니다. 믿는 사람 한 명에게는 계획의 첫 장을 미리 보여 주세요. 혼자 쓰는 스릴러보다 함께 쓰는 이야기가 더 멀리 갑니다.",
    "giftItem": "양장 다이어리",
    "giftReason": "머릿속 복선을 몰래 정리해 둘 스릴러 브레인 아이템"
  },
  "fantasy": {
    "key": "fantasy",
    "emoji": "🗡️",
    "title": "슬로번 판타지 영웅",
    "oneLiner": "시작은 느린데 마지막 시즌에 세계관 최강이 되는 사람",
    "colorFrom": "#9a3412",
    "metric1Base": 76,
    "metric1Sub": "대기만성형 성장캐",
    "twist": "2027 겨울 · 오래 쌓은 노력이 보상받는 레벨업",
    "story": "처음부터 눈에 띄진 않지만 꾸준히 성장하는 타입입니다. 남들이 지쳐 그만둘 때 묵묵히 계속하고, 어느 순간 '언제 이렇게 늘었어?'라는 말을 듣죠. 한번 정한 목표를 오래 붙잡는 끈기가 가장 큰 무기입니다.",
    "pointTitle": "✨ 주인공 모먼트",
    "point": "오래 버틴 끝에 처음 목표했던 걸 이뤄 내고 조용히 웃을 때",
    "warningTitle": "⚠️ 전개가 꼬이는 순간",
    "warning": "결과가 늦게 보여서, 지금 하는 노력이 맞는지 혼자 의심하는 밤",
    "advice": "성장 곡선은 이미 우상향입니다. 큰 목표를 작은 퀘스트로 쪼개서 하나씩 체크해 보세요. 눈에 보이는 진척이 끈기의 연료가 됩니다.",
    "giftItem": "무드등",
    "giftReason": "긴 성장 서사의 밤을 밝혀 줄 판타지 영웅 아이템"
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
    "note": "쭉 뻗는 나무의 기운이라, 새로운 장을 열며 성장하는 서사가 잘 어울리는 쪽으로 풀이해요.",
    "metric1Bonus": 2,
    "mate": "수(水) 일간 · 현실 감각 든든한 베프"
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "환하게 타오르는 불의 기운이라, 사건이 끊이지 않는 화려한 서사가 잘 어울리는 쪽으로 풀이해요.",
    "metric1Bonus": 4,
    "mate": "목(木) 일간 · 새 판을 짜 주는 조력자"
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 천천히 쌓아 올려 끝내 빛나는 서사가 잘 어울리는 쪽으로 풀이해요.",
    "metric1Bonus": 0,
    "mate": "화(火) 일간 · 분위기 띄우는 신스틸러"
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 결정적인 순간에 판을 뒤집는 서사가 잘 어울리는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "mate": "토(土) 일간 · 묵묵히 곁을 지키는 조연"
  },
  "water": {
    "label": "수(水) 일간",
    "note": "깊은 물의 기운이라, 속마음과 감정의 결을 따라가는 서사가 잘 어울리는 쪽으로 풀이해요.",
    "metric1Bonus": 3,
    "mate": "금(金) 일간 · 핵심을 짚는 브레인"
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "인생 최대의 위기가 닥쳤다. 나는?",
    "options": [
      {
        "text": "창가에 앉아 이 상황의 의미부터 곱씹음",
        "target": "indie"
      },
      {
        "text": "일단 저지르고 수습은 나중에",
        "target": "romcom"
      },
      {
        "text": "아무 말 없이 다음 수를 계산",
        "target": "thriller"
      },
      {
        "text": "오늘 할 수 있는 작은 일부터 묵묵히",
        "target": "fantasy"
      }
    ]
  },
  {
    "q": "친구들 사이에서 내 포지션은?",
    "options": [
      {
        "text": "분위기 메이커 겸 사고뭉치",
        "target": "romcom"
      },
      {
        "text": "다 듣고 있다가 결정적인 한마디",
        "target": "thriller"
      },
      {
        "text": "늦게 친해지지만 제일 오래가는 친구",
        "target": "fantasy"
      },
      {
        "text": "감성 담당, 단톡방 장문러",
        "target": "indie"
      }
    ]
  },
  {
    "q": "인생의 전환점이 왔다는 신호는?",
    "options": [
      {
        "text": "오래 준비한 일의 첫 성과가 보일 때",
        "target": "fantasy"
      },
      {
        "text": "같은 노래를 하루 종일 반복해서 들을 때",
        "target": "indie"
      },
      {
        "text": "남들은 모르는 작은 징후가 보일 때",
        "target": "thriller"
      },
      {
        "text": "갑자기 모든 게 꼬이기 시작할 때",
        "target": "romcom"
      }
    ]
  },
  {
    "q": "내 인생 영화의 명장면을 고른다면?",
    "options": [
      {
        "text": "모든 단서가 맞춰지는 반전 장면",
        "target": "thriller"
      },
      {
        "text": "동료들과 마지막 결전에 나서는 장면",
        "target": "fantasy"
      },
      {
        "text": "공항에서 누군가를 향해 뛰어가는 장면",
        "target": "romcom"
      },
      {
        "text": "비 오는 날 버스 창가에 기댄 장면",
        "target": "indie"
      }
    ]
  },
  {
    "q": "새해 계획을 세우는 방식은?",
    "options": [
      {
        "text": "노트에 감정과 다짐을 길게 적음",
        "target": "indie"
      },
      {
        "text": "1년짜리 목표를 단계별로 쪼갬",
        "target": "fantasy"
      },
      {
        "text": "계획은 없다, 일단 부딪힘",
        "target": "romcom"
      },
      {
        "text": "상황별 플랜을 조용히 세워 둠",
        "target": "thriller"
      }
    ]
  },
  {
    "q": "친구가 내 인생을 드라마로 만든다면 제목은?",
    "options": [
      {
        "text": "'오늘도 사고 쳤습니다'",
        "target": "romcom"
      },
      {
        "text": "'생각이 많은 밤'",
        "target": "indie"
      },
      {
        "text": "'느리지만 끝내 이긴다'",
        "target": "fantasy"
      },
      {
        "text": "'그는 다 알고 있었다'",
        "target": "thriller"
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

const EMPTY_SCORES: Record<ResultKey, number> = { indie: 0, romcom: 0, thriller: 0, fantasy: 0 };

export default function TropeTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("indie");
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
    { setStep("quiz"); quizEvent("test_start", "trope", "ko"); }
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
      quizEvent("test_complete", "trope", "ko");
      setStep("result");
      quizEvent("result_view", "trope", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `주인공서사-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "trope", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "trope", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/trope`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metrics = [
    { label: "주인공 에너지", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-red-300", isText: false },
    { label: "2027 반전 시즌", value: profile.twist, sub: "", color: "text-orange-300", isText: true },
    { label: "찰떡 조연 오행", value: element.mate, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-semibold">
            <Film className="w-3.5 h-3.5" />
            사주 × 오행 · 주인공 서사
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 주인공 서사 & 2027 반전 시즌
          </h1>
          <p className="text-xs text-slate-400">
            내 인생은 어떤 장르의 영화일까? 주인공 에너지와 2027년 반전 시즌까지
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-red-500"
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
                        ? "bg-red-500 border-red-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (주인공 오행 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-red-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-400 to-orange-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-red-900/30 transition cursor-pointer"
            >
              주인공 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-red-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-red-400 to-orange-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-red-500 hover:bg-red-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 주인공 서사
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-red-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 주인공 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-red-400 hover:bg-red-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="trope" category="주인공 서사 & 2027 반전 시즌" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-red-300 flex items-center gap-1.5">
                  <Clapperboard className="w-4 h-4" /> 주인공 서사 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-orange-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 찰떡 조연 오행 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🎬 ${element.label}을 생(生)해 주는 오행이 내 인생의 찰떡 조연이에요: ${element.mate}.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-red-950/35 border border-red-800/40 space-y-1">
                  <p className="text-xs font-bold text-red-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-orange-950/30 border border-orange-800/40 space-y-1.5">
                <p className="text-xs font-bold text-orange-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 다음 시즌을 잘 쓰는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 주인공 유형과 2027 반전 시즌은 재미로 만든 풀이이고, 찰떡 조연은 나를 생(生)해 주는 오행으로 골랐어요.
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
              currentPath="/trope"
              giftTitle={`주인공 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

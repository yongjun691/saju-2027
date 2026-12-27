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
  Plane,
  Luggage,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "planner" | "wanderer" | "foodie" | "hocance";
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
  "planner": {
    "key": "planner",
    "emoji": "🗓️",
    "title": "분 단위 엑셀 총무형",
    "oneLiner": "화장실 가는 시간까지 일정표에 적혀 있는 사람",
    "colorFrom": "#075985",
    "metric1Base": 56,
    "metric1Sub": "계획이 서야 떠나는 발",
    "metric2Base": 24,
    "metric2Sub": "즉흥 여행은 심장에 해로움",
    "textMetric": "분 단위 일정표 공유",
    "story": "여행의 절반은 준비라고 믿는 타입입니다. 항공권, 숙소, 동선, 우천 시 대안까지 정리해야 마음이 놓이죠. 덕분에 같이 가는 사람들은 몸만 오면 되지만, 정작 본인은 여행 내내 시계를 가장 많이 보는 사람입니다.",
    "pointTitle": "🧳 여행에서 빛나는 순간",
    "point": "예약이 꼬였을 때 준비해 둔 플랜 B를 조용히 꺼내는 순간",
    "warningTitle": "⚠️ 여행이 틀어지는 순간",
    "warning": "일행이 늦잠을 자서 첫 일정부터 밀리면, 남은 하루 내내 속으로 시간표를 다시 짜느라 풍경을 놓칩니다.",
    "advice": "준비력은 이미 최고 수준입니다. 하루에 두 시간만 '아무것도 안 정한 시간'으로 비워 두세요. 일정표에 여유까지 적어 두면 변수도 계획의 일부가 됩니다.",
    "giftItem": "테리 여권지갑",
    "giftReason": "여권과 탑승권을 한곳에 챙겨야 마음 놓이는 총무에게 맞는 아이템"
  },
  "wanderer": {
    "key": "wanderer",
    "emoji": "🎒",
    "title": "발길 닿는 대로 방랑형",
    "oneLiner": "숙소도 당일에 잡는, 계획이 없는 게 계획인 사람",
    "colorFrom": "#0369a1",
    "metric1Base": 78,
    "metric1Sub": "가만히 있으면 발이 근질",
    "metric2Base": 88,
    "metric2Sub": "가방 싸는 데 10분 컷",
    "textMetric": "지도 끄고 골목 탐험",
    "story": "목적지보다 떠난다는 사실 자체가 중요한 타입입니다. 길을 잃어도 '여기도 좋은데?'가 먼저 나오고, 우연히 들어간 골목이 여행의 하이라이트가 되죠. 정해진 코스를 그대로 따라가면 오히려 금방 지칩니다.",
    "pointTitle": "🧳 여행에서 빛나는 순간",
    "point": "계획에 없던 동네에 내려 인생 풍경을 우연히 만나는 순간",
    "warningTitle": "⚠️ 여행이 틀어지는 순간",
    "warning": "성수기에 숙소 없이 떠났다가 밤늦게까지 방을 찾아 헤매면, 낭만이 순식간에 생존기로 바뀝니다.",
    "advice": "즉흥성은 큰 매력입니다. 첫날 숙소와 돌아오는 교통편, 딱 두 가지만 미리 잡아 두세요. 양 끝만 고정해 두면 가운데는 마음껏 헤매도 괜찮습니다.",
    "giftItem": "휴대용 방수 카메라",
    "giftReason": "계획에 없던 순간을 그대로 남겨 주는 방랑자용 아이템"
  },
  "foodie": {
    "key": "foodie",
    "emoji": "🍜",
    "title": "맛집 성지순례형",
    "oneLiner": "관광지는 건너뛰어도 웨이팅은 절대 포기 못 하는 사람",
    "colorFrom": "#0c4a6e",
    "metric1Base": 66,
    "metric1Sub": "맛집이 있는 곳이면 출발",
    "metric2Base": 58,
    "metric2Sub": "메뉴가 정해지면 바로 이동",
    "textMetric": "웨이팅 1시간도 거뜬",
    "story": "지도에 별표로 찍힌 곳의 대부분이 식당인 타입입니다. 여행지를 고르는 기준도 '거기 뭐가 맛있지?'에서 시작하죠. 하루 세 끼로는 부족해 간식 코스까지 짜고, 여행의 기억도 먹은 음식 순서로 떠올립니다.",
    "pointTitle": "🧳 여행에서 빛나는 순간",
    "point": "현지 사람만 줄 서는 가게를 찾아내 일행의 감탄을 듣는 순간",
    "warningTitle": "⚠️ 여행이 틀어지는 순간",
    "warning": "기대했던 가게가 하필 휴무일 때. 배고픈 상태로 다음 장소를 고르다 일행과 예민해지기 쉽습니다.",
    "advice": "맛을 찾는 감각은 이미 탁월합니다. 가고 싶은 가게마다 근처 대안을 한 곳씩 함께 저장하고, 휴무일을 전날 한 번 더 확인하세요. 실패 없는 한 끼가 여행 전체를 살립니다.",
    "giftItem": "여행용 텀블러",
    "giftReason": "맛집 사이를 걸을 때 시원한 음료를 챙겨 다니기 좋은 아이템"
  },
  "hocance": {
    "key": "hocance",
    "emoji": "🛏️",
    "title": "호캉스 붙박이형",
    "oneLiner": "여행지에서도 숙소 침대가 1순위인 사람",
    "colorFrom": "#164e63",
    "metric1Base": 42,
    "metric1Sub": "이동은 최소, 휴식은 최대",
    "metric2Base": 40,
    "metric2Sub": "나가기까지 세 번 고민",
    "textMetric": "조식 먹고 다시 눕기",
    "story": "여행을 '새로운 곳에서 잘 쉬는 일'로 정의하는 타입입니다. 관광지 개수보다 침구와 창밖 풍경이 중요하고, 체크인하는 순간 여행의 절반은 이미 성공이죠. 빡빡한 일정표를 보면 떠나기 전부터 피곤해집니다.",
    "pointTitle": "🧳 여행에서 빛나는 순간",
    "point": "늦은 아침, 커튼을 걷고 아무 계획 없이 다시 침대에 눕는 순간",
    "warningTitle": "⚠️ 여행이 틀어지는 순간",
    "warning": "하루에 네다섯 곳을 도는 일정에 끌려다니면, 돌아와서 쉬는 휴가가 한 번 더 필요해집니다.",
    "advice": "쉬는 법을 아는 것도 능력입니다. 하루에 딱 한 곳만 '꼭 가고 싶은 곳'을 정해 다녀오세요. 나머지 시간을 당당하게 쉬면 일행과의 온도 차도 줄어듭니다.",
    "giftItem": "온열 수면안대",
    "giftReason": "낯선 숙소에서도 내 방처럼 푹 쉬고 싶은 사람에게 맞는 아이템"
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
    "note": "뻗어 나가는 나무의 기운이라, 새로운 길과 처음 보는 풍경으로 향하는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": 3
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "밝게 퍼지는 불의 기운이라, 떠나자는 말이 나오면 분위기를 띄우며 바로 움직이는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": 5
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 여러 곳을 돌기보다 한곳에 오래 머무는 여행 쪽에 힘이 실립니다.",
    "metric1Bonus": -4,
    "metric2Bonus": -4
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 동선과 예산을 깔끔하게 정리하고 떠나는 쪽에 힘이 실립니다.",
    "metric1Bonus": -1,
    "metric2Bonus": -3
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요히 흐르는 물의 기운이라, 정해진 코스보다 흐름에 몸을 맡기는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": 2
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구가 '이번 주말에 여행 갈래?' 하고 물으면?",
    "options": [
      {
        "text": "몇 시 출발, 몇 시 도착인지부터 물어봄",
        "target": "planner"
      },
      {
        "text": "'콜!' 하고 이미 가방 싸는 중",
        "target": "wanderer"
      },
      {
        "text": "거기 유명한 음식이 뭔지 검색함",
        "target": "foodie"
      },
      {
        "text": "숙소 사진부터 보내 달라고 함",
        "target": "hocance"
      }
    ]
  },
  {
    "q": "여행 전날 밤, 나는?",
    "options": [
      {
        "text": "내일 일은 내일의 내가 알아서 하겠지",
        "target": "wanderer"
      },
      {
        "text": "저장해 둔 맛집 휴무일과 웨이팅 팁 확인",
        "target": "foodie"
      },
      {
        "text": "잠옷과 충전기부터 챙기고 일찍 취침",
        "target": "hocance"
      },
      {
        "text": "일정표와 준비물 체크리스트 최종 점검",
        "target": "planner"
      }
    ]
  },
  {
    "q": "여행지에 도착하자마자 가장 먼저 하는 일은?",
    "options": [
      {
        "text": "첫 끼 먹을 가게로 직행",
        "target": "foodie"
      },
      {
        "text": "숙소에 짐 풀고 침대에 누워 보기",
        "target": "hocance"
      },
      {
        "text": "다음 일정까지 남은 시간 계산",
        "target": "planner"
      },
      {
        "text": "발길 가는 쪽으로 일단 걸어 보기",
        "target": "wanderer"
      }
    ]
  },
  {
    "q": "갑자기 비가 쏟아져 일정이 꼬였다면?",
    "options": [
      {
        "text": "오히려 좋아, 숙소로 복귀",
        "target": "hocance"
      },
      {
        "text": "준비해 둔 우천용 플랜 B를 꺼냄",
        "target": "planner"
      },
      {
        "text": "우산 하나 사서 빗속 산책 시작",
        "target": "wanderer"
      },
      {
        "text": "비 오는 날엔 역시 따끈한 국물집",
        "target": "foodie"
      }
    ]
  },
  {
    "q": "여행 사진첩을 열었을 때 가장 많은 사진은?",
    "options": [
      {
        "text": "일정대로 다녀온 명소 인증 사진",
        "target": "planner"
      },
      {
        "text": "어딘지 기억 안 나는 골목과 하늘",
        "target": "wanderer"
      },
      {
        "text": "한 입 먹기 직전의 음식 사진",
        "target": "foodie"
      },
      {
        "text": "숙소 창밖 풍경과 침대 셀카",
        "target": "hocance"
      }
    ]
  },
  {
    "q": "일행과 의견이 갈릴 때 절대 양보 못 하는 것은?",
    "options": [
      {
        "text": "아무 계획 없는 자유 시간",
        "target": "wanderer"
      },
      {
        "text": "꼭 먹기로 한 그 메뉴",
        "target": "foodie"
      },
      {
        "text": "늦잠과 조식, 그리고 낮잠",
        "target": "hocance"
      },
      {
        "text": "미리 예약해 둔 시간",
        "target": "planner"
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

const EMPTY_SCORES: Record<ResultKey, number> = { planner: 0, wanderer: 0, foodie: 0, hocance: 0 };

export default function TravelTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("planner");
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
    { setStep("quiz"); quizEvent("test_start", "travel", "ko"); }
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
      quizEvent("test_complete", "travel", "ko");
      setStep("result");
      quizEvent("result_view", "travel", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `여행스타일-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "travel", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "travel", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/travel`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  // 간이 판정: 일지가 인·신·사·해(寅申巳亥)면 역마 글자로 봅니다.
  const hasYeokma = saju ? ["인", "신", "사", "해"].includes(saju.jiji) : false;
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + (hasYeokma ? 10 : 0) + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  const metrics = [
    { label: "역마 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-sky-300", isText: false },
    { label: "즉흥 출발력", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "여행 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-xs font-semibold">
            <Plane className="w-3.5 h-3.5" />
            사주 × 역마살 · 여행 스타일
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 역마살 & 여행 스타일 테스트
          </h1>
          <p className="text-xs text-slate-400">
            내 사주에 역마 기운이 있을까? 여행만 가면 나오는 내 본모습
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-sky-500"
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
                        ? "bg-sky-500 border-sky-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 역마 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-sky-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-400 to-cyan-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-sky-900/30 transition cursor-pointer"
            >
              여행 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-sky-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-sky-400 to-cyan-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-sky-500 hover:bg-sky-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 여행 스타일
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-sky-200 font-semibold">
                  {name.trim() || "당신"}님의 여행 스타일
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                {metrics.map((metric) => (
                  <div key={metric.label} className="p-2.5 rounded-2xl bg-black/25 flex flex-col justify-center">
                    <p className="text-[11px] text-white/60">{metric.label}</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="travel" category="역마살 & 여행 스타일" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                  <Luggage className="w-4 h-4" /> 여행 스타일 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 여행 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {hasYeokma
                    ? `🐎 일지 '${saju.jiji}' · 역마 글자예요! 움직일수록 기운이 도는 사주로 풀이해 역마 지수에 반영했어요.`
                    : `🏡 일지 '${saju.jiji}' · 역마 글자(인·신·사·해)는 아니에요. 한곳에 뿌리내리는 힘이 있는 사주로 풀이해요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-sky-950/35 border border-sky-800/40 space-y-1">
                  <p className="text-xs font-bold text-sky-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-800/40 space-y-1.5">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 다음 여행 만족도 200% 끌어올리는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 역마는 태어난 날의 지지(일지)만 본 간이 풀이입니다.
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
              currentPath="/travel"
              giftTitle={`여행 스타일 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

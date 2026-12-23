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
  MessageCircle,
  MessagesSquare,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "reaction" | "lurker" | "manager" | "cider";
type Step = "input" | "quiz" | "loading" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  presenceBase: number;
  ghostBase: number;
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
  "reaction": {
    "key": "reaction",
    "emoji": "🤣",
    "title": "리액션 폭격기",
    "oneLiner": "이 사람 없으면 단톡방이 사흘 만에 조용해지는, 인간 이모티콘",
    "colorFrom": "#854d0e",
    "presenceBase": 88,
    "ghostBase": 6,
    "textMetric": "ㅋㅋㅋ 30연타 + 이모티콘 3종",
    "story": "누가 무슨 말을 하든 가장 먼저, 가장 크게 반응하는 단톡방 분위기 메이커입니다. 썰렁해질 뻔한 순간마다 리액션으로 살려 내서, 사람들이 이 방에 말을 걸고 싶어지게 만드는 숨은 공신이죠.",
    "pointTitle": "💬 존재감이 빛나는 순간",
    "point": "친구가 용기 내서 올린 셀카나 소식에 제일 먼저 박수 쳐 줄 때",
    "warningTitle": "⚠️ 존재감이 독이 되는 순간",
    "warning": "진지한 고민 글에도 습관처럼 'ㅋㅋㅋ'가 먼저 나가면, 가볍게 넘긴다는 오해를 살 수 있습니다.",
    "advice": "분위기 살리는 능력은 이미 최고입니다. 진지한 글에는 'ㅋㅋ' 대신 한 줄짜리 진심 답장을 남겨 보세요. 웃긴 사람에서 믿음 가는 사람으로 레벨업합니다.",
    "giftItem": "맥세이프 거울 그립톡",
    "giftReason": "하루 종일 폰을 손에 쥐고 리액션하는 손가락을 든든하게 받쳐 주는 아이템"
  },
  "lurker": {
    "key": "lurker",
    "emoji": "👀",
    "title": "숨은 눈팅 요정",
    "oneLiner": "300개 대화 다 읽고 숫자 1만 지운 뒤 조용히 사라지는 사람",
    "colorFrom": "#713f12",
    "presenceBase": 31,
    "ghostBase": 82,
    "textMetric": "밀린 대화 300개 3초 만에 스캔",
    "story": "말은 거의 안 하지만 단톡방의 모든 흐름을 가장 정확하게 아는 관찰자입니다. 누가 누구 편인지, 어떤 약속이 바뀌었는지 다 알고 있으면서도 굳이 끼어들지 않죠. 가끔 한마디 하면 다들 '살아 있었어?' 하고 놀랍니다.",
    "pointTitle": "💬 존재감이 빛나는 순간",
    "point": "모두가 헷갈려 할 때 '그거 지난주 화요일에 바뀌었어' 하고 정확하게 짚어 줄 때",
    "warningTitle": "⚠️ 존재감이 독이 되는 순간",
    "warning": "읽기만 하고 반응이 없으면, 친구들은 내가 관심이 없거나 서운한 일이 있다고 오해하기 쉽습니다.",
    "advice": "관찰력은 이미 만렙입니다. 하루에 한 번, 이모티콘 하나라도 남겨 보세요. 존재감이 생기는 데는 긴 말보다 작은 흔적이 더 효과적입니다.",
    "giftItem": "무선 충전 거치대",
    "giftReason": "몰래 다 읽느라 닳는 배터리를 책상 위에서 조용히 채워 주는 아이템"
  },
  "manager": {
    "key": "manager",
    "emoji": "📋",
    "title": "공지 총무",
    "oneLiner": "'그래서 언제 어디서 몇 시?'를 결국 정리하는, 단톡방의 실질적 방장",
    "colorFrom": "#a16207",
    "presenceBase": 74,
    "ghostBase": 14,
    "textMetric": "투표 올리기 & 정산 링크",
    "story": "흩어진 의견을 모아 날짜, 장소, 정산까지 깔끔하게 정리하는 단톡방의 실무 담당입니다. 이 사람이 없으면 '언제 한번 보자'가 영원히 '언제 한번'으로 남죠. 모임이 실제로 성사되는 건 대부분 이 사람 덕분입니다.",
    "pointTitle": "💬 존재감이 빛나는 순간",
    "point": "열 명의 일정을 투표 하나로 정리하고 예약 확정 공지를 올릴 때",
    "warningTitle": "⚠️ 존재감이 독이 되는 순간",
    "warning": "정리와 공지를 혼자 도맡다 보면 지치고, 아무도 안 도와준다는 서운함이 쌓일 수 있습니다.",
    "advice": "정리 능력은 이미 대체 불가입니다. 다음 모임에서는 '이번 정산은 누가 해 줄 사람?' 하고 역할을 하나 넘겨 보세요. 총무의 번아웃이 사라지고 모임이 더 오래갑니다.",
    "giftItem": "일정 관리 플래너",
    "giftReason": "단톡방 약속부터 내 일정까지 한눈에 정리하게 도와주는 아이템"
  },
  "cider": {
    "key": "cider",
    "emoji": "🥤",
    "title": "팩폭 사이다",
    "oneLiner": "30분째 이어지는 논쟁을 한 줄로 끝내 버리는 사람",
    "colorFrom": "#78350f",
    "presenceBase": 66,
    "ghostBase": 38,
    "textMetric": "한 줄로 토론 종료",
    "story": "말수는 많지 않지만 한마디 한마디가 묵직한 단톡방의 결론 담당입니다. 다들 돌려 말할 때 핵심을 정확히 짚어서, 답답하던 분위기를 한 번에 시원하게 만들어 주죠. 그래서 다들 은근히 이 사람의 한 줄을 기다립니다.",
    "pointTitle": "💬 존재감이 빛나는 순간",
    "point": "결정 못 하고 빙빙 도는 대화에 '그냥 토요일 7시, 안 되는 사람만 말해'로 마무리할 때",
    "warningTitle": "⚠️ 존재감이 독이 되는 순간",
    "warning": "말투가 너무 짧고 단호하면, 상대는 팩트보다 차가운 느낌을 먼저 받아 상처받을 수 있습니다.",
    "advice": "핵심을 짚는 능력은 이미 최고입니다. 팩폭 뒤에 'ㅋㅋ'나 이모티콘 하나만 붙여 보세요. 같은 말도 사이다는 그대로, 따가움은 절반으로 줄어듭니다.",
    "giftItem": "시원한 사이다 담는 텀블러",
    "giftReason": "언제나 시원한 한마디처럼, 음료도 시원하게 지켜 주는 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  presenceBonus: number;
  ghostBonus: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "뻗어 나가는 나무의 기운이라, 새로운 대화 주제를 꺼내고 판을 키우는 쪽에 힘이 실립니다.",
    "presenceBonus": 2,
    "ghostBonus": -2
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "밝게 퍼지는 불의 기운이라, 반응이 빠르고 분위기를 띄우는 쪽에 힘이 실립니다.",
    "presenceBonus": 4,
    "ghostBonus": -4
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 흩어진 의견을 모아 정리하고 사람들을 챙기는 쪽에 힘이 실립니다.",
    "presenceBonus": 0,
    "ghostBonus": 0
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 핵심만 짚고 결론을 내리는 쪽에 힘이 실립니다.",
    "presenceBonus": 1,
    "ghostBonus": 2
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요히 흐르는 물의 기운이라, 말보다 대화 전체의 흐름을 조용히 읽는 쪽에 힘이 실립니다.",
    "presenceBonus": -3,
    "ghostBonus": 5
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "단톡방에 안 읽은 메시지가 300개 쌓여 있다면?",
    "options": [
      {
        "text": "처음부터 정독하며 하나하나 반응",
        "target": "reaction"
      },
      {
        "text": "쭉 내려서 읽기만 하고 조용히 나감",
        "target": "lurker"
      },
      {
        "text": "'정리하면 이거지?' 하고 요약해 줌",
        "target": "manager"
      },
      {
        "text": "마지막 몇 개만 보고 결론 한 줄 던짐",
        "target": "cider"
      }
    ]
  },
  {
    "q": "친구가 단톡방에 셀카를 올렸을 때 나는?",
    "options": [
      {
        "text": "'미쳤다 화보냐' + 이모티콘 3개",
        "target": "reaction"
      },
      {
        "text": "속으로 '잘 나왔네' 하고 숫자만 지움",
        "target": "lurker"
      },
      {
        "text": "'이거 프사 각' 하고 다음 약속 얘기로 넘어감",
        "target": "manager"
      },
      {
        "text": "'근데 거기 어디야?' 배경부터 물어봄",
        "target": "cider"
      }
    ]
  },
  {
    "q": "모임 날짜가 일주일째 안 정해질 때 나는?",
    "options": [
      {
        "text": "'난 다 좋아!!!' 하고 결정은 남에게",
        "target": "reaction"
      },
      {
        "text": "정해지면 알려 주겠지 하고 기다림",
        "target": "lurker"
      },
      {
        "text": "투표를 올리고 마감 시간까지 공지",
        "target": "manager"
      },
      {
        "text": "'그냥 토요일 7시. 안 되는 사람만 말해'",
        "target": "cider"
      }
    ]
  },
  {
    "q": "단톡방에서 두 친구의 논쟁이 길어진다면?",
    "options": [
      {
        "text": "'ㅋㅋㅋ 둘 다 귀여워' 하고 분위기 풀기",
        "target": "reaction"
      },
      {
        "text": "팝콘 들고 조용히 끝까지 관전",
        "target": "lurker"
      },
      {
        "text": "'일단 정리하면…' 하고 양쪽 입장 중재",
        "target": "manager"
      },
      {
        "text": "'결론: 둘 다 맞고 둘 다 틀림' 한 줄로 종료",
        "target": "cider"
      }
    ]
  },
  {
    "q": "내 단톡방 알림 설정은?",
    "options": [
      {
        "text": "항상 켜 둠, 울리자마자 확인",
        "target": "reaction"
      },
      {
        "text": "전부 꺼 두고 생각날 때 몰아서 읽기",
        "target": "lurker"
      },
      {
        "text": "중요한 방만 상단 고정하고 관리",
        "target": "manager"
      },
      {
        "text": "켜는 두지만 답은 필요할 때만",
        "target": "cider"
      }
    ]
  },
  {
    "q": "단톡방 친구들이 나를 부르는 별명에 가장 가까운 건?",
    "options": [
      {
        "text": "'인간 이모티콘'",
        "target": "reaction"
      },
      {
        "text": "'숫자 1 지우는 사람'",
        "target": "lurker"
      },
      {
        "text": "'우리 총무님'",
        "target": "manager"
      },
      {
        "text": "'사이다 장인'",
        "target": "cider"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 대화 에너지 방향 분석 중...",
  "6가지 단톡방 상황 답변으로 존재감 지수와 읽씹 위험도 측정 중...",
  "당신만의 단톡방 포지션 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { reaction: 0, lurker: 0, manager: 0, cider: 0 };

export default function GroupChatTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("reaction");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "groupchat", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "groupchat", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "groupchat", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `단톡방포지션-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "groupchat", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "groupchat", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/groupchat`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const presence = Math.min(99, Math.max(1, profile.presenceBase + element.presenceBonus + seed));
  const ghostRisk = Math.min(99, Math.max(1, profile.ghostBase + element.ghostBonus + (seed % 4)));
  const metrics = [
    { label: "단톡 존재감", value: `${presence}%`, color: "text-yellow-300", isText: false },
    { label: "읽씹 위험도", value: `${ghostRisk}%`, color: "text-sky-300", isText: false },
    { label: "단톡방 필살기", value: profile.textMetric, color: "text-orange-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/15 border border-yellow-500/30 text-yellow-300 text-xs font-semibold">
            <MessageCircle className="w-3.5 h-3.5" />
            사주 × 단톡방 · 존재감 측정
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            사주 × 단톡방 포지션 테스트
          </h1>
          <p className="text-xs text-slate-400">
            단톡방에서 나는 분위기 메이커일까, 읽씹 유령일까?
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
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 대화 에너지 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-yellow-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-yellow-900/30 transition cursor-pointer"
            >
              단톡방 질문 6개 시작하기 →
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

        {step === "loading" && (
          <AdLoading
            emoji="💬"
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
                  {saju.ilju} 일주 · 단톡방 포지션
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-yellow-200 font-semibold">
                  {name.trim() || "당신"}님의 단톡방 포지션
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

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-yellow-300 flex items-center gap-1.5">
                  <MessagesSquare className="w-4 h-4" /> 단톡방 포지션 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 대화 에너지 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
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

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 단톡방 인기 200% 끌어올리는 법
                </p>
                <p>{profile.advice}</p>
              </div>
            </section>

            <button
              onClick={() => setStep("input")}
              className="w-full py-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              다시 테스트하기
            </button>

            <TestFooter
              currentPath="/groupchat"
              giftTitle={`단톡방 포지션 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

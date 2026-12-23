"use client";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef, useCallback } from "react";
import { toPng } from "html-to-image";
import { Download, Share2, RotateCcw, Check, Sparkles, Target, Brain } from "lucide-react";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";

// 질문 8개(축마다 2개)로 MBTI 4글자를 정하는 간단한 비공식 테스트(영어판 /en/mbti와 같은 문항·채점).
// 각 축의 첫 문항은 ±3/±1점, 두 번째 문항은 ±4/±2점이라 축 합계가 항상 홀수 → 동점이 나오지 않습니다.
// 양수 = E, S, T, J

type Step = "intro" | "quiz" | "loading" | "result";
type Axis = 0 | 1 | 2 | 3;
const AXES: [string, string, string, string][] = [
  ["E", "I", "외향", "내향"],
  ["S", "N", "감각", "직관"],
  ["T", "F", "사고", "감정"],
  ["J", "P", "판단", "인식"],
];
const MAX = 7;

const QUESTIONS: { q: string; axis: Axis; options: { text: string; score: number }[] }[] = [
  {
    "q": "갑자기 생긴 자유로운 토요일, 가장 끌리는 건?",
    "axis": 0,
    "options": [
      {
        "text": "친구 몇 명이랑 브런치 먹고 집으로",
        "score": 1
      },
      {
        "text": "하루 종일 혼자 충전",
        "score": -3
      },
      {
        "text": "친구들과 하루 종일 꽉 찬 일정",
        "score": 3
      },
      {
        "text": "대부분 혼자, 전화 한 통 정도",
        "score": -1
      }
    ]
  },
  {
    "q": "새로운 걸 배울 때 나는?",
    "axis": 1,
    "options": [
      {
        "text": "큰 그림부터, 세부는 나중에",
        "score": -1
      },
      {
        "text": "단계별 설명서가 제일 좋다",
        "score": 3
      },
      {
        "text": "원리를 혼자 파고들어 이해한다",
        "score": -3
      },
      {
        "text": "따라 할 수 있는 실제 예시부터",
        "score": 1
      }
    ]
  },
  {
    "q": "친구가 허술한 계획을 보여 주며 의견을 묻는다면?",
    "axis": 2,
    "options": [
      {
        "text": "먼저 응원하고, 고칠 점은 그다음에",
        "score": -1
      },
      {
        "text": "문제점을 분명하게 짚어 준다",
        "score": 3
      },
      {
        "text": "일단 편들어 준다. 마음이 먼저니까",
        "score": -3
      },
      {
        "text": "논리를 다듬어 주되 부드럽게",
        "score": 1
      }
    ]
  },
  {
    "q": "여행 계획 스타일은?",
    "axis": 3,
    "options": [
      {
        "text": "주요 일정만 정하고 나머지는 유연하게",
        "score": 1
      },
      {
        "text": "대충 방향만 정하고 분위기 따라",
        "score": -1
      },
      {
        "text": "일정표 완성, 예약도 일찍 끝",
        "score": 3
      },
      {
        "text": "계획? 도착해서 정하면 되지",
        "score": -3
      }
    ]
  },
  {
    "q": "주인공 말고는 아는 사람이 없는 파티에 가면?",
    "axis": 0,
    "options": [
      {
        "text": "주인공 옆에 꼭 붙어 있는다",
        "score": -2
      },
      {
        "text": "먼저 다가가 모두에게 인사한다",
        "score": 4
      },
      {
        "text": "집에 있는 반려동물과 놀다가 일찍 나온다",
        "score": -4
      },
      {
        "text": "다가오는 사람과는 편하게 대화한다",
        "score": 2
      }
    ]
  },
  {
    "q": "친구들이 말하는 나는?",
    "axis": 1,
    "options": [
      {
        "text": "'앞으로 어떻게 될지'를 늘 궁금해하는 사람",
        "score": -2
      },
      {
        "text": "작은 변화도 잘 알아채는 사람",
        "score": 2
      },
      {
        "text": "머릿속이 아이디어로 가득한 몽상가",
        "score": -4
      },
      {
        "text": "현실적이고 실용적인 사람",
        "score": 4
      }
    ]
  },
  {
    "q": "어려운 결정을 할 때 믿는 건?",
    "axis": 2,
    "options": [
      {
        "text": "사실과 장단점 비교표",
        "score": 4
      },
      {
        "text": "이 결정이 사람들에게 미칠 영향",
        "score": -2
      },
      {
        "text": "모두에게 공정하고 일관된지",
        "score": 2
      },
      {
        "text": "언제나 내 마음",
        "score": -4
      }
    ]
  },
  {
    "q": "마감이 2주 남았다. 나는?",
    "axis": 3,
    "options": [
      {
        "text": "중간쯤 시작해서 마감에 맞춘다",
        "score": -2
      },
      {
        "text": "이번 주 안에 끝낸다",
        "score": 4
      },
      {
        "text": "전날 밤에 몰아서 해낸다",
        "score": -4
      },
      {
        "text": "꾸준히 해서 일찍 끝낸다",
        "score": 2
      }
    ]
  }
];

type Group = "NT" | "NF" | "SJ" | "SP";
type Info = { name: string; line: string; strengths: [string, string, string]; watch: [string, string]; emoji: string };
const TYPES: Record<string, Info> = {
  ISTJ: { emoji: "📋", name: "믿음직한 계획가", line: "조용하고 꼼꼼해서 다들 믿고 맡기는 사람", strengths: ["약속을 지키고 끝까지 해낸다", "정리를 잘하고 세부 사항에 꼼꼼하다", "압박 속에서도 차분하다"], watch: ["갑작스러운 변화에 스트레스를 받기 쉽다", "현실적인 말이 무뚝뚝하게 들릴 수 있다"] },
  ISFJ: { emoji: "🫶", name: "조용한 수호자", line: "따뜻하고 의리 있고, 사람들의 작은 것까지 기억하는 사람", strengths: ["다른 사람에게 필요한 걸 잘 알아챈다", "성실하고 믿음직하다", "친구와 가족을 든든히 지킨다"], watch: ["거절을 잘 못 해서 일을 떠안는다", "갈등을 피하다가 속으로 쌓아 둔다"] },
  INFJ: { emoji: "🔮", name: "통찰력 있는 이상주의자", line: "사람 속을 깊이 읽고, 의미 있는 삶을 원하는 사람", strengths: ["다른 사람의 감정과 동기를 잘 이해한다", "가치와 목적을 따라 움직인다", "사려 깊고 창의적이다"], watch: ["남의 감정을 흡수하다 지치기 쉽다", "자기 자신에게 기준이 매우 높다"] },
  INTJ: { emoji: "♟️", name: "전략적인 설계자", line: "모든 일에 계획이 있는 독립적인 장기 전략가", strengths: ["큰 그림을 보고 앞을 내다본다", "빨리 배우고 독립적으로 생각한다", "높은 기준을 세우고 해낸다"], watch: ["거리감 있어 보이거나 속을 알기 어렵다", "비효율을 잘 못 참는다"] },
  ISTP: { emoji: "🔧", name: "손재주 좋은 해결사", line: "위기에 침착하고, 물건이 어떻게 돌아가는지 궁금한 사람", strengths: ["현실적인 문제를 빠르게 해결한다", "압박 속에서도 냉정하다", "계획이 바뀌어도 쉽게 적응한다"], watch: ["반복되는 일상에 금방 지루해한다", "감정을 혼자 간직하는 편이다"] },
  ISFP: { emoji: "🎨", name: "다정한 예술가", line: "친절하고 느긋하며 자기 취향에 진심인 사람", strengths: ["미적 감각과 스타일이 뛰어나다", "다른 사람을 너그럽게 받아들인다", "지금 이 순간을 온전히 즐긴다"], watch: ["정면으로 부딪히는 걸 피한다", "장기 계획 세우기를 귀찮아한다"] },
  INFP: { emoji: "🌙", name: "꿈꾸는 이상주의자", line: "상상력이 풍부하고, 신념을 조용히 불태우는 사람", strengths: ["공감 능력이 깊다", "말과 아이디어가 창의적이다", "믿는 가치에 끝까지 충실하다"], watch: ["비판을 개인적으로 받아들이기 쉽다", "의미 없다고 느끼는 일은 미룬다"] },
  INTP: { emoji: "🧠", name: "호기심 많은 사색가", line: "아이디어와 이론, '왜'를 파고드는 걸 좋아하는 사람", strengths: ["분석적이고 논리적이다", "독창적으로 생각한다", "새로운 정보에 열려 있다"], watch: ["행동하기 전에 생각이 너무 길다", "현실적인 세부 사항을 놓친다"] },
  ESTP: { emoji: "⚡", name: "대담한 행동파", line: "일단 움직이고 보는데, 이상하게 다 잘 풀리는 사람", strengths: ["에너지가 넘치고 행동이 빠르다", "상황을 실시간으로 읽는다", "재미있고 설득력 있고 적응을 잘한다"], watch: ["긴 회의를 못 참는다", "대비책 없이 위험을 감수한다"] },
  ESFP: { emoji: "🎉", name: "분위기 메이커", line: "즉흥적이고 따뜻해서 모든 순간을 더 즐겁게 만드는 사람", strengths: ["모임에 활기와 즐거움을 준다", "현실적으로 잘 돕고 베푼다", "지금 이 순간에 충실하다"], watch: ["미리 계획하는 걸 싫어한다", "무겁고 진지한 이야기는 피하는 편이다"] },
  ENFP: { emoji: "✨", name: "아이디어 스파크", line: "열정적이고 창의적이며 누구와도 금방 친해지는 사람", strengths: ["아이디어와 가능성이 넘친다", "사람들에게 힘과 영감을 준다", "따뜻하고 사람에게 관심이 많다"], watch: ["시작한 일보다 벌인 일이 많다", "관심이 여러 곳으로 흩어진다"] },
  ENTP: { emoji: "🗯️", name: "재치 있는 도전자", line: "머리가 빠르고, 어느 편에서든 토론을 즐기는 사람", strengths: ["독창적인 문제 해결사", "재치 있고 질문이 날카롭다", "변화를 편하게 받아들인다"], watch: ["재미로 반박하다가 상대를 지치게 한다", "마무리 단계에서 흥미를 잃는다"] },
  ESTJ: { emoji: "📊", name: "타고난 조직가", line: "결단력 있고 체계적이며, 일을 확실히 끝내는 사람", strengths: ["사람과 계획을 잘 조직한다", "명확하고 직설적으로 소통한다", "책임감 있고 믿음직하다"], watch: ["새로운 방식에 유연하지 못할 수 있다", "지시하는 말투로 들릴 수 있다"] },
  ESFJ: { emoji: "🏡", name: "따뜻한 호스트", line: "다정하고 사교적이라 모임을 하나로 묶는 사람", strengths: ["사람들을 편하게 맞아 준다", "의리 있고 든든하다", "꼼꼼하고 잘 챙긴다"], watch: ["인정받아야 마음이 놓인다", "갈등을 마음에 오래 담아 둔다"] },
  ENFJ: { emoji: "🌟", name: "영감을 주는 멘토", line: "카리스마 있고 다정해서, 사람들의 장점을 끌어내는 사람", strengths: ["타고난 동기 부여자이자 리더", "다른 사람에게 필요한 걸 잘 안다", "따뜻하게 소통한다"], watch: ["남을 챙기느라 일을 너무 많이 맡는다", "정작 자기 자신은 뒷전이 된다"] },
  ENTJ: { emoji: "🚀", name: "비전 있는 리더", line: "야망 있고 전략적이며, 프로젝트를 이끌기 위해 태어난 사람", strengths: ["목표를 세우고 결과를 낸다", "자신감 있게 결정한다", "전략적이고 효율적으로 계획한다"], watch: ["느린 사람에게 조급해진다", "감정을 놓칠 때가 있다"] },
};
const ORDER = ["ISTJ", "ISFJ", "INFJ", "INTJ", "ISTP", "ISFP", "INFP", "INTP", "ESTP", "ESFP", "ENFP", "ENTP", "ESTJ", "ESFJ", "ENFJ", "ENTJ"];

const GIFTS: Record<Group, { item: string; reason: string }> = {
  NT: { item: "노트북 거치대", reason: "생각을 바로 실행으로 옮기는 책상을 만들어 줄 아이템" },
  NF: { item: "양장 다이어리", reason: "머릿속 아이디어와 감정을 차곡차곡 적어 둘 아이템" },
  SJ: { item: "볼펜 선물세트", reason: "계획과 할 일을 깔끔하게 정리해 줄 아이템" },
  SP: { item: "블루투스 스피커", reason: "지금 이 순간을 더 신나게 만들어 줄 아이템" },
};
function groupOf(code: string): Group {
  if (code[1] === "N") return code[2] === "T" ? "NT" : "NF";
  return code[3] === "J" ? "SJ" : "SP";
}

const LOADING_MESSAGES = [
  "8가지 답변으로 에너지 방향 확인 중...",
  "인식·판단·생활 방식 점수 합산 중...",
  "당신의 MBTI 유형 리포트 완성!",
];

export default function MbtiTestPage() {
  const [step, setStep] = useState<Step>("intro");
  const [name, setName] = useState("");
  const [answers, setAnswers] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "mbti", "ko"); }
  }, []);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    setAnswers([]);
    { setStep("quiz"); quizEvent("test_start", "mbti", "ko"); }
  };

  const handleSelectOption = (score: number) => {
    const next = [...answers, score];
    setAnswers(next);
    if (next.length >= QUESTIONS.length) { setStep("loading"); quizEvent("test_complete", "mbti", "ko"); }
  };

  const totals = [0, 0, 0, 0];
  answers.forEach((v, i) => { if (QUESTIONS[i]) totals[QUESTIONS[i].axis] += v; });
  const code = totals.map((s, i) => (s > 0 ? AXES[i][0] : AXES[i][1])).join("");
  const info = TYPES[code];
  const bars = totals.map((s, i) => {
    const first = Math.round(50 + (s / MAX) * 50);
    const lead = s > 0 ? 0 : 1;
    return { axis: AXES[i], lead, pct: lead === 0 ? first : 100 - first };
  });
  const gift = GIFTS[groupOf(code)];

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `MBTI-${code}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "mbti", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "mbti", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/mbti`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const currentQ = answers.length;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold">
            <Brain className="w-3.5 h-3.5" />
            MBTI · 16가지 성격 유형
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            1분 MBTI 테스트 & 16유형 특징
          </h1>
          <p className="text-xs text-slate-400">
            질문 8개로 알아보는 내 MBTI 4글자와 강점·주의점
          </p>
        </header>

        {step === "intro" && (
          <form
            onSubmit={handleStart}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">이름 또는 닉네임</label>
              <input
                type="text"
                placeholder="예: 홍길동 (미입력 시 '당신')"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-violet-500"
              />
            </div>
            <p className="text-xs text-slate-400">생년월일 없이 질문 8개만 답하면 돼요. 내 MBTI를 모르거나 오랜만에 다시 확인하고 싶을 때 해 보세요.</p>
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-400 to-indigo-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-violet-900/30 transition cursor-pointer"
            >
              MBTI 질문 8개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && currentQ < QUESTIONS.length && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-violet-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-violet-400 to-indigo-400 h-full transition-all duration-300"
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
                  key={`${currentQ}-${idx}`}
                  onClick={() => handleSelectOption(opt.score)}
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-violet-500 hover:bg-violet-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
            {currentQ > 0 && (
              <button
                type="button"
                onClick={() => setAnswers(answers.slice(0, -1))}
                className="text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                ← 이전 질문
              </button>
            )}
          </section>
        )}

        {step === "loading" && (
          <AdLoading emoji="🧩" messages={LOADING_MESSAGES} onComplete={handleLoadingComplete} />
        )}

        {step === "result" && info && (
          <div className="space-y-6">
            <div
              ref={cardRef}
              style={{ background: "linear-gradient(160deg, #4c1d95 0%, #0f172a 75%)" }}
              className="rounded-3xl p-6 border border-white/15 shadow-2xl space-y-5 text-center"
            >
              <div className="flex justify-between items-center text-xs text-white/70">
                <span>사주×심리.zip</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold text-white">
                  1분 MBTI · 16유형
                </span>
              </div>

              <div className="text-5xl py-1">{info.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-violet-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 MBTI
                </p>
                <p className="text-4xl font-black text-white tracking-widest">{code}</p>
                <h2 className="text-xl font-black text-white break-keep">{info.name}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{info.line}&rdquo;</p>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-3 border-t border-white/10">
                {bars.map((b) => (
                  <div key={b.axis[0]} className="p-2.5 rounded-2xl bg-black/25 flex flex-col justify-center">
                    <p className="text-[11px] text-white/60">{b.axis[b.lead]} · {b.axis[b.lead + 2]}</p>
                    <p className="font-black text-amber-300 text-lg">{b.pct}%</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-violet-400 hover:bg-violet-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <Brain className="w-4 h-4" /> 나의 4가지 선호
                </p>
                <ul className="space-y-1 text-xs">
                  {bars.map((b) => (
                    <li key={b.axis[0]}>
                      <b className="text-white">{b.axis[b.lead]}</b> · {b.axis[b.lead + 2]} {b.pct}% (vs {b.axis[1 - b.lead + 2]} {100 - b.pct}%)
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-violet-950/35 border border-violet-800/40 space-y-1">
                  <p className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> 강점
                  </p>
                  <ul className="list-disc pl-4 text-sm text-white space-y-0.5">
                    {info.strengths.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">⚠️ 주의할 점</p>
                  <ul className="list-disc pl-4 text-sm text-white space-y-0.5">
                    {info.watch.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 space-y-2">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 16유형 한눈에 보기
                </p>
                <ul className="space-y-1.5 text-xs">
                  {ORDER.map((c) => (
                    <li key={c} className={c === code ? "text-white font-bold" : ""}>
                      {TYPES[c].emoji} <b className="text-white">{c}</b> · {TYPES[c].name}: {TYPES[c].line}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 간단한 비공식 테스트로, 공식 MBTI® 검사가 아니에요. MBTI®와 Myers-Briggs®는 The Myers &amp; Briggs Foundation의 등록상표이며, 이 사이트와 관련이 없어요.
              </p>
            </section>

            <button
              onClick={() => { setAnswers([]); setStep("intro"); }}
              className="w-full py-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              다시 테스트하기
            </button>

            <TestFooter
              currentPath="/mbti"
              giftTitle={`${code} 추천템: ${gift.item}`}
              giftReason={gift.reason}
              coupangKeyword={gift.item}
            />
          </div>
        )}
      </div>
    </main>
  );
}

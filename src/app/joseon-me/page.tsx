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
  ScrollText,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";
import { AXES, AXIS_INFO, Axis, FIGURES } from "./figures";

type Step = "input" | "quiz" | "result";
type Scores = Record<Axis, number>;

interface Question {
  q: string;
  options: { text: string; add: Partial<Scores> }[];
}

const QUESTIONS: Question[] = [
  {
    q: "눈을 떠 보니 조선시대 한양 한복판! 제일 먼저 하는 일은?",
    options: [
      { text: "사람들을 모아 살아남을 방법부터 정한다", add: { lead: 2, rule: 1 } },
      { text: "장터를 돌며 현대 지식으로 팔 만한 걸 궁리한다", add: { create: 2, adv: 1 } },
      { text: "주막에 앉아 사람 구경하며 분위기부터 읽는다", add: { heart: 2, care: 1 } },
      { text: "궁궐이든 산이든 일단 가 보고 싶은 곳으로 간다", add: { adv: 2, lead: 1 } },
    ],
  },
  {
    q: "팀 프로젝트에서 나는 주로?",
    options: [
      { text: "역할 나누고 마감 정하는 팀장", add: { lead: 2, rule: 1 } },
      { text: "아이디어를 마구 던지는 기획 담당", add: { create: 2, heart: 1 } },
      { text: "빠진 사람 챙기고 분위기 살리는 담당", add: { care: 2, heart: 1 } },
      { text: "자료를 꼼꼼히 검토하는 팩트 체크 담당", add: { rule: 2, create: 1 } },
    ],
  },
  {
    q: "친구가 억울한 일을 당했다면?",
    options: [
      { text: "당장 같이 찾아가서 따진다", add: { adv: 2, lead: 1 } },
      { text: "증거부터 모아서 차근차근 바로잡는다", add: { rule: 2, lead: 1 } },
      { text: "맛있는 걸 사 주며 이야기를 끝까지 들어 준다", add: { care: 2, heart: 1 } },
      { text: "이 일을 글이나 그림으로 남겨 널리 알린다", add: { heart: 2, create: 1 } },
    ],
  },
  {
    q: "주말에 제일 끌리는 건?",
    options: [
      { text: "혼자 뭔가 만들고 고치는 DIY", add: { create: 2, rule: 1 } },
      { text: "전시회나 공연 보며 감성 충전", add: { heart: 2, create: 1 } },
      { text: "가 본 적 없는 동네로 즉흥 여행", add: { adv: 2, heart: 1 } },
      { text: "친구들을 모아 모임 주최", add: { lead: 2, care: 1 } },
    ],
  },
  {
    q: "규칙이 이상하다 싶을 때 나는?",
    options: [
      { text: "규칙은 규칙, 일단 지키고 나중에 건의한다", add: { rule: 2, care: 1 } },
      { text: "더 나은 규칙을 직접 만들어 제안한다", add: { create: 2, lead: 1 } },
      { text: "필요하면 과감히 깨고 책임진다", add: { adv: 2, lead: 1 } },
      { text: "다들 불편해하는지부터 살핀다", add: { care: 2, heart: 1 } },
    ],
  },
  {
    q: "가장 듣고 싶은 칭찬은?",
    options: [
      { text: "“너 없으면 이 팀 안 돌아가”", add: { lead: 2, care: 1 } },
      { text: "“어떻게 이런 생각을 했어?”", add: { create: 2, adv: 1 } },
      { text: "“네 덕분에 마음이 편해졌어”", add: { care: 2, heart: 1 } },
      { text: "“역시 너는 한결같다”", add: { rule: 2, lead: 1 } },
    ],
  },
  {
    q: "타고 있던 배가 가라앉기 직전이라면?",
    options: [
      { text: "침착하게 지휘하며 순서대로 탈출시킨다", add: { lead: 2, rule: 1 } },
      { text: "주변 물건으로 즉석 구명 장비를 만든다", add: { create: 2, adv: 1 } },
      { text: "겁먹은 사람의 손부터 잡아 준다", add: { care: 2, heart: 1 } },
      { text: "제일 먼저 뛰어들어 사람들을 끌어낸다", add: { adv: 2, care: 1 } },
    ],
  },
  {
    q: "지금 내 책상 상태는?",
    options: [
      { text: "물건마다 제자리, 깔끔 그 자체", add: { rule: 2, lead: 1 } },
      { text: "하던 작업들로 가득한 연구소", add: { create: 2, rule: 1 } },
      { text: "좋아하는 사진과 굿즈로 꾸민 감성 공간", add: { heart: 2, create: 1 } },
      { text: "언제든 짐 싸서 떠날 수 있는 미니멀", add: { adv: 2, rule: 1 } },
    ],
  },
  {
    q: "갑자기 1억이 생긴다면?",
    options: [
      { text: "사업 밑천으로 크게 키운다", add: { lead: 2, adv: 1 } },
      { text: "힘든 가족과 이웃부터 돕는다", add: { care: 2, rule: 1 } },
      { text: "계획을 세워 저축하고 공부에 투자한다", add: { rule: 2, create: 1 } },
      { text: "세계 여행과 예술 경험에 아낌없이 쓴다", add: { heart: 2, adv: 1 } },
    ],
  },
  {
    q: "역사책에 내 이름이 한 줄 남는다면?",
    options: [
      { text: "사람들을 이끌고 지켜 낸 사람", add: { lead: 2, care: 1 } },
      { text: "세상에 없던 것을 만든 사람", add: { create: 2, adv: 1 } },
      { text: "사람들의 마음을 울린 사람", add: { heart: 2, care: 1 } },
      { text: "끝까지 신념을 지킨 사람", add: { rule: 2, adv: 1 } },
    ],
  },
];

// 일간 오행이 더해 주는 성향 (명리의 오행 상징을 테스트 축에 빗댄 재미 풀이)
const ELEMENT_BONUS: Record<string, { axis: Axis; label: string; note: string }> = {
  목: { axis: "create", label: "목(木) 일간", note: "뻗어 나가는 나무의 기운을 '창의'에 빗대 창의 점수에 2점을 더했어요." },
  화: { axis: "heart", label: "화(火) 일간", note: "타오르는 불의 기운을 '감성'에 빗대 감성 점수에 2점을 더했어요." },
  토: { axis: "care", label: "토(土) 일간", note: "모든 것을 품는 흙의 기운을 '배려'에 빗대 배려 점수에 2점을 더했어요." },
  금: { axis: "rule", label: "금(金) 일간", note: "단단하게 가르는 쇠의 기운을 '원칙'에 빗대 원칙 점수에 2점을 더했어요." },
  수: { axis: "adv", label: "수(水) 일간", note: "어디로든 흐르는 물의 기운을 '모험'에 빗대 모험 점수에 2점을 더했어요." },
};
const YANG_STEMS = ["갑", "병", "무", "경", "임"];

const EMPTY_SCORES: Scores = { lead: 0, create: 0, heart: 0, rule: 0, adv: 0, care: 0 };

function centered(v: number[]) {
  const mean = v.reduce((a, b) => a + b, 0) / v.length;
  const c = v.map((x) => x - mean);
  const norm = Math.sqrt(c.reduce((a, b) => a + b * b, 0)) || 1;
  return c.map((x) => x / norm);
}

// 받침 유무에 따라 은/는 선택
function eunNeun(word: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  if (code < 0 || code > 11171) return word + "은(는)";
  return word + (code % 28 ? "은" : "는");
}

function topAxis(vec: number[]): Axis {
  let best = 0;
  vec.forEach((x, i) => {
    if (x > vec[best]) best = i;
  });
  return AXES[best];
}

export default function JoseonMePage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Scores>(EMPTY_SCORES);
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
    { setStep("quiz"); quizEvent("test_start", "joseon-me", "ko"); }
  };

  const handleSelectOption = (add: Partial<Scores>) => {
    const next = { ...scores };
    (Object.keys(add) as Axis[]).forEach((k) => {
      next[k] += add[k] ?? 0;
    });
    setScores(next);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      quizEvent("test_complete", "joseon-me", "ko");
      setStep("result");
      quizEvent("result_view", "joseon-me", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `조선위인-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "joseon-me", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "joseon-me", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/joseon-me`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // 사주 보너스: 일간 오행 +2, 양간이면 리더십 +1 / 음간이면 배려 +1
  const bonus = saju ? ELEMENT_BONUS[saju.element] : undefined;
  const isYang = saju ? YANG_STEMS.includes(saju.cheongan) : false;
  const finalScores: Scores = { ...scores };
  if (bonus) finalScores[bonus.axis] += 2;
  if (saju) finalScores[isYang ? "lead" : "care"] += 1;

  const userVec = centered(AXES.map((a) => finalScores[a]));
  const ranked = FIGURES.map((f) => {
    const fv = centered(f.vec);
    const sim = fv.reduce((acc, x, i) => acc + x * userVec[i], 0);
    return { figure: f, sim };
  }).sort((a, b) => b.sim - a.sim);

  const top = ranked[0];
  const figure = top.figure;
  const sync = Math.min(99, Math.max(60, Math.round(60 + 39 * Math.max(0, top.sim))));
  const figureAxis = topAxis(figure.vec);
  const myAxis = topAxis(AXES.map((a) => finalScores[a]));
  const groupInfo = AXIS_INFO[figureAxis];
  const sameEnergy = bonus
    ? FIGURES.filter((f) => topAxis(f.vec) === bonus.axis && f.name !== figure.name).slice(0, 3)
    : [];

  const metrics = [
    { label: "위인 싱크로율", value: `${sync}%`, sub: `${figure.era} · ${figure.name}`, color: "text-red-300", isText: false },
    { label: "나의 최강 성향", value: AXIS_INFO[myAxis].label, sub: "10문항 + 사주 합산", color: "text-amber-300", isText: true },
    { label: "사주 오행 보너스", value: bonus ? `${saju?.element} → ${AXIS_INFO[bonus.axis].label} +2` : "-", sub: "", color: "text-rose-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-semibold">
            <ScrollText className="w-3.5 h-3.5" />
            사주 × 10문항 · 위인 50명
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            조선시대에 태어났다면? 나랑 닮은 조선 위인 찾기
          </h1>
          <p className="text-xs text-slate-400 break-keep">
            세종대왕부터 황진이까지, 삼국~조선의 위인 50명 중 나와 가장 닮은 사람은 누구일까?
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
                        ? "bg-red-500 border-red-400 text-white"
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-red-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-base shadow-lg shadow-red-900/30 transition cursor-pointer"
            >
              조선 위인 질문 10개 시작하기 →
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
                  className="bg-gradient-to-r from-red-500 to-amber-400 h-full transition-all duration-300"
                  style={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-lg font-bold text-white leading-snug break-keep">
              Q{currentQ + 1}. {QUESTIONS[currentQ].q}
            </h2>

            <div className="space-y-2.5">
              {QUESTIONS[currentQ].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.add)}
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
                background: "linear-gradient(160deg, #7f1d1d 0%, #0f172a 75%)",
              }}
              className="rounded-3xl p-6 border border-white/15 shadow-2xl space-y-5 text-center"
            >
              <div className="flex justify-between items-center text-xs text-white/70">
                <span>사주×심리.zip</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold text-white">
                  {saju.ilju} 일주 · 조선 위인
                </span>
              </div>

              <div className="text-5xl py-1">{figure.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-red-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}과 닮은 위인은
                </p>
                <h2 className="text-3xl font-black text-white break-keep">{figure.name}</h2>
                <p className="text-sm font-bold text-amber-200 break-keep">{figure.title}</p>
                <p className="text-xs text-white/85 pt-1 break-keep">&ldquo;{figure.oneLiner}&rdquo;</p>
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

              <p className="text-[11px] text-white/70 break-keep">
                닮은 위인 2위 {ranked[1].figure.name} · 3위 {ranked[2].figure.name}
              </p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-red-500 hover:bg-red-400 text-white text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="joseon-me" category="조선시대 나랑 닮은 위인 찾기" branch={saju.jiji}
              title={figure.name+" · "+figure.title} body={figure.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-red-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> {figure.name}형 성향 분석
                </p>
                <p>{figure.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300">📜 실제 {eunNeun(figure.name)}?</p>
                <p className="text-xs text-slate-300">{figure.fact}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 사주 판독 ({saju.ilju} 일주 · {bonus?.label})
                </p>
                <p className="text-xs text-slate-400">{bonus?.note}</p>
                <p className="text-xs text-slate-400">
                  {isYang
                    ? `일간 ${eunNeun(saju.cheongan)} 양(陽)의 천간이라 앞장서는 기운으로 보고 리더십에 1점을 더했어요.`
                    : `일간 ${eunNeun(saju.cheongan)} 음(陰)의 천간이라 안으로 품는 기운으로 보고 배려에 1점을 더했어요.`}
                </p>
                {sameEnergy.length > 0 && (
                  <p className="text-xs text-slate-300 pt-1">
                    {`🔥 같은 '${AXIS_INFO[bonus!.axis].label}' 기운이 강한 위인: ${sameEnergy.map((f) => f.name).join(", ")}`}
                  </p>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-red-950/35 border border-red-800/40 space-y-1">
                <p className="text-xs font-bold text-red-300">🏷️ 위인 성향군</p>
                <p className="text-sm font-bold text-white">{groupInfo.group}</p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-800/40 space-y-1.5">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 닮은 위인 TOP 3
                </p>
                <ol className="space-y-1">
                  {ranked.slice(0, 3).map((r, i) => (
                    <li key={r.figure.name} className="text-sm">
                      {i + 1}. {r.figure.emoji} {r.figure.name} <span className="text-slate-400">· {r.figure.title}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <p className="text-[11px] text-slate-500 text-center break-keep">
                ※ 재미로 보는 테스트예요. 위인별 성향은 역사적 평가가 아니라 테스트용 해석이고, 인물의 실제 사주와는 관계없어요. &lsquo;실제 인물&rsquo; 소개에는 널리 알려진 사실만 담았어요.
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
              currentPath="/joseon-me"
              giftTitle={`${figure.name}형 추천템: ${groupInfo.giftItem}`}
              giftReason={groupInfo.giftReason}
              coupangKeyword={groupInfo.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

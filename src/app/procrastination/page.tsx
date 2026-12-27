"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  AlarmClock,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Check,
  Flame,
  AlertCircle,
  Rocket,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ProcrastinationKey = "deadline" | "perfection" | "planner" | "godsaeng";
type Step = "input" | "quiz" | "result";

interface ProcrastinationProfile {
  key: ProcrastinationKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  godsaengBase: number;
  threeDayBase: number;
  clutchBase: number;
  story: string;
  realReason: string;
  killerHabit: string;
  cheatKey: string;
  giftItem: string;
  giftReason: string;
}

const PROCRASTINATION_PROFILES: Record<ProcrastinationKey, ProcrastinationProfile> = {
  deadline: {
    key: "deadline",
    emoji: "🔥",
    title: "마감 3시간 전 각성하는 벼락치기 천재",
    oneLiner: "평소엔 침대랑 물아일체인데 발등에 불 떨어지면 갑자기 아이언맨 됨",
    colorFrom: "#be123c",
    godsaengBase: 54,
    threeDayBase: 86,
    clutchBase: 94,
    story:
      "시간이 넉넉할 땐 뇌가 절전 모드에 들어가 도무지 시동이 걸리지 않습니다. 하지만 데드라인이 코앞에 닥쳐 아드레날린이 터지는 순간, 남들 3일 걸릴 일을 3시간 만에 퀄리티 있게 끝내버리는 기적의 클러치 능력을 가졌습니다.",
    realReason: "게을러서가 아니라, 뇌가 '적당한 긴장감과 보상'이 없으면 도파민을 안 뿜는 구조",
    killerHabit: "할 일 1분만 미루려다 숏폼·유튜브 알고리즘에 2시간 증발",
    cheatKey:
      "거창한 장기 계획은 무조건 실패합니다. '지금 당장 15분 타이머 켜고 1단계만 끝내기'처럼 가짜 마감을 잘게 쪼개면 매일 각성 모드를 쓸 수 있습니다.",
    giftItem: "비주얼 타임타이머 시계",
    giftReason: "남은 시간을 눈으로 보여줘 벼락치기 각성 스위치를 즉시 켜주는 갓생템",
  },
  perfection: {
    key: "perfection",
    emoji: "🧩",
    title: "완벽하게 하려다 시작을 못 하는 고민형 미루기",
    oneLiner: "머릿속에선 이미 대작 완성했는데 막상 1페이지도 안 열려 있음",
    colorFrom: "#4c1d95",
    godsaengBase: 67,
    threeDayBase: 72,
    clutchBase: 82,
    story:
      "기준치가 워낙 높고 잘 해내고 싶은 욕심이 커서 '대충 시작할 바엔 준비 완벽할 때 하자'며 계속 자료 조사만 하다가 타이밍을 놓칩니다. 겉으론 미루는 것처럼 보여도 사실 속으로는 누구보다 치열하게 고민하는 완벽주의자입니다.",
    realReason: "실패하거나 어설픈 결과물을 마주하기 싫은 무의식적 방어기제",
    killerHabit: "실행은 안 하고 노션 템플릿 꾸미기·장비 검색·강의 결제만 반복",
    cheatKey:
      "'60점짜리 쓰레기 초안 만들기'를 목표로 잡으세요. 일단 손대서 10%만 굴러가기 시작하면 완벽주의 엔진이 알아서 100점까지 밀어줍니다.",
    giftItem: "미니멀 탁상 화이트보드",
    giftReason: "머릿속 복잡한 완벽주의를 딱 3줄 액션으로 단순화해 주는 데스크템",
  },
  planner: {
    key: "planner",
    emoji: "📝",
    title: "계획 세우다 에너지 다 쓰는 새벽 갓생러",
    oneLiner: "새벽 2시엔 우주 정복도 가능할 것 같다가 아침 8시 알람에 즉시 타협",
    colorFrom: "#1e3a8a",
    godsaengBase: 61,
    threeDayBase: 91,
    clutchBase: 71,
    story:
      "의욕과 상상력은 상위 1%입니다. 다이어리 사고, 루틴 앱 깔고, 시간표 짤 때 이미 갓생을 다 산 것 같은 도파민을 느껴버립니다. 정작 다음 날 현실이 시작되면 첫 번째 계획이 어긋난 순간 '에라, 내일부터 다시!'를 외치곤 합니다.",
    realReason: "계획을 세우는 행위 자체에서 이미 성취감 도파민을 선불로 다 써버림",
    killerHabit: "하루에 할 일 10개 적어놓고 1개 밀리면 그날 하루 전체를 포기함",
    cheatKey:
      "하루 목표를 딱 1개, '절대 실패 못 할 수준(예: 책 2쪽 읽기, 팔굽혀펴기 5개)'으로 낮추세요. 연속 달성 기록이 쌓이면 미친 듯이 탄력이 붙습니다.",
    giftItem: "만년 데일리 플래너 & 형광펜 세트",
    giftReason: "작심삼일을 작심30일로 바꿔주는 직관적인 습관 트래커 아이템",
  },
  godsaeng: {
    key: "godsaeng",
    emoji: "⚡",
    title: "숨 쉬듯 루틴 굴리는 강철 멘탈 갓생머신",
    oneLiner: "남들 '내일부터 해야지' 할 때 이미 운동·공부·출근 준비까지 끝냄",
    colorFrom: "#065f46",
    godsaengBase: 92,
    threeDayBase: 19,
    clutchBase: 88,
    story:
      "해야 할 일이 눈앞에 쌓여 있는 꼴을 못 견딥니다. 귀찮아도 일단 몸부터 움직여서 해치우고 나야 마음이 편해지는 타고난 실행력 끝판왕입니다. 주변 친구들이 '너는 대체 하루가 48시간이냐'며 경외감을 느끼는 타입입니다.",
    realReason: "미뤘을 때 오는 찝찝함보다 지금 당장 끝냈을 때의 쾌감을 더 크게 느낌",
    killerHabit: "쉴 때도 '나 뭐라도 생산적인 거 해야 하는데' 하며 죄책감 느낌",
    cheatKey:
      "이미 실행력은 최상위권입니다. 이제는 '완벽하게 쉬는 시간'도 하나의 갓생 일정으로 캘린더에 박아두어야 번아웃 없이 끝까지 이깁니다.",
    giftItem: "프리미엄 마사지건 & 폼롤러",
    giftReason: "쉼 없이 달리는 갓생머신의 몸과 멘탈을 빠르게 리커버리해 주는 아이템",
  },
};

const ELEMENT_PROCRASTINATION_DNA: Record<ElementKey, { label: string; note: string }> = {
  wood: {
    label: "목(木) 시작 폭발·마무리 주의형",
    note: "사주상 '목(木)' 기운이 강해 새로운 일 벌리는 추진력은 최고지만, 중반부에 흥미가 떨어지면 다른 새 일로 도망가는 패턴을 조심해야 합니다.",
  },
  fire: {
    label: "화(火) 단기 몰입·열정 폭주형",
    note: "사주상 '화(火)' 기운이 강해 한 번 불붙으면 누구도 못 말릴 속도로 해치웁니다. 대신 감정이 식으면 손도 안 대니 짧고 굵은 스프린트 방식이 딱 맞습니다.",
  },
  earth: {
    label: "토(土) 슬로우 스타터·뒷심형",
    note: "사주상 '토(土)' 기운이 묵직해 처음 시동 거는 데 시간이 제일 오래 걸립니다. 하지만 한 번 궤도에 올라타면 남들 다 포기할 때 끝까지 밀고 가는 최강의 뒷심을 발휘합니다.",
  },
  metal: {
    label: "금(金) 효율 집착·시스템형",
    note: "사주상 '금(金)' 기운이 선명해 '이걸 왜 해야 하지?' 납득이 안 되면 절대 안 움직입니다. 반대로 명확한 보상과 룰이 세팅되면 기계처럼 정확하게 해냅니다.",
  },
  water: {
    label: "수(水) 영감 대기·유연형",
    note: "사주상 '수(水)' 기운이 깊어 컨디션과 영감이 맞을 때 천재적인 효율이 나옵니다. 억지로 책상에 묶어두기보다 환경(카페·산책)을 바꿀 때 실행력이 확 살아납니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: ProcrastinationKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "일주일 뒤가 마감인 중요한 과제나 업무를 받았다. 나의 실제 행동 패턴은?",
    options: [
      { text: "6일 내내 '아 해야 되는데...' 생각만 하다가 전날 밤 새벽에 미친 속도로 끝낸다", target: "deadline" },
      { text: "어떻게 완벽하게 만들지 레퍼런스 찾고 구상만 하다가 시작이 계속 늦어진다", target: "perfection" },
      { text: "1일차~7일차 완벽한 계획표부터 짰는데 2일차부터 이미 밀리기 시작한다", target: "planner" },
      { text: "미뤄두면 찝찝해서 못 참음! 받은 날 바로 초안 절반 이상 끝내놓는다", target: "godsaeng" },
    ],
  },
  {
    q: "새해나 월요일마다 다짐하는 '운동·공부·다이어트' 루틴의 평균 수명은?",
    options: [
      { text: "딱 3일! 장비 사고 앱 깔 때가 제일 행복했다", target: "planner" },
      { text: "시작하려면 헬스장·운동복·식단까지 완벽히 세팅돼야 해서 아직 준비 중이다", target: "perfection" },
      { text: "중요한 약속이나 여행 D-14가 잡혀야 비로소 초인적인 의지가 발동한다", target: "deadline" },
      { text: "일단 시작하면 주 3~4회 이상 최소 몇 달은 꾸준히 루틴으로 굴린다", target: "godsaeng" },
    ],
  },
  {
    q: "주말 아침, 눈을 떴을 때 침대에서 일어나는 나의 모습은?",
    options: [
      { text: "약속 시간 40분 전까지 침대와 한 몸이다가 초음속으로 씻고 나간다", target: "deadline" },
      { text: "어젯밤엔 '아침 8시 기상해서 갓생!' 다짐했지만 이미 정오가 지나 있다", target: "planner" },
      { text: "'오늘 뭐부터 해야 효율적이지?' 누워서 머릿속으로 동선 짜다가 1시간이 간다", target: "perfection" },
      { text: "알람 울리면 적당히 일어나서 이불 정리하고 planned 루틴을 시작한다", target: "godsaeng" },
    ],
  },
  {
    q: "하기 싫은 집안일(설거지·빨래 개기·방 청소)이 쌓였을 때 나는?",
    options: [
      { text: "손님 오기 1시간 전이나 더 이상 입을 옷이 없을 때 한 번에 몰아서 끝낸다", target: "deadline" },
      { text: "할 거면 대청소로 완벽하게 각 잡아야 해서 '이번 주말에 날 잡자'며 미룬다", target: "perfection" },
      { text: "청소 유튜버 영상 보며 의욕만 불태우다 정작 내 방은 그대로다", target: "planner" },
      { text: "눈에 띄면 거슬려서 그날그날 바로 치워버려야 속이 편하다", target: "godsaeng" },
    ],
  },
  {
    q: "내가 일을 미루고 있을 때 머릿속에서 가장 자주 울리는 자기합리화 멘트는?",
    options: [
      { text: "'지금 30분만 더 쉬고 정각 딱 되면 시작하자!' (정각 지나면 다음 정각)", target: "planner" },
      { text: "'나중에 몰아서 집중하면 2시간이면 끝내. 아직 시간 많아~'", target: "deadline" },
      { text: "'자료 조금만 더 조사하고 확실해지면 그때 깔끔하게 시작해야지'", target: "perfection" },
      { text: "미루는 걸 별로 안 좋아해서 자기합리화할 시간에 그냥 해치운다", target: "godsaeng" },
    ],
  },
  {
    q: "그럼에도 불구하고 주변 사람들이 인정하는 나의 반전 장점은?",
    options: [
      { text: "막판 집중력과 임기응변만큼은 진짜 타고난 천재급", target: "deadline" },
      { text: "한 번 손대서 끝까지 만든 결과물은 퀄리티와 디테일이 미쳤다", target: "perfection" },
      { text: "아이디어와 기획력, 새로운 도전을 꿈꾸는 긍정 에너지가 넘친다", target: "planner" },
      { text: "말한 건 반드시 지키는 압도적인 성실함과 자기관리 능력", target: "godsaeng" },
    ],
  },
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

export default function ProcrastinationTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ProcrastinationKey, number>>({
    deadline: 0,
    perfection: 0,
    planner: 0,
    godsaeng: 0,
  });
  const [resultKey, setResultKey] = useState<ProcrastinationKey>("deadline");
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
    setScores({ deadline: 0, perfection: 0, planner: 0, godsaeng: 0 });
    { setStep("quiz"); quizEvent("test_start", "procrastination", "ko"); }
  };

  const handleSelectOption = (target: ProcrastinationKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as ProcrastinationKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      quizEvent("test_complete", "procrastination", "ko");
      setStep("result");
      quizEvent("result_view", "procrastination", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `갓생-미루기DNA-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "procrastination", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "procrastination", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/procrastination`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const elementDna = ELEMENT_PROCRASTINATION_DNA[elementKey];
  const profile = PROCRASTINATION_PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const godsaengScore = Math.min(99, profile.godsaengBase + seed);
  const threeDayScore = Math.min(99, profile.threeDayBase + ((seed * 2) % 7));
  const clutchScore = Math.min(99, profile.clutchBase + ((seed * 3) % 5));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <AlarmClock className="w-3.5 h-3.5" />
            사주 × 실행력 · 작심삼일 정밀 분석
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            갓생력 vs 미루기 DNA 테스트
          </h1>
          <p className="text-xs text-slate-400">
            내가 자꾸 일을 미루는 진짜 이유와 나만의 갓생 치트키는?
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
                        ? "bg-cyan-600 border-cyan-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 추진력 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-cyan-900/30 transition cursor-pointer"
            >
              갓생·미루기 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full transition-all duration-300"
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
                  {saju.ilju} 일주 · {elementDna.label}
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-cyan-200 font-semibold">
                  {name.trim() || "당신"}님의 갓생·미루기 유형
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">현재 갓생력</p>
                  <p className="text-lg font-black text-emerald-300">{godsaengScore}점</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">작심삼일 확률</p>
                  <p className="text-lg font-black text-rose-300">{threeDayScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">막판 각성력</p>
                  <p className="text-lg font-black text-amber-300">{clutchScore}%</p>
                </div>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구랑 비교하기"}
              </button>
            </div>
            <StoryCard quiz="procrastination" category="갓생력 vs 미루기 DNA" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["갓생력",godsaengScore+"%"],["작심삼일",threeDayScore+"%"],["막판각성",clutchScore+"%"]]} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 실행력 &amp; 미루기 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 사주 추진력 DNA ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> 내가 일을 미루는 진짜 심리적 이유
                  </p>
                  <p className="text-sm font-bold text-white">{profile.realReason}</p>
                  <p className="text-xs text-rose-200/80 pt-0.5">시간 도둑 습관: {profile.killerHabit}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Rocket className="w-4 h-4" /> 나한테만 통하는 갓생 치트키
                </p>
                <p>{profile.cheatKey}</p>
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
              signal={{ element: saju.element }}
              currentPath="/procrastination"
              giftTitle={`갓생 스위치 켜주는 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
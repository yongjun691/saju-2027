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
  Heart,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ResultKey = "partner" | "sweet" | "space" | "manager";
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
  "partner": {
    "key": "partner",
    "emoji": "🤝",
    "title": "공동명의 동업자형",
    "oneLiner": "사랑도 가계부도 회의로 정하는 생활 파트너",
    "colorFrom": "#881337",
    "metric1Base": 84,
    "metric1Sub": "합의하면 무적",
    "typeText": "가계부 항목 분류",
    "story": "연애할 땐 설렘, 결혼하면 '팀워크'가 1순위인 타입입니다. 생활비부터 집안일 분담까지 둘이 머리를 맞대고 정해야 마음이 편하죠. 낭만이 부족해 보일 수 있지만, 이런 부부일수록 큰 결정 앞에서 흔들리지 않습니다.",
    "pointTitle": "✨ 결혼 케미가 빛나는 순간",
    "point": "둘이 세운 저축 목표를 예정보다 빨리 달성했을 때",
    "warningTitle": "⚠️ 결혼 케미가 꼬이는 순간",
    "warning": "배우자의 깜짝 선물에 '이거 얼마야?'부터 물어봤을 때",
    "advice": "합리적인 팀워크는 이미 최고 수준입니다. 한 달에 한 번은 가계부를 덮고 '계획 없는 데이트'를 해 보세요. 계산 없는 하루가 팀워크를 더 단단하게 만듭니다.",
    "giftItem": "가계부용 양장 다이어리",
    "giftReason": "둘이 함께 쓰는 가계부로 팀워크를 기록할 동업자 아이템"
  },
  "sweet": {
    "key": "sweet",
    "emoji": "💞",
    "title": "평생 신혼 애교형",
    "oneLiner": "10년이 지나도 출근길 포옹은 필수",
    "colorFrom": "#9f1239",
    "metric1Base": 92,
    "metric1Sub": "설렘 온도 유지 담당",
    "typeText": "답장이 늦은 이유",
    "story": "결혼해도 연애 세포가 퇴근하지 않는 타입입니다. 출근길 포옹, 퇴근길 '오늘 어땠어?'는 기본이고 기념일은 절대 그냥 넘기지 않죠. 주변에서 '아직도 신혼이냐'는 말을 듣는 게 오히려 칭찬처럼 느껴집니다.",
    "pointTitle": "✨ 결혼 케미가 빛나는 순간",
    "point": "결혼 10년 차에도 손잡고 산책하다 '신혼이세요?'라는 말을 들을 때",
    "warningTitle": "⚠️ 결혼 케미가 꼬이는 순간",
    "warning": "바쁜 배우자의 짧은 답장에 서운함이 쌓여 갈 때",
    "advice": "사랑을 표현하는 능력은 타고났습니다. 다만 상대의 표현 방식이 나와 다를 수 있다는 걸 기억하세요. 말 대신 행동으로 표현하는 사랑도 알아봐 주면 케미가 더 오래갑니다.",
    "giftItem": "커플 머그컵 세트",
    "giftReason": "아침마다 같은 컵으로 커피를 마실 평생 신혼 아이템"
  },
  "space": {
    "key": "space",
    "emoji": "🛋️",
    "title": "따로 또 같이 룸메형",
    "oneLiner": "사랑하지만 각자의 방과 취미는 지켜야 하는 타입",
    "colorFrom": "#4c0519",
    "metric1Base": 74,
    "metric1Sub": "적당한 거리가 곧 사랑",
    "typeText": "주말 각자 시간 배분",
    "story": "사랑하는 것과 24시간 붙어 있는 것은 다르다고 생각하는 타입입니다. 함께하는 시간도 소중하지만, 각자의 방과 취미, 혼자만의 시간이 있어야 다시 반갑게 마주할 수 있죠. 겉으론 쿨해 보여도 서로의 세계를 존중하는 성숙한 부부형입니다.",
    "pointTitle": "✨ 결혼 케미가 빛나는 순간",
    "point": "각자 취미 생활을 마치고 돌아와 오늘 있었던 일을 신나게 나눌 때",
    "warningTitle": "⚠️ 결혼 케미가 꼬이는 순간",
    "warning": "혼자 있고 싶다는 말이 '나랑 있기 싫다'로 오해받을 때",
    "advice": "건강한 거리 두기는 이미 잘하고 있습니다. 혼자 시간을 가질 땐 '언제 다시 함께할지'를 먼저 말해 주세요. 그 한마디면 거리감이 아니라 여유로 느껴집니다.",
    "giftItem": "미니 무드등",
    "giftReason": "각자의 방에서도 아늑한 시간을 만들어 줄 룸메형 아이템"
  },
  "manager": {
    "key": "manager",
    "emoji": "🗂️",
    "title": "우리 집 총괄 매니저형",
    "oneLiner": "양가 경조사부터 분리수거까지 다 챙기는 실세",
    "colorFrom": "#be123c",
    "metric1Base": 88,
    "metric1Sub": "집안 일정 완전 장악",
    "typeText": "분리수거 당번 정하기",
    "story": "집안의 모든 일정이 머릿속에 들어 있는 타입입니다. 양가 생신, 관리비 납부일, 분리수거 요일까지 놓치는 법이 없죠. 배우자는 편하지만, 정작 본인은 늘 할 일이 산더미입니다.",
    "pointTitle": "✨ 결혼 케미가 빛나는 순간",
    "point": "내가 챙긴 일정 덕분에 양가 행사가 매끄럽게 끝났을 때",
    "warningTitle": "⚠️ 결혼 케미가 꼬이는 순간",
    "warning": "'그건 네가 알아서 해'가 습관이 된 배우자를 볼 때",
    "advice": "살림과 일정 관리 능력은 탁월합니다. 이제 집안일 목록을 둘로 나눠 '내 담당'과 '네 담당'을 정해 보세요. 혼자 다 하는 실세보다 같이 하는 실세가 오래갑니다.",
    "giftItem": "디퓨저 선물세트",
    "giftReason": "늘 바쁜 총괄 매니저의 집에 쉼표를 찍어 줄 아이템"
  }
};

type GroupKey = "wang" | "saeng" | "go";

interface BranchInfo {
  hanja: string;
  animal: string;
  group: GroupKey;
}

// 일지 12글자: 자오묘유 = 왕지(旺地), 인신사해 = 생지(生地), 진술축미 = 고지(庫地)
const BRANCHES: Record<string, BranchInfo> = {
  자: { hanja: "子", animal: "쥐", group: "wang" },
  축: { hanja: "丑", animal: "소", group: "go" },
  인: { hanja: "寅", animal: "호랑이", group: "saeng" },
  묘: { hanja: "卯", animal: "토끼", group: "wang" },
  진: { hanja: "辰", animal: "용", group: "go" },
  사: { hanja: "巳", animal: "뱀", group: "saeng" },
  오: { hanja: "午", animal: "말", group: "wang" },
  미: { hanja: "未", animal: "양", group: "go" },
  신: { hanja: "申", animal: "원숭이", group: "saeng" },
  유: { hanja: "酉", animal: "닭", group: "wang" },
  술: { hanja: "戌", animal: "개", group: "go" },
  해: { hanja: "亥", animal: "돼지", group: "saeng" },
};

interface GroupInfo {
  name: string;
  short: string;
  members: string;
  bonus: number;
  note: string;
}

const GROUPS: Record<GroupKey, GroupInfo> = {
  wang: {
    name: "왕지(旺地)",
    short: "왕지 · 존재감 케미",
    members: "자·오·묘·유",
    bonus: 2,
    note: "왕지는 계절의 한가운데에 놓인 글자라 기운이 뚜렷해요. 그래서 이 테스트에서는 서로에게 존재감이 확실한 '선명한 부부 케미'로 풀이해요.",
  },
  saeng: {
    name: "생지(生地)",
    short: "생지 · 새 출발 케미",
    members: "인·신·사·해",
    bonus: 1,
    note: "생지는 계절이 시작되는 글자라 움직임과 시작의 기운이 있어요. 그래서 함께 새로운 걸 벌이는 '활동파 부부 케미'로 풀이해요.",
  },
  go: {
    name: "고지(庫地)",
    short: "고지 · 차곡차곡 케미",
    members: "진·술·축·미",
    bonus: 3,
    note: "고지는 계절을 마무리하며 기운을 저장하는 창고 같은 글자예요. 그래서 시간이 갈수록 쌓여 가는 '적금형 부부 케미'로 풀이해요.",
  },
};

// 2027 정미년의 지지 미(未)와 일지의 관계: 오미합, 축미충
const YEAR_2027_NOTE: Record<string, string> = {
  오: "2027년 정미년의 미(未)와 일지 오(午)가 오미합(午未合)을 이뤄요. 재미로 보면 배우자 자리가 움직이는 해예요.",
  축: "2027년 정미년의 미(未)와 일지 축(丑)이 축미충(丑未沖)을 이뤄요. 재미로 보면 배우자 자리가 들썩이는 해라, 서운한 건 쌓아 두지 말고 그때그때 말하기!",
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "결혼 후 첫 월급날, 우리 집 풍경은?",
    "options": [
      {
        "text": "엑셀 가계부 열고 이번 달 예산 회의",
        "target": "partner"
      },
      {
        "text": "수고했다며 서로 작은 선물 교환",
        "target": "sweet"
      },
      {
        "text": "생활비만 합치고 나머지는 각자 알아서",
        "target": "space"
      },
      {
        "text": "관리비·보험료 자동이체부터 싹 정리",
        "target": "manager"
      }
    ]
  },
  {
    "q": "주말 아침, 배우자가 늦잠을 잔다면?",
    "options": [
      {
        "text": "각자 시간! 나는 혼자 카페 간다",
        "target": "space"
      },
      {
        "text": "아침 차려 두고 장보기·빨래까지 끝낸다",
        "target": "manager"
      },
      {
        "text": "옆에 붙어서 같이 더 잔다",
        "target": "sweet"
      },
      {
        "text": "일어나면 이번 주 할 일 같이 정하자고 메모 남김",
        "target": "partner"
      }
    ]
  },
  {
    "q": "첫 부부싸움이 났다. 나의 대처는?",
    "options": [
      {
        "text": "쟁점 정리해서 타협안 3개 제시",
        "target": "partner"
      },
      {
        "text": "애교로 먼저 풀고 본다",
        "target": "sweet"
      },
      {
        "text": "일단 각자 방에서 머리 식히기",
        "target": "space"
      },
      {
        "text": "싸우면서도 밥은 꼭 챙겨 먹인다",
        "target": "manager"
      }
    ]
  },
  {
    "q": "신혼집 인테리어, 내가 꼭 지키고 싶은 것은?",
    "options": [
      {
        "text": "둘이 붙어 앉는 큰 소파",
        "target": "sweet"
      },
      {
        "text": "나만의 작업실이나 취미방",
        "target": "space"
      },
      {
        "text": "수납장 넉넉한 정리된 집",
        "target": "manager"
      },
      {
        "text": "예산 안에서 반반 결정한 가구",
        "target": "partner"
      }
    ]
  },
  {
    "q": "양가 명절, 나의 포지션은?",
    "options": [
      {
        "text": "선물·용돈·일정까지 내가 다 챙긴다",
        "target": "manager"
      },
      {
        "text": "양가 방문 순서와 비용을 공평하게 나눈다",
        "target": "partner"
      },
      {
        "text": "배우자 옆에 딱 붙은 분위기 메이커",
        "target": "sweet"
      },
      {
        "text": "인사는 잘하고, 각자 쉬는 시간도 확보",
        "target": "space"
      }
    ]
  },
  {
    "q": "결혼 10년 차, 내가 꿈꾸는 우리 모습은?",
    "options": [
      {
        "text": "서로의 꿈을 응원하는 든든한 사이",
        "target": "space"
      },
      {
        "text": "아직도 손잡고 산책하는 커플",
        "target": "sweet"
      },
      {
        "text": "같이 모은 돈으로 내 집 마련 완료",
        "target": "partner"
      },
      {
        "text": "온 가족 일정이 내 손안에, 우리 집 컨트롤 타워",
        "target": "manager"
      }
    ]
  }
];

const EMPTY_SCORES: Record<ResultKey, number> = { partner: 0, sweet: 0, space: 0, manager: 0 };

export default function SpouseTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("partner");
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
    { setStep("quiz"); quizEvent("test_start", "spouse", "ko"); }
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
      quizEvent("test_complete", "spouse", "ko");
      setStep("result");
      quizEvent("result_view", "spouse", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `배우자자리-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "spouse", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "spouse", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/spouse`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const branch = saju ? BRANCHES[saju.jiji] : BRANCHES["자"];
  const group = GROUPS[branch.group];
  const year2027 = saju ? YEAR_2027_NOTE[saju.jiji] : undefined;
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + group.bonus + seed));
  const metrics = [
    { label: "신혼 케미 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-rose-300", isText: false },
    { label: "첫 부부싸움 주제", value: profile.typeText, sub: "", color: "text-amber-300", isText: true },
    { label: "배우자 자리", value: `${saju?.jiji ?? ""}(${branch.hanja}) · ${branch.animal}`, sub: group.short, color: "text-pink-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">
            <Heart className="w-3.5 h-3.5" />
            사주 × 일지 · 배우자 자리
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 배우자 자리 & 결혼 생활 케미 테스트
          </h1>
          <p className="text-xs text-slate-400">
            결혼하면 나는 어떤 배우자일까? 내 사주 속 배우자 자리와 첫 부부싸움 주제까지!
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
              <label className="text-sm font-medium text-slate-300">생년월일 (배우자 자리 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-rose-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-400 to-pink-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-rose-900/30 transition cursor-pointer"
            >
              결혼 생활 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-rose-400 to-pink-400 h-full transition-all duration-300"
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
                  {saju.ilju} 일주 · 배우자 자리
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-rose-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 결혼 생활 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-rose-400 hover:bg-rose-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="spouse" category="배우자 자리 & 결혼 생활 케미" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> 결혼 생활 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 배우자 자리 풀이 ({saju.ilju} 일주 · 일지 {saju.jiji}({branch.hanja}))
                </p>
                <p className="text-xs text-slate-400">
                  {`사주에서 태어난 날의 지지(일지)는 전통적으로 배우자 자리로 봐요. 내 일지 ${saju.jiji}(${branch.hanja}) → ${group.members} 그룹의 ${group.name}`}
                </p>
                <p className="text-xs text-slate-300 pt-1">{`💍 ${group.note}`}</p>
                {year2027 && <p className="text-xs text-amber-300 pt-1">{`📅 ${year2027}`}</p>}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-violet-950/35 border border-violet-800/40 space-y-1">
                  <p className="text-xs font-bold text-violet-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-pink-950/30 border border-pink-800/40 space-y-1.5">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 결혼 케미 올리는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 신혼 케미 지수는 재미로 본 점수이고, 배우자 자리 풀이는 일지의 전통 분류(왕지·생지·고지)에 빗댄 재미 풀이예요. 결혼과 궁합은 사주 하나로 정해지지 않아요.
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
              currentPath="/spouse"
              giftTitle={`결혼 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

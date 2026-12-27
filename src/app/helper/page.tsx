"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  Users,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Check,
  ShieldAlert,
  Compass,
  Star,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type HelperTypeKey = "mentor" | "cheer" | "catalyst" | "mirror";
type Step = "input" | "quiz" | "result";

interface HelperProfile {
  key: HelperTypeKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  helperLuckBase: number;
  eyeForPeopleBase: number;
  shieldBase: number;
  helperTrait: string;
  whereToMeet: string;
  vampireType: string;
  vampireSign: string;
  prescription: string;
  giftItem: string;
  giftReason: string;
}

const HELPER_PROFILES: Record<HelperTypeKey, HelperProfile> = {
  mentor: {
    key: "mentor",
    emoji: "🧭",
    title: "기회의 판을 깔아주는 현실 조력자",
    oneLiner: "2027년, 말보다 행동으로 내 밥그릇과 커리어를 키워줄 실전형 귀인!",
    colorFrom: "#065f46",
    helperLuckBase: 89,
    eyeForPeopleBase: 84,
    shieldBase: 78,
    helperTrait:
      "불필요한 감정 소모 없이 핵심 정보, 좋은 자리, 실질적인 기회를 툭 던져주는 능력자 타입입니다. 겉으론 조금 무뚝뚝해 보여도 뒤에서 당신 이름을 가장 먼저 추천해 줄 진짜 귀인입니다.",
    whereToMeet: "업무 협업, 스터디·모임, 또는 오랜만에 연락 온 실력파 지인",
    vampireType: "말만 번지르르하고 공은 가로채는 '빈 수레 허세형'",
    vampireSign: "구체적인 실행 없이 '나중에 크게 한 번 쏠게', '우리 같이 대박 내자'만 반복함",
    prescription:
      "2027년엔 '착해 보이는 사람'보다 '약속과 결과로 증명하는 사람' 옆에 붙으세요. 먼저 작은 도움이나 정보를 건네면 10배의 기회로 돌아옵니다.",
    giftItem: "고급 명함지갑 & 카드홀더",
    giftReason: "귀인과의 첫 만남에서 신뢰감을 높이고 좋은 인연운을 끌어당기는 아이템",
  },
  cheer: {
    key: "cheer",
    emoji: "☀️",
    title: "방전된 멘탈을 살려주는 햇살 치유자",
    oneLiner: "2027년, 조건 없이 내 편 들어주며 운의 흐름을 확 트여줄 귀인!",
    colorFrom: "#b45309",
    helperLuckBase: 87,
    eyeForPeopleBase: 76,
    shieldBase: 71,
    helperTrait:
      "내가 스스로를 의심하고 지쳐 있을 때 '넌 충분히 잘하고 있어'라며 웃음과 자신감을 되찾아 주는 사람입니다. 이 사람과 밥 한 끼만 먹어도 막혀 있던 일과 기분이 신기하게 풀립니다.",
    whereToMeet: "취미·운동 모임, 가벼운 소개 자리, 또는 편하게 수다 떠는 동네 지인",
    vampireType: "만나고 나면 이유 없이 기 빨리는 '은근한 깎아내림형'",
    vampireSign: "칭찬하는 척 '넌 그게 문제야', '다 너 잘되라고 하는 말이야'로 자존감을 갉아먹음",
    prescription:
      "당신은 주변 사람 기분에 영향을 많이 받습니다. 2027년엔 만나고 집에 돌아올 때 기분이 찝찝한 사람과 거리를 두는 것만으로도 운이 2배 좋아집니다.",
    giftItem: "따뜻한 시트러스 디퓨저",
    giftReason: "나쁜 기운을 환기하고 밝은 에너지와 좋은 인연을 불러들이는 공간 개운템",
  },
  catalyst: {
    key: "catalyst",
    emoji: "🚀",
    title: "잠든 야망을 깨우는 인맥·영감 촉매제",
    oneLiner: "2027년, 생각지도 못한 새 판과 돈맥으로 나를 끌어올려 줄 귀인!",
    colorFrom: "#6d28d9",
    helperLuckBase: 91,
    eyeForPeopleBase: 81,
    shieldBase: 74,
    helperTrait:
      "나와 전혀 다른 분야나 성향을 가졌지만, 대화 몇 마디로 머리에 전구가 켜지게 만드는 사람입니다. 2027년 정미년의 화(火) 기운과 맞물려 새로운 프로젝트나 수익 아이디어를 연결해 줄 확률이 높습니다.",
    whereToMeet: "새로운 커뮤니티, SNS·온라인 소통, 평소 안 가던 낯선 모임",
    vampireType: "새 시도마다 초 치는 '현실 안주 발목잡기형'",
    vampireSign: "내가 뭔가를 시작하려 할 때마다 '그거 다 망한대', '그냥 하던 거나 해' 하며 김을 뺌",
    prescription:
      "익숙한 사람들만 만나면 2027년 귀인을 놓칩니다. 올해는 조금 어색하더라도 새로운 분야의 사람과 커피 한 잔 나누는 자리를 의식적으로 만들어 보세요.",
    giftItem: "프리미엄 양장 아이디어 노트",
    giftReason: "귀인과의 대화에서 터진 영감과 기회를 현실로 붙잡아 두는 행운 아이템",
  },
  mirror: {
    key: "mirror",
    emoji: "🪞",
    title: "흔들릴 때 중심 잡아주는 냉철한 팩트 나침반",
    oneLiner: "2027년, 큰 실수 막아주고 지름길로 안내해 줄 전략가형 귀인!",
    colorFrom: "#1e3a8a",
    helperLuckBase: 86,
    eyeForPeopleBase: 89,
    shieldBase: 88,
    helperTrait:
      "듣기 좋은 빈말 대신 내가 놓치고 있던 리스크와 진짜 해답을 정확히 짚어주는 사람입니다. 처음엔 말이 조금 직설적으로 들릴 수 있지만, 결국 그 한 마디 덕분에 큰 손해를 피하고 결정적 승리를 잡게 됩니다.",
    whereToMeet: "전문 분야 네트워크, 신뢰하는 선배·멘토, 차분한 1:1 대화 자리",
    vampireType: "책임은 1도 안 지면서 간섭만 하는 '무책임 훈수꾼형'",
    vampireSign: "잘되면 자기 덕분, 안 되면 '그러게 내가 뭐랬어'라며 남 탓으로 빠짐",
    prescription:
      "쓴소리를 하더라도 내 이익을 진심으로 걱정해 주는 사람과, 그냥 나를 통제하려는 사람을 구분하세요. 2027년엔 차분하고 논리적인 조언자가 최고의 방패가 됩니다.",
    giftItem: "미니멀 데스크 오거나이저",
    giftReason: "복잡한 인간관계와 일상을 명쾌하게 정리해 판단력을 높여주는 아이템",
  },
};

const ELEMENT_HELPER_DNA: Record<
  ElementKey,
  { label: string; luckyElement: string; note: string }
> = {
  wood: {
    label: "목(木) 성장형 인복",
    luckyElement: "수(水)·화(火) 기운의 사람",
    note: "사주상 '목(木)' 기운이 강해 2027년엔 내 아이디어를 현실로 펼치게 도와주는 추진력 있는 사람과 붙을 때 폭발적인 시너지가 납니다.",
  },
  fire: {
    label: "화(火) 열정형 인복",
    luckyElement: "목(木)·토(土) 기운의 사람",
    note: "사주상 '화(火)' 기운이 강해 2027년엔 들뜬 에너지를 차분히 받쳐주고 실속을 챙겨주는 묵직한 성향의 귀인이 복을 가져다줍니다.",
  },
  earth: {
    label: "토(土) 신뢰형 인복",
    luckyElement: "화(火)·금(金) 기운의 사람",
    note: "사주상 '토(土)' 기운 덕분에 원래 인복이 단단합니다. 2027년엔 결단력이 빠르고 시원시원하게 길을 열어주는 사람이 최고의 귀인입니다.",
  },
  metal: {
    label: "금(金) 결단형 인복",
    luckyElement: "토(土)·수(水) 기운의 사람",
    note: "사주상 '금(金)' 기운이 선명해 2027년엔 날 선 긴장감을 부드럽게 풀어주고 유연한 인맥을 연결해 주는 센스 있는 사람이 귀인이 됩니다.",
  },
  water: {
    label: "수(水) 전략형 인복",
    luckyElement: "금(金)·목(木) 기운의 사람",
    note: "사주상 '수(水)' 기운이 깊어 사람 보는 눈이 좋습니다. 2027년엔 기준이 명확하고 실행력이 뛰어난 파트너와 손잡을 때 큰 성과가 납니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: HelperTypeKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "중요한 결정을 앞두고 고민될 때, 내가 가장 먼저 찾게 되는 사람은?",
    options: [
      { text: "실제 경험이 많고 현실적인 방법·루트를 알려줄 수 있는 능력자", target: "mentor" },
      { text: "내 편에 서서 일단 마음부터 다독이고 응원해 주는 따뜻한 사람", target: "cheer" },
      { text: "내가 전혀 생각 못 한 새로운 관점과 아이디어를 던져주는 사람", target: "catalyst" },
      { text: "감정 빼고 장단점과 리스크를 냉정하게 짚어주는 팩트폭격기", target: "mirror" },
    ],
  },
  {
    q: "유독 나랑 오래가고 잘 맞는 지인들의 공통점을 떠올려 보면?",
    options: [
      { text: "각자 자기 분야에서 열심히 살고 서로 좋은 자극을 주는 사람들", target: "mentor" },
      { text: "만나면 눈치 볼 필요 없이 편하게 웃고 힐링되는 사람들", target: "cheer" },
      { text: "호기심이 많고 새로운 트렌드나 재밌는 일에 늘 열려 있는 사람들", target: "catalyst" },
      { text: "말이 통하고 선을 넘지 않으며 대화가 깔끔한 사람들", target: "mirror" },
    ],
  },
  {
    q: "반대로, 내가 살면서 가장 크게 데었거나 피곤했던 최악의 인간 유형은?",
    options: [
      { text: "말만 앞세우고 정작 책임질 땐 쏙 빠지는 허세꾼", target: "mentor" },
      { text: "만날 때마다 부정적인 말만 쏟아내며 내 에너지를 빨아먹는 사람", target: "cheer" },
      { text: "내가 뭘 하려 할 때마다 '안 될 거야' 하며 초 치는 사람", target: "catalyst" },
      { text: "논리도 없이 감정적으로 우기며 내 선택에 간섭하는 사람", target: "mirror" },
    ],
  },
  {
    q: "새로운 사람을 처음 만났을 때, 내가 무의식적으로 가장 먼저 보는 포인트는?",
    options: [
      { text: "약속 시간·태도 등 기본적인 신뢰감과 일 처리 스타일", target: "mentor" },
      { text: "상대방이 풍기는 표정의 따뜻함과 배려심", target: "cheer" },
      { text: "대화할 때 느껴지는 센스, 에너지, 신선한 생각", target: "catalyst" },
      { text: "말의 앞뒤가 맞는지, 과장이나 거짓은 없는지", target: "mirror" },
    ],
  },
  {
    q: "2027년에 딱 한 명의 귀인이 내 앞에 나타난다면 가장 바라는 역할은?",
    options: [
      { text: "내 커리어·재물운을 한 단계 끌어올려 줄 결정적 기회 연결", target: "mentor" },
      { text: "지칠 때마다 나를 다시 일으켜 세워 줄 평생 내 편", target: "cheer" },
      { text: "지루한 일상을 깨고 완전히 새로운 세계로 데려가 줄 파트너", target: "catalyst" },
      { text: "인생의 갈림길에서 절대 망하지 않게 잡아 줄 최고의 참모", target: "mirror" },
    ],
  },
  {
    q: "누군가 나에게 호의를 베풀었을 때 나의 자연스러운 반응은?",
    options: [
      { text: "반드시 기억해 뒀다가 그 이상의 실질적인 도움으로 보답한다", target: "mentor" },
      { text: "진심으로 고마움을 표현하고 그 사람 기분을 챙겨주려 노력한다", target: "cheer" },
      { text: "재밌는 정보나 좋은 인연을 소개해 주며 함께 판을 키운다", target: "catalyst" },
      { text: "부담스럽지 않은 선에서 깔끔하고 정확하게 되돌려준다", target: "mirror" },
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

export default function HelperTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<HelperTypeKey, number>>({
    mentor: 0,
    cheer: 0,
    catalyst: 0,
    mirror: 0,
  });
  const [resultKey, setResultKey] = useState<HelperTypeKey>("mentor");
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
    setScores({ mentor: 0, cheer: 0, catalyst: 0, mirror: 0 });
    { setStep("quiz"); quizEvent("test_start", "helper", "ko"); }
  };

  const handleSelectOption = (target: HelperTypeKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as HelperTypeKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      quizEvent("test_complete", "helper", "ko");
      setStep("result");
      quizEvent("result_view", "helper", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `2027-귀인악연-판독기-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "helper", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "helper", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/helper`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "earth";
  const elementDna = ELEMENT_HELPER_DNA[elementKey];
  const profile = HELPER_PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 8 : 3;

  const helperLuckScore = Math.min(99, profile.helperLuckBase + seed);
  const eyeForPeopleScore = Math.min(99, profile.eyeForPeopleBase + ((seed * 2) % 7));
  const shieldScore = Math.min(99, profile.shieldBase + ((seed * 3) % 8));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            <Users className="w-3.5 h-3.5" />
            사주 × 2027 인복 · 악연 필터
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            2027 귀인 &amp; 악연 판독기
          </h1>
          <p className="text-xs text-slate-400">
            내 운을 뚫어줄 2027년 귀인과 피해야 할 에너지 뱀파이어는?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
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
                        ? "bg-emerald-600 border-emerald-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (2027 인복 오행 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:opacity-95 text-white font-bold text-base shadow-lg shadow-emerald-900/30 transition cursor-pointer"
            >
              귀인·악연 판독 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-emerald-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500 hover:bg-emerald-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                <p className="text-xs text-emerald-200 font-semibold">
                  {name.trim() || "당신"}님의 2027년 핵심 귀인
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="p-3 rounded-2xl bg-black/30 border border-white/10 text-xs text-amber-200 font-semibold">
                ✨ 2027 대박 귀인 오행: {elementDna.luckyElement}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">2027 귀인운</p>
                  <p className="text-lg font-black text-emerald-300">{helperLuckScore}점</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">사람 보는 눈</p>
                  <p className="text-lg font-black text-amber-300">{eyeForPeopleScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">악연 방어력</p>
                  <p className="text-lg font-black text-cyan-300">{shieldScore}%</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "귀인 후보에게 공유"}
              </button>
            </div>
            <StoryCard quiz="helper" category="2027 귀인 & 악연 판독기" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["귀인운",helperLuckScore+"점"],["사람보는눈",eyeForPeopleScore+"%"],["악연방어력",shieldScore+"%"]]} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Star className="w-4 h-4" /> 2027년 내 운을 뚫어줄 귀인의 특징
                </p>
                <p>{profile.helperTrait}</p>
                <p className="text-xs text-emerald-200/80 pt-1">
                  📍 만날 확률 높은 곳: {profile.whereToMeet}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 사주 인복 DNA ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1.5">
                <p className="text-xs font-bold text-rose-300 flex items-center gap-1">
                  <ShieldAlert className="w-4 h-4" /> 2027년 절대 피해야 할 악연 (에너지 뱀파이어)
                </p>
                <p className="text-sm font-bold text-white">{profile.vampireType}</p>
                <p className="text-xs text-rose-200/80">감별 포인트: {profile.vampireSign}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/25 border border-emerald-800/35 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" /> 귀인 끌어당기는 2027 실전 치트키
                </p>
                <p>{profile.prescription}</p>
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
              currentPath="/helper"
              giftTitle={`2027 귀인운 부르는 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

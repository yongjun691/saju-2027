"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  HeartHandshake,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Check,
  Radar,
  CalendarHeart,
  Target,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type IdealKey = "visual" | "tikitaka" | "warmth" | "spark";
type Step = "input" | "quiz" | "result";

interface IdealProfile {
  key: IdealKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  loveLuckBase: number;
  radarBase: number;
  convertBase: number;
  story: string;
  idealType: string;
  redFlag: string;
  meetingSpot: string;
  advice: string;
  giftItem: string;
  giftReason: string;
}

const IDEAL_PROFILES: Record<IdealKey, IdealProfile> = {
  visual: {
    key: "visual",
    emoji: "👁️",
    title: "0.3초 만에 스캔 끝내는 비주얼 레이더형",
    oneLiner: "첫눈에 '아 저 사람이다' 싶으면 이미 마음속 프로필 사진 저장 완료",
    colorFrom: "#be185d",
    loveLuckBase: 71,
    radarBase: 63,
    convertBase: 78,
    story:
      "이상형 촉수가 눈에 달려 있는 타입입니다. 분위기·스타일·웃는 얼굴처럼 첫인상에서 받는 시각적 신호를 누구보다 빠르게 캐치해서, 끌리는 사람을 찾는 속도는 압도적입니다. 다만 첫인상 점수가 너무 높게 찍히면 그 뒤에 보이는 신호들을 '에이 괜찮겠지' 하고 넘겨버리는 경향이 있습니다.",
    idealType: "자기 관리 철저하고 분위기 있는, 같이 걸으면 괜히 어깨가 펴지는 사람",
    redFlag: "외모 점수에 취해 연락 패턴·말버릇 같은 경고등을 못 본 척하기",
    meetingSpot: "전시회·팝업스토어·러닝 크루처럼 스타일이 드러나는 자리",
    advice:
      "촉은 이미 상위권입니다. 끌리는 사람을 만나면 딱 세 번만 더 만나 보고 '대화가 편한가'를 체크하세요. 눈으로 고르고 귀로 검증하면 2027년 적중률이 확 올라갑니다.",
    giftItem: "향수 공병 디스커버리 세트",
    giftReason: "첫인상을 결정하는 시그니처 향을 찾아 비주얼 레이더형의 매력을 완성해 주는 아이템",
  },
  tikitaka: {
    key: "tikitaka",
    emoji: "💬",
    title: "대화 3분이면 판정 끝, 티키타카 감별사",
    oneLiner: "얼굴보다 드립 코드가 맞아야 심장이 반응하는 대화 중독자",
    colorFrom: "#6d28d9",
    loveLuckBase: 76,
    radarBase: 84,
    convertBase: 66,
    story:
      "이상형 촉수가 귀와 뇌에 달려 있습니다. 말이 잘 통하는지, 내 농담을 받아치는지, 대화가 끊겨도 어색하지 않은지를 본능적으로 테스트합니다. 그래서 한번 '이 사람 대화 된다' 싶으면 빠르게 빠져들지만, 반대로 대화 코드가 안 맞으면 조건이 좋아도 바로 관심이 꺼집니다.",
    idealType: "내 드립에 1초 만에 리액션해 주고, 새벽 2시까지 수다 떨어도 안 지치는 사람",
    redFlag: "말만 잘하는 사람을 '대화가 통하는 사람'으로 착각하기",
    meetingSpot: "독서 모임·스터디·취미 클래스처럼 대화가 자연스럽게 오가는 자리",
    advice:
      "말이 잘 통하는 것과 행동이 일치하는 것은 다른 문제입니다. 대화가 즐거운 사람이 생기면 '약속을 지키는지'를 함께 보세요. 말과 행동이 같은 사람이 2027년의 진짜 인연입니다.",
    giftItem: "커플 대화 카드 게임",
    giftReason: "티키타카 감별사의 대화 본능을 썸 단계에서 제대로 써먹게 해주는 아이템",
  },
  warmth: {
    key: "warmth",
    emoji: "🧸",
    title: "다정함 한 방에 무너지는 안정 추구형",
    oneLiner: "화려한 사람보다 '밥은 먹었어?' 한마디에 마음이 녹아내리는 타입",
    colorFrom: "#b45309",
    loveLuckBase: 82,
    radarBase: 77,
    convertBase: 58,
    story:
      "이상형 촉수가 마음에 달려 있습니다. 설렘보다 편안함, 밀당보다 꾸준함에서 사랑을 느끼는 타입이라 한번 시작하면 오래가는 연애를 합니다. 다만 상대가 먼저 다가와 주길 기다리는 시간이 길어서, 좋은 인연을 타이밍 때문에 놓치는 경우가 생깁니다.",
    idealType: "연락이 일정하고 약속을 지키는, 같이 있으면 심박수가 오히려 내려가는 사람",
    redFlag: "외로운 시기에 '나한테 잘해주는 사람'이면 무조건 좋은 사람이라고 믿기",
    meetingSpot: "지인 소개·동호회·봉사 활동처럼 오래 지켜볼 수 있는 자리",
    advice:
      "안정적인 사람을 알아보는 눈은 이미 탁월합니다. 2027년에는 마음에 드는 사람에게 먼저 '다음에 밥 한번 먹어요'를 던지는 용기 하나만 추가하세요. 기다림을 줄이면 연애운이 바로 현실이 됩니다.",
    giftItem: "무드등 & 디퓨저 세트",
    giftReason: "편안함을 사랑하는 안정 추구형의 공간을 연애하고 싶은 분위기로 바꿔주는 아이템",
  },
  spark: {
    key: "spark",
    emoji: "🔥",
    title: "위험한 매력에 끌리는 불나방형",
    oneLiner: "안 될 것 같은 사람일수록 더 궁금해지는 스릴 중독 연애 세포",
    colorFrom: "#b91c1c",
    loveLuckBase: 68,
    radarBase: 52,
    convertBase: 88,
    story:
      "이상형 촉수가 아드레날린에 달려 있습니다. 예측 불가능하고 밀당을 잘하는 사람, 쉽게 손에 잡히지 않는 사람에게 강하게 끌립니다. 연애를 시작하는 속도와 열정은 최상위권이지만, 설렘과 불안을 같은 감정으로 착각해 마음고생을 할 때가 많습니다.",
    idealType: "자기 세계가 뚜렷하고 어딘가 미스터리한, 매일이 반전인 사람",
    redFlag: "연락이 불규칙한 걸 '밀당'으로, 무심함을 '시크함'으로 포장하기",
    meetingSpot: "여행지·페스티벌·새로운 모임처럼 일상을 벗어난 자리",
    advice:
      "설렘은 충분합니다. 이제 '이 사람 옆에서 내가 편안한가'를 두 번째 기준으로 추가하세요. 두근거림과 안정감이 같이 오는 사람을 만나면 2027년 인생 연애가 시작됩니다.",
    giftItem: "커플 여행 폴라로이드 카메라",
    giftReason: "새로운 경험에서 설렘을 찾는 불나방형의 연애 순간을 기록해 주는 아이템",
  },
};

const ELEMENT_LOVE_DNA: Record<ElementKey, { label: string; note: string; attract: string }> = {
  wood: {
    label: "목(木) 성장형 연애 기질",
    note: "사주상 '목(木)' 기운이 중심이라 함께 성장할 수 있는 관계에 끌립니다. 상대가 나를 더 나은 사람으로 만들어 준다고 느낄 때 마음이 깊어집니다.",
    attract: "꿈과 목표를 이야기할 때 눈이 빛나는 사람",
  },
  fire: {
    label: "화(火) 표현형 연애 기질",
    note: "사주상 '화(火)' 기운이 중심이라 감정 표현이 솔직하고 뜨겁습니다. 리액션이 큰 사람, 애정 표현을 아끼지 않는 사람에게 강하게 반응합니다.",
    attract: "좋아하는 마음을 숨기지 않고 표현해 주는 사람",
  },
  earth: {
    label: "토(土) 신뢰형 연애 기질",
    note: "사주상 '토(土)' 기운이 중심이라 믿음이 쌓여야 마음을 엽니다. 시작은 느려도 한번 정하면 가장 묵직하고 오래가는 연애를 하는 기질입니다.",
    attract: "말보다 행동으로 꾸준함을 보여주는 사람",
  },
  metal: {
    label: "금(金) 기준형 연애 기질",
    note: "사주상 '금(金)' 기운이 중심이라 이상형 기준이 선명하고 까다로운 편입니다. 대신 기준을 통과한 사람에게는 누구보다 의리 있고 확실하게 마음을 줍니다.",
    attract: "자기 일에 프로페셔널하고 선이 분명한 사람",
  },
  water: {
    label: "수(水) 공감형 연애 기질",
    note: "사주상 '수(水)' 기운이 중심이라 상대의 감정을 깊이 읽어냅니다. 겉모습보다 대화의 결, 마음이 통하는 순간에서 사랑을 느끼는 타입입니다.",
    attract: "내 이야기를 끝까지 들어주고 마음을 읽어주는 사람",
  },
};

// 2027 정미년(丁未年) 세운 천간 '정(丁, 음화)'이 일간에게 어떤 십성인지 (명리 표준 배속)
const SEUN_2027_SIPSEONG: Record<string, { name: string; note: string; bonus: number }> = {
  갑: { name: "상관", note: "매력과 표현력이 폭발하는 해입니다. 말 한마디, 센스 하나로 호감을 얻기 쉬우니 적극적으로 어필해 보세요.", bonus: 6 },
  을: { name: "식신", note: "여유와 즐거움의 기운이 들어오는 해입니다. 취미와 맛집 탐방 같은 일상 속 즐거운 자리에서 인연이 생기기 좋습니다.", bonus: 5 },
  병: { name: "겁재", note: "경쟁과 비교의 기운이 강한 해입니다. 썸 상대에게 라이벌이 생기기 쉬우니 마음이 있다면 타이밍을 미루지 마세요.", bonus: 2 },
  정: { name: "비견", note: "나와 비슷한 사람과 얽히는 해입니다. 친구처럼 편한 사이에서 연인으로 발전할 가능성이 높아집니다.", bonus: 3 },
  무: { name: "정인", note: "따뜻한 보살핌의 기운이 들어오는 해입니다. 나를 챙겨주는 다정한 인연이 다가오기 좋은 흐름입니다.", bonus: 4 },
  기: { name: "편인", note: "직감과 생각이 깊어지는 해입니다. 남들이 모르는 나만의 취향을 공유하는 특별한 인연을 만나기 좋습니다.", bonus: 3 },
  경: { name: "정관", note: "안정과 책임의 기운이 들어오는 해입니다. 진지한 만남, 오래갈 관계로 이어지기 좋은 흐름입니다.", bonus: 7 },
  신: { name: "편관", note: "강렬한 끌림의 기운이 들어오는 해입니다. 예상 밖의 사람에게 확 빠질 수 있으니 속도 조절이 관건입니다.", bonus: 5 },
  임: { name: "정재", note: "현실적인 인연의 기운이 들어오는 해입니다. 생활 반경 안에서 차근차근 가까워지는 관계가 잘 풀립니다.", bonus: 7 },
  계: { name: "편재", note: "새로운 만남이 활발해지는 해입니다. 모임·여행 등 활동 반경을 넓힐수록 인연의 선택지가 많아집니다.", bonus: 6 },
};

interface Question {
  q: string;
  options: { text: string; target: IdealKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "소개팅 상대가 문을 열고 들어온 순간, 내 머릿속에서 가장 먼저 켜지는 생각은?",
    options: [
      { text: "'오, 스타일 괜찮은데?' 0.3초 만에 첫인상 점수가 매겨진다", target: "visual" },
      { text: "'첫마디를 어떻게 하는지 보자' 말투와 대화 센스부터 체크한다", target: "tikitaka" },
      { text: "'편한 사람이면 좋겠다' 인상이 순한지, 매너가 있는지 본다", target: "warmth" },
      { text: "'뭔가 묘한데?' 속을 알 수 없는 분위기에 오히려 호기심이 생긴다", target: "spark" },
    ],
  },
  {
    q: "썸 타는 사람과 카톡 중, 나를 설레게 하는 순간은?",
    options: [
      { text: "오늘 찍은 셀카나 데일리룩 사진을 보내줄 때", target: "visual" },
      { text: "내 드립을 정확히 받아치고 더 웃긴 드립으로 돌려줄 때", target: "tikitaka" },
      { text: "'퇴근했어? 오늘 고생 많았어'처럼 하루를 챙겨줄 때", target: "warmth" },
      { text: "한참 답이 없다가 갑자기 의미심장한 한 줄을 보낼 때", target: "spark" },
    ],
  },
  {
    q: "친구가 '너 이상형이 뭐야?'라고 물으면 나도 모르게 나오는 대답은?",
    options: [
      { text: "\"일단 내 눈에 예쁘거나 잘생겨야지. 그게 시작이야\"", target: "visual" },
      { text: "\"말 잘 통하고 웃음 코드 맞는 사람\"", target: "tikitaka" },
      { text: "\"착하고 연락 잘 되는 사람. 그게 제일 어려워\"", target: "warmth" },
      { text: "\"딱 정해진 건 없는데, 보면 알아. 끌리는 사람이 있어\"", target: "spark" },
    ],
  },
  {
    q: "첫 데이트 장소를 고를 수 있다면 내가 가장 끌리는 코스는?",
    options: [
      { text: "사진 잘 나오는 감성 카페와 분위기 좋은 레스토랑", target: "visual" },
      { text: "오래 이야기 나눌 수 있는 조용한 와인바나 산책 코스", target: "tikitaka" },
      { text: "부담 없는 동네 맛집에서 편하게 밥 한 끼", target: "warmth" },
      { text: "방탈출·놀이공원처럼 심장이 쫄깃해지는 액티비티", target: "spark" },
    ],
  },
  {
    q: "연애하다 상대에게 정이 확 떨어지는 순간은?",
    options: [
      { text: "자기 관리를 완전히 놓아버리고 대충 하고 나올 때", target: "visual" },
      { text: "대화할 때 리액션 없이 휴대폰만 볼 때", target: "tikitaka" },
      { text: "약속을 자꾸 미루고 연락이 들쑥날쑥할 때", target: "warmth" },
      { text: "모든 게 너무 예측 가능하고 지루해졌을 때", target: "spark" },
    ],
  },
  {
    q: "지난 연애(또는 짝사랑)를 돌아봤을 때 가장 공감되는 말은?",
    options: [
      { text: "\"얼굴 보고 시작했는데 성격은 나중에 알았다\"", target: "visual" },
      { text: "\"대화가 끊기는 순간 마음도 같이 식었다\"", target: "tikitaka" },
      { text: "\"좋은 사람인 건 알았는데 먼저 다가가지 못했다\"", target: "warmth" },
      { text: "\"힘든 거 알면서도 그 사람한테서 못 벗어났다\"", target: "spark" },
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

export default function IdealLoveTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<IdealKey, number>>({
    visual: 0,
    tikitaka: 0,
    warmth: 0,
    spark: 0,
  });
  const [resultKey, setResultKey] = useState<IdealKey>("visual");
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
    setScores({ visual: 0, tikitaka: 0, warmth: 0, spark: 0 });
    { setStep("quiz"); quizEvent("test_start", "ideal-love", "ko"); }
  };

  const handleSelectOption = (target: IdealKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as IdealKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      quizEvent("test_complete", "ideal-love", "ko");
      setStep("result");
      quizEvent("result_view", "ideal-love", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `2027연애운-이상형-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "ideal-love", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "ideal-love", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/ideal-love`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const elementDna = ELEMENT_LOVE_DNA[elementKey];
  const profile = IDEAL_PROFILES[resultKey];
  const seun = SEUN_2027_SIPSEONG[saju?.cheongan ?? "갑"] ?? SEUN_2027_SIPSEONG["갑"];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  // 2027 정미년 세운 지지 '미(未)'와 일지의 관계 (오미합 / 축미충)
  const jijiBonus = saju?.jiji === "오" ? 4 : saju?.jiji === "축" ? -3 : 0;
  const jijiNote =
    saju?.jiji === "오"
      ? "일지 오(午)가 2027년 미(未)와 오미합을 이루어 배우자 자리가 움직이는 해입니다."
      : saju?.jiji === "축"
      ? "일지 축(丑)이 2027년 미(未)와 축미충을 이루어 관계에 변화가 생기기 쉬운 해입니다. 충은 새 출발의 신호이기도 합니다."
      : "";

  const loveLuckScore = Math.max(50, Math.min(99, profile.loveLuckBase + seun.bonus + jijiBonus + seed));
  const radarScore = Math.min(99, profile.radarBase + ((seed * 2) % 7));
  const convertScore = Math.min(99, profile.convertBase + ((seed * 3) % 5));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-xs font-semibold">
            <HeartHandshake className="w-3.5 h-3.5" />
            사주 × 연애운 · 이상형 촉수 정밀 분석
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            2027 연애운 &amp; 이상형 촉수 테스트
          </h1>
          <p className="text-xs text-slate-400">
            내 촉은 어디를 향하고 있을까? 2027년 정미년 연애운 점수까지 한 번에!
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-pink-500"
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
                        ? "bg-pink-600 border-pink-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 연애 오행 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-pink-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-violet-500 hover:opacity-95 text-white font-extrabold text-base shadow-lg shadow-pink-900/30 transition cursor-pointer"
            >
              이상형 촉수 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-pink-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-400 to-violet-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-pink-500 hover:bg-pink-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 2027 {seun.name}운
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-pink-200 font-semibold">
                  {name.trim() || "당신"}님의 이상형 촉수 유형
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">2027 연애운</p>
                  <p className="text-lg font-black text-pink-300">{loveLuckScore}점</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">이상형 촉 적중률</p>
                  <p className="text-lg font-black text-emerald-300">{radarScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">썸→연애 전환율</p>
                  <p className="text-lg font-black text-amber-300">{convertScore}%</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-pink-500 hover:bg-pink-400 text-white text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="ideal-love" category="2027 연애운 & 이상형 촉수" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["연애운",loveLuckScore+"점"],["이상형촉",radarScore+"%"],["연애전환율",convertScore+"%"]]} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Radar className="w-4 h-4" /> 이상형 촉수 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 연애 오행 DNA ({saju.ilju} 일주 · {elementDna.label})
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
                <p className="text-xs text-amber-200/90 pt-0.5">사주가 끌리는 사람: {elementDna.attract}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-violet-950/35 border border-violet-800/40 space-y-1">
                <p className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <CalendarHeart className="w-3.5 h-3.5" /> 2027 정미년 연애 흐름 (세운 {seun.name})
                </p>
                <p className="text-xs text-slate-300">{seun.note}</p>
                {jijiNote && <p className="text-xs text-violet-200/90 pt-0.5">{jijiNote}</p>}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-pink-950/35 border border-pink-800/40 space-y-1">
                  <p className="text-xs font-bold text-pink-300">💘 내 촉수가 진짜 찾는 이상형</p>
                  <p className="text-sm font-bold text-white">{profile.idealType}</p>
                  <p className="text-xs text-pink-200/80 pt-0.5">인연 확률 높은 장소: {profile.meetingSpot}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">🚨 촉수 오작동 경고</p>
                  <p className="text-sm text-white">{profile.redFlag}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 2027 연애운 200% 활용법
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
              signal={{ element: saju.element, profile: resultKey }}
              currentPath="/ideal-love"
              giftTitle={`연애운 끌어올리는 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

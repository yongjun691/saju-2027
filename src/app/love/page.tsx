"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import { Heart, Sparkles, Download, Share2, RotateCcw, Check, Flame, ShieldAlert } from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type LovePatternKey = "allin" | "overthink" | "avoidant" | "fixer";
type Step = "input" | "quiz" | "result";

interface LovePatternProfile {
  key: LovePatternKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  geumsappaBase: number;
  historyRiskBase: number;
  obsessionBase: number;
  patternStory: string;
  mineType: string;
  soulmateType: string;
  prescription: string;
  giftItem: string;
  giftReason: string;
}

const LOVE_PATTERNS: Record<LovePatternKey, LovePatternProfile> = {
  allin: {
    key: "allin",
    emoji: "🚀",
    title: "브레이크 고장난 직진 금사빠",
    oneLiner: "카톡 답장 1개에 이미 결혼식장 대관까지 끝내는 타입",
    colorFrom: "#be123c",
    geumsappaBase: 88,
    historyRiskBase: 82,
    obsessionBase: 76,
    patternStory:
      "호감이 생기면 계산기 따윈 던져버리고 온 마음을 다 퍼줍니다. 초반 텐션이 너무 높아 상대가 부담을 느끼거나, 정작 상대의 단점을 3개월 뒤에야 발견하고 '내가 왜 그랬지...' 하며 이불킥하는 패턴이 잦습니다.",
    mineType: "밀당 즐기는 어장관리형 · 답장 느린 회피형",
    soulmateType: "표현이 직설적이고 똑같이 텐션 받아주는 직진형",
    prescription:
      "썸 초반 2주 동안은 답장 보내기 전에 딱 10분만 숨 고르기! 내 감정 속도를 절반만 줄여도 흑역사의 80%는 사라집니다.",
    giftItem: "로즈 향수 미니어처",
    giftReason: "과열된 텐션 대신 은은한 매력으로 상대를 먼저 다가오게 만드는 분위기 아이템",
  },
  overthink: {
    key: "overthink",
    emoji: "🎬",
    title: "혼자 이별까지 찍은 시나리오 작가",
    oneLiner: "상대 카톡 말투 점(.) 하나에 밤새 이별 통보 예행연습 완료",
    colorFrom: "#7e22ce",
    geumsappaBase: 64,
    historyRiskBase: 79,
    obsessionBase: 89,
    patternStory:
      "눈치가 너무 빠르고 상상력이 풍부해서 상대의 사소한 표정 변화나 답장 텀에 의미를 100개씩 부여합니다. 막상 물어보면 별일 아닌 경우가 대부분인데, 혼자 상처받고 차가워져서 관계를 꼬이게 만드는 흑역사가 많습니다.",
    mineType: "표현 안 하는 무뚝뚝형 · 연락 텀 들쑥날쑥한 자유영혼",
    soulmateType: "사소한 일상도 먼저 공유해 주는 다정한 안정형",
    prescription:
      "머릿속 소설이 3줄을 넘어가면 추측을 멈추고 '오늘 좀 바빴어?' 하고 가볍게 직접 물어보세요. 9할은 오해입니다.",
    giftItem: "수면 아로마 필로우 미스트",
    giftReason: "새벽 2시 꼬리에 꼬리를 무는 연애 과몰입 생각을 잠재워 주는 꿀잠 아이템",
  },
  avoidant: {
    key: "avoidant",
    emoji: "🐈‍⬛",
    title: "좋아할수록 도망치는 철벽 고양이",
    oneLiner: "속으론 보고 싶은데 막상 다가오면 갑자기 정색하고 거리 둠",
    colorFrom: "#1e3a8a",
    geumsappaBase: 32,
    historyRiskBase: 71,
    obsessionBase: 41,
    patternStory:
      "상처받기 싫은 방어기제가 강해서 진짜 좋아하는 사람 앞에서 오히려 뚝딱거리거나 차갑게 굽니다. 상대가 지쳐서 떠나고 난 뒤에야 '아, 나 그 사람 진짜 좋아했네...' 하고 뒤늦게 후회하는 흑역사가 단골 레퍼토리입니다.",
    mineType: "감정 기복 심한 집착형 · 사생활 침범하는 통제형",
    soulmateType: "내 동굴 시간을 존중해 주면서 묵묵히 기다려 주는 어른스러운 타입",
    prescription:
      "완벽하게 멋있는 모습만 보여주려 하지 말고, 가끔은 '나 오늘 좀 힘들었어' 같은 작은 빈틈 하나만 먼저 보여줘 보세요.",
    giftItem: "감성 블루투스 스피커",
    giftReason: "혼자만의 충전 시간도 지키고, 둘이 있을 때 어색한 공기도 부드럽게 풀어주는 아이템",
  },
  fixer: {
    key: "fixer",
    emoji: "🩹",
    title: "고쳐 쓰려다 멘탈 털리는 연애 구원자",
    oneLiner: "'내가 잘해주면 바뀌겠지' 하다가 결국 감정 쓰레기통 엔딩",
    colorFrom: "#b45309",
    geumsappaBase: 73,
    historyRiskBase: 87,
    obsessionBase: 68,
    patternStory:
      "모성애·부성애가 강해서 유독 사연 있어 보이거나 어딘가 짠한 사람에게 끌립니다. 연애를 해야 하는데 상대방 인생 상담과 멘탈 케어를 도맡다가, 상대가 괜찮아지면 정작 본인만 지쳐서 버림받는 억울한 흑역사를 겪기 쉽습니다.",
    mineType: "자기연민 강한 징징이형 · 책임감 없는 회피형",
    soulmateType: "자기 앞가림 확실하고 내 배려에 고마워할 줄 아는 자립형",
    prescription:
      "사람은 고쳐 쓰는 게 아니라 골라 만나는 겁니다. 다음 연애에서는 '내가 챙겨주고 싶은 사람' 말고 '나를 편하게 해주는 사람'을 고르세요.",
    giftItem: "프리미엄 바디케어 기프트 세트",
    giftReason: "남 챙기느라 지친 나 자신을 먼저 아껴주는 셀프 힐링 선물",
  },
};

const ELEMENT_LOVE_DNA: Record<ElementKey, { label: string; note: string }> = {
  wood: {
    label: "목(木) 성장 직진형",
    note: "사주상 '목(木)' 기운이 강해 연애에서도 함께 성장하는 느낌을 중시합니다. 배울 점 없는 상대에겐 정이 순식간에 식는 편입니다.",
  },
  fire: {
    label: "화(火) 열정 폭주형",
    note: "사주상 '화(火)' 기운이 강해 뜨겁게 타오르고 솔직하게 표현합니다. 다만 감정 온도가 급격히 올라갔다 식을 때 말실수를 조심해야 합니다.",
  },
  earth: {
    label: "토(土) 묵직한 헌신형",
    note: "사주상 '토(土)' 기운이 강해 한 번 마음을 주면 끝까지 책임지려 합니다. 대신 참다가 한계치를 넘으면 뒤도 안 돌아보고 손절합니다.",
  },
  metal: {
    label: "금(金) 칼같은 기준형",
    note: "사주상 '금(金)' 기운이 강해 겉으론 쿨해 보여도 내 사람에 대한 기준과 의리가 확실합니다. 신뢰가 한 번 깨지면 복구가 거의 불가능합니다.",
  },
  water: {
    label: "수(水) 치명적 눈치형",
    note: "사주상 '수(水)' 기운이 강해 상대 마음을 귀신같이 읽고 분위기를 잘 맞춥니다. 속마음을 너무 숨기다 오해를 키우는 습관만 줄이면 완벽합니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: LovePatternKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "썸 타는 상대가 '잘 자~' 대신 평소와 다르게 '잘자'라고 보냈다. 내 반응은?",
    options: [
      { text: "물결이 빠졌다... 오늘 내가 뭐 실수했나? 카톡 대화방 위로 100줄 정독한다", target: "overthink" },
      { text: "'피곤한가 보네! 내일 맛있는 거 사줄게 푹 자 ㅎㅎ' 바로 다정하게 챙겨준다", target: "fixer" },
      { text: "'오케이 굿밤' 나도 똑같이 담백하게 보내고 폰 덮는다", target: "avoidant" },
    ],
  },
  {
    q: "소개팅에서 딱 내 스타일인 사람을 만났다! 애프터 잡기 전 나는?",
    options: [
      { text: "이미 내 머릿속에서 100일 여행 코스랑 커플링 디자인까지 시뮬레이션 완료", target: "allin" },
      { text: "좋긴 한데 티 나면 지는 기분이라 일부러 답장 텀을 조절한다", target: "avoidant" },
      { text: "상대가 나한테 진짜 호감이 있는지, 그냥 예의상 웃어준 건지 분석한다", target: "overthink" },
    ],
  },
  {
    q: "연인이 사소한 약속을 어겼을 때 가장 먼저 드는 생각은?",
    options: [
      { text: "'요즘 회사 일로 힘들어서 깜빡했겠지...' 일단 이해하고 넘어간다", target: "fixer" },
      { text: "'나한테 마음이 식었나?' 겉으론 괜찮다 해놓고 속으로 서운함 적립", target: "overthink" },
      { text: "순간 정뚝떨... 따지기도 귀찮고 혼자 마음의 문을 반쯤 닫아버린다", target: "avoidant" },
    ],
  },
  {
    q: "친구들이 내 전 연애 얘기를 들을 때 가장 많이 하는 말은?",
    options: [
      { text: "'야, 너는 왜 매번 초반에 그렇게 다 퍼주고 나중에 후회하냐'", target: "allin" },
      { text: "'너는 연애를 하는 거야, 봉사활동을 하는 거야?'", target: "fixer" },
      { text: "'네가 그렇게 철벽 치는데 누가 버티냐 ㅋㅋ 좀 표현 좀 해!'", target: "avoidant" },
    ],
  },
  {
    q: "연인과 크게 싸우고 냉전 중일 때 나의 행동 패턴은?",
    options: [
      { text: "답답해서 못 버팀! 먼저 연락해서 오늘 안에 끝장을 보든 화해하든 해결한다", target: "allin" },
      { text: "상대방이 먼저 연락할 때까지 기다리며 '이대로 헤어지면 어쩌지' 오만가지 상상", target: "overthink" },
      { text: "일단 혼자 생각 정리할 시간이 필요해서 연락을 피하고 동굴로 들어간다", target: "avoidant" },
    ],
  },
  {
    q: "내가 유독 약해지고 마음이 확 끌리는 상대의 포인트는?",
    options: [
      { text: "나한테만 훅 들어오고 거침없이 애정 표현해 주는 불도저 매력", target: "allin" },
      { text: "겉으론 센 척하는데 나한테만 약한 모습이나 고민을 털어놓을 때", target: "fixer" },
      { text: "말하지 않아도 내 기분 변화를 먼저 눈치채고 조용히 챙겨줄 때", target: "overthink" },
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

export default function LoveTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<LovePatternKey, number>>({
    allin: 0,
    overthink: 0,
    avoidant: 0,
    fixer: 0,
  });
  const [patternKey, setPatternKey] = useState<LovePatternKey>("allin");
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
    setScores({ allin: 0, overthink: 0, avoidant: 0, fixer: 0 });
    { setStep("quiz"); quizEvent("test_start", "love", "ko"); }
  };

  const handleSelectOption = (target: LovePatternKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as LovePatternKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setPatternKey(sorted[0]);
      quizEvent("test_complete", "love", "ko");
      setStep("result");
      quizEvent("result_view", "love", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `연애흑역사-테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "love", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "love", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/love`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "fire";
  const elementDna = ELEMENT_LOVE_DNA[elementKey];
  const pattern = LOVE_PATTERNS[patternKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 9 : 4;

  const geumsappaScore = Math.min(99, pattern.geumsappaBase + seed);
  const historyRiskScore = Math.min(99, pattern.historyRiskBase + ((seed * 3) % 10));
  const obsessionScore = Math.min(99, pattern.obsessionBase + ((seed * 2) % 9));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-xs font-semibold">
            <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" />
            사주 × 연애 패망 패턴 진단
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            내 연애 흑역사 테스트
          </h1>
          <p className="text-xs text-slate-400">
            왜 매번 비슷한 사람한테 끌리고 똑같이 싸울까?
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
              <label className="text-sm font-medium text-slate-300">생년월일 (사주 연애 DNA 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-pink-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 hover:opacity-95 text-white font-bold text-base shadow-lg shadow-pink-900/30 transition cursor-pointer"
            >
              연애 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-pink-500 to-rose-400 h-full transition-all duration-300"
                  style={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-lg font-bold text-white leading-snug">
              Q{currentQ + 1}. {QUESTIONS[currentQ].q}
            </h2>

            <div className="space-y-3">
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
            {/* 저장 가능한 결과 카드 */}
            <div
              ref={cardRef}
              style={{
                background: `linear-gradient(160deg, ${pattern.colorFrom} 0%, #0f172a 75%)`,
              }}
              className="rounded-3xl p-6 border border-white/15 shadow-2xl space-y-5 text-center"
            >
              <div className="flex justify-between items-center text-xs text-white/70">
                <span>사주×심리.zip</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold text-white">
                  {saju.ilju} 일주 · {elementDna.label}
                </span>
              </div>

              <div className="text-5xl py-1">{pattern.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-pink-200 font-semibold">
                  {name.trim() || "당신"}님의 연애 흑역사 유형
                </p>
                <h2 className="text-2xl font-black text-white">{pattern.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{pattern.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">금사빠 지수</p>
                  <p className="text-lg font-black text-pink-300">{geumsappaScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">이불킥 위험도</p>
                  <p className="text-lg font-black text-amber-300">{historyRiskScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">눈치·과몰입</p>
                  <p className="text-lg font-black text-violet-300">{obsessionScore}%</p>
                </div>
              </div>
            </div>

            {/* 저장 & 공유 버튼 */}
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-pink-600 hover:bg-pink-500 text-white text-sm font-bold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인 공유"}
              </button>
            </div>
            <StoryCard quiz="love" category="연애 흑역사" branch={saju.jiji}
              title={pattern.title} body={pattern.oneLiner} stats={[["금사빠",geumsappaScore+"%"],["이불킥",historyRiskScore+"%"],["과몰입",obsessionScore+"%"]]} />

            {/* 상세 팩폭 리포트 */}
            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 반복되는 연애 흑역사 패턴
                </p>
                <p>{pattern.patternStory}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 사주 연애 DNA ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> 절대 피해야 할 지뢰 유형
                  </p>
                  <p className="text-sm font-bold text-white">{pattern.mineType}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-800/40 space-y-1">
                  <p className="text-xs font-bold text-emerald-300">💚 흑역사 끝내줄 찰떡 연인</p>
                  <p className="text-sm font-bold text-white">{pattern.soulmateType}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-pink-950/25 border border-pink-800/35 space-y-1.5">
                <p className="text-xs font-bold text-pink-300">💊 연애 흑역사 탈출 처방전</p>
                <p>{pattern.prescription}</p>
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
              currentPath="/love"
              giftTitle={`연애운 끌어올리는 추천템: ${pattern.giftItem}`}
              giftReason={pattern.giftReason}
              coupangKeyword={pattern.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
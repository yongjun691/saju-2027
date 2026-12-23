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
  Flame,
  Skull,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "planner" | "executioner" | "icecold" | "volcano";
type Step = "input" | "quiz" | "loading" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  scoreBase: number;
  subBase: number;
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
    "emoji": "😊",
    "title": "미소 띤 치밀한 설계자",
    "oneLiner": "웃으면서 다 기억해 둠. 갚을 때는 정확히 이자까지 계산해서",
    "colorFrom": "#7f1d1d",
    "scoreBase": 74,
    "subBase": 0,
    "textMetric": "조용한 장기전",
    "story": "겉으로는 끝까지 웃는 얼굴을 유지하지만 속으로는 모든 상황을 정리하고 있는 타입입니다. 당장 화를 내지 않는 대신, 상대가 넘은 선을 하나도 빠짐없이 기억해 두었다가 가장 효과적인 순간에 조용히 판을 뒤집습니다. 주변에서는 흑화한 줄도 모르다가 결과를 보고 나서야 알아차리는 경우가 많습니다.",
    "pointTitle": "🎯 흑화 트리거",
    "point": "같은 실수를 사과 없이 반복할 때, 그리고 내가 참고 있다는 걸 상대가 당연하게 여길 때",
    "warningTitle": "🚨 흑화 부작용",
    "warning": "오래 쌓아 두다 보니 정작 풀 타이밍을 놓쳐, 혼자 지치고 관계만 서서히 식어 버리기 쉽습니다.",
    "advice": "계산은 이미 끝났습니다. 이제 '세 번째에는 말한다'는 규칙 하나만 추가하세요. 작은 선 넘기를 그때그때 짚으면 큰 흑화가 필요 없어집니다.",
    "giftItem": "양키캔들 향초 선물세트",
    "giftReason": "머릿속 계산기를 잠시 끄고, 은은한 향으로 쌓인 감정을 정리하게 도와주는 아이템"
  },
  "executioner": {
    "key": "executioner",
    "emoji": "⚔️",
    "title": "팩트로 끝내는 처형자",
    "oneLiner": "큰소리는 안 냄. 다만 한 문장으로 상대의 논리를 해체할 뿐",
    "colorFrom": "#991b1b",
    "scoreBase": 82,
    "subBase": 0,
    "textMetric": "논리 정면승부",
    "story": "흑화하는 순간 감정보다 논리가 먼저 튀어나오는 타입입니다. 상대의 말에서 모순을 정확히 찾아내고, 날짜·말투·약속까지 근거를 들어 반박합니다. 싸움이 길어지지 않고 그 자리에서 결판이 나는 대신, 상대는 반박할 말이 없어 한동안 말을 잃습니다.",
    "pointTitle": "🎯 흑화 트리거",
    "point": "뻔히 보이는 거짓말, 말 바꾸기, 내 잘못이 아닌 일을 내 탓으로 돌릴 때",
    "warningTitle": "🚨 흑화 부작용",
    "warning": "이겨도 관계가 남지 않을 수 있습니다. 맞는 말이라도 말투 하나로 '무서운 사람' 이미지가 굳어지기 쉽습니다.",
    "advice": "팩트는 이미 무기입니다. 마지막 한 문장을 '그래서 앞으로는 이렇게 하자'로 바꿔 보세요. 처형 대신 정리로 끝내면 이기고도 사람을 잃지 않습니다.",
    "giftItem": "무선 미니 마사지건",
    "giftReason": "논리 전쟁 뒤 바짝 굳은 어깨와 목을 풀어 흑화 에너지를 빼 주는 아이템"
  },
  "icecold": {
    "key": "icecold",
    "emoji": "🧊",
    "title": "얼음장 같은 냉혈가",
    "oneLiner": "화내는 거 아님. 그냥 오늘부로 당신이 내 세계에서 사라진 것뿐",
    "colorFrom": "#1e3a8a",
    "scoreBase": 78,
    "subBase": 0,
    "textMetric": "완벽한 무관심",
    "story": "흑화하면 뜨거워지는 대신 차가워지는 타입입니다. 화를 내거나 따지지 않고, 감정의 온도를 0으로 내려 상대를 투명인간 취급합니다. 대화는 필요한 말만 남고, 상대는 무엇이 잘못됐는지 물어볼 틈조차 얻지 못합니다.",
    "pointTitle": "🎯 흑화 트리거",
    "point": "내 진심을 가볍게 여기거나, 믿고 털어놓은 이야기를 다른 사람에게 옮겼을 때",
    "warningTitle": "🚨 흑화 부작용",
    "warning": "오해로 시작된 일도 해명할 기회 없이 끝나 버려, 나중에 아쉬움이 남는 관계가 생기기 쉽습니다.",
    "advice": "냉정함은 나를 지키는 방패입니다. 다만 정말 아끼는 사람에게는 문을 닫기 전에 '나 이것 때문에 서운했어' 한 줄만 남겨 보세요. 그 한 줄이 오해를 걸러 줍니다.",
    "giftItem": "양면 온열 수면안대",
    "giftReason": "차갑게 식은 마음을 따뜻하게 쉬게 하고, 생각을 끄고 푹 자게 도와주는 아이템"
  },
  "volcano": {
    "key": "volcano",
    "emoji": "🌋",
    "title": "참다 참다 터지는 화산형",
    "oneLiner": "99번은 웃어 줌. 100번째에 지금까지의 서운함이 한꺼번에 분출됨",
    "colorFrom": "#c2410c",
    "scoreBase": 88,
    "subBase": 0,
    "textMetric": "한 방 대폭발",
    "story": "평소에는 누구보다 너그럽고 웬만한 일은 웃어넘기는 타입입니다. 문제는 그 사이에 서운함이 차곡차곡 쌓인다는 것. 마지막 한 방울이 떨어지는 순간 그동안 참은 일까지 한꺼번에 터져 나오고, 주변은 '갑자기 왜 저래?'라며 당황합니다.",
    "pointTitle": "🎯 흑화 트리거",
    "point": "참고 있다는 걸 알면서도 계속 선을 넘거나, 내 사람을 함부로 대할 때",
    "warningTitle": "🚨 흑화 부작용",
    "warning": "폭발한 뒤에는 미안함과 후회가 크게 밀려와, 정작 화낼 만했던 이유까지 흐려지기 쉽습니다.",
    "advice": "참을성은 이미 충분합니다. 서운한 일이 생기면 그 주 안에 가볍게 꺼내는 습관을 들여 보세요. 압력을 조금씩 빼 주면 화산은 따뜻한 온천이 됩니다.",
    "giftItem": "프리미엄 허브티 선물세트",
    "giftReason": "끓어오르는 열기를 따뜻한 차 한 잔으로 차분하게 가라앉혀 주는 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  sajuMetric: string;
  sajuMetricNote: string;
  scoreBonus: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 기질",
    "note": "사주상 '목(木)' 기운이 중심이라 곧게 뻗어 나가려는 자존감이 강합니다. 평소엔 유연해도 내 성장과 노력을 깎아내리는 순간 흑화 스위치가 켜집니다.",
    "sajuMetric": "무시당하기",
    "sajuMetricNote": "내 노력과 존재를 가볍게 여길 때",
    "scoreBonus": 3
  },
  "fire": {
    "label": "화(火) 기질",
    "note": "사주상 '화(火)' 기운이 중심이라 감정의 온도가 높고 반응이 빠릅니다. 믿었던 만큼 실망도 크게 타오르는 기질입니다.",
    "sajuMetric": "뒤통수(배신)",
    "sajuMetricNote": "믿었던 사람이 등 돌릴 때",
    "scoreBonus": 6
  },
  "earth": {
    "label": "토(土) 기질",
    "note": "사주상 '토(土)' 기운이 중심이라 내 울타리 안의 사람을 지키려는 마음이 큽니다. 나보다 내 사람이 공격받을 때 훨씬 무섭게 변합니다.",
    "sajuMetric": "내 사람 건드리기",
    "sajuMetricNote": "가족·친구를 함부로 대할 때",
    "scoreBonus": 1
  },
  "metal": {
    "label": "금(金) 기질",
    "note": "사주상 '금(金)' 기운이 중심이라 옳고 그름의 기준이 칼같이 분명합니다. 기준을 어기는 행동, 특히 말과 행동이 다를 때 단호해집니다.",
    "sajuMetric": "거짓말·약속 파기",
    "sajuMetricNote": "말과 행동이 다를 때",
    "scoreBonus": 5
  },
  "water": {
    "label": "수(水) 기질",
    "note": "사주상 '수(水)' 기운이 중심이라 분위기와 속마음을 깊이 읽어냅니다. 앞에서는 웃고 뒤에서 말을 옮기는 사람에게 가장 깊게 상처받습니다.",
    "sajuMetric": "뒷담화·이간질",
    "sajuMetricNote": "뒤에서 말을 옮길 때",
    "scoreBonus": 2
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "단톡방에서 누가 나를 은근히 깎아내리는 농담을 했다. 내 반응은?",
    "options": [
      {
        "text": "웃으면서 넘긴다. 대신 누가 했는지는 정확히 기억해 둔다",
        "target": "planner"
      },
      {
        "text": "'그거 무슨 뜻이야?' 바로 짚고 넘어간다",
        "target": "executioner"
      },
      {
        "text": "대꾸 안 하고 그 사람 메시지만 조용히 읽씹한다",
        "target": "icecold"
      },
      {
        "text": "일단 참는다. 근데 이게 세 번째라는 걸 마음속으로 센다",
        "target": "volcano"
      }
    ]
  },
  {
    "q": "내가 낸 아이디어를 동료가 자기 것처럼 발표했다. 나는?",
    "options": [
      {
        "text": "다음 회의에서 자연스럽게 원래 기록을 공유해 판을 정리한다",
        "target": "planner"
      },
      {
        "text": "그 자리에서 '그거 제가 지난주에 말씀드린 거죠?' 하고 바로잡는다",
        "target": "executioner"
      },
      {
        "text": "앞으로 그 사람과는 일 얘기 자체를 안 섞는다",
        "target": "icecold"
      },
      {
        "text": "그날은 넘어가는데, 집에 와서 생각할수록 열받는다",
        "target": "volcano"
      }
    ]
  },
  {
    "q": "친구가 약속 시간 직전에 또 '미안 못 갈 듯ㅠ'을 보냈다. 내 속마음은?",
    "options": [
      {
        "text": "'응 괜찮아~' 답장하고 다음 약속은 내가 먼저 안 잡는다",
        "target": "planner"
      },
      {
        "text": "'이번이 몇 번째인지 알아?' 날짜까지 정리해서 말한다",
        "target": "executioner"
      },
      {
        "text": "답장도 안 한다. 그냥 이 친구 우선순위를 내린다",
        "target": "icecold"
      },
      {
        "text": "'괜찮아' 하고 넘어가지만, 쌓인 게 터지기 직전이다",
        "target": "volcano"
      }
    ]
  },
  {
    "q": "누가 내 가족이나 친한 친구를 험담하는 걸 들었다. 나는?",
    "options": [
      {
        "text": "일단 듣고, 나중에 그 사람의 말이 돌아오게 판을 짠다",
        "target": "planner"
      },
      {
        "text": "'직접 겪어 보고 하는 말이에요?' 근거부터 묻는다",
        "target": "executioner"
      },
      {
        "text": "표정 변화 없이 자리에서 일어나 그 사람과 거리를 둔다",
        "target": "icecold"
      },
      {
        "text": "참으려 했는데 목소리가 먼저 커져 버린다",
        "target": "volcano"
      }
    ]
  },
  {
    "q": "영화 속 빌런 중 가장 '내 스타일'인 건?",
    "options": [
      {
        "text": "웃으면서 모든 판을 설계해 둔 두뇌형 흑막",
        "target": "planner"
      },
      {
        "text": "말 한마디로 상대를 꼼짝 못 하게 만드는 냉철한 심판자",
        "target": "executioner"
      },
      {
        "text": "감정 없이 조용히 등을 돌리는 차가운 이방인",
        "target": "icecold"
      },
      {
        "text": "한때 착했지만 참다 참다 각성해 버린 흑화 주인공",
        "target": "volcano"
      }
    ]
  },
  {
    "q": "흑화가 끝나고 상대가 사과해 왔다. 나는?",
    "options": [
      {
        "text": "사과는 받는다. 다만 신뢰 점수는 이미 조용히 조정됐다",
        "target": "planner"
      },
      {
        "text": "무엇이 잘못이었는지 정확히 인정하면 받아 준다",
        "target": "executioner"
      },
      {
        "text": "'괜찮아'라고 말하지만 예전 거리로는 안 돌아간다",
        "target": "icecold"
      },
      {
        "text": "터뜨린 게 미안해서 오히려 내가 먼저 사과하게 된다",
        "target": "volcano"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 타고난 오행 기질과 역린 포인트 추출 중...",
  "6가지 분노 상황 답변으로 흑화 패턴과 복수 스타일 분석 중...",
  "당신 안에 잠든 빌런 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { planner: 0, executioner: 0, icecold: 0, volcano: 0 };

export default function VillainTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("planner");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "villain", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "villain", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "villain", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `흑화빌런-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "villain", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "villain", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/villain`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const dangerScore = Math.min(99, profile.scoreBase + element.scoreBonus + seed);
  const metrics = [
    { label: "흑화 시 위험도", value: `${dangerScore}%`, color: "text-red-300", isText: false },
    { label: "절대 역린", value: element.sajuMetric, color: "text-amber-300", isText: true },
    { label: "복수 스타일", value: profile.textMetric, color: "text-orange-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-semibold">
            <Flame className="w-3.5 h-3.5" />
            사주 × 흑화 빌런 · 역린 정밀 판독
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            내 안의 흑화 빌런 & 역린 판독기
          </h1>
          <p className="text-xs text-slate-400">
            평소엔 순해 보여도, 진짜 선 넘으면 깨어나는 내 안의 빌런은?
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
                        ? "bg-red-600 border-red-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 오행 기질 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 hover:opacity-95 text-white font-extrabold text-base shadow-lg shadow-red-900/30 transition cursor-pointer"
            >
              흑화 판독 질문 6개 시작하기 →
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

        {step === "loading" && (
          <AdLoading
            emoji="🔥"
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
                  {saju.ilju} 일주 · 흑화 판독
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-red-200 font-semibold">
                  {name.trim() || "당신"}님의 흑화 빌런 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-red-500 hover:bg-red-400 text-white text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-red-300 flex items-center gap-1.5">
                  <Skull className="w-4 h-4" /> 흑화 빌런 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 오행 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-amber-200/90 pt-0.5">
                  사주가 말하는 역린: {element.sajuMetric} — {element.sajuMetricNote}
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

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 흑화 에너지 200% 활용법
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
              currentPath="/villain"
              giftTitle={`흑화 진정 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}

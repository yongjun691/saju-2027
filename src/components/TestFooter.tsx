"use client";
import ReturnLinks from "@/components/ReturnLinks";

import NextPick from "./NextPick";
import { nextTests, type Signal } from "@/lib/related";
import { englishOnly } from "@/lib/pilot";

import Link from "next/link";
import { Gift, ExternalLink, ArrowRight, LayoutGrid } from "lucide-react";
import { getKakaoGiftLinks } from "@/data/giftLinks";
import { getCoupangLink } from "@/data/coupangLinks";
import CoupangBanner from "@/components/CoupangBanner";

// 공통 큐레이터 링크: 품목이 맞는 상품이 없을 때와 홈 화면에서 사용
// (선물하기 큐레이터는 상품별 링크만 있고 '선물 모음' 링크는 없음)
// 현재: 퍼퓸 핸드크림 9가지 향 (선물하기 상품 7793457, 후기 7천 건 이상)
export const KAKAO_CURATOR_URL = "https://gift-link.kakao.com/c/O3HJstln";

const ALL_TESTS = [
  {
    path: "/saju-2027",
    emoji: "🐑",
    badge: "인기 1위",
    title: "2027 사주 수호령 & 궁합",
    desc: "60갑자 수호령 카드와 재물·연애·직장운 점수 확인",
  },
  {
    path: "/cutoff",
    emoji: "✂️",
    badge: "HOT",
    title: "내 손절 버튼 & 차단 속도 테스트",
    desc: "겉으론 웃고 있지만 속으로 이미 손절한 순간은?",
  },
  {
    path: "/flirting",
    emoji: "💘",
    badge: "HOT",
    title: "도화살 & 무의식 플러팅 테스트",
    desc: "나도 모르게 사람 홀리는 유죄 플러팅 기술 분석",
  },
  {
    path: "/pastlife",
    emoji: "📜",
    badge: "인기",
    title: "내 전생 직업 & 현생 치트키",
    desc: "전생에 대체 뭘 했길래 현생에서 이러고 살까?",
  },
  {
    path: "/persona",
    emoji: "🎭",
    badge: "추천",
    title: "사주 × 본캐 vs 부캐 테스트",
    desc: "타고난 사주 기질과 사회생활 가면의 일치율은?",
  },
  {
    path: "/impression",
    emoji: "👀",
    badge: "NEW",
    title: "첫인상 vs 친해진 후 반전 테스트",
    desc: "남들이 보는 첫인상과 친해진 후 찐모습의 반전 갭",
  },
  {
    path: "/helper",
    emoji: "🧭",
    badge: "NEW",
    title: "2027 귀인 & 악연 판독기",
    desc: "내 운을 뚫어줄 2027년 귀인과 에너지 뱀파이어 감별",
  },
  {
    path: "/love",
    emoji: "💔",
    badge: "추천",
    title: "사주 × 연애 흑역사 테스트",
    desc: "매번 비슷한 연애 패턴을 반복하는 진짜 이유",
  },
  {
    path: "/money",
    emoji: "💰",
    badge: "추천",
    title: "직장인 생존 & 부자 DNA 테스트",
    desc: "월급쟁이형일까, 사업가형일까? 재물 그릇 분석",
  },
  {
    path: "/kkondae",
    emoji: "☕",
    badge: "NEW",
    title: "숨겨진 꼰대력 & 정신연령 테스트",
    desc: "나는 진짜 쿨한 MZ일까, 겉MZ 속유교보이일까?",
  },
  {
    path: "/procrastination",
    emoji: "⏰",
    badge: "NEW",
    title: "갓생력 vs 미루기 DNA 테스트",
    desc: "작심삼일 확률과 나한테만 통하는 갓생 치트키",
  },
  {
    path: "/ideal-love",
    emoji: "💞",
    badge: "NEW",
    title: "2027 연애운 & 이상형 촉수 테스트",
    desc: "내 이상형 촉은 어디를 향할까? 2027 연애운 점수까지",
  },
  {
    path: "/villain",
    emoji: "🔥",
    badge: "NEW",
    title: "흑화 빌런 & 역린 판독기",
    desc: "진짜 선 넘으면 깨어나는 내 안의 빌런과 절대 역린",
  },
  {
    path: "/intuition",
    emoji: "👁️",
    badge: "NEW",
    title: "신내림급 촉 vs 팔랑귀 판독기",
    desc: "내 촉 적중률과 팔랑귀 방어력, 약점 멘트까지",
  },
  {
    path: "/scent-aura",
    emoji: "🌸",
    badge: "NEW",
    title: "오행 아우라 & 인생 향기 테스트",
    desc: "내 사주 분위기와 딱 맞는 인생 향기 찾기",
  },
  {
    path: "/scent",
    emoji: "🧴",
    badge: "NEW",
    title: "2027 개운 향기 & 시그니처 퍼퓸",
    desc: "부족한 오행을 채우는 2027 개운 향과 상극 향",
  },
  {
    path: "/jealousy",
    emoji: "🌋",
    badge: "NEW",
    title: "질투 레벨 & 집착 온도 테스트",
    desc: "쿨한 척 vs 속으론 활활? 내 집착 온도는 몇 도",
  },
  {
    path: "/groupchat",
    emoji: "💬",
    badge: "NEW",
    title: "사주 × 단톡방 포지션 테스트",
    desc: "분위기 메이커 vs 읽씹 유령, 내 단톡 존재감",
  },
  {
    path: "/drinking",
    emoji: "🍻",
    badge: "NEW",
    title: "사주 × 술자리 텐션 & 흑역사 봉인력",
    desc: "골든벨형 vs 귀가 닌자형, 내 이불킥 확률은",
  },
  {
    path: "/recharge",
    emoji: "🔋",
    badge: "NEW",
    title: "멘탈 방전 & 충전 방식 테스트",
    desc: "쉬어도 피곤하다면? 내 멘탈 배터리 충전법",
  },
  {
    path: "/reconcile",
    emoji: "🕊️",
    badge: "NEW",
    title: "사주 × 싸운 뒤 화해 스타일 테스트",
    desc: "싸우고 먼저 연락하는 쪽은? 내 화해 패턴",
  },
  {
    path: "/travel",
    emoji: "🧳",
    badge: "NEW",
    title: "사주 × 역마살 & 여행 스타일",
    desc: "엑셀 총무형 vs 방랑형, 내 역마 지수는",
  },
  {
    path: "/pokerface",
    emoji: "🃏",
    badge: "NEW",
    title: "거짓말 들통 포인트 & 포커페이스",
    desc: "얼굴이 자백하는 편? 내 들통 확률은",
  },
  {
    path: "/comfort",
    emoji: "🫂",
    badge: "NEW",
    title: "고민 상담 스타일 & 위로 능력치",
    desc: "공감봇 vs 해결사, 내 위로 능력치는",
  },
  {
    path: "/dopamine",
    emoji: "📱",
    badge: "NEW",
    title: "사주 × 도파민 중독 & 숏폼 탈출력",
    desc: "숏폼 감옥 vs 디지털 수도승, 내 집중력은",
  },
  {
    path: "/hwagae",
    emoji: "📚",
    badge: "NEW",
    title: "사주 × 화개살 & 덕질 DNA",
    desc: "정주행형 vs 비밀 덕후, 내 화개 지수는",
  },
  {
    path: "/breakup",
    emoji: "🥀",
    badge: "NEW",
    title: "사주 × 이별 후 미련 & 후유증",
    desc: "프사 탐정 vs 칼정리, 내 미련 지수는",
  },
  {
    path: "/decision",
    emoji: "🤷",
    badge: "NEW",
    title: "사주 × 결정장애 & 선택 스타일",
    desc: "아무거나 거절러 vs 3초 컷, 내 후회 확률은",
  },
  {
    path: "/nunchi",
    emoji: "📡",
    badge: "NEW",
    title: "사주 × 눈치력 만렙 & 거절 난이도",
    desc: "예스맨 vs 단호박, 내 거절 난이도는",
  },
  {
    path: "/spending",
    emoji: "🛒",
    badge: "NEW",
    title: "사주 × 새벽 지름신 & 2027 개운 소비 성향",
    desc: "새벽 결제형 vs 최저가 감별사, 내 지름신은",
  },
  {
    path: "/charisma",
    emoji: "🐯",
    badge: "NEW",
    title: "사주 × 괴강살 & 기 센 사람 판독기",
    desc: "포스 대장 vs 순두부, 내 기세 지수는",
  },
  {
    path: "/foodie",
    emoji: "🍜",
    badge: "NEW",
    title: "사주 × 먹복 & 식탐 본능",
    desc: "한 입만 vs 큰손, 내 먹복 지수는",
  },
  {
    path: "/secret-keeper",
    emoji: "🔐",
    badge: "NEW",
    title: "사주 × 입 무게 & 비밀 유출 확률",
    desc: "금고형 vs 전파형, 내 유출 확률은",
  },
  {
    path: "/gift-sense",
    emoji: "🎀",
    badge: "NEW",
    title: "사주 × 선물 센스 & 2027 개운 럭키템",
    desc: "취향 저격 vs 링크 요청, 내 센스 점수는",
  },
  {
    path: "/night-owl",
    emoji: "🦉",
    badge: "NEW",
    title: "사주 × 아침형 vs 올빼미 DNA 테스트",
    desc: "새벽 5시형 vs 새벽 3시형, 내 리듬은",
  },
  {
    path: "/empathy",
    emoji: "💬",
    badge: "NEW",
    title: "사주 × T/F 공감력 & 고민상담 스타일",
    desc: "팩폭 vs 공감, 내 상담 스타일은",
  },
  {
    path: "/pet",
    emoji: "🐾",
    badge: "NEW",
    title: "사주 × 2027 개운 펫 궁합 & 집사 DNA",
    desc: "찰떡 펫과 내 집사 헌신도는",
  },
  {
    path: "/trope",
    emoji: "🎬",
    badge: "NEW",
    title: "사주 × 주인공 서사 & 2027 반전 시즌",
    desc: "인디 vs 로코, 내 인생 장르는",
  },
  {
    path: "/manifest",
    emoji: "🍀",
    badge: "NEW",
    title: "사주 × 2027 끌어당김 스타일 & 행운 코드",
    desc: "내 행운 자석 지수와 끌어당김 방법은",
  },
  {
    path: "/soundtrack",
    emoji: "🎧",
    badge: "NEW",
    title: "사주 × 2027 인생 책 장르 & 소울 플레이리스트",
    desc: "내 인생 책 장르와 플리 무드는",
  },
  {
    path: "/study",
    emoji: "📚",
    badge: "NEW",
    title: "사주 × 공부 머리 & 문창귀인 테스트",
    desc: "내 공부 머리 유형과 문창귀인은",
  },
  {
    path: "/roommate",
    emoji: "🏠",
    badge: "NEW",
    title: "사주 × 룸메이트 궁합 & 같이 살면 드러나는 본색",
    desc: "같이 살면 드러나는 내 본색은",
  },
  {
    path: "/zombie",
    emoji: "🧟",
    badge: "NEW",
    title: "사주 × 좀비 아포칼립스 생존 역할 테스트",
    desc: "좀비 사태에서 내 역할과 생존 일수는",
  },
  {
    path: "/mbti",
    emoji: "🧩",
    badge: "NEW",
    title: "1분 MBTI 테스트 & 16유형 특징",
    desc: "질문 8개로 내 MBTI 4글자는",
  },
  {
    path: "/spouse",
    emoji: "💍",
    badge: "NEW",
    title: "사주 × 배우자 자리 & 결혼 생활 케미 테스트",
    desc: "결혼하면 나는 어떤 배우자일까",
  },
  {
    path: "/clutter",
    emoji: "📦",
    badge: "NEW",
    title: "사주 × 방 꼬라지 & 물건 못 버리는 DNA 테스트",
    desc: "내 방 혼돈 지수와 못 버리는 이유는",
  },
  {
    path: "/joseon-me",
    emoji: "📜",
    badge: "NEW",
    title: "조선시대에 태어났다면? 나랑 닮은 조선 위인 찾기",
    desc: "위인 50명 중 나와 닮은 사람은",
  },
  {
    path: "/heist",
    emoji: "💎",
    badge: "NEW",
    title: "하이스트 크루 역할 & 검거 확률",
    desc: "설계자일까, 레이저 밟는 사람일까",
  },
  {
    path: "/korea-match",
    emoji: "🇰🇷",
    badge: "GLOBAL",
    title: "🇰🇷 Korea Soul City & K-Food (EN)",
    desc: "외국인 친구와 하는 영어 테스트",
  },
  {
    path: "/roman-empire",
    emoji: "🏛️",
    badge: "GLOBAL",
    title: "🏛️ 2027 Roman Empire & Hyperfixation (EN)",
    desc: "외국인 친구와 하는 영어 테스트",
  },
  {
    path: "/battery",
    emoji: "🪫",
    badge: "GLOBAL",
    title: "🪫 Social Battery & Irish Exit Score (EN)",
    desc: "외국인 친구와 하는 영어 테스트",
  },
  {
    path: "/bag",
    emoji: "👜",
    badge: "GLOBAL",
    title: "👜 What’s In Your Bag & 2027 Lucky Carry (EN)",
    desc: "외국인 친구와 하는 영어 테스트",
  },
  {
    path: "/flags",
    emoji: "🚩",
    badge: "GLOBAL",
    title: "🚩 Beige Flag & Hidden Green Flag (EN)",
    desc: "외국인 친구와 하는 영어 테스트",
  },
  {
    path: "/roadtrip",
    emoji: "🚗",
    badge: "GLOBAL",
    title: "🚗 Road Trip Role & Aux Cord Authority (EN)",
    desc: "외국인 친구와 하는 영어 테스트",
  },
  {
    path: "/plant",
    emoji: "🪴",
    badge: "GLOBAL",
    title: "🪴 PlantTok Archetype & 2027 Lucky Plant (EN)",
    desc: "외국인 친구와 하는 영어 테스트",
  },
];

interface TestFooterProps {
  signal?: Signal;
  currentPath: string;
  giftTitle?: string;
  giftReason?: string;
  coupangKeyword?: string;
  kakaoUrl?: string;
}

export default function TestFooter({
  currentPath,
  signal,
  giftTitle = "이 유형에게 딱 맞는 행운 선물",
  giftReason = "기운을 보완해 주는 작은 선물로 일상의 흐름을 바꿔보세요.",
  coupangKeyword,
  kakaoUrl,
}: TestFooterProps) {
  // Keep regular search links separate from affiliate placements.
  const choices = getKakaoGiftLinks(coupangKeyword);
  const words = (coupangKeyword || "").split(/\s+/).filter(w=>w.length>1);
  const score = (name:string)=>words.filter(w=>name.includes(w)).length;
  const matchedLink = [...choices].sort((a,b)=>score(b.name)-score(a.name))[0];
  const giftUrl = kakaoUrl || matchedLink?.url;
  const giftButtonLabel = matchedLink && matchedLink.url===giftUrl ? "카카오 선물하기 · "+matchedLink.name : "카카오 선물하기에서 보기";
  const coupangLink = getCoupangLink(coupangKeyword);
  const coupangLabel = coupangLink?.url ? coupangLink.query : coupangKeyword;
  const coupangUrl =
    coupangLink?.url ||
    `https://www.coupang.com/np/search?q=${encodeURIComponent(coupangKeyword ?? "")}`;

  return (
    <div className="space-y-6">
      {/* 카카오톡 선물하기 큐레이터 영역 */}
      <section className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/30 space-y-3">
        <p className="text-xs font-bold text-amber-300">🎁 결과에 어울리는 선물 · 제휴 링크로 구매 시 수수료를 받을 수 있어요</p>
        <p className="text-base font-bold text-white">{giftTitle}</p>
        <p className="text-xs text-slate-300 leading-relaxed">{giftReason}</p>

        <div className="flex flex-col gap-2 pt-1">
          {giftUrl && <> <a
            data-store="kakao" data-slot="result"
            href={giftUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-[#FEE500] hover:opacity-95 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
          >
            <Gift className="w-4 h-4 shrink-0" />
            <span className="truncate">{giftButtonLabel}</span>
          </a>

          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 space-y-1 break-all">
            <p>이 포스팅은 선물하기 큐레이터 활동의 일환으로, 주문 발생 시 일정액의 수수료를 제공받습니다.</p>
            <span className="text-amber-300 block">{giftUrl}</span>
          </div>

          </>}
          {coupangKeyword && (
            <a
              data-store={coupangLink?.url ? "coupang" : undefined} data-slot="result"
              href={coupangUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 text-sm font-bold text-amber-200 border border-amber-300/40 py-3 px-3 rounded-xl hover:bg-amber-300/10"
            >
              쿠팡에서 &lsquo;{coupangLabel}&rsquo; 보기 <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </section>

      <RelatedTests currentPath={currentPath} signal={signal} />
      {currentPath!=="/daily"&&<ReturnLinks />}

      {/* 쿠팡 배너: 위아래 버튼·링크와 떨어뜨려 실수 클릭을 막음 */}
      <div className="py-8">
        <CoupangBanner />
      </div>

      {/* 선물 추천기 바로가기 */}
      <Link
        href="/gift"
        className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-amber-500/40 hover:border-amber-400 transition"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎁</span>
          <div>
            <p className="text-sm font-bold text-white">이 사람한테 뭐 사 주지?</p>
            <p className="text-xs text-slate-400 mt-0.5">성별·연령대·예산만 고르면 선물 3개 추천</p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-amber-300 shrink-0" />
      </Link>

      <p className="text-[11px] text-center text-slate-600 pt-1 leading-relaxed">
        이 포스팅은 쿠팡 파트너스 및 선물하기 큐레이터 활동의 일환으로, 주문 발생 시 일정액의 수수료를 제공받습니다.
      </p>
    </div>
  );
}

export function RelatedTests({currentPath,signal}: {currentPath: string;signal?:Signal}) {
  const choices = ALL_TESTS.filter(test => !englishOnly.includes(test.path.slice(1)));
  const {ids,why} = nextTests(currentPath.slice(1), choices.map(test => test.path.slice(1)),signal);
  const recommendedTests = ids.map(id => choices.find(test => test.path === "/" + id)!);
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-bold text-slate-200">
          이어서 해볼 테스트
        </h3>
        <Link
          href="/"
          className="text-xs text-rose-300 hover:text-rose-200 font-semibold flex items-center gap-1"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          전체 보기
        </Link>
      </div>

      <div className="space-y-2.5">
        <NextPick href={recommendedTests[0].path} title={recommendedTests[0].title} why={why}/>
        {recommendedTests.slice(1).map((test) => (
          <Link
            data-recommendation="secondary"
            key={test.path}
            href={test.path}
            className="flex items-center justify-between gap-2 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-rose-500/50 transition group"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-2xl">{test.emoji}</span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold break-keep text-balance text-white group-hover:text-rose-300 transition">
                    {test.title}
                  </span>
                  <span className="hidden sm:inline-block shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                    {test.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-400 break-keep mt-0.5">{test.desc}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0 text-slate-500 group-hover:text-rose-300 shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  );
}

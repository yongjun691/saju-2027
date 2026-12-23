"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles, ArrowRight, BookOpen, Gift } from "lucide-react";
import { KAKAO_CURATOR_URL } from "@/components/TestFooter";

type Category = "all" | "saju" | "relation" | "fun";

interface TestCard {
  href: string;
  category: Exclude<Category, "all">;
  emoji: string;
  badge: string;
  badgeColor: string;
  gradient: string;
  title: string;
  desc: string;
  tags: string[];
}

const TEST_CARDS: TestCard[] = [
  {
    href: "/saju-2027",
    category: "saju",
    emoji: "🐑",
    badge: "인기 1위",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    gradient: "from-rose-950/70 via-slate-900 to-slate-900 border-rose-500/30",
    title: "2027 정미년 사주 수호령 & 궁합",
    desc: "내 60갑자 수호령 카드와 2027 재물·연애·직장운 점수, 친구·연인과 1:1 궁합까지 확인!",
    tags: ["#2027운세", "#60갑자", "#1대1궁합"],
  },
  {
    href: "/cutoff",
    category: "relation",
    emoji: "✂️",
    badge: "바이럴 HOT",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    gradient: "from-rose-950/60 via-slate-900 to-slate-900 border-rose-500/30",
    title: "내 손절 버튼 & 차단 속도 테스트",
    desc: "겉으론 웃고 있지만 속으로 이미 손절한 순간은? 내 참을성 한계와 발작 버튼 분석!",
    tags: ["#손절버튼", "#인간관계", "#팩폭주의"],
  },
  {
    href: "/flirting",
    category: "relation",
    emoji: "💘",
    badge: "공유 1위",
    badgeColor: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30",
    gradient: "from-fuchsia-950/60 via-slate-900 to-slate-900 border-fuchsia-500/30",
    title: "내 도화살 & 플러팅 능력치 테스트",
    desc: "나도 모르게 사람 홀리는 무의식 유죄 플러팅 기술과 타고난 도화살 수치는 몇 %?",
    tags: ["#도화살", "#무의식플러팅", "#유죄인간"],
  },
  {
    href: "/pastlife",
    category: "fun",
    emoji: "📜",
    badge: "재미 HOT",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    gradient: "from-amber-950/55 via-slate-900 to-slate-900 border-amber-500/30",
    title: "내 전생 직업 & 현생 치트키",
    desc: "전생에 천재 거상? 비밀 암행어사? 전생에서 물려받은 숨은 재능과 현생 대박 치트키!",
    tags: ["#전생직업", "#현생치트키", "#사주카르마"],
  },
  {
    href: "/persona",
    category: "saju",
    emoji: "🎭",
    badge: "추천",
    badgeColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    gradient: "from-violet-950/60 via-slate-900 to-slate-900 border-violet-500/30",
    title: "사주 × 본캐 vs 부캐 테스트",
    desc: "타고난 사주 기질(본캐)과 사회생활 가면(부캐)의 일치율은 몇 %? 번아웃 위험도까지 분석!",
    tags: ["#본캐부캐", "#가면일치율", "#번아웃"],
  },
  {
    href: "/impression",
    category: "relation",
    emoji: "👀",
    badge: "NEW",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    gradient: "from-indigo-950/60 via-slate-900 to-slate-900 border-indigo-500/30",
    title: "첫인상 vs 친해진 후 반전 테스트",
    desc: "남들이 보는 내 첫인상과 친해진 후 찐모습의 반전 갭! 초면에 자주 듣는 오해까지 팩폭!",
    tags: ["#첫인상", "#반전매력", "#겉바속촉"],
  },
  {
    href: "/helper",
    category: "saju",
    emoji: "🧭",
    badge: "NEW",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    gradient: "from-emerald-950/60 via-slate-900 to-slate-900 border-emerald-500/30",
    title: "2027 귀인 & 악연 판독기",
    desc: "2027년 내 운을 뚫어줄 귀인의 특징과 절대 피해야 할 에너지 뱀파이어 유형 감별!",
    tags: ["#2027귀인", "#악연필터", "#인복사주"],
  },
  {
    href: "/love",
    category: "relation",
    emoji: "💔",
    badge: "추천",
    badgeColor: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    gradient: "from-pink-950/60 via-slate-900 to-slate-900 border-pink-500/30",
    title: "사주 × 연애 흑역사 테스트",
    desc: "왜 매번 비슷한 사람한테 끌리고 똑같이 싸울까? 내 사주 속 연애 패망 패턴과 찰떡 연인!",
    tags: ["#연애흑역사", "#금사빠진단", "#찰떡궁합"],
  },
  {
    href: "/money",
    category: "saju",
    emoji: "💰",
    badge: "추천",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    gradient: "from-amber-950/50 via-slate-900 to-slate-900 border-amber-500/30",
    title: "직장인 생존 & 부자 DNA 테스트",
    desc: "월급 모으기형 vs 투자·사업가형? 내 사주 재물 그릇과 2027년 돈 새는 구멍 막는 법!",
    tags: ["#부자DNA", "#재물그릇", "#직장인생존"],
  },
  {
    href: "/kkondae",
    category: "fun",
    emoji: "☕",
    badge: "NEW",
    badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    gradient: "from-orange-950/55 via-slate-900 to-slate-900 border-orange-500/30",
    title: "숨겨진 꼰대력 & 정신연령 테스트",
    desc: "나는 진짜 쿨한 MZ일까, 겉만 MZ인 유교보이일까? 내 진짜 정신연령과 발작 포인트!",
    tags: ["#숨은꼰대력", "#정신연령", "#겉MZ속유교"],
  },
  {
    href: "/procrastination",
    category: "fun",
    emoji: "⏰",
    badge: "NEW",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    gradient: "from-cyan-950/55 via-slate-900 to-slate-900 border-cyan-500/30",
    title: "갓생력 vs 미루기 DNA 테스트",
    desc: "작심삼일 확률 몇 %? 내가 자꾸 일을 미루는 진짜 심리적 이유와 나만의 갓생 치트키!",
    tags: ["#갓생력", "#미루기DNA", "#벼락치기"],
  },
  {
    href: "/ideal-love",
    category: "relation",
    emoji: "💞",
    badge: "NEW",
    badgeColor: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    gradient: "from-pink-950/60 via-slate-900 to-slate-900 border-pink-500/30",
    title: "2027 연애운 & 이상형 촉수 테스트",
    desc: "얼굴파? 대화파? 다정파? 불나방파? 내 이상형 촉수 방향과 2027 정미년 연애운 점수까지!",
    tags: ["#2027연애운", "#이상형테스트", "#솔로탈출"],
  },
  {
    href: "/villain",
    category: "relation",
    emoji: "🔥",
    badge: "NEW",
    badgeColor: "bg-red-500/20 text-red-300 border-red-500/30",
    gradient: "from-red-950/60 via-slate-900 to-slate-900 border-red-500/30",
    title: "흑화 빌런 & 역린 판독기",
    desc: "평소엔 순해도 선 넘으면 무서운 사주? 내 흑화 빌런 유형과 절대 건드리면 안 되는 역린까지!",
    tags: ["#흑화빌런", "#역린", "#성격테스트"],
  },
  {
    href: "/intuition",
    category: "fun",
    emoji: "👁️",
    badge: "NEW",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    gradient: "from-teal-950/60 via-slate-900 to-slate-900 border-teal-500/30",
    title: "신내림급 촉 vs 팔랑귀 판독기",
    desc: "사람 볼 때 내 촉은 소름 돋게 맞을까, 말 몇 마디에 넘어갈까? 촉 적중률과 약점 멘트 공개!",
    tags: ["#촉테스트", "#팔랑귀", "#직감력"],
  },
  {
    href: "/scent-aura",
    category: "saju",
    emoji: "🌸",
    badge: "NEW",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-slate-900 border-sky-500/30",
    title: "오행 아우라 & 인생 향기 테스트",
    desc: "생년월일만 넣으면 내 사주 분위기와 딱 맞는 인생 향기와 아우라 온도를 찾아드려요!",
    tags: ["#인생향수", "#아우라", "#오행"],
  },
  {
    href: "/scent",
    category: "saju",
    emoji: "🧴",
    badge: "NEW",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    gradient: "from-purple-950/60 via-slate-900 to-slate-900 border-purple-500/30",
    title: "사주 × 2027 개운 향기 & 시그니처 퍼퓸",
    desc: "내 사주에 부족한 오행을 채워 줄 2027 개운 향과 잔향 호감도, 피해야 할 상극 향까지!",
    tags: ["#개운향수", "#시그니처퍼퓸", "#2027운세"],
  },
  {
    href: "/jealousy",
    category: "relation",
    emoji: "🌋",
    badge: "NEW",
    badgeColor: "bg-lime-500/20 text-lime-300 border-lime-500/30",
    gradient: "from-lime-950/60 via-slate-900 to-slate-900 border-lime-500/30",
    title: "질투 레벨 & 집착 온도 테스트",
    desc: "쿨한 척 vs 속으론 활활? 연인·친구 사이에서 내 질투 표현 방식과 집착 온도는 몇 도?",
    tags: ["#질투", "#집착온도", "#연애심리"],
  },
  {
    href: "/groupchat",
    category: "fun",
    emoji: "💬",
    badge: "NEW",
    badgeColor: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    gradient: "from-yellow-950/50 via-slate-900 to-slate-900 border-yellow-500/30",
    title: "사주 × 단톡방 포지션 테스트",
    desc: "단톡방에서 나는 분위기 메이커일까, 읽씹 유령일까? 내 단톡 포지션과 존재감 지수!",
    tags: ["#단톡방", "#읽씹", "#친구태그"],
  },
  {
    href: "/drinking",
    category: "fun",
    emoji: "🍻",
    badge: "NEW",
    badgeColor: "bg-green-500/20 text-green-300 border-green-500/30",
    gradient: "from-green-950/60 via-slate-900 to-slate-900 border-green-500/30",
    title: "사주 × 술자리 텐션 & 흑역사 봉인력",
    desc: "술만 들어가면 본캐 등판? 골든벨형부터 귀가 닌자형까지, 내 술자리 캐릭터와 이불킥 확률!",
    tags: ["#술자리", "#흑역사", "#술친구태그"],
  },
  {
    href: "/recharge",
    category: "fun",
    emoji: "🔋",
    badge: "NEW",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    gradient: "from-blue-950/60 via-slate-900 to-slate-900 border-blue-500/30",
    title: "멘탈 방전 & 충전 방식 테스트",
    desc: "쉬어도 피곤하다면 충전 방법이 틀린 것! 사주로 보는 내 멘탈 배터리 사용 설명서",
    tags: ["#번아웃", "#멘탈충전", "#힐링"],
  },
  {
    href: "/reconcile",
    category: "relation",
    emoji: "🕊️",
    badge: "NEW",
    badgeColor: "bg-stone-400/20 text-stone-200 border-stone-400/30",
    gradient: "from-stone-900/70 via-slate-900 to-slate-900 border-stone-400/30",
    title: "사주 × 싸운 뒤 화해 스타일 테스트",
    desc: "싸우고 나서 먼저 연락하는 쪽은 누구? 연인·친구와 다툰 뒤 내 화해 패턴과 뒤끝 지수!",
    tags: ["#화해", "#연애싸움", "#뒤끝지수"],
  },
  {
    href: "/travel",
    category: "saju",
    emoji: "🧳",
    badge: "NEW",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-amber-950/50 border-sky-400/30",
    title: "사주 × 역마살 & 여행 스타일 테스트",
    desc: "내 사주에 역마 기운이 있을까? 역마 지수와 여행만 가면 튀어나오는 내 본모습까지!",
    tags: ["#역마살", "#여행스타일", "#여행친구태그"],
  },
  {
    href: "/pokerface",
    category: "fun",
    emoji: "🃏",
    badge: "NEW",
    badgeColor: "bg-zinc-400/20 text-zinc-200 border-zinc-400/30",
    gradient: "from-zinc-800/70 via-slate-900 to-red-950/40 border-zinc-400/30",
    title: "거짓말 들통 포인트 & 포커페이스 테스트",
    desc: "나만 모르는 내 거짓말 티 나는 순간! 포커페이스 지수와 들통 확률은 몇 %?",
    tags: ["#포커페이스", "#거짓말", "#친구태그"],
  },
  {
    href: "/comfort",
    category: "relation",
    emoji: "🫂",
    badge: "NEW",
    badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    gradient: "from-orange-950/60 via-slate-900 to-rose-950/50 border-orange-400/30",
    title: "고민 상담 스타일 & 위로 능력치 테스트",
    desc: "친구가 울면서 전화했을 때 나는 공감봇일까, 해결사일까? 내 위로 능력치와 팩폭 위험도!",
    tags: ["#고민상담", "#위로", "#공감vs해결"],
  },
  {
    href: "/dopamine",
    category: "fun",
    emoji: "📱",
    badge: "NEW",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    gradient: "from-fuchsia-950/60 via-slate-900 to-cyan-950/60 border-cyan-400/30",
    title: "사주 × 도파민 중독 & 숏폼 탈출력",
    desc: "1.5배속에 무한 스크롤, 영상 보면서 또 폰? 내 도파민 중독 지수와 집중력 골든타임은 몇 분!",
    tags: ["#도파민중독", "#숏폼탈출", "#집중력"],
  },
  {
    href: "/hwagae",
    category: "saju",
    emoji: "📚",
    badge: "NEW",
    badgeColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    gradient: "from-violet-950/60 via-slate-900 to-indigo-950/60 border-violet-400/30",
    title: "사주 × 화개살 & 덕질 DNA 테스트",
    desc: "한번 꽂히면 끝장 보는 사주? 내 사주 속 화개 지수와 입덕부터 탈덕까지의 덕질 패턴!",
    tags: ["#화개살", "#덕질", "#과몰입"],
  },
  {
    href: "/breakup",
    category: "relation",
    emoji: "🥀",
    badge: "NEW",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    gradient: "from-rose-950/60 via-slate-900 to-indigo-950/60 border-rose-400/30",
    title: "사주 × 이별 후 미련 & 후유증 테스트",
    desc: "헤어진 다음 날 나는 멀쩡할까, 새벽 2시에 프사를 볼까? 내 미련 지수와 이별 후폭풍 패턴!",
    tags: ["#이별", "#미련", "#후폭풍"],
  },
  {
    href: "/decision",
    category: "fun",
    emoji: "🤷",
    badge: "NEW",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    gradient: "from-emerald-950/60 via-slate-900 to-lime-950/60 border-emerald-400/30",
    title: "사주 × 결정장애 & 선택 스타일 테스트",
    desc: "점심 메뉴 고르는 데 30분, 결론은 '아무거나'? 내 결정장애 지수와 선택 후회 확률은 몇 %!",
    tags: ["#결정장애", "#아무거나", "#친구태그"],
  },
  {
    href: "/nunchi",
    category: "relation",
    emoji: "📡",
    badge: "NEW",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    gradient: "from-indigo-950/60 via-slate-900 to-teal-950/60 border-indigo-400/30",
    title: "사주 × 눈치력 만렙 & 거절 난이도",
    desc: "남 부탁 거절 못 하고 혼자 앓는 사주? 내 눈치 레이더 감도와 거절 멘트 발사 난이도!",
    tags: ["#눈치", "#거절못하는사람", "#인간관계"],
  },
  {
    href: "/spending",
    category: "fun",
    emoji: "🛒",
    badge: "NEW",
    badgeColor: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    gradient: "from-pink-950/60 via-slate-900 to-amber-950/60 border-pink-400/30",
    title: "사주 × 새벽 지름신 & 2027 개운 소비 성향",
    desc: "무료배송 맞추려다 3만 원 더 쓰는 사람? 내 지름신 강림 확률과 2027 개운 소비 포인트!",
    tags: ["#지름신", "#무료배송", "#텅장"],
  },
  {
    href: "/charisma",
    category: "saju",
    emoji: "🐯",
    badge: "NEW",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    gradient: "from-amber-950/60 via-slate-900 to-red-950/60 border-amber-400/30",
    title: "사주 × 괴강살 & 기 센 사람 판독기",
    desc: "가만히 있어도 '기 세 보인다'는 말 듣는 사주? 내 기세 지수와 첫인상 오해 확률은 몇 %!",
    tags: ["#괴강살", "#기센사주", "#카리스마"],
  },
  {
    href: "/foodie",
    category: "fun",
    emoji: "🍜",
    badge: "NEW",
    badgeColor: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    gradient: "from-yellow-950/60 via-slate-900 to-orange-950/60 border-yellow-400/30",
    title: "사주 × 먹복 & 식탐 본능 테스트",
    desc: "배부른데 디저트 배는 따로? 내 사주의 먹복 지수와 '한 입만' 위험도!",
    tags: ["#먹복", "#한입만", "#밥친구태그"],
  },
  {
    href: "/secret-keeper",
    category: "relation",
    emoji: "🔐",
    badge: "NEW",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    gradient: "from-blue-950/60 via-slate-900 to-slate-950/60 border-blue-400/30",
    title: "사주 × 입 무게 & 비밀 유출 확률 테스트",
    desc: "'너한테만 말하는 건데'를 나는 몇 명에게 했을까? 내 입 무게와 비밀 유출 확률!",
    tags: ["#입무게", "#너한테만", "#비밀친구"],
  },
  {
    href: "/gift-sense",
    category: "saju",
    emoji: "🎀",
    badge: "NEW",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    gradient: "from-teal-950/60 via-slate-900 to-pink-950/60 border-teal-400/30",
    title: "사주 × 선물 센스 & 2027 개운 럭키템",
    desc: "선물 고르는 센스는 몇 점? 내 선물 취향과 2027년 나에게 맞는 개운 럭키템까지!",
    tags: ["#선물센스", "#2027럭키템", "#생일친구태그"],
  },
  {
    href: "/night-owl",
    category: "fun",
    emoji: "🦉",
    badge: "NEW",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    gradient: "from-purple-950/60 via-slate-900 to-indigo-950/60 border-purple-400/30",
    title: "사주 × 아침형 vs 올빼미 DNA 테스트",
    desc: "내 몸은 새벽 5시형일까, 새벽 3시형일까? 일지 동물 시간대로 보는 아침형 지수와 밤 집중력!",
    tags: ["#아침형인간", "#올빼미", "#생활리듬"],
  },
  {
    href: "/empathy",
    category: "relation",
    emoji: "💬",
    badge: "NEW",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    gradient: "from-cyan-950/60 via-slate-900 to-sky-950/60 border-cyan-400/30",
    title: "사주 × T/F 공감력 & 고민상담 스타일",
    desc: "'나 우울해서 빵 샀어'에 뭐라고 답해? 내 팩폭 vs 공감 비율과 찰떡 상담 메이트!",
    tags: ["#너T야", "#공감력", "#고민상담"],
  },
  {
    href: "/pet",
    category: "saju",
    emoji: "🐾",
    badge: "NEW",
    badgeColor: "bg-green-500/20 text-green-300 border-green-500/30",
    gradient: "from-green-950/60 via-slate-900 to-lime-950/60 border-green-400/30",
    title: "사주 × 2027 개운 펫 궁합 & 집사 DNA",
    desc: "고양이일까 강아지일까? 내 오행과 찰떡인 반려동물과 집사 헌신도!",
    tags: ["#반려동물", "#집사", "#2027개운"],
  },
  {
    href: "/trope",
    category: "fun",
    emoji: "🎬",
    badge: "NEW",
    badgeColor: "bg-red-500/20 text-red-300 border-red-500/30",
    gradient: "from-red-950/60 via-slate-900 to-orange-950/60 border-red-400/30",
    title: "사주 × 주인공 서사 & 2027 반전 시즌",
    desc: "내 인생은 어떤 장르의 영화일까? 주인공 에너지와 2027년 반전 시즌까지!",
    tags: ["#주인공서사", "#인생영화", "#2027반전"],
  },
  {
    href: "/manifest",
    category: "saju",
    emoji: "🍀",
    badge: "NEW",
    badgeColor: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    gradient: "from-yellow-950/60 via-slate-900 to-amber-950/60 border-yellow-400/30",
    title: "사주 × 2027 끌어당김 스타일 & 행운 코드",
    desc: "내 끌어당김은 왜 아직 안 통했을까? 2027년 운을 가장 빨리 현실로 만드는 방법!",
    tags: ["#끌어당김", "#행운코드", "#2027운세"],
  },
  {
    href: "/soundtrack",
    category: "fun",
    emoji: "🎧",
    badge: "NEW",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    gradient: "from-blue-950/60 via-slate-900 to-violet-950/60 border-blue-400/30",
    title: "사주 × 2027 인생 책 장르 & 소울 플레이리스트",
    desc: "생년월일로 찾는 2027년 인생 책 장르와 밤 드라이브 플레이리스트 무드!",
    tags: ["#인생책", "#플레이리스트", "#취향테스트"],
  },
  {
    href: "/study",
    category: "saju",
    emoji: "📚",
    badge: "NEW",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    gradient: "from-teal-950/60 via-slate-900 to-cyan-950/60 border-teal-400/30",
    title: "사주 × 공부 머리 & 문창귀인 테스트",
    desc: "내 일주로 보는 타고난 공부 머리 유형과 시험장 멘탈, 일주 속 문창귀인까지 체크!",
    tags: ["#공부머리", "#문창귀인", "#시험운"],
  },
  {
    href: "/roommate",
    category: "relation",
    emoji: "🏠",
    badge: "NEW",
    badgeColor: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30",
    gradient: "from-fuchsia-950/60 via-slate-900 to-pink-950/60 border-fuchsia-400/30",
    title: "사주 × 룸메이트 궁합 & 같이 살면 드러나는 본색",
    desc: "같이 살아보면 튀어나오는 내 생활 본색과 찰떡 룸메이트 일간, 실제 룸메와 동거 궁합까지!",
    tags: ["#룸메이트", "#동거궁합", "#생활본색"],
  },
  {
    href: "/zombie",
    category: "fun",
    emoji: "🧟",
    badge: "NEW",
    badgeColor: "bg-lime-500/20 text-lime-300 border-lime-500/30",
    gradient: "from-lime-950/60 via-slate-900 to-emerald-950/60 border-lime-400/30",
    title: "사주 × 좀비 아포칼립스 생존 역할 테스트",
    desc: "좀비 사태가 터지면 나는 어떤 역할로, 며칠이나 버틸까? 생존 일수와 오행 생존 무기 공개!",
    tags: ["#좀비", "#생존테스트", "#아포칼립스"],
  },
  {
    href: "/spouse",
    category: "relation",
    emoji: "💍",
    badge: "NEW",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    gradient: "from-rose-950/60 via-slate-900 to-pink-950/60 border-rose-400/30",
    title: "사주 × 배우자 자리 & 결혼 생활 케미 테스트",
    desc: "결혼하면 나는 어떤 배우자일까? 내 사주 속 배우자 자리(일지)와 첫 부부싸움 주제까지!",
    tags: ["#배우자자리", "#결혼생활", "#부부케미"],
  },
  {
    href: "/clutter",
    category: "fun",
    emoji: "📦",
    badge: "NEW",
    badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    gradient: "from-orange-950/60 via-slate-900 to-amber-950/60 border-orange-400/30",
    title: "사주 × 방 꼬라지 & 물건 못 버리는 DNA 테스트",
    desc: "‘언젠가 쓰겠지’ 하고 모아 둔 쇼핑백, 몇 개? 내 방 혼돈 지수와 물건 못 버리는 진짜 이유!",
    tags: ["#방정리", "#창고사주", "#대청소"],
  },
  {
    href: "/korea-match",
    category: "fun",
    emoji: "🇰🇷",
    badge: "GLOBAL",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-rose-950/60 border-sky-400/30",
    title: "🇰🇷 Korea Soul City & K-Food (EN)",
    desc: "외국인 친구에게 공유하기 좋은 영어 테스트! 생년월일로 보는 나의 한국 소울 시티와 K-푸드, 2027 추천 여행 시기.",
    tags: ["#외국인친구", "#한국여행", "#영어테스트"],
  },
  {
    href: "/roman-empire",
    category: "fun",
    emoji: "🏛️",
    badge: "GLOBAL",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-amber-950/60 border-sky-400/30",
    title: "🏛️ 2027 Roman Empire & Hyperfixation (EN)",
    desc: "외국인 친구에게 공유하기 좋은 영어 테스트! 새벽 2시에 머릿속을 떠나지 않는 나만의 집착 주제와 과몰입 지수.",
    tags: ["#외국인친구", "#RomanEmpire", "#영어테스트"],
  },
  {
    href: "/battery",
    category: "fun",
    emoji: "🪫",
    badge: "GLOBAL",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-teal-950/60 border-sky-400/30",
    title: "🪫 Social Battery & Irish Exit Score (EN)",
    desc: "외국인 친구에게 공유하기 좋은 영어 테스트! 소셜 배터리 용량과 모임에서 몰래 빠져나갈 확률, 2027 충전법.",
    tags: ["#외국인친구", "#소셜배터리", "#영어테스트"],
  },
  {
    href: "/bag",
    category: "saju",
    emoji: "👜",
    badge: "GLOBAL",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-rose-950/60 border-sky-400/30",
    title: "👜 What’s In Your Bag & 2027 Lucky Carry (EN)",
    desc: "외국인 친구에게 공유하기 좋은 영어 테스트! 사주로 보는 내 가방 성격과 2027 오행 럭키 아이템.",
    tags: ["#외국인친구", "#왓츠인마이백", "#영어테스트"],
  },
  {
    href: "/mbti",
    category: "fun",
    emoji: "🧩",
    badge: "NEW",
    badgeColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    gradient: "from-violet-950/60 via-slate-900 to-indigo-950/60 border-violet-400/30",
    title: "1분 MBTI 테스트 & 16유형 특징",
    desc: "질문 8개로 내 MBTI 4글자와 강점·주의점, 16유형 특징까지! 영어판도 있어 외국인 친구와 함께 해 보세요.",
    tags: ["#MBTI", "#성격유형", "#16유형"],
  },
  {
    href: "/flags",
    category: "relation",
    emoji: "🚩",
    badge: "GLOBAL",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-yellow-950/60 border-sky-400/30",
    title: "🚩 Beige Flag & Hidden Green Flag (EN)",
    desc: "외국인 친구에게 공유하기 좋은 영어 테스트! 나쁘진 않은데 묘하게 특이한 내 버릇(베이지 플래그)과 숨은 매력.",
    tags: ["#외국인친구", "#베이지플래그", "#영어테스트"],
  },
  {
    href: "/roadtrip",
    category: "fun",
    emoji: "🚗",
    badge: "GLOBAL",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-orange-950/60 border-sky-400/30",
    title: "🚗 Road Trip Role & Aux Cord Authority (EN)",
    desc: "외국인 친구에게 공유하기 좋은 영어 테스트! 로드트립에서 내 역할과 음악 선곡 신뢰도, 2027 행운의 여행지 무드.",
    tags: ["#외국인친구", "#로드트립", "#영어테스트"],
  },
  {
    href: "/plant",
    category: "saju",
    emoji: "🪴",
    badge: "GLOBAL",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    gradient: "from-sky-950/60 via-slate-900 to-green-950/60 border-sky-400/30",
    title: "🪴 PlantTok Archetype & 2027 Lucky Plant (EN)",
    desc: "외국인 친구에게 공유하기 좋은 영어 테스트! 식물 집사 유형과 식물 생존율, 오행으로 고른 2027 행운의 반려식물.",
    tags: ["#외국인친구", "#반려식물", "#영어테스트"],
  },
];

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "전체 (53)" },
  { id: "saju", label: "🔮 사주·운세" },
  { id: "relation", label: "💘 연애·관계" },
  { id: "fun", label: "🤣 밈·팩폭" },
];

function HubContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inviterIlju = searchParams.get("from");
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  useEffect(() => {
    if (inviterIlju) {
      router.replace(`/saju-2027?${searchParams.toString()}`);
    }
  }, [inviterIlju, router, searchParams]);

  if (inviterIlju) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
        <p className="text-sm text-slate-400">궁합 화면으로 이동 중...</p>
      </main>
    );
  }

  const filteredCards =
    activeCategory === "all"
      ? TEST_CARDS
      : TEST_CARDS.filter((card) => card.category === activeCategory);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        {/* 히어로 배너 */}
        <header className="text-center space-y-3 pt-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            가입 없이 1분 컷 · 53종 무료 사주×심리테스트
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white leading-tight">
            사주×심리<span className="text-rose-400">.zip</span>
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            타고난 만세력 사주 기질과 지금 내 심리 상태를 결합해
            <br />
            소름 돋는 본캐·연애·재물·전생 유형을 풀어드립니다.
          </p>
        </header>

        {/* 선물 추천기 바로가기 */}
        <Link
          href="/gift"
          className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/10 border border-amber-500/40 hover:border-amber-400 transition"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎁</span>
            <div>
              <p className="text-sm font-extrabold text-white">뭐 사 주지? 30초 선물 추천기</p>
              <p className="text-xs text-slate-300">성별·연령대·예산만 고르면 선물 3개 추천</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-300 shrink-0" />
        </Link>

        {/* 카테고리 필터 탭 */}
        <div className="grid grid-cols-4 gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-rose-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 테스트 카드 목록 */}
        <section className="space-y-3.5">
          {filteredCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`block p-5 rounded-3xl bg-gradient-to-br ${card.gradient} border hover:scale-[1.01] transition shadow-lg group`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl">{card.emoji}</span>
                  <div>
                    <span
                      className={`inline-block text-[10px] px-2 py-0.5 rounded-full border font-bold mb-1 ${card.badgeColor}`}
                    >
                      {card.badge}
                    </span>
                    <h2 className="text-base font-extrabold text-white group-hover:text-rose-200 transition">
                      {card.title}
                    </h2>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white shrink-0 mt-1 transition" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mt-3">{card.desc}</p>

              <div className="flex flex-wrap gap-1.5 mt-3.5">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-950/70 text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </section>

        {/* 60갑자 도감 바로가기 */}
        <Link
          href="/ilju"
          className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-amber-300">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">60갑자 사주 수호령 도감</p>
              <p className="text-xs text-slate-400">모든 일주 캐릭터와 기질 한눈에 구경하기</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500" />
        </Link>

        {/* 카톡 선물하기 큐레이터 영역 */}
        <section className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
          <a
            href={KAKAO_CURATOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 rounded-xl bg-[#FEE500] hover:opacity-95 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
          >
            <Gift className="w-4 h-4" />
            오늘의 개운 &amp; 행운 선물 구경하기
          </a>
          <p className="text-[11px] text-slate-500 text-center leading-relaxed break-all">
            이 포스팅은 선물하기 큐레이터 활동의 일환으로, 주문 발생 시 일정액의 수수료를 제공받습니다.
            <br />
            <a
              href={KAKAO_CURATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300/80 underline"
            >
              {KAKAO_CURATOR_URL}
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <HubContent />
    </Suspense>
  );
}

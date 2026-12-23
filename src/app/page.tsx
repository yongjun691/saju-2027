"use client";

import React, { useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Gift } from "lucide-react";
import { KAKAO_CURATOR_URL } from "@/components/TestFooter";

import Hub from "@/components/Hub";
const items = [
  {
    "id": "saju-2027",
    "icon": "🐑",
    "title": "2027 정미년 사주 수호령 & 궁합"
  },
  {
    "id": "cutoff",
    "icon": "✂️",
    "title": "내 손절 버튼 & 차단 속도"
  },
  {
    "id": "flirting",
    "icon": "💘",
    "title": "내 도화살 & 플러팅 능력치"
  },
  {
    "id": "pastlife",
    "icon": "📜",
    "title": "내 전생 직업 & 현생 치트키"
  },
  {
    "id": "persona",
    "icon": "🎭",
    "title": "본캐 vs 부캐"
  },
  {
    "id": "impression",
    "icon": "👀",
    "title": "첫인상 vs 친해진 후 반전"
  },
  {
    "id": "helper",
    "icon": "🧭",
    "title": "2027 귀인 & 악연 판독기"
  },
  {
    "id": "love",
    "icon": "💔",
    "title": "연애 흑역사"
  },
  {
    "id": "money",
    "icon": "💰",
    "title": "직장인 생존 & 부자 DNA"
  },
  {
    "id": "kkondae",
    "icon": "☕",
    "title": "숨겨진 꼰대력 & 정신연령"
  },
  {
    "id": "procrastination",
    "icon": "⏰",
    "title": "갓생력 vs 미루기 DNA"
  },
  {
    "id": "ideal-love",
    "icon": "💞",
    "title": "2027 연애운 & 이상형 촉수"
  },
  {
    "id": "villain",
    "icon": "🔥",
    "title": "흑화 빌런 & 역린 판독기"
  },
  {
    "id": "intuition",
    "icon": "👁️",
    "title": "신내림급 촉 vs 팔랑귀 판독기"
  },
  {
    "id": "scent-aura",
    "icon": "🌸",
    "title": "오행 아우라 & 인생 향기"
  },
  {
    "id": "scent",
    "icon": "🧴",
    "title": "2027 개운 향기 & 시그니처 퍼퓸"
  },
  {
    "id": "jealousy",
    "icon": "🌋",
    "title": "질투 레벨 & 집착 온도"
  },
  {
    "id": "groupchat",
    "icon": "💬",
    "title": "단톡방 포지션"
  },
  {
    "id": "drinking",
    "icon": "🍻",
    "title": "술자리 텐션 & 흑역사 봉인력"
  },
  {
    "id": "recharge",
    "icon": "🔋",
    "title": "멘탈 방전 & 충전 방식"
  },
  {
    "id": "reconcile",
    "icon": "🕊️",
    "title": "싸운 뒤 화해 스타일"
  },
  {
    "id": "travel",
    "icon": "🧳",
    "title": "역마살 & 여행 스타일"
  },
  {
    "id": "pokerface",
    "icon": "🃏",
    "title": "거짓말 들통 포인트 & 포커페이스"
  },
  {
    "id": "comfort",
    "icon": "🫂",
    "title": "고민 상담 스타일 & 위로 능력치"
  },
  {
    "id": "dopamine",
    "icon": "📱",
    "title": "도파민 중독 & 숏폼 탈출력"
  },
  {
    "id": "hwagae",
    "icon": "📚",
    "title": "화개살 & 덕질 DNA"
  },
  {
    "id": "breakup",
    "icon": "🥀",
    "title": "이별 후 미련 & 후유증"
  },
  {
    "id": "decision",
    "icon": "🤷",
    "title": "결정장애 & 선택 스타일"
  },
  {
    "id": "nunchi",
    "icon": "📡",
    "title": "눈치력 만렙 & 거절 난이도"
  },
  {
    "id": "spending",
    "icon": "🛒",
    "title": "새벽 지름신 & 2027 개운 소비 성향"
  },
  {
    "id": "charisma",
    "icon": "🐯",
    "title": "괴강살 & 기 센 사람 판독기"
  },
  {
    "id": "foodie",
    "icon": "🍜",
    "title": "먹복 & 식탐 본능"
  },
  {
    "id": "secret-keeper",
    "icon": "🔐",
    "title": "입 무게 & 비밀 유출 확률"
  },
  {
    "id": "gift-sense",
    "icon": "🎀",
    "title": "선물 센스 & 2027 개운 럭키템"
  },
  {
    "id": "night-owl",
    "icon": "🦉",
    "title": "아침형 vs 올빼미 DNA"
  },
  {
    "id": "empathy",
    "icon": "💬",
    "title": "T/F 공감력 & 고민상담 스타일"
  },
  {
    "id": "pet",
    "icon": "🐾",
    "title": "2027 개운 펫 궁합 & 집사 DNA"
  },
  {
    "id": "trope",
    "icon": "🎬",
    "title": "주인공 서사 & 2027 반전 시즌"
  },
  {
    "id": "manifest",
    "icon": "🍀",
    "title": "2027 끌어당김 스타일 & 행운 코드"
  },
  {
    "id": "soundtrack",
    "icon": "🎧",
    "title": "2027 인생 책 장르 & 소울 플레이리스트"
  },
  {
    "id": "study",
    "icon": "📚",
    "title": "공부 머리 & 문창귀인"
  },
  {
    "id": "roommate",
    "icon": "🏠",
    "title": "룸메이트 궁합 & 같이 살면 드러나는 본색"
  },
  {
    "id": "zombie",
    "icon": "🧟",
    "title": "좀비 아포칼립스 생존 역할"
  },
  {
    "id": "spouse",
    "icon": "💍",
    "title": "배우자 자리 & 결혼 생활 케미"
  },
  {
    "id": "clutter",
    "icon": "📦",
    "title": "방 꼬라지 & 물건 못 버리는 DNA"
  },
  {
    "id": "korea-match",
    "icon": "🇰🇷",
    "title": "🇰🇷 Korea Soul City & K-Food (EN)"
  },
  {
    "id": "roman-empire",
    "icon": "🏛️",
    "title": "🏛️ 2027 Roman Empire & Hyperfixation (EN)"
  },
  {
    "id": "battery",
    "icon": "🪫",
    "title": "🪫 Social Battery & Irish Exit Score (EN)"
  },
  {
    "id": "bag",
    "icon": "👜",
    "title": "👜 What’s In Your Bag & 2027 Lucky Carry (EN)"
  },
  {
    "id": "mbti",
    "icon": "🧩",
    "title": "1분 MBTI 테스트 & 16유형 특징"
  },
  {
    "id": "flags",
    "icon": "🚩",
    "title": "🚩 Beige Flag & Hidden Green Flag (EN)"
  },
  {
    "id": "roadtrip",
    "icon": "🚗",
    "title": "🚗 Road Trip Role & Aux Cord Authority (EN)"
  },
  {
    "id": "plant",
    "icon": "🪴",
    "title": "🪴 PlantTok Archetype & 2027 Lucky Plant (EN)"
  }
];
function HubContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inviterIlju = searchParams.get("from");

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

  return <><Hub items={items} /><div className="max-w-xl mx-auto p-6"><section className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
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
        </section></div></>;
}
export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <HubContent />
    </Suspense>
  );
}

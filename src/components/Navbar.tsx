"use client";

import { englishPath } from "@/lib/pilot";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "홈" },
  { href: "/gift", label: "🎁 선물 추천" },
  { href: "/saju-2027", label: "2027 수호령" },
  { href: "/persona", label: "본캐·부캐" },
  { href: "/love", label: "연애 흑역사" },
  { href: "/money", label: "부자 DNA" },
  { href: "/cutoff", label: "손절 버튼" },
  { href: "/impression", label: "첫인상 반전" },
  { href: "/flirting", label: "도화살·플러팅" },
  { href: "/helper", label: "2027 귀인" },
  { href: "/pastlife", label: "전생 직업" },
  { href: "/kkondae", label: "꼰대력" },
  { href: "/procrastination", label: "갓생·미루기" },
  { href: "/ideal-love", label: "연애운·이상형" },
  { href: "/villain", label: "흑화 빌런" },
  { href: "/intuition", label: "촉·팔랑귀" },
  { href: "/scent-aura", label: "아우라 향기" },
  { href: "/scent", label: "2027 개운 향기" },
  { href: "/jealousy", label: "질투 레벨" },
  { href: "/groupchat", label: "단톡방 포지션" },
  { href: "/drinking", label: "술자리 텐션" },
  { href: "/recharge", label: "멘탈 충전" },
  { href: "/reconcile", label: "화해 스타일" },
  { href: "/travel", label: "역마살·여행" },
  { href: "/pokerface", label: "포커페이스" },
  { href: "/comfort", label: "위로 능력치" },
  { href: "/dopamine", label: "도파민 중독" },
  { href: "/hwagae", label: "화개살·덕질" },
  { href: "/breakup", label: "이별 후유증" },
  { href: "/decision", label: "결정장애" },
  { href: "/nunchi", label: "눈치·거절" },
  { href: "/spending", label: "새벽 지름신" },
  { href: "/charisma", label: "괴강살·기세" },
  { href: "/foodie", label: "먹복·식탐" },
  { href: "/secret-keeper", label: "입 무게·비밀" },
  { href: "/gift-sense", label: "선물 센스·럭키템" },
  { href: "/night-owl", label: "아침형·올빼미" },
  { href: "/empathy", label: "T/F 공감력" },
  { href: "/pet", label: "개운 펫·집사" },
  { href: "/trope", label: "주인공 서사" },
  { href: "/manifest", label: "끌어당김·행운" },
  { href: "/soundtrack", label: "인생 책·플리" },
  { href: "/korea-match", label: "🇰🇷 Korea Soul City & K-Food (EN)" },
];

export default function Navbar() {
  const pathname = usePathname();
  if (pathname === "/en" || pathname.startsWith("/en/")) return null;

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-md mx-auto px-4 py-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-base font-extrabold text-white tracking-tight flex items-center gap-1.5"
          >
            <span>🔮</span>
            <span>사주×심리.zip</span>
          </Link>
          <a href={englishPath(pathname) + "?lang=en"} className="ml-auto mr-3 py-2 text-xs font-bold text-amber-200" lang="en">English</a>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30 font-semibold">
            41종 무료 테스트
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  isActive
                    ? "bg-rose-600 text-white"
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

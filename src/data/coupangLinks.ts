import { getGiftCategory } from "@/data/giftLinks";

// 추천 아이템을 품목으로 묶어 쿠팡 파트너스 링크를 연결합니다.
// url: 쿠팡 파트너스 '링크 생성'에서 만든 주소(https://link.coupang.com/a/...)
//      비어 있으면 TestFooter가 파트너스 코드 없는 일반 검색 링크를 보여 줍니다(수수료 없음).
export interface CoupangLink {
  query: string; // 파트너스 링크를 만들 때 쓴 쿠팡 검색어이자 버튼에 보이는 이름
  url: string;
}

// giftLinks.ts 분류에 없거나, 쿠팡에서는 따로 나눠야 하는 품목(먼저 검사)
const EXTRA_KEYWORDS: { key: string; keywords: RegExp }[] = [
  { key: "timer", keywords: /타이머/ },
  { key: "bookstand", keywords: /독서대/ },
  { key: "blueglasses", keywords: /블루라이트/ },
  { key: "lutein", keywords: /루테인/ },
  { key: "watchstrap", keywords: /스트랩/ },
  { key: "wristwatch", keywords: /손목시계/ },
  { key: "waterproofcam", keywords: /방수 카메라/ },
];

export const COUPANG_LINKS: Record<string, CoupangLink> = {
  // 추가 품목
  timer: { query: "뽀모도로 타이머", url: "https://link.coupang.com/a/jvkKtWMgge" },
  bookstand: { query: "원목 독서대", url: "https://link.coupang.com/a/jvkJasWjkq" },
  blueglasses: { query: "블루라이트 차단 안경", url: "https://link.coupang.com/a/jvkKD8zksK" },
  lutein: { query: "루테인", url: "https://link.coupang.com/a/jvkKOv3Yk0" },
  watchstrap: { query: "스마트워치 스트랩", url: "https://link.coupang.com/a/jvkUUfDO2K" },
  wristwatch: { query: "손목시계", url: "https://link.coupang.com/a/jvkUJ2zhHU" },
  waterproofcam: { query: "방수 카메라", url: "https://link.coupang.com/a/jvkU49MkSq" },
  // giftLinks.ts 분류와 같은 key
  cardgame: { query: "커플 대화 카드 게임", url: "https://link.coupang.com/a/jvkKYr5xV6" },
  gameconsole: { query: "레트로 미니 게임기", url: "https://link.coupang.com/a/jvkK8FO0my" },
  keyboard: { query: "무선 키보드 마우스", url: "https://link.coupang.com/a/jvkLi00BBR" },
  whiteboard: { query: "탁상 화이트보드", url: "https://link.coupang.com/a/jvkLs8DXMW" },
  pillowmist: { query: "필로우 미스트", url: "https://link.coupang.com/a/jvkLDlKgSq" },
  eyemask: { query: "수면안대", url: "https://link.coupang.com/a/jvkLN7dKb6" },
  massage: { query: "미니 마사지건", url: "https://link.coupang.com/a/jvkLXNzmiy" },
  bath: { query: "배쓰밤 입욕제", url: "https://link.coupang.com/a/jvkL73GqM8" },
  handcream: { query: "핸드크림 선물세트", url: "https://link.coupang.com/a/jvkMh9RxJs" },
  bodycare: { query: "바디케어 선물세트", url: "https://link.coupang.com/a/jvkMsqGS6e" },
  perfume: { query: "미니 향수", url: "https://link.coupang.com/a/jvkMCqNBhA" },
  mist: { query: "바디미스트", url: "https://link.coupang.com/a/jvkMMCY5DM" },
  diffuser: { query: "디퓨저 선물세트", url: "https://link.coupang.com/a/jvkMWPEaS4" },
  roomspray: { query: "룸스프레이", url: "https://link.coupang.com/a/jvkM62sSQu" },
  candle: { query: "향초 캔들", url: "https://link.coupang.com/a/jvkNha3jlk" },
  humidifier: { query: "미니 가습기", url: "https://link.coupang.com/a/jvkNroprOe" },
  moodlight: { query: "무드등", url: "https://link.coupang.com/a/jvkNBCfJgi" },
  coffee: { query: "드립백 커피 선물세트", url: "https://link.coupang.com/a/jvkNLL7CTs" },
  tea: { query: "허브티 선물세트", url: "https://link.coupang.com/a/jvkNWRfrwG" },
  mug: { query: "머그컵 세트", url: "https://link.coupang.com/a/jvkN6closK" },
  tumbler: { query: "텀블러", url: "https://link.coupang.com/a/jvkOgn1HTU" },
  jewelry: { query: "실버 팔찌", url: "https://link.coupang.com/a/jvkOqB9At2" },
  laptopstand: { query: "노트북 거치대", url: "https://link.coupang.com/a/jvkOAJGFJA" },
  deskmat: { query: "데스크 매트", url: "https://link.coupang.com/a/jvkOKW1MgC" },
  organizer: { query: "데스크 정리함", url: "https://link.coupang.com/a/jvkOU6B4LI" },
  diary: { query: "양장 다이어리", url: "https://link.coupang.com/a/jvkO5gkTMO" },
  pen: { query: "볼펜 선물세트", url: "https://link.coupang.com/a/jvkPfvGeaa" },
  belt: { query: "가죽 벨트", url: "https://link.coupang.com/a/jvkPpF4wmW" },
  passport: { query: "여권케이스", url: "https://link.coupang.com/a/jvkPzPZdGC" },
  keyring: { query: "행운 키링", url: "https://link.coupang.com/a/jvkPJ0Usy4" },
  wallet: { query: "가죽 카드지갑", url: "https://link.coupang.com/a/jvkPUbUKIu" },
  pouch: { query: "파우치", url: "https://link.coupang.com/a/jvkP4oLIgm" },
  charger: { query: "무선 충전 거치대", url: "https://link.coupang.com/a/jvkQeAtJbU" },
  earcase: { query: "이어폰 케이스", url: "https://link.coupang.com/a/jvkQoJRtPU" },
  grip: { query: "맥세이프 그립톡", url: "https://link.coupang.com/a/jvkQyZVKDY" },
  speaker: { query: "블루투스 스피커", url: "https://link.coupang.com/a/jvkQI6dGBU" },
  camera: { query: "폴라로이드 카메라", url: "https://link.coupang.com/a/jvkQTjIlAO" },
  watch: { query: "탁상시계", url: "https://link.coupang.com/a/jvkQ3xyC2S" },
};

export function getCoupangLink(item?: string): CoupangLink | undefined {
  if (!item) return undefined;
  const key =
    EXTRA_KEYWORDS.find((extra) => extra.keywords.test(item))?.key ?? getGiftCategory(item)?.key;
  return key ? COUPANG_LINKS[key] : undefined;
}

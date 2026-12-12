// 결과 유형별 추천 아이템(giftItem) 이름을 품목별로 분류하고,
// 품목마다 같은 종류의 카카오톡 선물하기 상품 큐레이터 링크를 연결합니다.
// 위에서부터 순서대로 검사해 가장 먼저 키워드가 맞는 품목으로 분류됩니다.
// kakaoLinks가 비어 있는 품목(또는 어디에도 해당하지 않는 아이템)은
// TestFooter에서 공통 큐레이터 링크와 일반 안내 문구("인기 선물 둘러보기")를 사용합니다.

export interface GiftLink {
  productId: string; // 선물하기 상품번호 (gift.kakao.com/product/번호)
  name: string;
  url: string; // 큐레이터 링크
}

export interface GiftCategory {
  key: string;
  label: string;
  keywords: RegExp;
  // 여러 개면 방문할 때마다 무작위로 1개 노출
  kakaoLinks: GiftLink[];
}

export const GIFT_CATEGORIES: GiftCategory[] = [
  {
    key: "cardgame",
    label: "카드 게임",
    keywords: /카드 게임/,
    kakaoLinks: [], // 맞는 큐레이터 상품 없음 → 공통 링크
  },
  {
    key: "gameconsole",
    label: "게임기",
    keywords: /게임기/,
    kakaoLinks: [], // 맞는 큐레이터 상품 없음 → 공통 링크
  },
  {
    key: "keyboard",
    label: "키보드·마우스",
    keywords: /키보드|마우스/,
    kakaoLinks: [], // 맞는 큐레이터 상품 없음 → 공통 링크
  },
  {
    key: "whiteboard",
    label: "화이트보드",
    keywords: /화이트보드/,
    kakaoLinks: [], // 맞는 큐레이터 상품 없음 → 공통 링크
  },
  {
    key: "pillowmist",
    label: "필로우 미스트",
    keywords: /필로우/,
    kakaoLinks: [
      { productId: "9544432", name: "센티카 리추얼 필로우 미스트 200ml", url: "https://gift-link.kakao.com/c/cizkfUde" },
    ],
  },
  {
    key: "eyemask",
    label: "수면안대",
    keywords: /안대/,
    kakaoLinks: [
      { productId: "1290131", name: "양면 온열 수면안대 아이마스크", url: "https://gift-link.kakao.com/c/4rX4P4Oh" },
    ],
  },
  {
    key: "massage",
    label: "마사지기",
    keywords: /마사지|폼롤러/,
    kakaoLinks: [
      { productId: "5372818", name: "무선 미니 마사지건", url: "https://gift-link.kakao.com/c/k7lBREpW" },
      { productId: "7595952", name: "오아 넥스트레쳐 목 마사지기", url: "https://gift-link.kakao.com/c/eLfS1CTH" },
    ],
  },
  {
    key: "bath",
    label: "입욕제",
    keywords: /입욕제|배쓰/,
    kakaoLinks: [
      { productId: "14476069", name: "배쓰 밤 입욕제 (선물포장)", url: "https://gift-link.kakao.com/c/aWA87vGG" },
      { productId: "12936123", name: "피규어 배쓰밤 9구 세트", url: "https://gift-link.kakao.com/c/rzAyXVPM" },
    ],
  },
  {
    key: "handcream",
    label: "핸드크림",
    keywords: /핸드크림/,
    kakaoLinks: [
      { productId: "7793457", name: "퍼퓸 핸드크림 (9가지 향)", url: "https://gift-link.kakao.com/c/O3HJstln" },
      { productId: "5894939", name: "퍼퓸 핸드크림 & 립밤 세트", url: "https://gift-link.kakao.com/c/lI1MTAEK" },
    ],
  },
  {
    key: "bodycare",
    label: "바디케어 세트",
    keywords: /바디케어|핸드워시/,
    kakaoLinks: [
      { productId: "6489599", name: "바디 3종 & 괄사 선물세트", url: "https://gift-link.kakao.com/c/84WlmDsu" },
      { productId: "10304846", name: "바디오일+워시 프리미엄 기프트세트", url: "https://gift-link.kakao.com/c/dgPzvtwj" },
    ],
  },
  {
    key: "perfume",
    label: "향수",
    keywords: /향수|퍼퓸/,
    kakaoLinks: [
      { productId: "8491733", name: "오브제 오드 퍼퓸 30ml + 미니 핸드크림", url: "https://gift-link.kakao.com/c/BD83NzOS" },
    ],
  },
  {
    key: "mist",
    label: "바디·헤어 미스트",
    keywords: /미스트/,
    kakaoLinks: [
      { productId: "7705759", name: "퍼퓸 헤어 에센스 미스트", url: "https://gift-link.kakao.com/c/ur6tpR9t" },
      { productId: "12618704", name: "퍼퓸 바디&헤어 미스트", url: "https://gift-link.kakao.com/c/2ORLDfJD" },
    ],
  },
  {
    key: "diffuser",
    label: "디퓨저",
    keywords: /디퓨저/,
    kakaoLinks: [
      { productId: "6955852", name: "디퓨저 선물세트 (리본포장)", url: "https://gift-link.kakao.com/c/6uUqV1Av" },
      { productId: "7668706", name: "작은숲 시나몬 디퓨저 선물세트", url: "https://gift-link.kakao.com/c/FVetUSN8" },
    ],
  },
  {
    key: "roomspray",
    label: "룸스프레이",
    keywords: /룸스프레이/,
    kakaoLinks: [
      { productId: "4040918", name: "룸 스프레이 250ml", url: "https://gift-link.kakao.com/c/gj4j05Go" },
    ],
  },
  {
    key: "candle",
    label: "캔들",
    keywords: /캔들/,
    kakaoLinks: [
      { productId: "418849", name: "양키캔들 자캔들 선물세트", url: "https://gift-link.kakao.com/c/mU9f7oJ5" },
      { productId: "341636", name: "양키캔들 향초 미니워머 선물세트", url: "https://gift-link.kakao.com/c/oJ7yqIKg" },
    ],
  },
  {
    key: "humidifier",
    label: "미니 가습기",
    keywords: /가습기/,
    kakaoLinks: [
      { productId: "12413555", name: "오아 무선 미니 가습기", url: "https://gift-link.kakao.com/c/KSZbxeFA" },
      { productId: "2178080", name: "야옹이 무드등 가습기", url: "https://gift-link.kakao.com/c/pUxKaZJ2" },
    ],
  },
  {
    key: "moodlight",
    label: "무드등",
    keywords: /무드등/,
    kakaoLinks: [
      { productId: "12064934", name: "미니 리모컨 무드등", url: "https://gift-link.kakao.com/c/1prTtECX" },
      { productId: "12227961", name: "머쉬팝 내추럴 무드등", url: "https://gift-link.kakao.com/c/vLeKuqp1" },
    ],
  },
  {
    key: "coffee",
    label: "커피 선물세트",
    keywords: /커피|드립/,
    kakaoLinks: [
      { productId: "10700074", name: "아렌티 드립백 커피 3종 세트", url: "https://gift-link.kakao.com/c/X88ts8Mr" },
      { productId: "9417880", name: "커스텀 편지 드립백 6p 세트", url: "https://gift-link.kakao.com/c/FJ6ccB0c" },
    ],
  },
  {
    key: "tea",
    label: "차 선물세트",
    keywords: /허브티|전통차|쌍화차/,
    kakaoLinks: [
      { productId: "885038", name: "오설록 프리미엄 티 컬렉션", url: "https://gift-link.kakao.com/c/jyABVe3E" },
      { productId: "12287333", name: "버라이어티 티백 선물세트", url: "https://gift-link.kakao.com/c/Bo0Fuoie" },
    ],
  },
  {
    key: "mug",
    label: "머그컵",
    keywords: /머그|찻잔/,
    kakaoLinks: [
      { productId: "4642345", name: "감성 머그잔 2p 선물세트", url: "https://gift-link.kakao.com/c/rcWSTMQY" },
      { productId: "11025530", name: "토마토 머그컵", url: "https://gift-link.kakao.com/c/B31mev1b" },
    ],
  },
  {
    key: "tumbler",
    label: "텀블러",
    keywords: /텀블러/,
    kakaoLinks: [
      { productId: "12739878", name: "센느파리 클래식 텀블러 500ml", url: "https://gift-link.kakao.com/c/FJZtZSx1" },
      { productId: "2057192", name: "투썸 DT 텀블러 591ml", url: "https://gift-link.kakao.com/c/q6gNUssp" },
    ],
  },
  {
    key: "jewelry",
    label: "실버 액세서리",
    keywords: /실버|액세서리|팔찌/,
    kakaoLinks: [
      { productId: "2483832", name: "실버925 레이어드 볼 팔찌", url: "https://gift-link.kakao.com/c/xMGfUCGG" },
      { productId: "10839739", name: "실버925 하트 앤 큐빅 링 목걸이", url: "https://gift-link.kakao.com/c/5JHqKR9W" },
    ],
  },
  {
    key: "laptopstand",
    label: "노트북 거치대",
    keywords: /노트북/,
    kakaoLinks: [
      { productId: "230926", name: "듀얼 접이식 노트북 거치대", url: "https://gift-link.kakao.com/c/dW51zOhg" },
    ],
  },
  {
    key: "deskmat",
    label: "데스크 매트",
    keywords: /데스크 ?매트|데스크 패드/,
    kakaoLinks: [
      { productId: "14286970", name: "온열 데스크매트", url: "https://gift-link.kakao.com/c/tAoG1Lu4" },
    ],
  },
  {
    key: "organizer",
    label: "데스크 정리함·트레이",
    keywords: /정리함|오거나이저|트레이/,
    kakaoLinks: [], // 맞는 큐레이터 상품 없음 → 공통 링크
  },
  {
    key: "diary",
    label: "다이어리·노트",
    keywords: /다이어리|플래너|노트/,
    kakaoLinks: [
      { productId: "9765906", name: "커스텀 양장 다이어리", url: "https://gift-link.kakao.com/c/0ZKfwjrc" },
    ],
  },
  {
    key: "pen",
    label: "펜",
    keywords: /만년필|볼펜|펜/,
    kakaoLinks: [
      { productId: "9478926", name: "네잎클로버 행운의 볼펜 (각인)", url: "https://gift-link.kakao.com/c/bNYKRMqU" },
    ],
  },
  {
    key: "belt",
    label: "벨트",
    keywords: /벨트/,
    kakaoLinks: [
      { productId: "14324669", name: "클래식 스퀘어 레더 벨트", url: "https://gift-link.kakao.com/c/emjJJgqI" },
    ],
  },
  {
    key: "passport",
    label: "여권케이스",
    keywords: /여권/,
    kakaoLinks: [
      { productId: "11689423", name: "언폴드 테리 여권지갑", url: "https://gift-link.kakao.com/c/Se058xvf" },
    ],
  },
  {
    key: "keyring",
    label: "키링",
    keywords: /키링/,
    kakaoLinks: [
      { productId: "11038529", name: "럭키버니 네잎클로버 키링", url: "https://gift-link.kakao.com/c/JjPW6lFj" },
      { productId: "12208498", name: "포쉬프로젝트 키링 코인월렛", url: "https://gift-link.kakao.com/c/tM8YZstf" },
    ],
  },
  {
    key: "wallet",
    label: "지갑·카드홀더",
    keywords: /지갑|카드|명함/,
    kakaoLinks: [
      { productId: "9253541", name: "각인 가죽 카드지갑", url: "https://gift-link.kakao.com/c/1iJQqmcN" },
      { productId: "6607744", name: "마그네틱 명함지갑 카드케이스", url: "https://gift-link.kakao.com/c/i3c82tJT" },
    ],
  },
  {
    key: "pouch",
    label: "파우치",
    keywords: /파우치|미니백|서류가방/,
    kakaoLinks: [
      { productId: "9917416", name: "누아네임 색감 예쁜 파우치", url: "https://gift-link.kakao.com/c/2c1VCWck" },
      { productId: "14143377", name: "EMIS 컬러 팔레트 미니 파우치", url: "https://gift-link.kakao.com/c/D0CEpRAg" },
    ],
  },
  {
    key: "charger",
    label: "무선 충전기",
    keywords: /충전/,
    kakaoLinks: [
      { productId: "12720561", name: "3in1 맥세이프 무선 충전 거치대", url: "https://gift-link.kakao.com/c/34nC5WqX" },
      { productId: "12191561", name: "뮤란드 무드등 무선 충전기", url: "https://gift-link.kakao.com/c/qC3oD5St" },
    ],
  },
  {
    key: "earcase",
    label: "이어폰 케이스",
    keywords: /이어폰/,
    kakaoLinks: [
      { productId: "12611150", name: "사과 에어팟 케이스 (키링 포함)", url: "https://gift-link.kakao.com/c/APEJIGtz" },
      { productId: "13018338", name: "필로우 에어팟 케이스", url: "https://gift-link.kakao.com/c/WX1lZzD9" },
    ],
  },
  {
    key: "grip",
    label: "그립톡",
    keywords: /그립톡/,
    kakaoLinks: [
      { productId: "11850404", name: "맥세이프 거울 그립톡", url: "https://gift-link.kakao.com/c/4C0Vmb1N" },
    ],
  },
  {
    key: "speaker",
    label: "블루투스 스피커",
    keywords: /스피커/,
    kakaoLinks: [
      { productId: "7488693", name: "부이 턴테이블 블루투스 스피커", url: "https://gift-link.kakao.com/c/s2TmbPFe" },
      { productId: "10288938", name: "웨이브 블루투스 스피커", url: "https://gift-link.kakao.com/c/Mw0fUz8l" },
    ],
  },
  {
    key: "camera",
    label: "카메라",
    keywords: /폴라로이드|카메라/,
    kakaoLinks: [
      { productId: "9496793", name: "휴그 방수 카메라 다회용 필름 세트", url: "https://gift-link.kakao.com/c/9dD8yu7m" },
      { productId: "11975442", name: "클라우드 카메라 포토 프린터", url: "https://gift-link.kakao.com/c/BP0QxDPd" },
    ],
  },
  {
    key: "watch",
    label: "시계",
    keywords: /시계|타이머|워치/,
    kakaoLinks: [], // 맞는 큐레이터 상품 없음 → 공통 링크
  },
];

export function getGiftCategory(item?: string): GiftCategory | undefined {
  if (!item) return undefined;
  return GIFT_CATEGORIES.find((category) => category.keywords.test(item));
}

export function getKakaoGiftLinks(item?: string): GiftLink[] {
  return getGiftCategory(item)?.kakaoLinks ?? [];
}

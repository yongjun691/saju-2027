// 선물 추천기(/gift) 상품 목록.
// - url: 카카오톡 선물하기 큐레이터 링크(수수료 9%). 큐레이터 공유가 막힌 상품은 넣지 않았습니다.
// - budget: 2026-12-15 판매가 기준 예산 구간. 가격이 바뀌므로 화면에는 정확한 금액을 쓰지 않습니다.
// - targets: 추천 대상. F/M(여성/남성) + 연령대(10, 20, 30, 40=40·50대, 60=60대 이상)
// - ranks: 2026-12-15 23시 카카오 선물하기 성별·연령·가격대별 인기 순위(작을수록 높음). 정렬에만 쓰고 화면에는 표시하지 않습니다.

export type Gender = "F" | "M";
export type AgeGroup = "10" | "20" | "30" | "40" | "60";
export type Budget = "p1" | "p2" | "p3" | "p4" | "p6";
export type GiftStyle = "tired" | "scent" | "work" | "home" | "cute" | "cafe" | "food" | "sport";

export interface GiftItem {
  id: string; // 선물하기 상품번호
  name: string;
  budget: Budget;
  group: string; // 같은 결과에 비슷한 품목이 겹치지 않게 하는 묶음
  styles: GiftStyle[];
  targets: string[];
  reason: string;
  url: string;
  coupang?: string; // coupangLinks.ts의 key. 맞는 품목이 없으면 비워 둡니다(버튼 숨김).
  ranks?: Record<string, number>;
}

export const GIFT_ITEMS: GiftItem[] = [
  { id: "10056171", name: "뉴트리포유 멀티비타민 7+2입", budget: "p1", group: "vitamin", styles: ["tired", "work"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "바쁜 하루를 챙겨 주고 싶은 마음이 전해지는 선물", url: "https://gift-link.kakao.com/c/umf48PLq", ranks: {"F20": 4, "F30": 2, "F40": 4, "F60": 4, "M20": 4, "M30": 2, "M40": 4, "M60": 4} },
  { id: "2215886", name: "제주 타이벡 감귤 1.5kg", budget: "p1", group: "fruit", styles: ["food"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "겨울이면 누구나 반기는 제철 과일", url: "https://gift-link.kakao.com/c/mBZxZMDH", ranks: {"F20": 12, "F30": 12, "F40": 7, "M10": 8, "M20": 8, "M30": 11} },
  { id: "8070129", name: "설향 딸기 400g", budget: "p1", group: "fruit", styles: ["food"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "받는 순간 기분이 좋아지는 겨울 딸기", url: "https://gift-link.kakao.com/c/LqpSYH9w", ranks: {"F20": 18, "F30": 1, "F40": 5, "F60": 7, "M10": 12, "M20": 12, "M30": 1, "M40": 6, "M60": 6} },
  { id: "14506262", name: "제주 타이벡 감귤 2.5kg", budget: "p1", group: "fruit", styles: ["food"], targets: ["F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "가족이 함께 까먹기 좋은 넉넉한 양", url: "https://gift-link.kakao.com/c/PMlDfdpf", ranks: {"F30": 10, "F40": 1, "F60": 9, "M10": 17, "M30": 9, "M40": 3, "M60": 7} },
  { id: "10575746", name: "옵티젠 멀티비타민 선물세트", budget: "p1", group: "vitamin", styles: ["tired", "work"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "부담 없이 건넬 수 있는 건강 챙김 선물", url: "https://gift-link.kakao.com/c/h9h8fjhy", ranks: {"F30": 16, "F40": 16, "F60": 11, "M20": 19, "M30": 14, "M40": 17, "M60": 9} },
  { id: "727293", name: "오설록 그린티 랑드샤 세트", budget: "p1", group: "dessert", styles: ["food", "cafe"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "차 한 잔과 어울리는 은은한 말차 과자", url: "https://gift-link.kakao.com/c/S1AXTfOr", ranks: {"F60": 13} },
  { id: "12268860", name: "부사 사과 2kg 선물세트", budget: "p1", group: "fruit", styles: ["food"], targets: ["F40", "F60", "M40", "M60"], reason: "어른께 드리기 좋은 정갈한 과일 선물", url: "https://gift-link.kakao.com/c/O74AbDE2", ranks: {"F60": 12} },
  { id: "9138012", name: "오브제 남자 립밤", budget: "p1", group: "beauty", styles: ["scent", "cute"], targets: ["M10", "M20", "M30"], reason: "건조한 계절에 바로 쓰는 실용 선물", url: "https://gift-link.kakao.com/c/5mMJXRbz", ranks: {"M10": 6, "M20": 5} },
  { id: "10998140", name: "새끼 고릴라 쿠션 인형", budget: "p1", group: "fun", styles: ["cute", "home"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "받자마자 웃음이 터지는 선물", url: "https://gift-link.kakao.com/c/7loD52k8", ranks: {"M10": 7} },
  { id: "9235675", name: "웃긴 문구 티셔츠", budget: "p1", group: "fun", styles: ["cute"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "친한 사이라서 줄 수 있는 유쾌한 선물", url: "https://gift-link.kakao.com/c/5wh9Cpmb", ranks: {"M10": 11, "M20": 14} },
  { id: "14289460", name: "남자 머플러 1+1 세트", budget: "p1", group: "muffler", styles: ["work", "home"], targets: ["M10", "M20", "M30", "M40"], reason: "추운 날 매일 두르게 되는 선물", url: "https://gift-link.kakao.com/c/5CDqn2bE", ranks: {"M10": 13} },
  { id: "14289148", name: "데일리 머플러", budget: "p1", group: "muffler", styles: ["cute", "home"], targets: ["F10", "F20", "F30", "F40"], reason: "코트에 무난하게 어울리는 겨울 선물", url: "https://gift-link.kakao.com/c/gCs5SluA", ranks: {"F10": 16} },
  { id: "14619191", name: "전재산의 검 카드지갑 키링", budget: "p1", group: "keyring", styles: ["cute"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "장난기 많은 친구에게 딱 맞는 소품", url: "https://gift-link.kakao.com/c/MdX7DH0r", ranks: {"M10": 20, "M20": 16} },
  { id: "10851549", name: "LED 손난로 보조배터리", budget: "p1", group: "battery", styles: ["work", "cute"], targets: ["F10", "F20", "F30", "F40", "M10", "M20", "M30", "M40"], reason: "손도 녹이고 충전도 되는 겨울 필수품", url: "https://gift-link.kakao.com/c/qBFtcxEY", ranks: {"F10": 13} },
  { id: "6352718", name: "삼대오백 크레아틴", budget: "p1", group: "protein", styles: ["sport"], targets: ["M20", "M30"], reason: "운동에 진심인 사람에게 건네는 취향 저격", url: "https://gift-link.kakao.com/c/Dw7XrpV6", ranks: {"M20": 18} },
  { id: "9615805", name: "휴그 레트로 디지털 카메라", budget: "p2", group: "camera", styles: ["cute"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "여행과 일상을 감성 있게 남기는 선물", url: "https://gift-link.kakao.com/c/jKa4jyY2", ranks: {"F10": 6} },
  { id: "12762186", name: "극세사 수면잠옷", budget: "p2", group: "pajama", styles: ["tired", "home"], targets: ["F20", "F30", "F40"], reason: "집에 오자마자 갈아입고 싶은 포근함", url: "https://gift-link.kakao.com/c/sDlvGOdi", ranks: {"F20": 12} },
  { id: "12590917", name: "비비앙 퍼퓸 핸드크림", budget: "p2", group: "handcream", styles: ["scent"], targets: ["F20", "F30", "F40", "F60"], reason: "은은한 향이 손끝에 남는 선물", url: "https://gift-link.kakao.com/c/isNL2BLo", coupang: "handcream", ranks: {"F20": 19} },
  { id: "6451005", name: "설향 딸기 750g", budget: "p2", group: "fruit", styles: ["food"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "넉넉하게 나눠 먹기 좋은 딸기 선물", url: "https://gift-link.kakao.com/c/PhZYbsD3", ranks: {"F30": 5, "F60": 19, "M10": 10, "M20": 15, "M30": 5, "M60": 16} },
  { id: "5395325", name: "효돈농협 감귤 3kg 선물세트", budget: "p2", group: "fruit", styles: ["food"], targets: ["F30", "F40", "F60", "M30", "M40", "M60"], reason: "집으로 보내 드리기 좋은 제주 감귤", url: "https://gift-link.kakao.com/c/SR8XT2Tt", ranks: {"F30": 15, "F40": 10, "F60": 8, "M30": 13, "M40": 8, "M60": 9} },
  { id: "881401", name: "떡마중 모닝찰떡 세트", budget: "p2", group: "ricecake", styles: ["food", "cafe"], targets: ["F40", "F60", "M40", "M60"], reason: "아침 대용으로 든든한 어른 선물", url: "https://gift-link.kakao.com/c/u5flLXWs", ranks: {"F40": 5, "F60": 1, "M40": 5, "M60": 1} },
  { id: "802124", name: "수제 티라미수 케이크", budget: "p2", group: "cake", styles: ["food", "cafe"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "생일에도 그냥에도 실패 없는 케이크", url: "https://gift-link.kakao.com/c/Mezwswqs", ranks: {"M10": 7, "M20": 17, "M30": 20, "M40": 20, "M60": 19} },
  { id: "10908258", name: "삼대오백 EAA 아미노산", budget: "p2", group: "protein", styles: ["sport"], targets: ["M20", "M30"], reason: "헬스장에 매일 가는 사람을 위한 선물", url: "https://gift-link.kakao.com/c/N5qtSxOo", ranks: {"M20": 20} },
  { id: "12165715", name: "오브제 핸드크림 & 립밤 세트", budget: "p2", group: "beauty", styles: ["scent", "work"], targets: ["M10", "M20", "M30", "M40"], reason: "향과 보습을 한 번에 챙기는 남자 선물", url: "https://gift-link.kakao.com/c/9jg65a1I", coupang: "handcream", ranks: {"M20": 12, "M30": 18} },
  { id: "10078029", name: "룩트 요거트볼 5종 세트", budget: "p2", group: "yogurt", styles: ["food", "cafe", "sport"], targets: ["F20", "F30", "F40"], reason: "가벼운 아침을 챙겨 주는 브런치 선물", url: "https://gift-link.kakao.com/c/DG94mCvt", ranks: {"F30": 19} },
  { id: "11565693", name: "보바 키링형 보조배터리", budget: "p3", group: "battery", styles: ["work", "cute"], targets: ["F10", "F20", "F30", "F40", "M10", "M20", "M30", "M40"], reason: "가방에 달아 두고 매일 쓰는 선물", url: "https://gift-link.kakao.com/c/jO6Riz7Q", ranks: {"F10": 7, "F20": 8} },
  { id: "14488843", name: "헬로키티 빗고데기", budget: "p3", group: "hair", styles: ["cute", "scent"], targets: ["F10", "F20"], reason: "아침 준비가 빨라지는 귀여운 선물", url: "https://gift-link.kakao.com/c/ofPbXwt7", ranks: {"F10": 8, "F20": 12} },
  { id: "1160824", name: "소고기 모둠구이 500g", budget: "p3", group: "meat", styles: ["food"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "고기 좋아하는 사람에게는 이만한 게 없죠", url: "https://gift-link.kakao.com/c/bSjDJP8u", ranks: {"F10": 15, "F20": 3, "F30": 4, "M10": 5, "M20": 2, "M30": 4} },
  { id: "12947533", name: "부이 폴딩 카메라", budget: "p3", group: "camera", styles: ["cute"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "접어서 들고 다니는 레트로 카메라", url: "https://gift-link.kakao.com/c/8UO60R3z", ranks: {"F20": 16} },
  { id: "3722267", name: "산청 금실 딸기 750g", budget: "p3", group: "fruit", styles: ["food"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "향이 진한 프리미엄 딸기 선물", url: "https://gift-link.kakao.com/c/wAY4IMAN", ranks: {"F30": 1, "F40": 7, "F60": 14, "M10": 12, "M30": 1, "M40": 14, "M60": 6} },
  { id: "12322273", name: "이베리코 모둠 600g", budget: "p3", group: "meat", styles: ["food"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "집에서 고깃집 기분 내는 선물", url: "https://gift-link.kakao.com/c/jfYkJoBo", ranks: {"M20": 9, "M30": 19} },
  { id: "14172758", name: "포미니 에어 바디 드라이어", budget: "p3", group: "dryer", styles: ["home", "tired"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "씻고 나서 온몸이 뽀송해지는 선물", url: "https://gift-link.kakao.com/c/qC9Ynmxi", ranks: {"M20": 13} },
  { id: "10517438", name: "릴렉스 손목 마사지기", budget: "p3", group: "massage", styles: ["tired", "work"], targets: ["F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "컴퓨터 앞에 오래 앉아 있는 사람에게", url: "https://gift-link.kakao.com/c/1oDHCmW7", ranks: {"M10": 10, "M20": 16, "M30": 18} },
  { id: "11012479", name: "랩노쉬 프로틴 드링크 12개입", budget: "p3", group: "protein", styles: ["sport"], targets: ["F20", "F30", "M20", "M30"], reason: "운동 후에 챙겨 마시기 좋은 선물", url: "https://gift-link.kakao.com/c/HfwdpiT4", ranks: {"M20": 15} },
  { id: "9907568", name: "아임비타 이뮨샷 15입", budget: "p3", group: "vitamin", styles: ["tired", "work"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "동료나 어른께 무난한 건강 챙김 선물", url: "https://gift-link.kakao.com/c/1w1RoIwR", ranks: {"M40": 20} },
  { id: "14479666", name: "한우 구이 3종 400g", budget: "p4", group: "meat", styles: ["food"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "특별한 날 식탁을 채워 주는 한우", url: "https://gift-link.kakao.com/c/tbKE4O5d", ranks: {"F10": 6, "F20": 9, "F30": 2, "M10": 2, "M20": 5, "M30": 2} },
  { id: "13724181", name: "부이 바디 에어 드라이어", budget: "p4", group: "dryer", styles: ["home", "tired"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "매일 쓰면서 생각나는 생활 선물", url: "https://gift-link.kakao.com/c/fAWXhw8z", ranks: {"F20": 10, "F30": 8, "M20": 6, "M30": 5} },
  { id: "12323153", name: "소고기 모둠 700g", budget: "p4", group: "meat", styles: ["food"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "둘이 먹어도 넉넉한 고기 선물", url: "https://gift-link.kakao.com/c/Uxt9tAsw", ranks: {"M10": 8, "M20": 9, "M60": 19} },
  { id: "10894989", name: "프리미엄 딸기 오마카세 800g", budget: "p4", group: "fruit", styles: ["food"], targets: ["F10", "F20", "F30", "F40", "F60", "M10", "M20", "M30", "M40", "M60"], reason: "세 가지 딸기를 골라 먹는 재미", url: "https://gift-link.kakao.com/c/iGMtwmX7", ranks: {"F30": 16, "F40": 12, "F60": 19, "M10": 12, "M30": 11, "M40": 16, "M60": 13} },
  { id: "10650891", name: "뉴트리포유 멀티비타민 30입", budget: "p4", group: "vitamin", styles: ["tired", "work"], targets: ["F30", "F40", "F60", "M30", "M40", "M60"], reason: "한 달 동안 챙겨 드리는 선물", url: "https://gift-link.kakao.com/c/44p9sMO2", ranks: {"F40": 19, "F60": 16, "M40": 5, "M60": 10} },
  { id: "11302775", name: "한우 홈마카세 450g", budget: "p4", group: "meat", styles: ["food"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "집에서 즐기는 한우 코스", url: "https://gift-link.kakao.com/c/k7vuUO8s", ranks: {"M30": 18} },
  { id: "9428746", name: "과일 혼합세트 (보자기 포장)", budget: "p4", group: "fruit", styles: ["food"], targets: ["F40", "F60", "M40", "M60"], reason: "격식 있게 전하는 보자기 과일 선물", url: "https://gift-link.kakao.com/c/4ZJMtvgg", ranks: {"M40": 18, "M60": 18} },
  { id: "2152533", name: "러쉬 바디 스프레이", budget: "p6", group: "body", styles: ["scent"], targets: ["F10", "F20", "F30", "F40", "F60"], reason: "뿌릴 때마다 떠오르는 향 선물", url: "https://gift-link.kakao.com/c/sRJnwlOU", ranks: {"F10": 6, "F20": 3, "F30": 38, "F40": 53, "F60": 77} },
  { id: "9085939", name: "종아리 마사지기", budget: "p6", group: "massage", styles: ["tired", "home"], targets: ["F10", "F20", "F30", "F40", "F60", "M30", "M40", "M60"], reason: "오래 서 있거나 많이 걷는 분께", url: "https://gift-link.kakao.com/c/x5C87f4u", ranks: {"F10": 60, "F20": 16, "F30": 61, "F40": 34, "F60": 44} },
  { id: "11090567", name: "옵티젠 멀티비타민 30입", budget: "p6", group: "vitamin", styles: ["tired", "work"], targets: ["F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "꾸준히 챙겨 드시라고 드리는 한 달분", url: "https://gift-link.kakao.com/c/w1J47MiS", ranks: {"M20": 11, "M30": 13, "M40": 12, "M60": 8} },
  { id: "4441014", name: "렉슨 미나 무드등", budget: "p6", group: "light", styles: ["home", "cute"], targets: ["F10", "F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "방 분위기를 바꿔 주는 집들이 선물", url: "https://gift-link.kakao.com/c/WBaKhZQv", coupang: "moodlight", ranks: {"F10": 68, "F20": 73, "F30": 45, "F40": 63, "F60": 21} },
  { id: "13897640", name: "손목·미니 마사지기 세트", budget: "p6", group: "massage", styles: ["tired", "work"], targets: ["F10", "F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "손목과 어깨가 뻐근한 직장인에게", url: "https://gift-link.kakao.com/c/dDRhEIrx", ranks: {"F10": 48, "F20": 70, "F30": 42, "F60": 57} },
  { id: "11166464", name: "러쉬 샤워 젤 대용량", budget: "p6", group: "body", styles: ["scent", "tired"], targets: ["F10", "F20", "F30", "F40", "F60"], reason: "매일 샤워 시간이 기다려지는 선물", url: "https://gift-link.kakao.com/c/kWhuJZVW", ranks: {"F10": 57, "F20": 27, "F30": 25, "F40": 56, "F60": 50} },
  { id: "9544432", name: "센티카 필로우 미스트", budget: "p1", group: "mist", styles: ["tired", "scent"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "잠들기 전 침구에 뿌리는 편안한 향", url: "https://gift-link.kakao.com/c/cizkfUde", coupang: "pillowmist" },
  { id: "1290131", name: "온열 수면안대", budget: "p3", group: "eyemask", styles: ["tired"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "눈이 피로한 날 덮고 쉬기 좋은 선물", url: "https://gift-link.kakao.com/c/4rX4P4Oh", coupang: "eyemask" },
  { id: "5372818", name: "무선 미니 마사지건", budget: "p1", group: "massage", styles: ["tired", "sport"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "뭉친 어깨를 풀어 주는 인기 실용 선물", url: "https://gift-link.kakao.com/c/k7lBREpW", coupang: "massage" },
  { id: "7595952", name: "오아 목 마사지기", budget: "p4", group: "massage", styles: ["tired", "work"], targets: ["F10", "F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "거북목이 걱정되는 사람에게", url: "https://gift-link.kakao.com/c/eLfS1CTH", ranks: {"F10": 14} },
  { id: "14476069", name: "배쓰밤 입욕제", budget: "p1", group: "bath", styles: ["tired", "scent"], targets: ["F10", "F20", "F30", "F40"], reason: "하루 끝 욕조에 풀어 쓰는 작은 휴식", url: "https://gift-link.kakao.com/c/aWA87vGG", coupang: "bath" },
  { id: "12936123", name: "피규어 배쓰밤 9구 세트", budget: "p2", group: "bath", styles: ["cute", "tired"], targets: ["F10", "F20", "F30"], reason: "녹으면 피규어가 나오는 재미있는 입욕제", url: "https://gift-link.kakao.com/c/rzAyXVPM", coupang: "bath" },
  { id: "7793457", name: "퍼퓸 핸드크림", budget: "p1", group: "handcream", styles: ["scent"], targets: ["F10", "F20", "F30", "F40", "F60"], reason: "후기가 많은 무난한 향기 선물", url: "https://gift-link.kakao.com/c/O3HJstln", coupang: "handcream", ranks: {"F10": 14, "F20": 8, "F40": 10, "F60": 16} },
  { id: "5894939", name: "퍼퓸 핸드크림 & 립밤 세트", budget: "p2", group: "handcream", styles: ["scent"], targets: ["F10", "F20", "F30", "F40"], reason: "가방에 넣어 두고 쓰는 보습 세트", url: "https://gift-link.kakao.com/c/lI1MTAEK", coupang: "handcream" },
  { id: "6489599", name: "바디 3종 & 괄사 세트", budget: "p2", group: "body", styles: ["scent", "tired"], targets: ["F20", "F30", "F40", "F60"], reason: "샤워 시간을 챙겨 주는 향기 세트", url: "https://gift-link.kakao.com/c/84WlmDsu", coupang: "bodycare", ranks: {"F30": 13} },
  { id: "10304846", name: "바디오일 & 워시 세트", budget: "p2", group: "body", styles: ["scent"], targets: ["F20", "F30", "F40"], reason: "포장까지 예쁜 바디케어 선물", url: "https://gift-link.kakao.com/c/dgPzvtwj", coupang: "bodycare" },
  { id: "8491733", name: "오브제 오드 퍼퓸 30ml", budget: "p2", group: "perfume", styles: ["scent"], targets: ["M10", "M20", "M30", "M40"], reason: "향수 입문용으로 부담 없는 크기", url: "https://gift-link.kakao.com/c/BD83NzOS", coupang: "perfume", ranks: {"M10": 13} },
  { id: "7705759", name: "퍼퓸 헤어 미스트", budget: "p1", group: "hair", styles: ["scent"], targets: ["F10", "F20", "F30"], reason: "머리에 향을 입히는 가벼운 선물", url: "https://gift-link.kakao.com/c/ur6tpR9t", coupang: "mist", ranks: {"F10": 17} },
  { id: "12618704", name: "퍼퓸 바디 & 헤어 미스트", budget: "p2", group: "mist", styles: ["scent"], targets: ["F20", "F30", "F40"], reason: "향수보다 가볍게 쓰는 데일리 향", url: "https://gift-link.kakao.com/c/2ORLDfJD", coupang: "mist" },
  { id: "6955852", name: "디퓨저 선물세트", budget: "p2", group: "diffuser", styles: ["scent", "home"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "집들이에 어울리는 리본 포장 선물", url: "https://gift-link.kakao.com/c/6uUqV1Av", coupang: "diffuser" },
  { id: "7668706", name: "작은숲 시나몬 디퓨저", budget: "p3", group: "diffuser", styles: ["scent", "home"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "오브제처럼 놓아 두는 디퓨저", url: "https://gift-link.kakao.com/c/FVetUSN8", coupang: "diffuser" },
  { id: "4040918", name: "룸 스프레이 250ml", budget: "p2", group: "diffuser", styles: ["scent", "home"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "방 분위기를 바꿔 주는 향 선물", url: "https://gift-link.kakao.com/c/gj4j05Go", coupang: "roomspray" },
  { id: "418849", name: "양키캔들 자캔들 세트", budget: "p2", group: "candle", styles: ["scent", "home"], targets: ["F20", "F30", "F40"], reason: "쇼핑백과 카드가 함께 오는 캔들", url: "https://gift-link.kakao.com/c/mU9f7oJ5", coupang: "candle" },
  { id: "341636", name: "양키캔들 미니워머 세트", budget: "p3", group: "candle", styles: ["scent", "home"], targets: ["F20", "F30", "F40", "F60"], reason: "불 없이 향을 즐기는 캔들워머", url: "https://gift-link.kakao.com/c/oJ7yqIKg", coupang: "candle" },
  { id: "12413555", name: "오아 무선 미니 가습기", budget: "p2", group: "humid", styles: ["work", "home"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "건조한 사무실 책상에 놓기 좋은 선물", url: "https://gift-link.kakao.com/c/KSZbxeFA", coupang: "humidifier" },
  { id: "2178080", name: "야옹이 무드등 가습기", budget: "p1", group: "humid", styles: ["cute", "home"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "책상 위에서 은근히 귀여운 선물", url: "https://gift-link.kakao.com/c/pUxKaZJ2", coupang: "humidifier" },
  { id: "12064934", name: "미니 리모컨 무드등", budget: "p1", group: "light", styles: ["home", "cute"], targets: ["F10", "F20", "F30", "F40", "M10", "M20", "M30", "M40"], reason: "자취방 침대 옆에 두기 좋은 조명", url: "https://gift-link.kakao.com/c/1prTtECX", coupang: "moodlight" },
  { id: "12227961", name: "머쉬팝 무드등", budget: "p2", group: "light", styles: ["home", "cute"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "버섯 모양이 포인트가 되는 조명", url: "https://gift-link.kakao.com/c/vLeKuqp1", coupang: "moodlight" },
  { id: "10700074", name: "아렌티 드립백 커피 3종", budget: "p2", group: "coffee", styles: ["cafe", "work"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "사무실에서도 간편하게 내리는 커피", url: "https://gift-link.kakao.com/c/X88ts8Mr", coupang: "coffee" },
  { id: "9417880", name: "커스텀 편지 드립백 6개입", budget: "p1", group: "coffee", styles: ["cafe"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "하고 싶은 말을 함께 적어 보내는 커피", url: "https://gift-link.kakao.com/c/FJ6ccB0c", coupang: "coffee" },
  { id: "885038", name: "오설록 프리미엄 티 컬렉션", budget: "p2", group: "tea", styles: ["cafe"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "열 가지 맛을 골라 마시는 차 선물", url: "https://gift-link.kakao.com/c/jyABVe3E", coupang: "tea", ranks: {"F40": 20, "F60": 17, "M40": 18, "M60": 15} },
  { id: "12287333", name: "버라이어티 티백 세트", budget: "p2", group: "tea", styles: ["cafe"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "커피를 안 마시는 사람에게도 좋은 선물", url: "https://gift-link.kakao.com/c/Bo0Fuoie", coupang: "tea" },
  { id: "4642345", name: "감성 머그잔 2개 세트", budget: "p2", group: "mug", styles: ["home", "cafe"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "신혼부부와 자취생에게 어울리는 머그", url: "https://gift-link.kakao.com/c/rcWSTMQY", coupang: "mug" },
  { id: "11025530", name: "토마토 머그컵", budget: "p1", group: "mug", styles: ["cute", "cafe"], targets: ["F10", "F20", "F30"], reason: "홈카페 사진이 예뻐지는 귀여운 컵", url: "https://gift-link.kakao.com/c/B31mev1b", coupang: "mug" },
  { id: "12739878", name: "센느파리 텀블러 500ml", budget: "p2", group: "tumbler", styles: ["cafe", "work"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "출근길에 매일 들고 다니는 선물", url: "https://gift-link.kakao.com/c/FJZtZSx1", coupang: "tumbler" },
  { id: "2057192", name: "투썸 DT 텀블러", budget: "p2", group: "tumbler", styles: ["cafe", "work"], targets: ["F10", "F20", "F30", "F40", "M10", "M20", "M30", "M40"], reason: "커피를 달고 사는 사람에게", url: "https://gift-link.kakao.com/c/q6gNUssp", coupang: "tumbler" },
  { id: "2483832", name: "실버925 볼 팔찌", budget: "p4", group: "jewel", styles: ["cute"], targets: ["F20", "F30", "F40"], reason: "선물 포장으로 오는 데일리 팔찌", url: "https://gift-link.kakao.com/c/xMGfUCGG", coupang: "jewelry" },
  { id: "10839739", name: "실버925 하트 링 목걸이", budget: "p3", group: "jewel", styles: ["cute"], targets: ["F10", "F20", "F30"], reason: "기념일에 어울리는 실버 목걸이", url: "https://gift-link.kakao.com/c/5JHqKR9W" },
  { id: "230926", name: "접이식 노트북 거치대", budget: "p1", group: "desk", styles: ["work"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "책상에 오래 앉는 사람의 자세 도우미", url: "https://gift-link.kakao.com/c/dW51zOhg", coupang: "laptopstand" },
  { id: "14286970", name: "온열 데스크매트", budget: "p2", group: "desk", styles: ["work", "tired"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "손 시린 겨울 사무실에 딱 맞는 선물", url: "https://gift-link.kakao.com/c/tAoG1Lu4", coupang: "deskmat" },
  { id: "9765906", name: "커스텀 양장 다이어리", budget: "p1", group: "diary", styles: ["work"], targets: ["F10", "F20", "F30", "F40", "M10", "M20", "M30", "M40"], reason: "새해를 시작하는 사람에게 건네는 선물", url: "https://gift-link.kakao.com/c/0ZKfwjrc", coupang: "diary" },
  { id: "9478926", name: "네잎클로버 각인 볼펜", budget: "p1", group: "pen", styles: ["work"], targets: ["F20", "F30", "F40", "F60", "M20", "M30", "M40", "M60"], reason: "승진, 입사, 합격을 응원하는 각인 선물", url: "https://gift-link.kakao.com/c/bNYKRMqU", coupang: "pen" },
  { id: "14324669", name: "클래식 레더 벨트", budget: "p1", group: "belt", styles: ["work"], targets: ["M20", "M30", "M40", "M60"], reason: "정장에도 무난한 기본 벨트", url: "https://gift-link.kakao.com/c/emjJJgqI", coupang: "belt" },
  { id: "11689423", name: "언폴드 여권지갑", budget: "p2", group: "passport", styles: ["work", "cute"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "여행을 앞둔 사람에게 건네는 선물", url: "https://gift-link.kakao.com/c/Se058xvf", coupang: "passport" },
  { id: "11038529", name: "네잎클로버 행운 키링", budget: "p1", group: "keyring", styles: ["cute"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "가볍게 행운을 비는 작은 선물", url: "https://gift-link.kakao.com/c/JjPW6lFj", coupang: "keyring" },
  { id: "12208498", name: "키링 코인월렛", budget: "p1", group: "keyring", styles: ["cute"], targets: ["F10", "F20", "F30"], reason: "카드와 동전을 쏙 넣는 작은 지갑", url: "https://gift-link.kakao.com/c/tM8YZstf" },
  { id: "9253541", name: "각인 가죽 카드지갑", budget: "p1", group: "wallet", styles: ["work"], targets: ["M20", "M30", "M40"], reason: "이름을 새겨 주는 실용 선물", url: "https://gift-link.kakao.com/c/1iJQqmcN", coupang: "wallet" },
  { id: "6607744", name: "각인 명함지갑", budget: "p1", group: "wallet", styles: ["work"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "첫 명함을 받은 사람에게", url: "https://gift-link.kakao.com/c/i3c82tJT", coupang: "wallet" },
  { id: "9917416", name: "색감 예쁜 파우치", budget: "p1", group: "pouch", styles: ["cute"], targets: ["F10", "F20", "F30", "F40"], reason: "가방 속을 정리해 주는 파우치", url: "https://gift-link.kakao.com/c/2c1VCWck", coupang: "pouch" },
  { id: "14143377", name: "EMIS 미니 파우치", budget: "p2", group: "pouch", styles: ["cute"], targets: ["F10", "F20", "F30"], reason: "데일리로 들기 좋은 미니 파우치", url: "https://gift-link.kakao.com/c/D0CEpRAg", coupang: "pouch" },
  { id: "12720561", name: "3in1 맥세이프 무선 충전기", budget: "p3", group: "charger", styles: ["work", "home"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "책상 위 충전선을 정리해 주는 선물", url: "https://gift-link.kakao.com/c/34nC5WqX", coupang: "charger" },
  { id: "12191561", name: "무드등 무선 충전기", budget: "p4", group: "charger", styles: ["home", "work"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "조명과 충전을 한 번에 해결하는 선물", url: "https://gift-link.kakao.com/c/qC3oD5St", coupang: "charger" },
  { id: "12611150", name: "사과 에어팟 케이스", budget: "p2", group: "case", styles: ["cute"], targets: ["F10", "F20"], reason: "에어팟 쓰는 친구에게 주는 귀여운 선물", url: "https://gift-link.kakao.com/c/APEJIGtz", coupang: "earcase" },
  { id: "13018338", name: "필로우 에어팟 케이스", budget: "p1", group: "case", styles: ["cute"], targets: ["F10", "F20"], reason: "폭신한 모양이 귀여운 케이스", url: "https://gift-link.kakao.com/c/WX1lZzD9", coupang: "earcase" },
  { id: "11850404", name: "맥세이프 거울 그립톡", budget: "p1", group: "case", styles: ["cute"], targets: ["F10", "F20", "F30"], reason: "아이폰 쓰는 친구에게 주는 실용 소품", url: "https://gift-link.kakao.com/c/4C0Vmb1N", coupang: "grip" },
  { id: "7488693", name: "턴테이블 블루투스 스피커", budget: "p3", group: "speaker", styles: ["home", "cute"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "틀어 두기만 해도 분위기 나는 스피커", url: "https://gift-link.kakao.com/c/s2TmbPFe", coupang: "speaker" },
  { id: "10288938", name: "웨이브 블루투스 스피커", budget: "p3", group: "speaker", styles: ["home", "tired"], targets: ["F20", "F30", "F40", "M20", "M30", "M40"], reason: "물결 조명과 함께 쉬는 스피커", url: "https://gift-link.kakao.com/c/Mw0fUz8l", coupang: "speaker" },
  { id: "9496793", name: "휴그 방수 카메라", budget: "p1", group: "camera", styles: ["cute"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "물놀이와 여행에서 쓰는 필름 카메라", url: "https://gift-link.kakao.com/c/9dD8yu7m", coupang: "waterproofcam" },
  { id: "11975442", name: "포토 프린터 카메라", budget: "p4", group: "camera", styles: ["cute"], targets: ["F10", "F20", "F30", "M10", "M20", "M30"], reason: "찍자마자 뽑아서 나눠 갖는 카메라", url: "https://gift-link.kakao.com/c/BP0QxDPd" },
];

const BUDGET_ORDER: Budget[] = ["p1", "p2", "p3", "p4", "p6"];

export interface GiftPick extends GiftItem {
  fromRanking: boolean; // 이 성별·연령대 인기 순위에 있던 상품인지
  nearBudget: boolean; // 고른 예산이 아니라 가까운 예산에서 가져온 상품인지
}

export function recommendGifts(
  gender: Gender,
  age: AgeGroup,
  budget: Budget,
  style?: GiftStyle
): GiftPick[] {
  const target = `${gender}${age}`;
  const chosen = BUDGET_ORDER.indexOf(budget);

  const scored = GIFT_ITEMS.filter((item) => item.targets.includes(target))
    .map((item) => {
      const rank = item.ranks?.[target];
      const distance = Math.abs(BUDGET_ORDER.indexOf(item.budget) - chosen);
      const score =
        (rank ? 60 - Math.min(rank, 40) : 15) + (style && item.styles.includes(style) ? 45 : 0);
      return { item, distance, score, fromRanking: rank !== undefined };
    })
    // 예산이 맞는 상품이 항상 먼저, 그 안에서 점수 순
    .sort((a, b) => a.distance - b.distance || b.score - a.score);

  // 한 화면(3개)에 같은 묶음이 겹치지 않게 순서를 조정하되, 예산 순서는 지킵니다.
  const picks: GiftPick[] = [];
  const rest = scored.filter((entry) => entry.distance <= 1);
  while (rest.length > 0) {
    const page = picks.slice(picks.length - (picks.length % 3));
    const used = new Set(page.map((pick) => pick.group));
    const nextDistance = rest[0].distance;
    const index = rest.findIndex(
      (entry) => entry.distance === nextDistance && !used.has(entry.item.group)
    );
    const [entry] = rest.splice(Math.max(index, 0), 1);
    picks.push({
      ...entry.item,
      fromRanking: entry.fromRanking,
      nearBudget: entry.distance > 0,
    });
  }
  return picks;
}

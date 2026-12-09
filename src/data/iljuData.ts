import { IljuData } from "@/types/ilju";
import { ElementType } from "@/lib/saju";
import { ILJU_BATCH_1 } from "./iljuBatch1";
import { ILJU_BATCH_2 } from "./iljuBatch2";
import { ILJU_BATCH_3 } from "./iljuBatch3";
import { ILJU_BATCH_4 } from "./iljuBatch4";

export const ANIMAL_MAP: Record<string, { name: string; emoji: string; file: string }> = {
  자: { name: "쥐", emoji: "🐭", file: "rat" },
  축: { name: "소", emoji: "🐮", file: "ox" },
  인: { name: "호랑이", emoji: "🐯", file: "tiger" },
  묘: { name: "토끼", emoji: "🐰", file: "rabbit" },
  진: { name: "용", emoji: "🐲", file: "dragon" },
  사: { name: "뱀", emoji: "🐍", file: "snake" },
  오: { name: "말", emoji: "🐴", file: "horse" },
  미: { name: "양", emoji: "🐑", file: "sheep" },
  신: { name: "원숭이", emoji: "🐵", file: "monkey" },
  유: { name: "닭", emoji: "🐔", file: "rooster" },
  술: { name: "개", emoji: "🐶", file: "dog" },
  해: { name: "돼지", emoji: "🐷", file: "pig" },
};

const ELEMENT_STYLE: Record<ElementType, { colorName: string; hex: string; luckyColor: string; luckyItem: string }> = {
  목: { colorName: "푸른", hex: "#065F46", luckyColor: "버건디 레드", luckyItem: "가죽 카드지갑" },
  화: { colorName: "붉은", hex: "#991B1B", luckyColor: "딥 네이비", luckyItem: "스테인리스 텀블러" },
  토: { colorName: "황금", hex: "#92400E", luckyColor: "실버 화이트", luckyItem: "메탈 키링" },
  금: { colorName: "하얀", hex: "#334155", luckyColor: "포레스트 그린", luckyItem: "우디 향 룸스프레이" },
  수: { colorName: "검은", hex: "#1E3A8A", luckyColor: "웜 옐로우", luckyItem: "무드등" },
};

export const ILJU_DB: Record<string, IljuData> = {
  ...ILJU_BATCH_1,
  ...ILJU_BATCH_2,
  ...ILJU_BATCH_3,
  ...ILJU_BATCH_4,
};

export function getIljuData(ilju: string, element: ElementType): IljuData {
  if (ILJU_DB[ilju]) return ILJU_DB[ilju];

  const jiji = ilju[1] ?? "자";
  const animal = ANIMAL_MAP[jiji] ?? { name: "수호령", emoji: "✨", file: "sheep" };
  const style = ELEMENT_STYLE[element];
  const seed = ilju.charCodeAt(0) + ilju.charCodeAt(1);

  return {
    id: ilju,
    hanja: ilju,
    element,
    colorTheme: style.hex,
    characterTitle: `2027 불꽃을 품은 ${style.colorName} ${animal.name}`,
    oneLiner2027: "정미년의 뜨거운 에너지가 당신의 숨겨진 재능을 깨우는 전환점!",
    hashtags: [`#${ilju}일주`, `#${element}의기운`, "#2027대반전"],
    scores: {
      wealth: 72 + (seed % 25),
      love: 68 + ((seed * 3) % 28),
      career: 75 + ((seed * 7) % 23),
    },
    personality: {
      summary: `${ilju} 일주는 ${element}(${style.colorName})의 기질과 ${animal.name}의 직관이 만나 독보적인 존재감을 가집니다. 평소엔 자기 페이스를 지키지만, 결정적인 순간엔 누구보다 날카로운 판단력을 보여줘요.`,
      hiddenSide: "남들에게 속마음을 쉽게 털어놓지 않아 혼자 스트레스를 삭이는 편이에요. 2027년에는 믿을 만한 파트너와 짐을 나누는 게 이득입니다.",
    },
    fortune2027: {
      overview: "붉은 양의 해인 2027년 정미년은 정체되어 있던 흐름에 강력한 추진력이 붙는 시기입니다. 그동안 묵묵히 쌓아온 실력이 외부로 드러나며 새로운 기회와 귀인이 자연스럽게 붙습니다.",
      firstHalf: "상반기(1~6월): 인간관계와 일의 판이 새롭게 정리되는 시기예요. 불필요한 인연은 가볍게 정리하세요.",
      secondHalf: "하반기(7~12월): 재물과 커리어에서 눈에 보이는 성과가 잡힙니다. 작은 기회라도 놓치지 말고 잡으세요.",
    },
    lucky: {
      color: style.luckyColor,
      number: (seed % 9) + 1,
      item: style.luckyItem,
      reason: `정미년의 강한 화(火) 기운 속에서 ${ilju} 일주의 밸런스를 잡아주고 행운을 끌어당겨 줍니다.`,
    },
    bestMatches: ["갑자", "기축"],
    worstMatch: "경오",
  };
}

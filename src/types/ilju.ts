export interface IljuData {
  id: string;
  hanja: string;
  element: "목" | "화" | "토" | "금" | "수";
  colorTheme: string;
  characterTitle: string;
  oneLiner2027: string;
  hashtags: string[];
  scores: {
    wealth: number;
    love: number;
    career: number;
  };
  personality: {
    summary: string;
    hiddenSide: string;
  };
  fortune2027: {
    overview: string;
    firstHalf: string;
    secondHalf: string;
  };
  lucky: {
    color: string;
    number: number;
    item: string;
    reason: string;
  };
  bestMatches: string[];
  worstMatch: string;
}
declare module "korean-lunar-calendar" {
  export default class KoreanLunarCalendar {
    setSolarDate(year: number, month: number, day: number): boolean;
    setLunarDate(year: number, month: number, day: number, intercalation: boolean): boolean;
    getKoreanGapja(): {
      year: string;
      month: string;
      day: string;
    };
  }
}

"use client";
import { useState, useSyncExternalStore } from "react";
import styles from "./BirthMemory.module.css";

type Birthday = { date: string; lunar: boolean; leap: boolean };
const key = "saju.my-birthday.v1";
const changed = "saju-birthday-change";
const blank: Birthday = {date:"", lunar:false, leap:false};

function snapshot() {
  try { return localStorage.getItem(key); } catch { return null; }
}
function subscribe(refresh: () => void) {
  window.addEventListener(changed, refresh);
  window.addEventListener("storage", refresh);
  return () => {
    window.removeEventListener(changed, refresh);
    window.removeEventListener("storage", refresh);
  };
}

export function readBirthday(raw: string | null): Birthday | null {
  try {
    const v = JSON.parse(raw ?? "null");
    if (!v || typeof v.date !== "string" || !/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(v.date)
        || typeof v.lunar !== "boolean" || typeof v.leap !== "boolean" || (v.leap && !v.lunar)) return null;
    if (!v.lunar && new Date(v.date).toISOString().slice(0,10) !== v.date) return null;
    return {date:v.date, lunar:v.lunar, leap:v.leap};
  } catch { return null; }
}

// Only the user's own input uses this hook. A recipient or friend's date stays separate.
export function useBirthDate(mode: "ko" | "en" | "daily-ko" | "daily-en") {
  const en = mode.endsWith("en");
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  const saved = readBirthday(raw);
  const supported = !saved || (mode.startsWith("daily") ? !saved.lunar : en || !saved.leap);
  const [draft, edit] = useState<Birthday | null>(null);
  const [consent, optIn] = useState(false);
  const [failure, warn] = useState(false);
  const current = draft ?? (supported && saved ? saved : blank);
  const same = saved && saved.date === current.date && saved.lunar === current.lunar && saved.leap === current.leap;
  function update(patch: Partial<Birthday>) {
    edit(prev => ({...(prev ?? current), ...patch}));
  }
  function write(value: Birthday | null) {
    try {
      if (value) localStorage.setItem(key, JSON.stringify(value));
      else localStorage.removeItem(key);
      window.dispatchEvent(new Event(changed));
      warn(false);
      if (same || value) edit(null);
      optIn(false);
    } catch { warn(true); }
  }
  // Call only after the quiz has accepted the calendar date.
  function commit(date = current.date) {
    if (consent && !same && snapshot() === raw) {
      const value = readBirthday(JSON.stringify({...current, date}));
      if (value) write(value);
    }
  }
  const controls = <div className={styles.memory}>
    {saved && <div className={styles.saved}>
      <span>{!supported
        ? (en ? "The saved lunar date can’t be used here." : "저장한 음력 날짜를 이 화면에서 사용할 수 없어요.")
        : same ? (en ? "Using your saved birth date" : "저장한 생년월일을 불러왔어요")
        : (en ? "A different birth date is saved." : "기존 생년월일이 저장돼 있어요.")}</span>
      <button type="button" onClick={()=>write(null)}>{en ? "Forget date" : "저장 삭제"}</button>
    </div>}
    {!same && <label>
      <input type="checkbox" checked={consent} onChange={e=>optIn(e.target.checked)} />
      <span>{saved ? (en ? "Replace my saved birth date" : "이 날짜로 바꿔 저장하기")
        : (en ? "Remember my birth date on this device" : "이 기기에 내 생년월일 기억하기")}</span>
    </label>}
    {consent && !same && <small>{en ? "Only the date and calendar stay in this browser until you delete them. Avoid shared devices." : "생년월일과 달력 종류만 이 브라우저에 삭제할 때까지 저장해요. 공용 기기에서는 체크하지 마세요."}</small>}
    {failure && <span role="alert">{en ? "Check your browser storage settings." : "브라우저 저장 설정을 확인해 주세요."}</span>}
  </div>;
  return {...current, controls, commit,
    setDate:(date:string)=>update({date}),
    setCalendarType:(type:"solar"|"lunar")=>update({lunar:type==="lunar", leap:false}),
    setLunar:(lunar:boolean)=>update({lunar, leap:false}),
    setLeap:(leap:boolean)=>update({leap}),
    reset:()=>{edit(null);optIn(false);warn(false);},
  };
}

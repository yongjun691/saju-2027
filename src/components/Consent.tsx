"use client";

import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { readConsent, saveConsent, serverConsent, subscribeConsent, type Choice, type Consent } from "@/lib/consent";
import { applyConsentMode, clearCookies, setAdsense } from "@/lib/consent-scripts";
import { ADSENSE_CLIENT } from "@/lib/siteInfo";
import styles from "./Consent.module.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const copy = {
  en: {
    title: "Your privacy matters",
    body: "We use cookies to improve your experience, measure traffic and show ads. You can change your preferences anytime.",
    accept: "Accept All", reject: "Reject All", settings: "Settings",
    heading: "Cookie Settings", save: "Save preferences", close: "Close", privacy: "Privacy policy", on: "Always on",
    essential: ["Essential", "Remembers your language and choices, and keeps quizzes working."],
    analytics: ["Analytics", "Google Analytics and Vercel measure visits and quiz use."],
    ads: ["Advertising", "Google AdSense, Adsterra, Coupang and their partners may use cookies, your IP address and browser details to show and measure ads."],
  },
  ko: {
    title: "쿠키 사용을 선택해 주세요",
    body: "더 편리한 이용과 방문 분석, 광고 표시를 위해 쿠키를 사용해요. 선택은 언제든지 바꿀 수 있어요.",
    accept: "모두 허용", reject: "모두 거부", settings: "설정",
    heading: "쿠키 설정", save: "선택 저장", close: "닫기", privacy: "개인정보처리방침", on: "항상 사용",
    essential: ["필수", "언어와 선택을 기억하고 테스트가 작동하는 데 필요해요."],
    analytics: ["방문 분석", "Google Analytics와 Vercel로 방문과 테스트 이용을 측정해요."],
    ads: ["광고", "Google AdSense, Adsterra, 쿠팡 및 협력사가 광고 표시와 측정에 쿠키, IP 주소, 브라우저 정보를 사용할 수 있어요."],
  },
} as const;

type Value = Consent & { save: (choice: Choice) => void; openSettings: () => void };
const Context = createContext<Value | null>(null);
export function useConsent() {
  const value = useContext(Context);
  if (!value) throw new Error("useConsent needs ConsentProvider");
  return value;
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  // The server snapshot is used while hydrating, so the first render always matches.
  const consent = useSyncExternalStore(subscribeConsent, readConsent, serverConsent);
  const [open, setOpen] = useState(false);
  return <Context.Provider value={{ ...consent, save: saveConsent, openSettings: () => setOpen(true) }}>
    {children}
    <Trackers {...consent} />
    {consent.ready && !consent.decided && <Banner />}
    {open && <Settings close={() => setOpen(false)} />}
  </Context.Provider>;
}

function Trackers({ ready, decided, analytics, ads }: Consent) {
  // The site's own choice is not a Google-certified CMP. Keep Google ad
  // signals denied until the current request's region permits this setup.
  const [eligible, setEligible] = useState(false);
  useEffect(() => {
    if (!ready || !ads) return;
    const controller = new AbortController();
    fetch("/api/ad-region", { cache: "no-store", signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(result => { if (!controller.signal.aborted) setEligible(result?.googleAds === true); })
      .catch(() => { if (!controller.signal.aborted) setEligible(false); });
    return () => controller.abort();
  }, [ready, ads]);
  const googleAds = ads && eligible;
  // Runs before the Google tag below is added, so its first read already has the choice.
  useLayoutEffect(() => {
    if (!ready) return;
    applyConsentMode({ analytics, ads: googleAds }, GA_ID);
    if (decided) clearCookies({ analytics, ads });
  }, [ready, decided, analytics, ads, googleAds]);
  useEffect(() => { if (ready) setAdsense(googleAds, ADSENSE_CLIENT); }, [ready, googleAds]);
  if (!analytics) return null;
  return <>
    {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    <Analytics beforeSend={event => readConsent().analytics ? event : null} />
  </>;
}

function useCopy() {
  const en = usePathname().startsWith("/en");
  return { t: copy[en ? "en" : "ko"], lang: en ? "en" : "ko", privacy: en ? "/en/privacy" : "/privacy" };
}

function Banner() {
  const { save, openSettings } = useConsent();
  const { t, lang } = useCopy();
  const id = useId();
  const bar = useRef<HTMLElement>(null);
  // Leave room at the end of the page so the bar never hides the footer.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const observer = new ResizeObserver(() => { document.body.style.paddingBottom = el.offsetHeight + "px"; });
    observer.observe(el);
    return () => { observer.disconnect(); document.body.style.paddingBottom = ""; };
  }, []);
  return <section ref={bar} className={styles.bar} lang={lang} aria-labelledby={id}>
    <div className={styles.inner}>
      <div className={styles.text}><h2 id={id}>{t.title}</h2><p>{t.body}</p></div>
      <div className={styles.actions}>
        <button type="button" onClick={() => save({ analytics: true, ads: true })}>{t.accept}</button>
        <button type="button" onClick={() => save({ analytics: false, ads: false })}>{t.reject}</button>
        <button type="button" className={styles.quiet} onClick={openSettings}>{t.settings}</button>
      </div>
    </div>
  </section>;
}

function Settings({ close }: { close: () => void }) {
  const { analytics, ads, save } = useConsent();
  const { t, lang, privacy } = useCopy();
  const [draft, setDraft] = useState<Choice>({ analytics, ads });
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);
  const finish = (choice: Choice) => { save(choice); dialog.current?.close(); };
  return <dialog ref={dialog} className={styles.dialog} lang={lang} aria-labelledby={id} onClose={close}>
    <h2 id={id}>{t.heading}</h2>
    <div className={styles.row}>
      <div><strong>{t.essential[0]}</strong><p>{t.essential[1]}</p></div>
      <span className={styles.always}>{t.on}</span>
    </div>
    {(["analytics", "ads"] as const).map(name => <label className={styles.row} key={name}>
      <span><strong>{t[name][0]}</strong><span className={styles.note} id={id + name}>{t[name][1]}</span></span>
      <input type="checkbox" role="switch" checked={draft[name]} aria-label={t[name][0]} aria-describedby={id + name}
        onChange={e => setDraft({ ...draft, [name]: e.target.checked })} />
    </label>)}
    <div className={styles.actions}>
      <button type="button" onClick={() => finish(draft)}>{t.save}</button>
      <button type="button" className={styles.quiet} onClick={() => dialog.current?.close()}>{t.close}</button>
    </div>
    <a href={privacy}>{t.privacy}</a>
  </dialog>;
}

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const key = "saju.adsterra.v1";
const event = "saju-ad-choice";
type Choice = "allow" | "deny" | "ask";
let fallback: Choice | undefined;

function read(): Choice {
  if (fallback) return fallback;
  try {
    const value = localStorage.getItem(key);
    if (value === "allow" || value === "deny") return value;
  } catch { /* Private browsers may block storage. */ }
  return "ask";
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("pageshow", update);
  window.addEventListener(event, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("pageshow", update);
    window.removeEventListener(event, update);
  };
}
function choose(value: Choice) {
  try {
    localStorage.setItem(key, value);
    fallback = undefined;
  } catch { fallback = value; }
  window.dispatchEvent(new Event(event));
}
function server(): Choice { return "ask"; }

function DisplayAd() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [empty, setEmpty] = useState(false);
  useEffect(() => {
    const receive = (e: MessageEvent) => {
      if (frame.current && e.source === frame.current.contentWindow &&
          e.origin === "null" && e.data === "saju-banner-empty") setEmpty(true);
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  if (empty) return null;
  return <><p className="khint">Advertisement · Adsterra</p>
    <iframe ref={frame} title="Adsterra advertisement" width={300} height={250}
    style={{display:"block",border:0,margin:"12px auto"}}
    sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
    referrerPolicy="origin" src="/result-banner.html" /></>;
}

export default function FortuneBanner({settings = false}: {settings?: boolean}) {
  const choice = useSyncExternalStore(subscribe, read, server);
  const slot = useRef<HTMLElement>(null);
  const [fits, setFits] = useState(false);
  useEffect(() => {
    const el = slot.current;
    if (!el || settings || choice !== "allow") return;
    const observer = new ResizeObserver(([entry]) => setFits(entry.contentRect.width >= 300));
    observer.observe(el);
    return () => observer.disconnect();
  }, [settings, choice]);
  return <aside ref={slot} aria-label="Adsterra preferences"
      style={{margin:"24px auto",textAlign:"center",maxWidth:480,fontSize:14,lineHeight:1.5}}>
    {choice === "allow" && !settings && fits && <DisplayAd />}
    {choice === "ask" ? <>
      <strong>Optional ads on English results</strong>
      <p className="khint">Adsterra and its partners use your IP address and browser information and may use cookies to show and measure ads. Your choice applies to English results on this browser. Change it here or in Privacy at any time.</p>
      <div style={{display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap"}}>
        <button type="button" className="kplain" onClick={() => choose("allow")}>Allow ads</button>
        <button type="button" className="kplain" onClick={() => choose("deny")}>Decline ads</button>
      </div>
    </> : <>
      <span className="khint">Adsterra ads {choice === "allow" ? "on" : "off"}</span>
      <button type="button" className="kplain" onClick={() => choose(choice === "allow" ? "deny" : "ask")}>
        {choice === "allow" ? "Turn off Adsterra ads" : "Manage ad preferences"}
      </button>
    </>}
  </aside>;
}

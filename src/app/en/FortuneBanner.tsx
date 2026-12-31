"use client";

import { useSyncExternalStore } from "react";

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

// Keep withdrawal available while serving is suspended. No vendor requests.
export default function FortuneBanner() {
  const choice = useSyncExternalStore(subscribe, read, server);
  if (choice === "ask") return null;
  return <aside aria-label="Adsterra preferences" style={{margin:"24px auto",textAlign:"center",maxWidth:480}}>
    <p>Adsterra ads are paused. Saved preference: {choice === "allow" ? "allowed" : "declined"}.</p>
    {choice === "allow" && <button className="kplain" type="button" onClick={() => choose("deny")}>
      Withdraw Adsterra consent
    </button>}
  </aside>;
}

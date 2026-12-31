"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

import Link from "next/link";
import { quizEvent } from "@/lib/quiz-events";
import styles from "./FortuneBanner.module.css";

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

const unit = "21c8a0429c27202992e8ad2460e7c02d";
const container = "atContainer-" + unit;
type Option = { key: string; format: "js"; async: true; container: string; params: object };

function BannerSlot({quiz}:{quiz:string}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const vendor = window as Window & { atAsyncOptions?: Option[] };
    const option: Option = { key: unit, format: "js", async: true, container, params: {} };
    const script = document.createElement("script");
    const target = document.createElement("div");
    target.id = container;

    function remove() {
      script.remove();
      target.remove();
      const queue = vendor.atAsyncOptions;
      if (Array.isArray(queue)) {
        const i = queue.indexOf(option);
        if (i !== -1) queue.splice(i, 1);
      }
    }
    // Wait for a visible 300px slot. A hidden App Router page must not
    // reserve the shared container ID or trigger another impression.
    // This measures visibility of the slot, not a billable impression.
    const visibility = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting && e.intersectionRatio >= 0.5 &&
          e.boundingClientRect.height >= 250) && read() === "allow") {
        visibility?.disconnect();
        quizEvent("ad_slot_view",quiz,"en","adsterra",undefined,"result");
      }
    }, {threshold:0.5}) : null;
    script.onload = () => { if (el.isConnected && read() === "allow") visibility?.observe(el); };
    const observer = new ResizeObserver(([entry]) => {
      if (!el.isConnected || entry.contentRect.width < 300 ||
          read() !== "allow" || document.getElementById(container)) return;
      observer.disconnect();
      el.appendChild(target);
      if (!Array.isArray(vendor.atAsyncOptions)) vendor.atAsyncOptions = [];
      vendor.atAsyncOptions.push(option);
      script.type = "text/javascript";
      script.async = true;
      script.src = "https://bauval.org/22/" + unit;
      script.fetchPriority = "high";
      script.setAttribute("data-cfasync", "false");
      script.onerror = remove;
      document.head.appendChild(script);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      visibility?.disconnect();
      script.onload = null;
      script.onerror = null;
      remove();
    };
  }, [quiz]);
  return <div ref={host} aria-label="Advertisement" style={{width:"100%",maxWidth:300,margin:"0 auto"}} />;
}

export default function FortuneBanner({ settings = false, quiz }: { settings?: boolean; quiz?:string }) {
  const choice = useSyncExternalStore(subscribe, read, server);
  return <aside aria-label="Adsterra preferences" className={styles.preferences}>
    {choice === "ask" ? <>
      <div className={styles.panel}>
        <strong>Allow ads on English results?</strong>
        <p>Quizzes are free either way. Adsterra and its partners may use cookies, your IP address and browser details to show and measure ads.</p>
        <div className={styles.choices}>
          <button type="button" onClick={() => choose("allow")}>Allow ads</button>
          <button type="button" onClick={() => choose("deny")}>Decline ads</button>
        </div>
        <small>Saved in this browser. Change your choice here or in {settings ? "Privacy" : <Link href="/en/privacy">Privacy</Link>}.</small>
      </div>
    </> : <>
      {choice === "allow" && !settings && quiz && <>
        <p className="khint">Advertisement · Adsterra</p>
        <BannerSlot quiz={quiz} />
      </>}
      <button type="button" className="kplain" style={{marginTop:20}}
        onClick={() => choose(choice === "allow" ? "deny" : "ask")}>
        {choice === "allow" ? "Turn off Adsterra ads" : "Manage ad preferences"}
      </button>
    </>}
  </aside>;
}

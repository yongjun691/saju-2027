"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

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

function BannerSlot() {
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
      script.onerror = null;
      remove();
    };
  }, []);
  return <div ref={host} aria-label="Advertisement" style={{width:"100%",maxWidth:300,margin:"0 auto"}} />;
}

export default function FortuneBanner({ settings = false }: { settings?: boolean }) {
  const choice = useSyncExternalStore(subscribe, read, server);
  return <aside aria-label="Adsterra preferences" style={{margin:"24px auto",textAlign:"center",maxWidth:480,fontSize:14,lineHeight:1.5}}>
    {choice === "ask" ? <>
      <strong>Optional ads on English results</strong>
      <p className="khint">Adsterra and its partners may use cookies, your IP address and browser information to show and measure ads. We remember your choice in this browser. You can change it here or in Privacy.</p>
      <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:12}}>
        <button type="button" className="kplain" onClick={() => choose("allow")}>Allow ads</button>
        <button type="button" className="kplain" onClick={() => choose("deny")}>Decline ads</button>
      </div>
    </> : <>
      {choice === "allow" && !settings && <>
        <p className="khint">Advertisement · Adsterra</p>
        <BannerSlot />
      </>}
      <button type="button" className="kplain" style={{marginTop:20}}
        onClick={() => choose(choice === "allow" ? "deny" : "ask")}>
        {choice === "allow" ? "Turn off Adsterra ads" : "Manage ad preferences"}
      </button>
    </>}
  </aside>;
}

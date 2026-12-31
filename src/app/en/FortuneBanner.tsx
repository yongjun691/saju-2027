"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useConsent } from "@/components/Consent";
import { readConsent } from "@/lib/consent";
import { quizEvent } from "@/lib/quiz-events";
import styles from "./FortuneBanner.module.css";

const unit = "21c8a0429c27202992e8ad2460e7c02d";
const container = "atContainer-" + unit;
type Option = { key: string; format: "js"; async: true; container: string; params: object };

function BannerSlot({quiz,onFail}:{quiz:string;onFail:()=>void}) {
  const host = useRef<HTMLDivElement>(null);
  const fail = useEffectEvent(onFail);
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
          e.boundingClientRect.height >= 250) && readConsent().ads) {
        visibility?.disconnect();
        quizEvent("ad_slot_view",quiz,"en","adsterra",undefined,"result");
      }
    }, {threshold:0.5}) : null;
    script.onload = () => { if (el.isConnected && readConsent().ads) visibility?.observe(el); };
    const observer = new ResizeObserver(([entry]) => {
      if (!el.isConnected || entry.contentRect.width < 300 ||
          !readConsent().ads || document.getElementById(container)) return;
      observer.disconnect();
      el.appendChild(target);
      if (!Array.isArray(vendor.atAsyncOptions)) vendor.atAsyncOptions = [];
      vendor.atAsyncOptions.push(option);
      script.type = "text/javascript";
      script.async = true;
      script.src = "https://bauval.org/22/" + unit;
      script.fetchPriority = "high";
      script.setAttribute("data-cfasync", "false");
      script.onerror = () => { remove(); fail(); };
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
  return <div ref={host} style={{width:"100%",maxWidth:300,margin:"0 auto"}} />;
}

// Shown on every English result once advertising is allowed. Nothing is rendered otherwise.
export default function FortuneBanner({ quiz }: { quiz: string }) {
  const { ads } = useConsent();
  const [failed, setFailed] = useState(false);
  if (!ads || failed) return null;
  return <aside aria-label="Advertisement" className={styles.slot}>
    <p className="khint">Advertisement</p>
    <BannerSlot quiz={quiz} onFail={() => setFailed(true)} />
  </aside>;
}

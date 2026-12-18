"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { koreanOnly } from "@/lib/pilot";

function Notice(){
  const path=useSearchParams().get("original");
  if(!path || !/^\/[a-z0-9-]+$/.test(path) || !koreanOnly.includes(path.slice(1)))return null;
  return <div className="knotice">This quiz is currently in Korean. Try an English quiz below or <a href={path+"?lang=ko"}>open the original in Korean</a>.</div>;
}
export function Original(){return <Suspense fallback={null}><Notice/></Suspense>}

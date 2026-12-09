"use client";

import React, { useState, useEffect } from "react";
import { ANIMAL_MAP } from "@/data/iljuData";

interface AnimalAvatarProps {
  jiji: string;
  size?: "sm" | "md" | "lg";
}

export default function AnimalAvatar({ jiji, size = "lg" }: AnimalAvatarProps) {
  const [step, setStep] = useState<"webp" | "png" | "emoji">("webp");
  const animal = ANIMAL_MAP[jiji] ?? { name: "수호령", emoji: "✨", file: "sheep" };

  useEffect(() => {
    setStep("webp");
  }, [jiji, animal.file]);

  const sizeClass =
    size === "sm"
      ? "w-10 h-10 text-2xl"
      : size === "md"
      ? "w-24 h-24 text-5xl"
      : "w-28 h-28 text-6xl";

  const handleError = () => {
    if (step === "webp") {
      setStep("png");
    } else {
      setStep("emoji");
    }
  };

  return (
    <div
      className={`${sizeClass} rounded-full bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden shadow-inner shrink-0`}
    >
      {step === "webp" && (
        <img
          src={`/images/animals/${animal.file}.webp`}
          alt={`${animal.name} 수호령`}
          onError={handleError}
          className="w-full h-full object-cover"
        />
      )}
      {step === "png" && (
        <img
          src={`/images/animals/${animal.file}.png`}
          alt={`${animal.name} 수호령`}
          onError={handleError}
          className="w-full h-full object-cover"
        />
      )}
      {step === "emoji" && <span>{animal.emoji}</span>}
    </div>
  );
}

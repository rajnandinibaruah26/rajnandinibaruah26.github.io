"use client";

import { useEffect, useState } from "react";

interface IntroCurtainProps {
  runKey: number;
}

export function IntroCurtain({ runKey }: IntroCurtainProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "opening" | "hidden">("loading");

  useEffect(() => {
    setProgress(0);
    setPhase("loading");
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 12, 100);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setPhase("opening");
            setTimeout(() => setPhase("hidden"), 740);
          }, 220);
        }
        return next;
      });
    }, 65);
    return () => clearInterval(timer);
  }, [runKey]);

  if (phase === "hidden") return null;

  const stepLabel =
    progress <= 25
      ? "Brewing matcha blueprints..."
      : progress <= 62
      ? "Powering up Pac-Man track..."
      : "Ready — welcome!";

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ${
        phase === "opening" ? "curtain-open pointer-events-none" : ""
      }`}
      aria-label="Portfolio intro animation"
    >
      <div className="curtain-panel curtain-top" />
      <div className="curtain-panel curtain-bottom" />
      <div
        className={`relative z-10 bg-white border border-blush-200 rounded-3xl shadow-xl px-8 py-7 w-[340px] max-w-[92vw] text-center transition-all duration-500 ${
          phase === "opening" ? "scale-90 -translate-y-4 opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex items-center justify-center gap-2.5 mb-4">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blush-500 text-white font-display font-extrabold text-sm">
            RB
          </span>
          <div className="text-left">
            <p className="font-display font-bold text-stone-900 text-sm leading-tight">
              Rajnandini Baruah
            </p>
            <p className="font-mono text-[11px] text-matcha-700">GenAI • ML • Systems</p>
          </div>
        </div>
        <div className="w-full h-2.5 bg-matcha-50 rounded-full overflow-hidden mb-3 border border-matcha-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blush-400 via-blush-500 to-matcha-500 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-stone-500">
          <span>{stepLabel}</span>
          <span className="font-semibold text-blush-600">{progress}%</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setPhase("opening");
            setTimeout(() => setPhase("hidden"), 450);
          }}
          className="mt-4 text-xs font-medium text-stone-400 hover:text-blush-600 transition-colors"
        >
          Skip intro →
        </button>
      </div>
    </div>
  );
}

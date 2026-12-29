"use client";

import { useEffect, useRef, useState } from "react";

interface PacmanScrollRunnerProps {
  onBoost: (msg: string) => void;
}

const PELLET_COUNT = 24;

export function PacmanScrollRunner({ onBoost }: PacmanScrollRunnerProps) {
  const [ratio, setRatio] = useState(0);
  const [facingLeft, setFacingLeft] = useState(false);
  const [fast, setFast] = useState(false);
  const [boosted, setBoosted] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    let scrollTimeout: ReturnType<typeof setTimeout>;
    const handleScroll = () => {
      const h = document.documentElement;
      const maxScroll = Math.max(h.scrollHeight - h.clientHeight, 1);
      const nextRatio = Math.min(Math.max(h.scrollTop / maxScroll, 0), 1);
      setRatio(nextRatio);

      const curY = window.scrollY;
      if (curY < lastYRef.current - 1) setFacingLeft(true);
      else if (curY > lastYRef.current + 1) setFacingLeft(false);
      lastYRef.current = curY;

      setFast(true);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => setFast(false), 240);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const pacPct = 4 + ratio * 90;
  const ghostPct = ratio < 0.82 ? Math.min(pacPct + 11, 96) : Math.max(pacPct - 11, 4);
  const eatenCutoff = Math.floor(ratio * PELLET_COUNT);

  const handleClick = () => {
    setBoosted(true);
    onBoost("Power pellet! Chomp speed boosted 🍒");
    setTimeout(() => setBoosted(false), 1500);
  };

  return (
    <div
      className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 h-10 w-[min(640px,calc(100vw-28px))] rounded-full border border-blush-200 bg-cream/90 backdrop-blur-md shadow-lg px-4 flex items-center overflow-hidden"
      aria-label="Interactive Pac-Man scroll tracker"
    >
      <div className="relative w-full h-full flex items-center justify-between pointer-events-none">
        {Array.from({ length: PELLET_COUNT }, (_, idx) => {
          const isPower = idx === 6 || idx === 12 || idx === 18;
          const eaten = idx <= eatenCutoff;
          return (
            <span
              key={idx}
              className={`rounded-full transition-all duration-200 ${
                isPower
                  ? "w-2.5 h-2.5 bg-blush-400 ring-4 ring-blush-200/40"
                  : "w-1.5 h-1.5 bg-matcha-400"
              } ${eaten ? "scale-0 opacity-0" : "scale-100 opacity-100"}`}
            />
          );
        })}
      </div>

      {/* Matcha Ghost */}
      <div
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 pointer-events-none transition-[left] duration-200 ease-out"
        style={{ left: `${ghostPct}%` }}
        aria-hidden="true"
      >
        <svg className="ghost-svg w-full h-full" viewBox="0 0 32 32" fill="none">
          <path
            d="M6 15 C6 8.5 10.5 4 16 4 C21.5 4 26 8.5 26 15 L26 27 L22.5 24 L19.2 27 L16 24 L12.8 27 L9.5 24 L6 27 Z"
            fill={boosted ? "#FB7196" : "#72A828"}
          />
          <circle cx="12.5" cy="14" r="3" fill="#FFFFFF" />
          <circle cx="19.5" cy="14" r="3" fill="#FFFFFF" />
          <circle cx="13.5" cy="14" r="1.4" fill="#1C1917" />
          <circle cx="20.5" cy="14" r="1.4" fill="#1C1917" />
        </svg>
      </div>

      {/* Chomping Blush-Pink Pac-Man */}
      <button
        type="button"
        onClick={handleClick}
        title="Scroll to chomp! Click for speed boost"
        aria-label="Pac-Man scroll runner"
        style={{ left: `${pacPct}%` }}
        className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 cursor-pointer transition-[left] duration-150 ease-out focus:outline-none ${
          fast || boosted ? "pac-fast" : ""
        }`}
      >
        <svg
          className={`w-full h-full transition-transform ${facingLeft ? "-scale-x-100" : ""}`}
          viewBox="0 0 32 32"
          fill="none"
        >
          <path className="pac-top" d="M16 16 L30 16 A14 14 0 0 0 2 16 Z" fill="#F24877" />
          <path className="pac-bot" d="M16 16 L30 16 A14 14 0 0 1 2 16 Z" fill="#F24877" />
          <circle cx="17" cy="9.5" r="2" fill="#FFFBF7" />
        </svg>
      </button>
    </div>
  );
}

import React from "react";

interface BadgeProps {
  tone?: "blush" | "matcha" | "stone";
  children: React.ReactNode;
  className?: string;
}

const toneMap = {
  blush: "bg-blush-50 border-blush-200 text-blush-700",
  matcha: "bg-matcha-50 border-matcha-200 text-matcha-700",
  stone: "bg-white border-stone-200 text-stone-700",
};

export function Badge({ tone = "stone", children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${toneMap[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

import React from "react";

type Variant = "blush" | "matcha" | "dark" | "outline" | "ghost";
type Size = "sm" | "md";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  blush: "bg-blush-500 text-white hover:bg-blush-600 shadow-sm",
  matcha: "bg-matcha-600 text-white hover:bg-matcha-700 shadow-sm",
  dark: "bg-stone-900 text-white hover:bg-blush-500 shadow-sm",
  outline:
    "bg-white border border-matcha-200 text-stone-800 hover:border-matcha-500 hover:text-matcha-700",
  ghost: "text-stone-600 hover:text-blush-600 hover:bg-blush-50",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
};

export function Button({
  variant = "blush",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all disabled:opacity-60 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

"use client";

import { useState } from "react";
import { Command, Menu, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface NavbarProps {
  onReplayIntro: () => void;
  onOpenResume: () => void;
  onOpenCmd: () => void;
}

const NAV_LINKS = [
  { href: "#blueprints", label: "Blueprints" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Stack Graph" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ onReplayIntro, onOpenResume, onOpenCmd }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/85 backdrop-blur-md border-b border-blush-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blush-500 to-blush-400 text-white font-display font-extrabold text-xs group-hover:scale-105 transition-transform shadow-sm">
            RB
          </span>
          <span className="font-display font-bold text-stone-900 text-sm sm:text-base tracking-tight">
            Rajnandini Baruah
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-stone-600">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-lg hover:text-blush-600 hover:bg-blush-50 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay intro animation"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-blush-200 bg-white text-xs font-medium text-stone-600 hover:border-blush-400 hover:text-blush-600 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>
          <Button variant="matcha" size="sm" onClick={onOpenResume}>
            Résumé
          </Button>
          <button
            type="button"
            onClick={onOpenCmd}
            title="Quick Jump (Cmd+K)"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white font-mono text-xs text-stone-500 hover:border-matcha-300 hover:text-matcha-700 transition-colors"
          >
            <Command className="w-3 h-3" />K
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg border border-stone-200 text-stone-600 hover:bg-blush-50"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-blush-100 bg-white px-4 py-3 space-y-1 text-sm font-medium text-stone-700">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-blush-50 hover:text-blush-600"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

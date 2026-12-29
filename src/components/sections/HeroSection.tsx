"use client";

import { useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { MARQUEE_ITEMS, PROFILE } from "@/data/portfolio";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface HeroSectionProps {
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

export function HeroSection({ onOpenResume, onCopyEmail }: HeroSectionProps) {
  const [cardPaused, setCardPaused] = useState(false);

  return (
    <>
      <section id="hero" className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-14">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="stone" className="border-matcha-200 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-matcha-500 animate-pulse" />
                {PROFILE.location} • Open to Internships
              </Badge>
              <Badge tone="blush">2× IEEE ICICAIEECE 2027</Badge>
              <Badge tone="matcha">Copyright {PROFILE.copyrightId}</Badge>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-tight text-stone-900">
              Crafting <span className="text-blush-500">intelligent systems</span>,{" "}
              <span className="text-matcha-600">interactive AI</span> &amp;{" "}
              <span className="relative inline-block">
                thoughtful software.
                <svg
                  className="absolute -bottom-1.5 left-0 w-full h-3 text-blush-200 -z-10"
                  viewBox="0 0 220 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path d="M2 9.5C58 2.5 162 2.5 218 9.5" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-stone-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              I&apos;m {PROFILE.name}—a B.Tech CCE student at {PROFILE.university} blending machine learning, visual interfaces, and resilient backends into tools people actually enjoy using.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="bento-card bg-white border border-blush-100 rounded-2xl p-3.5">
                <p className="font-mono text-[10px] text-blush-500 uppercase tracking-wider font-semibold">Core Craft</p>
                <p className="font-display font-bold text-sm text-stone-900 mt-1">GenAI, ML &amp; DL</p>
              </div>
              <div className="bento-card bg-white border border-matcha-100 rounded-2xl p-3.5">
                <p className="font-mono text-[10px] text-matcha-600 uppercase tracking-wider font-semibold">Systems</p>
                <p className="font-display font-bold text-sm text-stone-900 mt-1">RAG, Vision &amp; APIs</p>
              </div>
              <div className="bento-card bg-white border border-blush-100 rounded-2xl p-3.5">
                <p className="font-mono text-[10px] text-blush-500 uppercase tracking-wider font-semibold">Research</p>
                <p className="font-display font-bold text-sm text-stone-900 mt-1">2× IEEE Co-Author</p>
              </div>
              <div className="bento-card bg-white border border-matcha-100 rounded-2xl p-3.5">
                <p className="font-mono text-[10px] text-matcha-600 uppercase tracking-wider font-semibold">Registered IP</p>
                <p className="font-display font-bold text-sm text-stone-900 mt-1">Gov. Copyright</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#blueprints"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blush-500 text-white text-sm font-semibold shadow-sm hover:bg-blush-600 hover:-translate-y-0.5 transition-all"
              >
                Explore Blueprints
                <ArrowRight className="w-4 h-4" />
              </a>
              <Button variant="outline" onClick={onOpenResume}>
                Quick Résumé
              </Button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-sm font-medium text-stone-600 hover:text-blush-600 hover:bg-white transition-colors"
              >
                GitHub <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-sm font-medium text-stone-600 hover:text-matcha-700 hover:bg-white transition-colors"
              >
                LinkedIn <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 3D Rotating RB Access Pass (Click-to-Pause locking flat on Profile Card) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="card-scene">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setCardPaused((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setCardPaused((v) => !v);
                  }
                }}
                aria-label="Toggle 3D profile pass rotation"
                className={`card-3d ${cardPaused ? "is-paused" : ""}`}
              >
                {/* Front Face */}
                <div className="card-face bg-gradient-to-br from-blush-400 via-blush-500 to-matcha-500 text-white p-6 flex flex-col justify-between shadow-xl border border-white/30">
                  <div className="flex items-center justify-between font-mono text-[11px] text-blush-50">
                    <span>RAJNANDINI.DEV</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-white">2026</span>
                  </div>
                  <div className="flex flex-col items-center justify-center my-auto">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full text-white/35 animate-[spin_24s_linear_infinite]" viewBox="0 0 120 120" fill="none">
                        <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
                        <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1" />
                      </svg>
                      <span className="absolute font-display font-extrabold text-4xl tracking-tight">rb</span>
                    </div>
                    <p className="mt-3 font-mono text-[11px] tracking-widest uppercase text-blush-50">
                      GenAI, ML &amp; Systems
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-blush-50 border-t border-white/20 pt-3">
                    <span>JAIPUR, IN</span>
                    <span className="text-white font-semibold">Click to read</span>
                  </div>
                </div>

                {/* Back Face: Written Profile Card */}
                <div className="card-face card-back bg-white text-stone-900 p-6 flex flex-col justify-between shadow-xl border border-blush-200">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-blush-50 text-blush-700 font-mono text-[10px] font-semibold uppercase tracking-wider">
                        Profile Pass
                      </span>
                      <span className="font-mono text-[10px] text-matcha-700 font-semibold">MUJ • CCE</span>
                    </div>
                    <h2 className="font-display font-extrabold text-xl text-stone-900">{PROFILE.name}</h2>
                    <p className="text-xs text-stone-500 mt-0.5">GenAI, ML, DL &amp; Backend</p>
                  </div>

                  <div className="space-y-2.5 my-4 text-xs">
                    <div className="flex items-center justify-between py-1.5 border-b border-stone-100">
                      <span className="text-stone-400 font-mono">CGPA</span>
                      <span className="font-semibold text-stone-800">{PROFILE.cgpa}</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5 border-b border-stone-100">
                      <span className="text-stone-400 font-mono">IEEE Papers</span>
                      <span className="font-semibold text-blush-600">2 Co-Authored</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5 border-b border-stone-100">
                      <span className="text-stone-400 font-mono">Copyright</span>
                      <span className="font-semibold text-matcha-700">{PROFILE.copyrightId}</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5">
                      <span className="text-stone-400 font-mono">Location</span>
                      <span className="font-semibold text-stone-800">{PROFILE.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCopyEmail();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-blush-500 text-white text-[11px] font-semibold hover:bg-blush-600 transition-colors"
                    >
                      Copy Email
                    </button>
                    <span className="font-mono text-[10px] text-stone-400">
                      {cardPaused ? "Paused • Click to spin" : "Click to pause"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs text-stone-400 font-mono">
              Interactive 3D Pass • Click to pause &amp; read
            </p>
          </div>
        </div>
      </section>

      {/* Tech Marquee Strip */}
      <div className="border-y border-blush-100 bg-white/80 py-3 overflow-hidden">
        <div className="marquee-track gap-4 items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className={`px-3.5 py-1 rounded-full font-mono text-xs font-medium ${
                item.tone === "blush"
                  ? "bg-blush-50 text-blush-700"
                  : item.tone === "matcha"
                  ? "bg-matcha-50 text-matcha-700"
                  : "bg-stone-100 text-stone-700"
              }`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

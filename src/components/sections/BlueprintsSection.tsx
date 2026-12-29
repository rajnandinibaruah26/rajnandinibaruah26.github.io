"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function BlueprintsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const project = PROJECTS[activeIdx];

  useEffect(() => {
    setActiveStage(0);
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % project.nodes.length);
    }, 1250);
    return () => clearInterval(interval);
  }, [activeIdx, project.nodes.length]);

  return (
    <section id="blueprints" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blush-600 mb-1">
            01 / Interactive Blueprints
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 tracking-tight">
            Selected Engineering Systems
          </h2>
        </div>
        <a
          href={PROFILE.githubReposUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-matcha-50 border border-matcha-200 text-matcha-800 text-xs font-semibold hover:bg-matcha-100 transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-matcha-500 animate-pulse" />
          Showing 4 Featured • {PROFILE.publicRepoCount} Repos on GitHub
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* 4 Featured Project Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {PROJECTS.map((proj, i) => (
          <button
            key={proj.id}
            type="button"
            onClick={() => setActiveIdx(i)}
            className={`text-left p-4 rounded-2xl border transition-all ${
              i === activeIdx
                ? "bg-blush-500 text-white border-blush-500 shadow-md -translate-y-0.5"
                : "bg-white text-stone-800 border-stone-200 hover:border-blush-300 hover:bg-blush-50/40"
            }`}
          >
            <div
              className={`flex items-center justify-between font-mono text-[10px] mb-1 ${
                i === activeIdx ? "text-blush-100" : "text-stone-400"
              }`}
            >
              <span>0{i + 1}</span>
              <span>{proj.category}</span>
            </div>
            <p className="font-display font-bold text-sm leading-snug">{proj.shortName}</p>
          </button>
        ))}
      </div>

      {/* Active Blueprint Card */}
      <div className="bg-white border border-blush-100 rounded-3xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-blush-100/70 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-blush-50/40">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-blush-100 text-blush-700 font-mono text-[11px] font-semibold">
                {project.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-matcha-100 text-matcha-800 font-mono text-[11px] font-semibold">
                {project.highlight}
              </span>
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-stone-900">{project.title}</h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  link.primary
                    ? "bg-stone-900 text-white hover:bg-blush-500"
                    : "bg-white border border-stone-200 text-stone-700 hover:border-matcha-400 hover:text-matcha-700"
                }`}
              >
                {link.label}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Continuously Flowing Architecture Pipeline */}
        <div className="p-6 sm:p-8 bg-gradient-to-b from-white to-matcha-50/35">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              System Pipeline Diagram
            </span>
            <span className="font-mono text-[11px] text-matcha-700 font-medium">
              Live flow • Stage {activeStage + 1}/4: {project.nodes[activeStage]?.title}
            </span>
          </div>

          <div className="relative">
            <svg
              className="hidden lg:block absolute top-1/2 left-0 w-full h-12 -translate-y-1/2 pointer-events-none z-0"
              viewBox="0 0 1000 48"
              preserveAspectRatio="none"
            >
              <line x1="210" y1="24" x2="290" y2="24" stroke="#FDA4BA" strokeWidth="3" className="flow-line-active" />
              <line x1="460" y1="24" x2="540" y2="24" stroke="#B3D775" strokeWidth="3" className="flow-line-active" />
              <line x1="710" y1="24" x2="790" y2="24" stroke="#FDA4BA" strokeWidth="3" className="flow-line-active" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.nodes.map((node, ni) => (
                <div
                  key={node.step}
                  className={`border-2 rounded-2xl p-4 shadow-sm transition-all duration-300 bg-white ${
                    node.tone === "blush" ? "border-blush-200" : "border-matcha-200"
                  } ${ni === activeStage ? "node-active" : ""}`}
                >
                  <span
                    className={`inline-block px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold mb-2 ${
                      node.tone === "blush"
                        ? "text-blush-700 bg-blush-50"
                        : "text-matcha-700 bg-matcha-50"
                    }`}
                  >
                    {node.step}
                  </span>
                  <h4 className="font-display font-bold text-sm text-stone-900">{node.title}</h4>
                  <p className="font-mono text-[11px] text-stone-500 mt-1">{node.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-stone-900 text-stone-100 px-4 py-3 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-x-auto">
              <span className="w-2 h-2 rounded-full bg-matcha-400 shrink-0" />
              <span className="text-stone-200 whitespace-nowrap">{project.trace}</span>
            </div>
            <span className="text-blush-300 font-semibold shrink-0">{project.metric}</span>
          </div>
        </div>

        <div className="px-6 py-5 border-t border-stone-100 grid md:grid-cols-12 gap-6 items-center bg-white">
          <div className="md:col-span-7">
            <p className="text-sm text-stone-600 leading-relaxed">{project.summary}</p>
          </div>
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400 mb-2">Tech Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-cream border border-stone-200/70 text-stone-700 font-mono text-[11px] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

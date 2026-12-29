"use client";

import { useState } from "react";
import {
  Chart as ChartJS,
  Filler,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import { COURSEWORK, PROFILE, SKILL_CATEGORIES, SKILLS_DATA } from "@/data/portfolio";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

export function SkillsSection() {
  const [activeCat, setActiveCat] = useState<string>("All");
  const filtered =
    activeCat === "All" ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.cat === activeCat);

  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blush-600 mb-1">
          03 / Capability Map
        </p>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 tracking-tight">
          Stack Graph &amp; Core Foundations
        </h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bento-card bg-white border border-stone-200/80 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-stone-900">Engineering Footprint</h3>
            <p className="text-xs text-stone-500">Distribution of tools &amp; shipped modules by domain</p>
          </div>
          <div className="relative h-72 w-full my-2">
            <Radar
              data={{
                labels: ["GenAI & RAG", "ML & DL", "Backend APIs", "Databases", "Web UI", "Research"],
                datasets: [
                  {
                    label: "Shipped Modules",
                    data: [94, 95, 90, 86, 86, 94],
                    backgroundColor: "rgba(242, 72, 119, 0.14)",
                    borderColor: "#F24877",
                    pointBackgroundColor: "#58871B",
                    pointBorderColor: "#FFFFFF",
                    pointRadius: 4,
                    borderWidth: 2,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  r: {
                    min: 50,
                    max: 100,
                    ticks: { display: false },
                    grid: { color: "#EFE5DF" },
                    angleLines: { color: "#EFE5DF" },
                  },
                },
                plugins: { legend: { display: false } },
              }}
            />
          </div>
          <p className="font-mono text-[11px] text-stone-400 text-center">
            Hover axes to inspect project density
          </p>
        </div>

        <div className="lg:col-span-7 bento-card bg-white border border-stone-200/80 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="font-display font-bold text-lg text-stone-900">Interactive Tech Filter</h3>
              <div className="flex flex-wrap gap-1.5">
                {SKILL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      cat === activeCat
                        ? "bg-matcha-600 text-white"
                        : "bg-stone-100 text-stone-600 hover:bg-matcha-50 hover:text-matcha-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {filtered.map((s) => (
                <span
                  key={s.name}
                  className="px-3 py-1.5 rounded-xl border border-blush-100 bg-cream text-stone-800 font-mono text-xs font-medium hover:border-blush-400 hover:bg-blush-50 hover:text-blush-700 transition-colors"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                MUJ B.Tech CCE Coursework ({COURSEWORK.length})
              </span>
              <span className="font-mono text-[11px] font-semibold text-matcha-700">
                CGPA {PROFILE.cgpa}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              {COURSEWORK.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-1.5 rounded-xl bg-cream border border-stone-200/70 text-stone-700 font-medium"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

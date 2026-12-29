"use client";

import { useState } from "react";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  RadialLinearScale,
  Tooltip,
} from "chart.js";
import { Bar, PolarArea } from "react-chartjs-2";
import { RESEARCH_PAPERS } from "@/data/portfolio";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend
);

export function ResearchSection() {
  const [chartMode, setChartMode] = useState<"bar" | "polar">("bar");

  const barData = {
    labels: ["Deepfake CNN-LSTM (Co-Author)", "Insider Threat Blockchain (Co-Author)"],
    datasets: [
      {
        label: "Accuracy (%)",
        data: [98.85, 97.0],
        backgroundColor: "#F24877",
        borderRadius: 10,
        barPercentage: 0.55,
      },
      {
        label: "ROC-AUC (%)",
        data: [99.3, 96.0],
        backgroundColor: "#72A828",
        borderRadius: 10,
        barPercentage: 0.55,
      },
    ],
  };

  const polarData = {
    labels: [
      "Deepfake Accuracy (98.85%)",
      "Deepfake ROC-AUC (99.3%)",
      "Insider Threat Acc (97.0%)",
      "Insider Threat AUC (96.0%)",
    ],
    datasets: [
      {
        data: [98.85, 99.3, 97.0, 96.0],
        backgroundColor: [
          "rgba(242, 72, 119, 0.78)",
          "rgba(114, 168, 40, 0.78)",
          "rgba(251, 113, 150, 0.72)",
          "rgba(147, 196, 72, 0.75)",
        ],
        borderWidth: 2,
        borderColor: "#FFFFFF",
      },
    ],
  };

  return (
    <section id="research" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-matcha-600 mb-1">
            02 / Research Lab
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 tracking-tight">
            IEEE Accepted Benchmarks
          </h2>
        </div>
        <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-matcha-50 border border-matcha-200 text-xs font-semibold text-matcha-700 font-mono">
          IEEE ICICAIEECE 2027 • 2 Co-Authored Papers
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bento-card bg-white border border-stone-200/80 rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-bold text-lg text-stone-900">Model Performance Graph</h3>
              <p className="text-xs text-stone-500">
                Verified Accuracy &amp; ROC-AUC (%) across accepted IEEE manuscripts
              </p>
            </div>
            <div className="flex items-center gap-1 bg-blush-50 p-1 rounded-lg text-xs font-medium">
              <button
                type="button"
                onClick={() => setChartMode("bar")}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  chartMode === "bar" ? "bg-white text-blush-700 shadow-sm" : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Bar
              </button>
              <button
                type="button"
                onClick={() => setChartMode("polar")}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  chartMode === "polar" ? "bg-white text-blush-700 shadow-sm" : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Polar
              </button>
            </div>
          </div>

          <div className="relative h-72 w-full">
            {chartMode === "bar" ? (
              <Bar
                data={barData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: { min: 92, max: 100, grid: { color: "#F5EFEA" } },
                    x: { grid: { display: false } },
                  },
                }}
              />
            ) : (
              <PolarArea
                data={polarData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: { r: { min: 90, max: 100, ticks: { display: false } } },
                }}
              />
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 font-mono">
            <span>Dataset: FaceForensics++ &amp; Multi-Modal Threat</span>
            <span className="text-matcha-700 font-semibold">Status: Accepted</span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          {RESEARCH_PAPERS.map((paper) => (
            <div
              key={paper.title}
              className={`bento-card bg-white border rounded-3xl p-5 flex-1 flex flex-col justify-between ${
                paper.tone === "blush" ? "border-blush-100" : "border-matcha-100"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold ${
                      paper.tone === "blush"
                        ? "bg-blush-50 text-blush-700"
                        : "bg-matcha-50 text-matcha-700"
                    }`}
                  >
                    {paper.role}
                  </span>
                  <span className="font-mono text-[11px] text-stone-400">{paper.venue}</span>
                </div>
                <h3 className="font-display font-bold text-base text-stone-900 leading-snug">
                  {paper.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                  {paper.pipeline.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      <span className="px-2 py-1 rounded-lg bg-cream border border-stone-200/70 text-stone-700">
                        {step}
                      </span>
                      {i < paper.pipeline.length - 1 && <span className="text-blush-400">→</span>}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-100 grid grid-cols-2 gap-3">
                <div>
                  <p className="font-mono text-[10px] text-stone-400 uppercase">Accuracy</p>
                  <p className="font-display font-extrabold text-xl text-blush-600">{paper.accuracy}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-stone-400 uppercase">{paper.aucLabel}</p>
                  <p className="font-display font-extrabold text-xl text-matcha-600">{paper.aucValue}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

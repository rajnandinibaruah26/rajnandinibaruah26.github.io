"use client";

import { X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

export function ResumeModal({ open, onClose, onCopyEmail }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-blush-200 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-100">
          <div>
            <h3 className="font-display font-extrabold text-2xl text-stone-900">{PROFILE.name}</h3>
            <p className="text-xs text-stone-500 font-mono mt-1">
              {PROFILE.degree} • {PROFILE.university} • CGPA {PROFILE.cgpa}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close résumé modal"
            className="p-2 rounded-xl text-stone-400 hover:text-stone-800 hover:bg-blush-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 py-5 text-sm text-stone-700">
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blush-600 mb-1.5">
              Selected Systems (4 of {PROFILE.publicRepoCount} GitHub Repos)
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed">
              <li><strong>Hybrid SQL + Document Assistant v2.0:</strong> FastAPI, LangGraph 3-way router, PostgreSQL + pgvector, IBM Docling, SQLGlot read-only guard, Langfuse.</li>
              <li><strong>ResumeXRay (Live):</strong> FastAPI SSE streaming, LangGraph, Gemini API, PyMuPDF, React/TS ATS &amp; PII redaction analyzer.</li>
              <li><strong>Sign Language Alphabet Translator:</strong> MediaPipe 21 landmarks, MLPClassifier (100% accuracy across 26 letters), offline pyttsx3 TTS, OBS Virtual Camera.</li>
              <li><strong>AI GitHub README Generator:</strong> Flask, Gemini API, GitHub OAuth, 4 export formats — Gov. of India Copyright <code>{PROFILE.copyrightId}</code>.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-matcha-700 mb-1.5">
              Accepted Research (IEEE ICICAIEECE 2027)
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed">
              <li><strong>Co-Author:</strong> Explainable Spatio-Temporal CNN-LSTM Deepfake Detection (98.85% Acc, 0.993 ROC-AUC).</li>
              <li><strong>Co-Author:</strong> Blockchain-Assisted Multi-Modal Insider Threat Detection (97% Acc, 0.96 AUC).</li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-stone-500">
            {PROFILE.email} • {PROFILE.phone}
          </span>
          <Button size="sm" onClick={onCopyEmail}>
            Copy Email
          </Button>
        </div>
      </div>
    </div>
  );
}

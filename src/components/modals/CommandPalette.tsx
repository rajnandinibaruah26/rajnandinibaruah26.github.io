"use client";

import { useState } from "react";

interface CommandAction {
  label: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  actions: CommandAction[];
}

export function CommandPalette({ open, onClose, actions }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  if (!open) return null;

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm flex items-start justify-center pt-24 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-blush-200 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between">
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section or action..."
            className="w-full text-sm text-stone-900 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono text-stone-400 hover:text-stone-700 ml-2"
          >
            ESC
          </button>
        </div>
        <div className="p-2 max-h-64 overflow-y-auto space-y-1 text-sm">
          {filtered.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                item.action();
                setQuery("");
                onClose();
              }}
              className="w-full text-left px-3 py-2 rounded-xl hover:bg-blush-50 hover:text-blush-700 font-medium text-stone-700 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

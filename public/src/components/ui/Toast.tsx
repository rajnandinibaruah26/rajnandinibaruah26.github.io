"use client";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      className={`fixed bottom-16 left-5 z-50 px-4 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-medium shadow-lg pointer-events-none transition-all duration-300 ${
        message ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      {message}
    </div>
  );
}
